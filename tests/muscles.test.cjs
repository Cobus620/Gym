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

test("individual set scores scale with starting strength, reps, load and sets",()=>{
  const profile={weight:70,benchPressMax:100,squatMax:120,deadliftMax:140,pullups:8,dips:10,hangingLegRaises:6};
  function credit(name,key,weight,reps,count=1,person=profile) {
    return M.score([{date:today,exercises:Array(count).fill({name,weight,reps})}],today,person)[key].points;
  }
  for (const [name,key,kg,reps] of [["Bench press","upperChest",75,8],["Barbell squats","quads",90,8],
    ["Deadlift","hams",105,8],["Pull-ups","lats",0,8],["Dips","triceps",0,10],["Hanging leg raises","abs",0,6]]) {
    assert.equal(credit(name,key,kg,reps),2,name);
    assert.ok(credit(name,key,kg+10,reps)>2,name);
    assert.ok(credit(name,key,kg,reps+2)>2,name);
    assert.equal(credit(name,key,kg,reps,2),4);
    assert.equal(credit(name,key,kg,reps,20),10);
  }
  assert.ok(credit("Bench press","upperChest",75,8,1,{...profile,benchPressMax:120})<2);
  assert.ok(credit("Pull-ups","lats",0,1,1,{...profile,pullups:0})>0);
  const rows=[10,15].map((weight,i)=>({date:"2026-12-0"+(i+1),exercises:[{name:"Bicep curls",weight,reps:8}]}));
  assert.ok(M.score(rows.reverse(),today,profile).biceps.points>4);
});

test("the six strength markers accept new and historical max names without reusing retired fields",()=>{
  const model=Function(app.slice(0,app.indexOf("const RANKS ="))+
    app.slice(app.indexOf("function validRewardSet("),app.indexOf("function sessionGems("))+
    app.slice(app.indexOf("function oneRepMax("),app.indexOf("function getProgress()"))+
    "let state; const localDate=()=>'2026-12-26'; return data=>{state=data;return strengthMarkers()}")();
  const data={profile:{createdAt:"2026-12-01",pullups:5,dips:4,pushups:40,benchPressMax:60,bicepCurlMax:25,squatMax:80},sessions:[],maxEntries:[]};
  assert.equal(model(data).length,4);
  Object.assign(data.profile,{hangingLegRaises:0,deadliftMax:90});
  data.sessions=[{date:today,createdAt:today,exercises:[{name:"Push-ups",reps:90},{name:"Hanging leg raises",reps:2},{name:"Deadlift",weight:100,reps:1}]}];
  data.maxEntries=[{exerciseName:"Bench Press",value:72,date:today},{exerciseName:"Squat",value:95,date:today},{exerciseName:"Bicep Curl",value:40,date:today}];
  assert.deepEqual(Object.fromEntries(model(data).map(m=>[m.exercise,m.current])),{benchPress:72,squat:95,deadlift:100,pullups:5,dips:4,hangingLegRaises:2});
});

test("weighted aliases and loaded bodyweight logs credit identical muscles",()=>{
  for (const name of ["Chin-ups","Dips","Pull-ups"]) {
    const profile={weight:70,pullups:5,dips:7};
    const score=(name,isBodyweight)=>M.score([{date:today,exercises:[{name,isBodyweight,reps:6,weight:15}]}],today,profile);
    assert.deepEqual(score("Weighted "+name.toLowerCase(),false),score(name,true));
  }
});
test("holds and distance improve independently, a replayed session adds nothing",()=>{
  const score=Function(app.slice(app.indexOf("function validRewardSet("),app.indexOf("function sessionGems("))+read("muscles.js")+";return MuscleMap.score")();
  const first={id:"first",date:"2026-12-25",exercises:[{name:"Running",distance:2},{name:"Plank",duration:30}]};
  const next={id:"next",date:today,exercises:[{name:"Running",distance:4,duration:1800},{name:"Plank",duration:45}]};
  const result=score([next,first,structuredClone(first)],today,{});
  assert.equal(result.calves.sets,2);
  assert.ok(result.calves.points>4 && result.abs.points>4);
  assert.deepEqual(result,score([first,next],today,{avatarRank:9}));
});

test("every exercise supports its logging mode, muscle points and gem credit",()=>{
  const model=Function(app.slice(0,app.indexOf("const LEGACY_EXERCISE_NAMES"))+
    app.slice(app.indexOf("const GEMS_PER_SET"),app.indexOf("function prepareRewardAudio"))+
    "return {sessionGems,TIMED_EXERCISES,CARDIO_EXERCISES,CARDIO_DISTANCE_EXERCISES,BODYWEIGHT_EXERCISES}")();
  assert.ok(exercises.length>=620);
  for (const name of exercises) {
    const metric=model.CARDIO_DISTANCE_EXERCISES.includes(name)?{distance:2}:
      model.TIMED_EXERCISES.includes(name)||model.CARDIO_EXERCISES.includes(name)?{duration:60}:
      {reps:8,weight:model.BODYWEIGHT_EXERCISES.includes(name)?0:10};
    const entry={date:today,exercises:[{name,...metric}]};
    assert.equal(model.sessionGems(entry,today),4,name);
    const stats=M.score([entry],today,{weight:70});
    assert.ok(Object.values(stats).some(m=>m.points>0),name);
  }
  assert.equal(M.moves.get("Cable skull crushers").triceps,2);
  assert.equal(M.moves.get("Band lateral raises").side,2);
  assert.equal(M.moves.get("Machine decline chest press").lowerChest,2);
});
