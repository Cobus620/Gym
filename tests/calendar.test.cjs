const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("node:fs").readFileSync(require.resolve("../app.js"),"utf8");
const part=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)));
const helpers = part("function localDate(","function dateFromKey(")+part("function dayWindow(","function selectTrainingDate(");
const {dayWindow,canLogDay,canRest,state}=Function(helpers+`
  const state={plans:[],sessions:[]};
  function getSessionsOn(date){return state.sessions.filter(s=>s.date===date)}
  return {dayWindow,canLogDay,canRest,state};
`)();

test("local log window crosses leap days and year boundaries",()=>{
  const days=dayWindow(new Date(2027,0,1,0,5));
  assert.deepEqual(days,{yesterday:"2026-12-31",today:"2027-01-01",tomorrow:"2027-01-02"});
  for(const date of Object.values(days)) assert.ok(canLogDay(date,days));
  for(const date of ["2026-12-30","2027-01-03",""]) assert.ok(!canLogDay(date,days));
  assert.equal(dayWindow(new Date(2028,2,1)).yesterday,"2028-02-29");
});

test("only tomorrow without a workout or a plan can be booked for rest",()=>{
  const days=dayWindow(new Date(2026,11,31));
  for(const date of [days.today,days.yesterday,"2027-01-02"]) assert.ok(!canRest(date,days));
  assert.ok(canRest(days.tomorrow,days));
  state.plans=[{date:days.tomorrow}];
  assert.ok(!canRest(days.tomorrow,days));
  state.plans=[];
  state.sessions=[{date:days.tomorrow}];
  assert.ok(!canRest(days.tomorrow,days));
});

test("plans cannot be credited early or twice, and failed saves restore the plan",async()=>{
  const plan={id:"one",date:"2027-01-02",exercises:[{name:"Bench press",reps:1,weight:50}]};
  const state={sessions:[],plans:[plan],restDays:[]};
  const run=Function("state","selectedDate","saveState",helpers+part("async function resolvePlan(","function requireDay(")+`
    const window={alert(){}},writingVault=false;
    function render(){} function renderOverview(){} function workoutReward(){return 0}
    return (day)=>{ dayWindow=()=>({today:day,tomorrow:"2027-01-02"}); return resolvePlan(state.plans[0] || {},true); };
  `);
  let fail=true;
  const resolve=run(state,plan.date,async()=>{if(fail)throw Error("save failed")});
  await resolve("2027-01-01");
  assert.deepEqual(state.plans,[plan]);
  fail=false;
  await resolve("2027-01-01");
  assert.equal(state.sessions.length,0);
  fail=true;
  await resolve(plan.date);
  assert.deepEqual(state.plans,[plan]);
  assert.equal(state.sessions.length,0);
  fail=false;
  await Promise.all([resolve(plan.date),resolve(plan.date)]);
  assert.equal(state.sessions.length,1);
  assert.equal(state.plans.length,0);
  assert.equal(state.sessions[0].id,plan.id);
});
