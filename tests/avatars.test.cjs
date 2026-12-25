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
test("24 distinct portraits, ten starter options and rewards at each rank",()=>{
  const c=setup();
  assert.equal(c.all.length,24);
  assert.equal(new Set(c.all.map(a=>a.sheet+":"+a.position)).size,24);
  assert.equal(new Set(c.all.map(a=>a.id)).size,24);
  for(const a of c.all) assert.equal(c.getAvatar(a.id),a);
  for(const name of ["Eagle","Ninja","Kitsune","Panther"]) assert.equal(c.all.find(a=>a.name===name).rank,0);
  [10,12,14,16,18,19,21,22,23,24].forEach((count,rank)=>{
    c.rankIndex=rank;
    const earned=c.earnedAvatarRank();
    assert.equal(c.all.filter(a=>a.rank<=earned).length,count);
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
