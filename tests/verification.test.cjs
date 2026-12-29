const test=require("node:test");
const assert=require("node:assert/strict");
const source=require("node:fs").readFileSync(require.resolve("../verify.js"),"utf8");
function fixture(){
  const nodes={};
  const document={getElementById:id=>nodes[id]??={setAttribute(){},removeAttribute(){}}};
  const location={replace:url=>location.to=url};
  const {emailAction,showVerification}=Function("document","location",source+";return {emailAction,showVerification}")(document,location);
  const parse=q=>emailAction(new URL("https://example.org/verify.html"+q));
  const client={auth:{app:{options:{apiKey:"from-config"}}},checkActionCode:async()=>({operation:"VERIFY_EMAIL"})};
  return {nodes,client,location,run:q=>showVerification(parse(q),async()=>client)};
}
test("verification requires a real confirmation, then shows success exactly once",async()=>{
  for(const [mode,operation] of [["verifyEmail","VERIFY_EMAIL"],["verifyAndChangeEmail","VERIFY_AND_CHANGE_EMAIL"]]){
    const {nodes,client,run}=fixture();
    client.checkActionCode=async()=>({operation});
    let calls=0;
    client.applyActionCode=async(auth,code)=>{assert.equal(code,"example");calls++};
    await run("#mode="+mode+"&oobCode=example");
    assert.equal(calls,0);
    const click=nodes.confirm.onclick;
    await Promise.all([click(),click()]);
    assert.equal(calls,1);
    assert.equal(nodes.heading.textContent,"Email verified");
  }
});
test("malformed and wrong-operation links do not consume actions or show success",async()=>{
  const {run,nodes,client}=fixture();
  client.checkActionCode=async()=>({operation:"PASSWORD_RESET"});
  for(const q of ["?mode=verifyEmail","?mode=verifyEmail&oobCode=abc","?mode=unknown&oobCode=test"]){
    await run(q);
    assert.equal(nodes.heading.textContent,"Link unavailable");
    assert.equal(nodes.confirm.hidden,true);
  }
});
test("an expired action is handled without claiming verification",async()=>{
  const {run,nodes,client}=fixture();
  client.applyActionCode=async()=>{throw {code:"auth/expired-action-code"}};
  await run("?mode=verifyEmail&oobCode=abc");
  await nodes.confirm.onclick();
  assert.equal(nodes.heading.textContent,"Link unavailable");
});
test("reset and recovery use only the original Firebase handler and configured key",async()=>{
  for(const mode of ["resetPassword","recoverEmail","revertSecondFactorAddition"]){
    const {run,location}=fixture();
    await run("?mode="+mode+"&oobCode=test&apiKey=ignore&continueUrl=https://example.org/");
    assert.equal(location.to,"https://rise-gym-tracker.firebaseapp.com/__/auth/action?mode="+mode+"&oobCode=test&apiKey=from-config");
  }
});

const {sendVerification,verificationEmail}=require("../functions/verification");
test("branded template has a single button with the code in the URL fragment and a plain text fallback",()=>{
  const mail=verificationEmail("https://example.invalid/?mode=verifyEmail&oobCode=Test123&continueUrl=untrusted");
  assert.match(mail.html,/href="https:\/\/cobus620.github.io\/Gym\/verify.html#mode=verifyEmail&amp;oobCode=Test123"/);
  assert.equal(mail.html.match(/href=/g).length,1);
  assert.match(mail.html,/>Verify email<\/a>/);
  assert.doesNotMatch(mail.html,/untrusted/);
  assert.match(mail.text,/verify.html#mode=verifyEmail&oobCode=Test123/);
  assert.throws(()=>verificationEmail("https://example.invalid/?mode=resetPassword&oobCode=Test123"));
});
test("only signed-in unverified recipients can request mail, with a cooldown",async()=>{
  const dbRows=new Map(),sent=[];
  const db={collection:()=>({doc:id=>id}),runTransaction:fn=>fn({get:async ref=>({data:()=>dbRows.get(ref)}),set:(ref,value)=>dbRows.set(ref,value)})};
  const user={email:"owner@example.invalid",uid:"example",emailVerified:false};
  const auth={verifyIdToken:async token=>{if(token!=="valid")throw Error();return user;},getUser:async()=>user,
    generateEmailVerificationLink:async()=>"https://example.invalid/?mode=verifyEmail&oobCode=Test123"};
  const options={db,auth,ip:"fixture",key:"sample",from:"app@example.invalid",send:async(url,opts)=>{sent.push(JSON.parse(opts.body));return {ok:true};}};
  assert.equal(await sendVerification({...options,token:"invalid"}),401);
  options.token="valid";
  assert.equal(await sendVerification(options),202);
  assert.equal(await sendVerification(options),429);
  user.emailVerified=true;
  assert.equal(await sendVerification(options),403);
  assert.equal(sent.length,1);
  assert.deepEqual(sent[0].to,["owner@example.invalid"]);
});
test("a return URL cannot serve as proof of verification",async()=>{
  const {run,nodes}=fixture();
  await run("?return=1");
  assert.equal(nodes.heading.textContent,"Back to ASCND");
  assert.equal(nodes.confirm.hidden,true);
});
