const test=require("node:test");
const assert=require("node:assert/strict");
const vm=require("node:vm");
const read=name=>require("node:fs").readFileSync(require.resolve("../"+name),"utf8");

test("signup waits for the same refreshed Firebase account, limits resends and resumes without a new email",async()=>{
  const app=read("app.js"), controls={};
  const $=id=>controls[id]??={showModal(){this.open=true},close(){this.open=false}};
  let sent=0, refresh=0, verified=false;
  const user={uid:"fixture",email:"user@example.invalid",emailVerified:false,getIdToken:async force=>{assert.equal(force,true);refresh++}};
  const cloud={auth:{currentUser:user},sendEmailVerification:async()=>{sent++},reload:async u=>{u.emailVerified=verified}};
  const gate=vm.runInNewContext(app.slice(app.indexOf("async function verifyRegistration"),app.indexOf("// If Firebase registration"))+"verifyRegistration",{$,setInterval:()=>1,clearInterval(){}});
  const pending=gate(cloud,user,true);
  await Promise.resolve();
  assert.equal(sent,1);
  await $("#verification-resend").onclick();
  assert.equal(sent,1);
  await $("#verification-check").onclick();
  assert.equal($("#verify-registration").open,true);
  verified=true;
  await $("#verification-check").onclick();
  await pending;
  assert.equal(refresh,1);
  assert.equal($("#verify-registration").open,false);
  user.emailVerified=false;
  const resume=gate(cloud,user);
  await $("#verification-check").onclick();
  await resume;
  assert.equal(sent,1);
  assert.equal(refresh,2);
});

test("diagnostics discard private input and stack traces, limit retained errors and clear persisted counts",()=>{
  const events={},window={addEventListener:(name,cb)=>events[name]=cb};
  let stored="";
  const localStorage={getItem:()=>stored,setItem:(k,v)=>stored=v,removeItem:()=>stored=""};
  function load(){vm.runInNewContext(read("diagnostics.js"),{window,localStorage});return window.ascndDiagnostics}
  const d=load();
  for(let i=0;i<2;i++) events.error({error:new TypeError("secret"),filename:"https://secret/app.js?secret",lineno:25,colno:1});
  events.unhandledrejection({reason:{name:"secret",stack:"secret"}});
  events.error({target:{tagName:"IMG",src:"https://secret/secret.png"}});
  assert.equal(d.report()[0].count,2);
  assert.equal(d.report()[0].file,"app.js");
  assert.equal(d.report().length,3);
  assert.ok(!stored.includes("secret"));
  for(let i=1;i<42;i++) d.record("runtime",null,"app.js",i);
  const reloaded=load();
  assert.equal(reloaded.report().length,30);
  reloaded.clear();
  assert.equal(load().report().length,0);
});

test("South African packs match their padded codes offline and equivalent online codes prefer fuller nutrition",async()=>{
  let calls=0;
  const B=Function("fetch",read("barcode.js")+";return RiseBarcode")(async()=>({ok:true,json:async()=>({product:++calls===1?{product_name:"Partial"}:{product_name_af:"Melk",nutriments:{proteins_100g:3}}})}));
  for(const code of ["6005044000379","6005044004070","6005044005299","6005044000478","6005044004087","6005044005633","6005044000393"]){
    const food=await B.lookup(code);
    assert.deepEqual(food,await B.lookup("0"+code));
    assert.equal(food.base.length,4);
    assert.ok(food.base.every(Number.isFinite));
  }
  assert.equal(calls,0);
  assert.equal((await B.lookup("036000291452")).name,"Melk");
  assert.equal(calls,2);
});

test("only fill label gaps from a matching serving with a known basis",()=>{
  const B=Function(read("barcode.js")+";return RiseBarcode")();
  const p={serving_size:"25 g",nutrition_data_per:"100g",nutriments:{proteins_100g:8,proteins_serving:2,fat_serving:1,carbohydrates_value:4,carbohydrates_unit:"g"}};
  assert.deepEqual(B.product(p).base,[null,8,4,4]);
  p.nutriments.proteins_serving=8;
  assert.deepEqual(B.product(p).base,[null,8,4,null]);
});

test("a replacement inbox still requires Firebase verification on the original account",async()=>{
  const app=read("app.js"), controls={};
  const $=id=>controls[id]??={showModal(){this.open=true},close(){this.open=false}};
  const user={uid:"fixture",email:"initial@example.invalid",emailVerified:false,getIdToken:async()=>{}};
  const requested=[];
  let time=1,confirmed=false;
  const cloud={auth:{currentUser:user},verifyBeforeUpdateEmail:async(u,email)=>{
    assert.equal(u,user);
    requested.push(email);
  },reload:async u=>{if(confirmed){u.email=requested.at(-1);u.emailVerified=true;}}};
  const gate=vm.runInNewContext(app.slice(app.indexOf("async function verifyRegistration"),app.indexOf("// If Firebase registration"))+"verifyRegistration",{$,Date:{now:()=>time},setInterval:()=>1,clearInterval(){}});
  const pending=gate(cloud,user);
  $("#verification-new").value="second@example.invalid";
  await $("#verification-change").onsubmit({preventDefault(){}});
  assert.equal(user.email,"initial@example.invalid");
  assert.equal($("#verification-address").textContent,"second@example.invalid");
  await $("#verification-check").onclick();
  assert.equal($("#verify-registration").open,true);
  await $("#verification-resend").onclick();
  assert.equal(requested.length,1);
  time+=60001;
  await $("#verification-resend").onclick();
  assert.deepEqual(requested,["second@example.invalid","second@example.invalid"]);
  confirmed=true;
  await $("#verification-check").onclick();
  await pending;
  assert.equal($("#verify-registration").open,false);
  assert.equal(user.uid,"fixture");
});
