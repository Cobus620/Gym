const test=require("node:test");
const assert=require("node:assert/strict");
const app=require("node:fs").readFileSync(require.resolve("../app.js"),"utf8");
const part=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)));
const {rankProgress,rankActivity,strengthXP,thresholds,compute}=Function(
  part("const WEIGHTED_EXERCISES", "// Rows follow")+
  part("function oneRepMax(","function currentWeight(")+
  part("function validRewardSet(","function sessionGems(")+
  `let state;
   const localDate=()=>"2027-04-01";
   return {rankProgress,rankActivity,strengthXP,thresholds:RANKS.map(r=>r.threshold),
    compute(data){state=data;return getProgress()}}`)();
const date=d=>new Date(Date.UTC(2026,11,28+d)).toISOString().slice(0,10);
const workout=(d,exercises=[{name:"Bench press",weight:40,reps:5}])=>({date:date(d),createdAt:date(d),exercises});
const weeks=n=>Array.from({length:n},(_,i)=>[0,2,4].map(d=>workout(i*7+d))).flat();

test("rank thresholds, migration credit and permanent rank floor",()=>{
  assert.deepEqual(thresholds,[0,300,800,1600,2800,4500,7000,10000,15000,22000]);
  thresholds.forEach((rankCredit,index)=>{
    const r=rankProgress({rankCredit},[],[],date(0));
    assert.equal(r.rankIndex,index);
    assert.equal(r.progressToNext,index===9?100:0);
  });
  const r=rankProgress({avatarRank:3},[],[workout(0)],date(3));
  assert.equal(r.carry,1585);
  const profile={avatarRank:3,rankCredit:r.carry};
  assert.equal(rankProgress(profile,[],[workout(0),workout(1)],date(3)).score,1615);
  const edited=rankProgress(profile,[],[],date(3));
  assert.equal(edited.rankIndex,3);
  assert.equal(edited.progressToNext,0);
});

test("strength rewards full milestones from a zero rep start and all-six bonus once",()=>{
  const profile={createdAt:date(0),benchPressMax:60,deadliftMax:100,squatMax:80,pullups:0,dips:4,hangingLegRaises:2};
  const sets=["Bench press","Deadlift","Barbell squats","Pull-ups","Dips","Hanging leg raises"].map((name,i)=>
    i<3 ? {name,reps:1,weight:[63,110,84][i]} : {name,reps:[1,6,3][i-3]});
  const r=compute({profile,sessions:[workout(0,sets),workout(1,sets),workout(200,[{name:"Dips",reps:100}])],maxEntries:[],prHistory:[]});
  assert.equal(r.strength,8*50+250);
  assert.equal(r.consistency,30);
  assert.equal(r.records,0);
  assert.equal(r.rankIndex,1);
  assert.equal(strengthXP([{kind:"e1rm",baseline:100,current:104.99}]),0);
});

test("weekly streaks cross the year, ignore duplicates, empty and future logs and break on gaps",()=>{
  const first=weeks(4);
  const a=rankActivity([...first,workout(0),workout(1,[]),workout(40)].reverse(),date(27));
  assert.equal(a.consistency,4*75+150);
  assert.equal(rankActivity(weeks(12),date(84)).consistency,12*75+3*150+500);
  assert.equal(rankActivity([...weeks(3),...weeks(5).slice(-3)],date(35)).consistency,4*75);
  assert.equal(rankActivity([workout(0),workout(0),workout(2)],date(2)).weekDays,2);
});

test("only improvements over earlier days count and at most three different exercises pay weekly",()=>{
  const session=(d,reps)=>workout(d,["Push-ups","Chin-ups","Sit-ups","Lunges"].map(name=>({name,reps,isBodyweight:true})));
  const logs=[session(0,5),session(0,6),session(1,6)];
  assert.equal(rankActivity(logs,date(1)).records,0);
  logs.push(session(2,7),session(3,8),session(7,8));
  assert.equal(rankActivity(logs,date(7)).records,60);
  assert.equal(rankActivity([...logs,session(8,9)].reverse(),date(8)).records,120);
});

test("optional zero starts, repeated manual and workout records share one reward per date",()=>{
  const profile={createdAt:date(0),maxStarts:{"Push-ups":{value:0,date:date(1)}}};
  const entry={date:date(1),exerciseName:"Push-ups",metric:"reps",value:4};
  const data={profile,sessions:[],maxEntries:[entry,entry]};
  assert.equal(compute(data).records,20);
  assert.equal(compute(data).consistency,0);
  data.sessions=[workout(1,[{name:"Push-ups",reps:4}]),workout(2,[{name:"Push-ups",reps:5}])];
  assert.equal(compute(data).records,40);
  assert.deepEqual(data.prHistory.map(p=>p.value),[0,4,5]);
  assert.equal(compute(data).records,40);
  data.sessions=[];
  assert.equal(compute(data).records,20);
});

test("weighted reps use their own optional record and cannot change the unweighted baseline",()=>{
  const profile={createdAt:date(0),pullups:3,maxStarts:{"Weighted pull-ups":{value:10,date:date(1)}}};
  const data={profile,sessions:[workout(1,[{name:"Pull-ups",weight:12,reps:6,isBodyweight:true}])],maxEntries:[]};
  const r=compute(data);
  assert.equal(r.strength,0);
  assert.equal(r.records,20);
  const pr=data.prHistory.find(p=>!p.baseline);
  assert.equal(pr.exerciseName,"Weighted pull-ups");
  assert.equal(pr.weight,12);
  assert.equal(pr.reps,6);
  assert.ok(Math.abs(pr.value-14.4)<1e-6);
});

test("related baselines influence both muscle credit and workout record XP, without creating a core PR",()=>{
  const muscle=require("node:fs").readFileSync(require.resolve("../muscles.js"),"utf8");
  const {score,rankActivity}=Function(muscle+part("const WEIGHTED_EXERCISES","// Rows follow")+
    part("function oneRepMax(","function currentWeight(")+part("function validRewardSet(","function sessionGems(")+
    "return {score:MuscleMap.score,rankActivity}")();
  const sessions=[10,15].map((weight,i)=>workout(i,[{name:"Bicep curls",weight,reps:8}]));
  const low={pullups:2,weight:70},high={pullups:20,weight:70};
  assert.ok(score(sessions,date(2),low).biceps.points>score(sessions,date(2),high).biceps.points);
  assert.ok(rankActivity(sessions,date(2),low).records>rankActivity(sessions,date(2),high).records);
  assert.equal(compute({profile:low,sessions,maxEntries:[]}).strength,0);
});

test("a late start leaves previous workouts alone, including earlier sets that day",()=>{
  const start={value:10,date:date(1),createdAt:date(1)+"T12:00:00Z"};
  const profile={createdAt:date(0),maxStarts:{"Push-ups":start}};
  const data={profile,sessions:[workout(1,[{name:"Push-ups",reps:20}])],maxEntries:[]};
  assert.equal(compute(data).records,0);
  assert.deepEqual(data.prHistory.map(p=>p.value),[10]);
  data.maxEntries.push({date:date(1),createdAt:date(1)+"T13:00:00Z",exerciseName:"Push-ups",metric:"reps",value:12});
  assert.equal(compute(data).records,20);
  assert.deepEqual(data.prHistory.map(p=>p.value),[10,12]);
});

test("missing baselines use the strongest matching set of the first session, then reward improvements",()=>{
  const data={profile:{createdAt:date(0),dips:0},sessions:[],maxEntries:[]};
  assert.equal(compute(data).markers.length,1);
  data.sessions.push(workout(0,[
    {name:"Bench press",weight:20,reps:8},{name:"Bench press",weight:50,reps:6},
    {name:"Pull-ups",weight:5,reps:12,isBodyweight:true},{name:"Pull-ups",weight:0,reps:3,isBodyweight:true},
    {name:"Dips",reps:1},{name:"Incline bench press",weight:70,reps:3}
  ]));
  const first=compute(data);
  assert.equal(first.trainingProfile.benchPressMax,60);
  assert.equal(first.trainingProfile.pullups,3);
  assert.equal(first.trainingProfile.dips,0);
  assert.equal(first.strength,50);
  assert.equal(first.consistency,15);
  data.sessions.unshift(workout(1,[{name:"Bench press",weight:63,reps:1},{name:"Pull-ups",reps:4}]));
  assert.equal(compute(data).strength,150);
  assert.equal(compute(data).trainingProfile.benchPressMax,60);
  data.sessions.pop();
  assert.equal(compute(data).strength,0);
  assert.equal(compute(data).trainingProfile.benchPressMax,63);
  assert.equal(data.profile.benchPressMax,undefined);
});

test("manual first max and future sessions do not create free strength XP",()=>{
  const data={profile:{},sessions:[workout(200)],maxEntries:[{exerciseName:"Barbell squats",date:date(1),value:70,metric:"kg"}]};
  assert.equal(compute(data).strength,0);
  assert.equal(compute(data).trainingProfile.squatMax,70);
  assert.equal(compute(data).markers.length,1);
});

test("each alternative uses its own units, workout history and strength XP",()=>{
  const options=Function(part("const WEIGHTED_EXERCISES","// Rows follow")+
    part("function rankPresetForName(","function recordName(")+
    "return RANK_PRESETS.map(slot=>[slot,baselineChoices(slot).slice(1)])")();
  assert.equal(options.length,6);
  for (const [slot,choices] of options) {
    assert.ok(choices.length>=2);
    for (const p of choices) {
      assert.equal(p.metric,slot.metric);
      const kg=p.metric==="kg";
      const profile={createdAt:date(0),[slot.profileField]:30,baselineChoices:{[slot.key]:p.key}};
      const set=n=>({name:p.exercise,weight:kg?n:0,reps:kg?1:n,isBodyweight:!kg});
      const data={profile,sessions:[workout(0,[set(kg?100:5)]),workout(1,[set(kg?105:6)])],maxEntries:[]};
      const result=compute(data);
      assert.equal(result.markers.length,1);
      assert.equal(result.markers[0].name,p.name);
      assert.equal(result.trainingProfile[slot.profileField],kg?100:5);
      assert.equal(result.strength,50);
      assert.equal(result.records,0);
      assert.equal(profile[slot.profileField],30);
      profile.baselineChoices={};
      assert.equal(compute(data).markers[0].baseline,30);
    }
  }
});

test("extreme jumps taper, high-rep estimates are bounded and protected ranks stay consistent",()=>{
  const points=current=>strengthXP([{kind:"reps",baseline:0,current}]);
  assert.equal(points(20),1000);
  assert.equal(points(21),1010);
  assert.equal(points(1000),1500);
  const data={profile:{benchPressMax:1,createdAt:date(0)},sessions:[workout(1,[{name:"Bench press",weight:60,reps:100}])],maxEntries:[]};
  const r=compute(data);
  assert.equal(r.markers[0].current,90);
  assert.equal(r.strength,1500);
  const saved=rankProgress({avatarRank:3,rankCredit:0},[],[],date(2));
  assert.equal(saved.score,thresholds[3]);
  assert.equal(saved.protectedXP,thresholds[3]);
  assert.equal(saved.progressToNext,0);
});
test("optional PRs have a weekly limit, no duplicate payouts and keep their best",()=>{
  const profile={maxStarts:{"Push-ups":{date:date(0),value:2}}};
  const logs=Array.from({length:7},(_,d)=>workout(d,[{name:"Push-ups",reps:d+3}]));
  const r=rankActivity([...logs,...logs],date(6),profile);
  assert.equal(r.weekMaxes,5);
  assert.equal(r.records,100);
  assert.equal(rankActivity([...logs,workout(7,[{name:"Push-ups",reps:9}])],date(7),profile).records,100);
  assert.equal(rankActivity([...logs,workout(7,[{name:"Push-ups",reps:10}])],date(7),profile).records,120);
});
test("a replaced original lift uses its own optional record and never the new baseline",()=>{
  const profile={createdAt:date(0),benchPressMax:50,baselineChoices:{benchPress:"extra-machine-chest-press"}};
  const r=compute({profile,sessions:[workout(1,[{name:"Bench press",weight:55,reps:1}])],maxEntries:[]});
  assert.equal(r.records,20);
  assert.equal(r.strength,0);
  assert.equal(r.trainingProfile.benchPressMax,undefined);
});
