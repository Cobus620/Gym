const test = require("node:test");
const assert = require("node:assert/strict");
const read = file => require("node:fs").readFileSync(require("node:path").join(__dirname,"..",file),"utf8");
const M = Function(read("muscles.js")+";return MuscleMap")();
const app = read("app.js");
const exercises = Function(app.slice(0,app.indexOf("const MAX_EXERCISES"))+"return EXERCISES")();
const today = "2026-12-26";
const workout = (date,n) => ({date,exercises:Array.from({length:n},()=>({name:"Bench press",reps:6}))});

test("all catalogue exercises award points and every map section is reachable",()=>{
  for(const name of exercises) assert.ok(M.moves.has(name),name);
  const keys = new Set([...M.moves.values()].flatMap(Object.keys));
  assert.deepEqual(keys,new Set(Object.keys(M.labels)));
});
test("supporting sets, same-day cap, invalid and future logs",()=>{
  const result=M.score([workout(today,4),workout(today,3),workout("2026-12-27",5),
    {date:today,exercises:[{name:"Bicep curls",reps:0},{name:"Plank",duration:10},{name:"Running",distance:3}]}],today);
  assert.equal(result.upperChest.points,10);
  assert.equal(result.triceps.points,7);
  assert.equal(result.biceps.points,0);
  assert.equal(result.abs.points,2);
  assert.equal(result.calves.points,2);
});
test("upgrades reverse when a set is removed and other muscles retain their levels",()=>{
  assert.deepEqual([0,29,30,99,100,249,250,499,500,999,1000,1100].map(M.tier),[0,0,1,1,2,2,3,3,4,4,5,5]);
  const logs=[1,2,3].map(day=>workout("2026-12-0"+day,5));
  assert.equal(M.tier(M.score(logs,today).upperChest.points),1);
  logs[2].exercises.pop();
  const stats=M.score(logs,today);
  assert.equal(stats.upperChest.points,28);
  assert.equal(M.tier(stats.upperChest.points),0);
  assert.equal(stats.lats.points,0);
});

test("one muscle reaches Diamond while its supporting muscle reaches Gold",()=>{
  const logs=Array.from({length:100},(_,i)=>workout(new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10),5));
  const stats=M.score(logs,today);
  assert.equal(M.tier(stats.upperChest.points),5);
  assert.equal(M.tier(stats.triceps.points),4);
  assert.equal(M.tier(stats.calves.points),0);
});

test("bench angle changes upper and lower chest independently",()=>{
  for(const [name,upper,lower] of [["Bench press",2,2],["Incline bench press",2,1],["Decline bench press",1,2],["Incline dumbbell press",2,1]]) {
    const stats=M.score([{date:today,exercises:[{name,reps:8}]}],today);
    assert.deepEqual([stats.upperChest.points,stats.lowerChest.points],[upper,lower],name);
  }
});

test("cable choices appear once and retain weighted logging",()=>{
  const {groups,weighted}=Function(app.slice(0,app.indexOf("const MAX_EXERCISES"))+"return {groups:EXERCISE_GROUPS,weighted:WEIGHTED_EXERCISES}")();
  assert.equal(new Set(exercises).size,exercises.length);
  const cables=groups.find(group=>group.label==="CABLE").exercises;
  assert.ok(cables.length>=60);
  assert.ok(cables.every(name=>weighted.includes(name)));
  assert.equal(M.moves.get("Low-to-high cable flyes").upperChest,2);
  assert.equal(M.moves.get("High-to-low cable flyes").lowerChest,2);
});
