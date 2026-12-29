const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const js=fs.readFileSync(require.resolve("../app.js"),"utf8");
function fixture(){
  const fields={};
  const $=selector=>fields[selector]??={value:"",setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},addEventListener(){},focus(){}};
  const window={location:{}};
  const navigator={clipboard:{writeText:async body=>window.copy=body}};
  const setup=new Function("$","window","navigator","localDate","downloadFile","globalThis",
    js.slice(js.indexOf("const helpCentre="),js.indexOf("function showDiagnostics()")));
  setup($,window,navigator,()=>"2026-12-29",(name,body)=>window.file={name,body},{ascndDiagnostics:{report:()=>["sample error"]}});
  $("#bug-area").value="Shop";
  return {$,window,submit:id=>$("#bug-report").onsubmit({preventDefault(){},submitter:{id:"feedback-"+id}})};
}
test("Feedback drafts escape mail fields and reject empty or oversized links",async()=>{
  const {$,window,submit}=fixture();
  $("#bug-description").value="  ";
  await submit("email");
  assert.equal(window.location.href,undefined);
  $("#bug-description").value="A&B? #1";
  await submit("email");
  const draft=new URL(window.location.href);
  assert.match(draft.searchParams.get("subject"),/Bug report.*Shop/);
  assert.match(draft.searchParams.get("body"),/A&B\? #1$/);
  assert.doesNotMatch(draft.searchParams.get("body"),/sample error/);
  window.location.href="";
  $("#bug-description").value="💡".repeat(500);
  await submit("email");
  assert.equal(window.location.href,"");
  assert.match($("#bug-status").textContent,/too long/);
});
test("Improvements never inherit bug diagnostics",async()=>{
  const {$,window,submit}=fixture();
  $("#bug-description").value="Sample";
  $("#bug-technical").checked=true;
  await submit("copy");
  assert.match(window.copy,/sample error/);
  $("#suggest-change").onclick();
  assert.equal($("#bug-technical").checked,false);
  await submit("download");
  assert.equal(window.file.name,"improvement.txt");
  assert.doesNotMatch(window.file.body,/sample error/);
});

test("Both feedback types use the published ASCND inbox", async()=>{
  const {$,window,submit}=fixture();
  $("#bug-description").value="Test &cc=unwanted@example.org";
  for(const [button,label] of [["#report-bug","Bug report"],["#suggest-change","Improvement idea"]]){
    $(button).onclick();
    await submit("email");
    const draft=new URL(window.location.href);
    assert.equal(draft.protocol,"mailto:");
    assert.equal(draft.pathname,"gymwebsite620@gmail.com");
    assert.ok($("#feedback-route").textContent.includes(draft.pathname));
    assert.ok(draft.searchParams.get("subject").includes(label));
    assert.deepEqual([...draft.searchParams.keys()],["subject","body"]);
  }
});
