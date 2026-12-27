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
test("countdown sounds once per displayed second on train and rest, even across pause",()=>{
  const heard=[];
  const run=clock(plan(2,60,5),0,s=>heard.push(s));
  for(const t of [50000,56999]) run.tick(t);
  assert.deepEqual(heard,[]);
  run.tick(57000);
  run.action("pause",57200);
  run.tick(90000);
  run.action("pause",90200);
  run.tick(90999);
  assert.deepEqual(heard,["beep"]);
  for(const t of [91000,92100,92999,93000,95000,96000,97000,98000]) run.tick(t);
  assert.deepEqual(heard,Array(2).fill(["beep","beep","beep","bell"]).flat());
});
test("tap rests wait for the gesture, skips stay silent and stale cues do not pile up",()=>{
  const heard=[];
  const run=clock(plan(2,0,2,true),0,s=>heard.push(s));
  run.tick(100000);
  run.action("tap",100000);
  run.tick(100000);
  run.action("next",101000);
  run.tick(102000);
  assert.deepEqual(heard,["beep"]);
  run.action("tap",110000);
  run.tick(110000);
  run.tick(111000);
  run.tick(112000);
  run.tick(500000);
  assert.deepEqual(heard,["beep","beep","beep","bell"]);
  clock(plan(3,60,0),0,s=>heard.push(s)).tick(180000);
  assert.deepEqual(heard,["beep","beep","beep","bell","bell"]);
});
test("audio schedules three short tones and three evenly spaced bell strikes",async()=>{
  const starts=[];
  class AudioContext {
    state="running";
    currentTime=0;
    decodeAudioData(bytes){return bytes}
    createGain(){return {connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){}}}}
    createBufferSource(){return {playbackRate:{},connect(){},start(t){starts.push([this.buffer,t])}}}
    createOscillator(){return {frequency:{},connect(){},stop(){},start(t){starts.push([this.frequency.value,t])}}}
  }
  const timer=Function("window","fetch",code.replace("return {open,sync","return {enableSound,cue,getAudio:()=>audio,open,sync")+";return RoundTimer")(
    {AudioContext},async url=>({ok:true,arrayBuffer:()=>url})
  );
  await timer.enableSound();
  const run=clock(plan(1,3,0),0,timer.cue);
  for(let second=0;second<=3;second++){
    timer.getAudio().currentTime=second;
    run.tick(second*1000);
  }
  const path="./round-bell.wav";
  assert.deepEqual(starts,[[660,0],[660,1],[660,2],[path,3],[path,3.32],[path,3.64]]);
  const shell=require("node:fs").readFileSync(require.resolve("../service-worker.js"),"utf8");
  assert.ok(shell.includes(path));
  assert.ok(!shell.includes("round-clap"));
  assert.equal(require("node:fs").readFileSync(require.resolve("../"+path)).toString("ascii",8,12),"WAVE");
});
