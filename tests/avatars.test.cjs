const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const source = fs.readFileSync(require.resolve("../app.js"), "utf8");
const section = (from,to) => source.slice(source.indexOf(from),source.indexOf(to,source.indexOf(from)));
function setup() {
  const context = vm.createContext({state:{profile:{}}, rankIndex:0});
  vm.runInContext(section("const RANKS =", "const EXERCISE_ICONS") +
    section("function getAvatar(", "function renderAvatarPicker(") +
    "function getProgress(){return {rankIndex}};this.all=AVATARS;",context);
  return context;
}
test("99 distinct portraits, ten starter options and rewards at each rank",()=>{
  const c=setup();
  assert.equal(c.all.length,99);
  assert.equal(new Set(c.all.map(a=>a.sheet+":"+a.position)).size,99);
  assert.equal(new Set(c.all.map(a=>a.id)).size,99);
  for(const a of c.all) assert.equal(c.getAvatar(a.id),a);
  for(const name of ["Eagle","Ninja","Kitsune","Panther"]) assert.equal(c.all.find(a=>a.name===name).rank,0);
  [10,11,12,13,14,15,16,17,18,19].forEach((count,rank)=>{
    c.rankIndex=rank;
    const earned=c.earnedAvatarRank();
    assert.equal(c.all.filter(a=>c.canEquip(a,c.state.profile,earned)).length,count);
  });
});
test("equipment gating, retained rewards, legacy choices and account separation",()=>{
  const c=setup();
  const profile=c.state.profile;
  profile.avatar="dragon";
  assert.equal(c.equippedAvatar(profile).rank,0);
  c.rankIndex=7;
  profile.avatarRank=c.earnedAvatarRank();
  c.rankIndex=0;
  assert.equal(c.earnedAvatarRank(),7);
  assert.equal(c.equippedAvatar(profile).id,"dragon");
  assert.equal(c.getAvatar("wolf").id,"cerberus");
  c.state.profile=null;
  assert.equal(c.earnedAvatarRank(),0);
});

test("70 shop avatars require purchase even at maximum rank",()=>{
  const c=setup();
  const special=c.all.filter(a=>a.price);
  assert.equal(special.length,70);
  for(const a of special) {
    assert.equal(c.canEquip(a,{avatarRank:9}),false);
    assert.equal(c.canEquip(a,{purchases:[a.id]}),true);
  }
  assert.equal(c.canEquip(c.getAvatar("emperor"),{purchases:["emperor"]}),false);
});

test("gems count repeated sets across sessions without a cap and retain purchases after deletion",()=>{
  const c=setup();
  vm.runInContext(section("function wallet(","function renderGems("),c);
  const log=(date,...names)=>({date,exercises:names.map(name=>({name,reps:10}))});
  const day="2026-12-25";
  const sessions=[log(day,"A","B","C","D","E","F"),log(day,"A"),
    log("2026-12-24","B"," b "),log("2026-12-26","C")];
  assert.equal(c.sessionGems(log(day,"Squat"),day),4);
  assert.equal(c.wallet(sessions,{},day).earned,48);
  const p={purchases:["frostwolf","frostwolf"]};
  assert.equal(c.wallet(sessions,p,day).balance,23);
  assert.equal(c.sessionGems({date:day,exercises:[{name:"Run",distance:3},{name:"Plank",duration:30},
    {name:"Squat",reps:0},{name:"Squat",sets:[{reps:1}]}]},day),8);
  assert.equal(c.wallet([], {restDays:[day],weighIns:[{}],nutritionEntries:[{}]},day).earned,0);
  sessions.shift();
  assert.equal(c.wallet(sessions,p,day).balance,0);
  assert.equal(c.canEquip(c.getAvatar("frostwolf"),p),true);
});

test("streak counts rest and workout once, ignores future dates and stops at gaps",()=>{
  const c=setup();
  vm.runInContext(section("function localDate(", "function formatDate(")+
    section("function calculateStreak()", "return streak;")+"return streak;}",c);
  const day=n=>vm.runInContext('localDate(new Date(Date.now() + '+n+'*86400000))',c);
  c.state.sessions=[{date:day(-1)},{date:day(-3)}];
  c.state.restDays=[day(1),day(-1),day(0)];
  assert.equal(c.calculateStreak(),2);
  c.state.restDays.push(day(-2));
  assert.equal(c.calculateStreak(),4);
  c.state.restDays=c.state.restDays.filter(d=>d!==day(0));
  assert.equal(c.calculateStreak(),3);
});

test("legacy purchase prices survive repricing and new purchases use the saved receipt",()=>{
  const c=setup();
  vm.runInContext(section("function wallet(","function renderGems("),c);
  const profile={purchases:["spartan","frostwolf","orbit","moonrise"],paidGems:{orbit:900,moonrise:1200}};
  assert.equal(c.getAvatar("spartan").price,180);
  assert.equal(c.wallet([],profile,"2026-12-25").spent,2175);
  profile.paidGems.frostwolf=250;
  assert.equal(c.wallet([],profile,"2026-12-25").spent,2400);
});

test("only purchased wallpapers apply to each tab and defaults work for existing profiles",()=>{
  const c=setup();
  vm.runInContext(section("function ownedWall(","function selectedTabs()"),c);
  const p={purchases:["highveld"],wallpapers:{overview:"highveld",progress:"redline"}};
  assert.equal(c.ownedWall(p,"overview").id,"highveld");
  assert.equal(c.ownedWall(p,"progress"),undefined);
  assert.equal(c.ownedWall({},"overview"),undefined);
  assert.equal(c.ownedWall(null,"overview"),undefined);
});

test("all shop backgrounds, badges and portrait sheets work offline",()=>{
  const walls=vm.runInContext("WALLPAPERS",setup());
  const page=fs.readFileSync(require.resolve("../index.html"),"utf8");
  const worker=fs.readFileSync(require.resolve("../service-worker.js"),"utf8");
  assert.equal(new Set(walls.map(w=>w.id)).size,40);
  for (const wall of walls) {
    assert.ok(page.includes('src="shop/'+wall.id+'.webp"'));
    assert.ok(worker.includes('"./shop/'+wall.id+'.webp"'));
  }
  for(const file of ["avatars-4","avatars-5","medals","marks","portraits-7","badges-2"]) assert.ok(worker.includes('"./shop/'+file+'.webp"'));
});

function milestones() {
  const c=setup();
  vm.runInContext(section("const WEIGHTED_EXERCISES", "const EXERCISE_GROUPS")+section("function wallet(","function renderGems(")+";this.badges=BADGES;this.walls=WALLPAPERS;",c);
  return c;
}
test("daily bonus once across split workouts, backdates and removal",()=>{
  const c=milestones(), today="2026-12-26";
  const log=(date,n)=>({date,exercises:Array(n).fill({name:"Rows",reps:8})});
  const value=(...sessions)=>c.wallet(sessions,{},today).earned;
  assert.equal(value(log(today,12)),60);
  assert.equal(value(log(today,2),log(today,1)),24);
  assert.equal(value(log(today,2)),8);
  assert.equal(value(log(today,3),log(today,3)),36);
  assert.equal(value(log(today,3),log("2026-12-25",3),log("2026-12-27",10)),48);
});
test("workout streaks, rest days, duplicate dates, persistence and rewards",()=>{
  const c=milestones(), today="2026-12-26";
  const dates=Array.from({length:15},(_,i)=>new Date(Date.UTC(2026,10,25+i)).toISOString().slice(0,10));
  const session=date=>({date,exercises:[{name:"Bench press",reps:5}]});
  const a={sessions:dates.slice(0,9).map(session),profile:{},savedSessions:[],restDays:dates.slice(9)};
  a.sessions.push(session(dates[0]),session("2026-12-27"));
  c.awardBadges(a,today);
  assert.ok(a.profile.achievements.includes("steady"));
  assert.equal(c.canEquip(c.getAvatar("solara"),a.profile,9),false);
  assert.ok(c.ownsItem(a.profile,c.walls.find(w=>w.id==="contour")));
  a.sessions.push(session(dates[9]));
  assert.ok(c.awardBadges(a,today).some(b=>b.id==="firebird"));
  assert.equal(c.awardBadges(a,today).length,0);
  a.sessions=[];
  c.awardBadges(a,today);
  assert.ok(c.canEquip(c.getAvatar("solara"),a.profile));
  assert.equal(c.wallet([],a.profile,today).spent,0);
});
test("collector counts unique bought avatars only and awards an exclusive portrait",()=>{
  const c=milestones(), ids=c.all.filter(a=>a.price).map(a=>a.id);
  const a={sessions:[],savedSessions:[],restDays:[],profile:{purchases:[...ids.slice(0,4),ids[0],"highveld","griffin","tusker"]}};
  const tusker=c.getAvatar("tusker");
  c.awardBadges(a,"2026-12-26");
  assert.equal(c.canEquip(tusker,a.profile,9),false);
  a.profile.purchases.push(ids[4]);
  c.awardBadges(a,"2026-12-26");
  assert.ok(c.canEquip(tusker,a.profile));
  assert.equal(new Set(c.badges.map(b=>b.icon)).size,60);
  assert.equal(new Set(c.badges.map(b=>b.id)).size,60);
  const rewards=c.badges.filter(b=>b.reward);
  assert.equal(new Set(rewards.map(b=>b.reward)).size,16);
  for(const b of rewards) {
    const item=[...c.all,...c.walls].find(x=>x.id===b.reward);
    assert.equal(item.price,0);
    assert.equal(item.badge,b);
  }
});

test("training weeks, mixed days and exercise variety exclude duplicates and future sessions",()=>{
  const c=milestones();
  const log=(date,name)=>({date,exercises:[{name,reps:5}]});
  const a={profile:{},savedSessions:[],restDays:[],sessions:[
    log("2026-11-29","Running"),log("2026-11-29","Running"),log("2026-11-29","Push-ups"),
    log("2026-11-30","Swimming"),log("2026-12-01","Rows"),log("2026-12-01","Walking"),
    log("2026-12-07","Hiking"),log("2026-12-14","Bench press"),log("2026-12-21","Cycling")
  ]};
  const stats=c.achievementStats(a,"2026-12-14");
  assert.deepEqual([stats.weeks,stats.months,stats.cardioDays,stats.cardioMoves,stats.weightedDays,stats.bodyDays,stats.mixedDays],[4,2,4,4,2,1,2]);
  assert.ok(c.awardBadges(a,"2026-12-14").some(b=>b.reward==="chameleon"));
  assert.equal(c.canEquip(c.getAvatar("chameleon"),a.profile),true);
  assert.equal(c.canEquip(c.getAvatar("manta"),a.profile),false);
  assert.equal(new Set(c.badges.map(c.badgeImage)).size,60);
  assert.equal(c.all.filter(a=>a.sheet===5).length,24);
});

test("popup, wallet and achievements agree on split sets, replayed PRs and removed logs",()=>{
  const c=milestones(), today="2026-12-26";
  vm.runInContext(section("function workoutReward(","function renderPlans("),c);
  const state=c.state;
  state.sessions=[];
  const set={name:"Bench press",weight:60,reps:5};
  const workout={id:"work",date:today,exercises:[set,set,{...set,reps:Infinity},{...set,weight:-1}]};
  const pr={id:"record",maxId:"unique",date:today,exercises:[set]};
  assert.equal(c.workoutReward(workout,today),8);
  state.sessions.push(workout);
  assert.equal(c.workoutReward(pr,today),16);
  state.sessions.push(pr);
  assert.equal(c.workoutReward({...pr,id:"copy"},today),0);
  state.sessions.push({...pr,id:"copy"},structuredClone(workout));
  const account={sessions:state.sessions,profile:{},restDays:[],savedSessions:[]};
  assert.equal(c.wallet(account.sessions,{},today).earned,24);
  assert.equal(c.achievementStats(account,today).sets,3);
  account.sessions=account.sessions.filter(s=>!s.maxId);
  assert.equal(c.wallet(account.sessions,{},today).earned,8);
});

test("every shop item has a unique ID and all paid items follow workout pricing",()=>{
  const c=milestones(), items=[...c.all,...c.walls];
  assert.equal(new Set(items.map(i=>i.id)).size,items.length);
  const paid=items.filter(i=>i.price);
  assert.ok(paid.every(i=>i.price%60===0 && i.price>=60 && i.price<=780 && !i.badge));
  assert.ok(paid.some(i=>i.price===60));
  assert.equal(c.wallet([], {purchases:paid.map(i=>i.id),paidGems:Object.fromEntries(paid.map(i=>[i.id,i.price]))},"2026-12-26").spent,paid.reduce((n,i)=>n+i.price,0));
});
