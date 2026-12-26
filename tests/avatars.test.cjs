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
test("49 distinct portraits, ten starter options and rewards at each rank",()=>{
  const c=setup();
  assert.equal(c.all.length,49);
  assert.equal(new Set(c.all.map(a=>a.sheet+":"+a.position)).size,49);
  assert.equal(new Set(c.all.map(a=>a.id)).size,49);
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

test("30 shop avatars require purchase even at maximum rank",()=>{
  const c=setup();
  const special=c.all.filter(a=>a.price);
  assert.equal(special.length,30);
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
  assert.equal(c.wallet(sessions,{},day).earned,36);
  const p={purchases:["frostwolf","frostwolf"]};
  assert.equal(c.wallet(sessions,p,day).balance,11);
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
  assert.equal(c.getAvatar("spartan").price,500);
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

test("all ten shop backgrounds and the fourth portrait sheet work offline",()=>{
  const walls=vm.runInContext("WALLPAPERS",setup());
  const page=fs.readFileSync(require.resolve("../index.html"),"utf8");
  const worker=fs.readFileSync(require.resolve("../service-worker.js"),"utf8");
  assert.equal(new Set(walls.map(w=>w.id)).size,10);
  for (const wall of walls) {
    assert.ok(page.includes('src="shop/'+wall.id+'.webp"'));
    assert.ok(worker.includes('"./shop/'+wall.id+'.webp"'));
  }
  assert.ok(worker.includes('"./shop/avatars-4.webp"'));
});
