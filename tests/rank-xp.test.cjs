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
