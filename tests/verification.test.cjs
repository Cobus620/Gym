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
