const test=require("node:test");
const assert=require("node:assert/strict");
const {createReset,handleReset,sendEmail}=require("../functions/reset");
const email="example@example.invalid";
function fixture(){
  const rows=new Map(),out=[];
  let serial=Promise.resolve(),seq=0,time=1000000;
  const db={
    collection:name=>({doc:(id=String(++seq))=>({id,path:name+"/"+id})}),
    runTransaction(task){
      const next=serial.then(()=>task({
        get:async ref=>({data:()=>rows.get(ref.path)}),
        set:(ref,value)=>rows.set(ref.path,value),
        delete:ref=>rows.delete(ref.path)
      }));
      serial=next.catch(()=>{});
      return next;
    }
  };
  const auth={
    getUserByEmail:async address=>{
      if(address!==email) throw Object.assign(Error(),{code:"auth/user-not-found"});
      return {email};
    },
    generatePasswordResetLink:async()=> "https://example.invalid/?mode=resetPassword&oobCode=private-action"
  };
  const service=createReset({db,auth,secret:"fixture".repeat(6),now:()=>time,
    send:async(to,code)=>out.push({to,code})});
  const request=async(address=email,ip="network")=>{
    await service.request(address,ip);
    const jobs=[...rows.keys()].filter(path=>path.startsWith("ascndResetMail/"));
    return jobs.map(path=>({path,id:path.split("/")[1]}));
  };
  return {rows,service,out,request,advance:ms=>time+=ms,
    issue:async()=>{const [job]=await request();await service.deliver(job);return out.at(-1).code;},
    verify:(code,address=email)=>service.verify(address,code,"network")};
}

test("reset codes are email-bound, single use even on overlapping submissions, and Firebase actions stay private",async()=>{
  const f=fixture();
  const [job]=await f.request();
  assert.ok(!JSON.stringify([...f.rows]).includes(email));
  await Promise.all([f.service.deliver(job),f.service.deliver(job)]);
  assert.equal(f.out.length,1);
  const {code,to}=f.out[0];
  assert.equal(to,email);
  assert.match(code,/^[0-9]{6}$/);
  assert.ok(!JSON.stringify([...f.rows]).includes("private-action"));
  assert.equal(await f.verify(code,"other@example.invalid"),null);
  const tokens=await Promise.all([f.verify(code),f.verify(code)]);
  assert.deepEqual(tokens,["private-action",null]);
});

test("five wrong entries exhaust a challenge and ten minutes expire it even before TTL deletion",async()=>{
  const f=fixture(),code=await f.issue();
  const wrong=code==="111111"?"222222":"111111";
  for(let i=0;i<5;i++) assert.equal(await f.verify(wrong),null);
  assert.equal(await f.verify(code),null);
  f.advance(60000);
  const next=await f.issue();
  f.advance(600000);
  assert.equal(await f.verify(next),null);
});

test("resend cooldown, stale events, challenge replacement and hourly send budget",async()=>{
  const f=fixture(), first=await f.issue();
  assert.equal((await f.request()).length,0);
  f.advance(60000);
  const [old]=await f.request();
  assert.equal(await f.verify(first),null);
  f.advance(60000);
  const jobs=await f.request();
  await f.service.deliver(old);
  assert.equal(f.out.length,1);
  await f.service.deliver(jobs.at(-1));
  for(let i=0;i<2;i++){f.advance(60000);await f.issue();}
  f.advance(60000);
  assert.equal((await f.request(email,"different")).length,0);
  f.advance(3600000);
  assert.equal((await f.request()).length,1);
});

test("HTTP handlers use uniform request results, skip unknown recipients and preserve leading zeros",async()=>{
  const f=fixture();
  const res={set(){},json:value=>value,sendStatus:status=>status};
  const post=body=>handleReset(f.service,{method:"POST",ip:"shared",is:()=>true,body},res);
  for(const address of [email.toUpperCase(),"missing@example.invalid"]){
    assert.deepEqual(await post({action:"request",email:address}),{accepted:true});
  }
  for(const path of [...f.rows.keys()].filter(k=>k.startsWith("ascndResetMail/"))){
    await f.service.deliver({path,id:path.split("/")[1]});
  }
  assert.equal(f.out.length,1);
  assert.equal(await post({action:"verify",email,code:123456}),400);
  assert.equal(await post({action:"verify",email,code:"12345"}),400);
  f.service.verify=async(addr,code)=>{assert.equal(code,"001234");return "valid";};
  assert.deepEqual(await post({action:"verify",email,code:"001234"}),{token:"valid"});
});

test("mailer sends only the PIN, with no Firebase action or secret in content",async t=>{
  t.mock.method(global,"fetch",async(url,opts)=>{
    assert.equal(url,"https://api.resend.com/emails");
    assert.equal(opts.headers.Authorization,"Bearer sample-key");
    const body=JSON.parse(opts.body);
    assert.deepEqual(body.to,[email]);
    assert.match(body.text,/001234/);
    assert.doesNotMatch(opts.body,/private-action|sample-key/);
    return {ok:true};
  });
  await sendEmail("sample-key","sender@example.invalid",email,"001234","job");
});
