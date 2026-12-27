const test=require("node:test");
const assert=require("node:assert/strict");
const code=require("node:fs").readFileSync(require.resolve("../timer.js"),"utf8");
const {plan,clock,seconds}=Function(code+";return RoundTimer")();
test("intervals omit trailing or zero rest, support manual layouts and validate times",()=>{
  assert.deepEqual(plan(3,60,15).map(r=>r.duration),[60,15,60,15,60]);
  assert.equal(plan(5,60,0).length,5);
  assert.equal(plan(51,60,0).length,0);
  assert.equal(seconds("1:30"),90);
  assert.equal(seconds("75"),75);
  for(const s of ["","-1","1:65","101:00","0.3"]) assert.ok(Number.isNaN(seconds(s)));
});
test("consecutive tap rounds wait indefinitely, including when a late tap coincides with expiry",()=>{
  const run=clock(plan(2,0,30,true),0);
  assert.equal(run.tick(80000).mode,"waiting");
  run.action("tap",80000);
  assert.equal(run.tick(90000).left,20000);
  run.action("tap",110000);
  assert.deepEqual(run.tick(200000),{mode:"waiting",index:1,left:30000});
  run.action("tap",200000);
  assert.equal(run.tick(230000).mode,"done");
});
test("automatic rounds account for late callbacks, pause, resume and skip",()=>{
  const run=clock(plan(3,30,15),0);
  assert.deepEqual(run.tick(49000),{mode:"running",index:2,left:26000});
  run.action("pause",50000);
  assert.equal(run.tick(90000).left,25000);
  run.action("pause",100000);
  assert.equal(run.tick(126000).left,14000);
  run.action("next",126000);
  assert.equal(run.tick(126000).index,4);
  assert.equal(run.tick(160000).mode,"done");
});
test("train and rest may be reordered with independent start modes",()=>{
  const run=clock([{kind:"Rest",duration:2},{kind:"Train",tap:true,duration:1},{kind:"Rest",duration:3}],0);
  assert.equal(run.tick(7000).mode,"waiting");
  run.action("tap",7000);
  assert.equal(run.tick(8500).left,2500);
});
