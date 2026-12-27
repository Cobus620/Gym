// Run with node --test tests/nutrition.test.cjs. No credentials or network required.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const M = Function(read("nutrition-model.js")+";return NutritionModel")();
const foods = Function(read("foods.js")+";return RiseFoods")();
const profile = {age:30,height:180,weight:80,activity:2,gender:"Male"};
const item = (base,qty=1) => ({id:"fixture",type:"food",amount:100,qty,base});

test("both adult equations, all five multipliers and weight goals", () => {
  for (const [gender,bmr] of [["Male",1780],["Female",1614]]) {
    [1.2,1.375,1.55,1.725,1.9].forEach((factor,activity) => {
      const p = {...profile,gender,activity};
      const tdee = bmr * factor;
      assert.equal(M.estimate(p).bmr,bmr);
      assert.equal(M.estimate(p).tdee,tdee);
      assert.equal(M.targets(p)[0],Math.round(tdee));
      for (const surplus of [200,300,500]) {
        assert.equal(M.targets({...p,goal:"gain",surplus})[0],Math.round(tdee+surplus));
      }
      assert.equal(M.targets({...p,goal:"lose"})[0],Math.round(tdee-Math.min(300,tdee*.1)));
    });
  }
});
test("automatic and customised macros balance exactly", () => {
  for (const p of [profile,{...profile,customKcal:2800,customProtein:150,customFat:80}]) {
    const [k,protein,carbs,fat] = M.targets(p);
    assert.equal(k,4*protein+4*carbs+9*fat);
    assert.ok(fat*9 >= k*.2 && fat*9 <= k*.35);
    assert.ok(protein >= p.weight*1.6 && protein <= p.weight*2.2);
  }
  for (const input of [{customFat:10},{customProtein:1000},{customKcal:10}]) {
    assert.equal(M.targets({...profile,...input}),null);
  }
});
test("no adult plan for a minor or incomplete account, even with overrides", () => {
  for (const age of [17,0,undefined]) {
    const p = {...profile,age,goal:"gain",customKcal:2800};
    assert.equal(M.estimate(p),null);
    assert.equal(M.targets(p),null);
    assert.equal(M.planFor({profile:p,nutrition:M.settings({history:{"2024-02-14":[1,2,3,4]}})},"2024-02-15"),null);
  }
  assert.equal(M.targets({height:175,weight:76}),null);
  assert.ok(M.targets({...profile,age:18}));
});
test("catalogue integrity, real serving conversions and custom amounts", () => {
  assert.ok(foods.length>=475);
  assert.equal(new Set(foods.map(f=>f.id)).size,foods.length);
  for (const f of foods) {
    assert.ok(f.source && f.base.length===4 && f.base.every(n=>Number.isFinite(n) && n>=0));
    assert.ok(f.portions.length>=2 && f.portions.every(([name,n])=>name && n>0));
  }
  const serving = (id,i,n) => {
    const f = foods.find(x=>x.id===id);
    return M.values(f.base,f.portions[i][1],n);
  };
  assert.deepEqual(serving("milk",0,2).map(n=>+n.toFixed(6)),[335.8,18.5,25,17.5]);
  assert.deepEqual(serving("01129",0,2),serving("01129",1,1));
  assert.equal(serving("20045",0,2)[0],205.4);
  assert.equal(M.values([100,1,2,3],125,2)[0],250);
});
test("calendar thresholds, unscored entries, edits and removal", () => {
  const t = [2000,100,220,80];
  assert.equal(M.status([],t),"");
  assert.equal(M.status(Array(3).fill({type:"meal",size:"medium"}),t),"partial");
  assert.equal(M.status([item(t)],null),"logged");
  for (const x of [[1800,100,176,64],[2200,120,264,96]]) assert.equal(M.status([item(x)],t),"complete");
  for (const x of [[1799,100,220,80],[2201,100,220,80],[2000,99,220,80],[2000,100,175,80],[2000,100,220,97]]) {
    assert.equal(M.status([item(x)],t),"partial");
  }
  const start = M.upsert([], [item(t,.5)]);
  const next = M.upsert(start,[item(t),item(t)]);
  assert.equal(next.length,1);
  assert.equal(M.status(next,t),"complete");
  assert.equal(M.status(start,t),"partial");
  assert.deepEqual(M.totals(next.filter(e=>e.id!=="fixture")),[0,0,0,0]);
});
test("backdated edits preserve historical plans and weigh-ins leave baseline alone", () => {
  const s = {profile:{...profile}, nutrition:M.settings(), weighIns:[{weight:99}]};
  M.recordPlan(s,"2025-01-01");
  s.profile.activity=4;
  s.nutrition.history["2025-02-01"]=M.targets(s.profile);
  M.recordPlan(s,"2025-01-15");
  const restored = JSON.parse(JSON.stringify(s));
  assert.deepEqual(M.planFor(restored,"2025-01-15"),M.targets(profile));
  assert.deepEqual(M.planFor(restored,"2025-02-02"),M.targets(s.profile));
  assert.equal(restored.profile.weight,80);
});
test("app shell caches each nutrition dependency at the HTML version", () => {
  const html = read("index.html");
  const sw = read("service-worker.js");
  for (const match of html.matchAll(/(?:src|href)="(?:\.\/)?([\w.-]+\.(?:js|css)\?v=\d+)"/g)) {
    assert.ok(sw.includes('"./'+match[1]+'"'),match[1]);
  }
  assert.ok(!read("app.js").includes("mediumMealCounts"));
});

test("growth estimates use profile inputs without adult surpluses, deficits or overrides", () => {
  const p = {...profile, age:16, height:165, weight:55, activity:2};
  const round = x=>Math.round(x/50)*50;
  const expected=round(-388.19+3.68*16+12.66*165+20.46*55+20);
  assert.equal(M.growthEnergy(p),expected);
  assert.equal(M.growthEnergy({...p,gender:"Female"}),round(-189.55-22.25*16+11.74*165+18.34*55+20));
  for (const delta of [{height:180},{weight:70},{activity:0}]) {
    assert.notEqual(M.growthEnergy({...p,...delta}),expected);
  }
  for (const goal of ["gain","lose"]) {
    assert.deepEqual(M.snapshot({...p,goal,customKcal:900,surplus:500}),[expected]);
  }
  assert.equal(M.growthEnergy({...p,activity:3}),M.growthEnergy({...p,activity:4}));
  assert.equal(M.growthEnergy({...p,activity:undefined}),null);
  assert.equal(M.growthEnergy(profile),null);
});

test("a logged workout or planned rest never changes nutrition completion", () => {
  const date = "2026-03-02";
  for (const age of [16,32]) {
    const p = {...profile,age};
    const plan = M.snapshot(p);
    const base = plan.length === 1 ? [plan[0],0,0,0] : plan;
    const state = {profile:p,nutrition:M.settings()};
    M.recordPlan(state,date);
    for (const sessions of [[],[{date}]]) for (const restDays of [[],[date]]) {
      Object.assign(state,{sessions,restDays});
      assert.equal(M.dayStatus(state,date,[]),"");
      assert.notEqual(M.dayStatus(state,date,[item(base,.5)]),"complete");
      assert.equal(M.dayStatus(state,date,[item(base)]),"complete");
      if (age<18) assert.equal(M.dayStatus(state,date,[item(base,1.25)]),"complete");
    }
    state.profile={...p,activity:0};
    state.nutrition.history["2026-03-03"] = M.snapshot(state.profile);
    assert.equal(M.energyFor(state,date),plan[0]);
    assert.notEqual(M.energyFor(state,"2026-03-03"),plan[0]);
  }
});

test("all rank palettes update the wheel and both calendar keys", () => {
  const css = read("styles.css");
  const ranks = [...read("app.js").split("const RANKS = [")[1].split("];")[0].matchAll(/id: "([^"]+)"/g)];
  assert.equal(ranks.length,10);
  const palettes = new Set();
  for (const [,id] of ranks) {
    const block = css.split('html[data-rank="'+id+'"] {')[1].split("}")[0];
    const colors = ["lime","fed","rest","fat"].map(token=>{
      assert.ok(read("nutrition.js").includes("var(--"+token+")"));
      return block.split("--"+token+": #")[1].split(";")[0];
    });
    assert.equal(new Set(colors).size,4);
    palettes.add(colors.join());
  }
  assert.equal(palettes.size,ranks.length);
  for (const [key,token] of [["train","lime"],["rest","rest"],["done","fed"],["log","fed"]]) {
    assert.ok(css.split(".key-"+key+" {")[1].split("}")[0].includes("var(--"+token+")"));
  }
});

test("wheel adds meals independently and preserves energy-only history", () => {
  const date = "2026-12-25";
  const state = {profile:{...profile,age:16}, nutrition:{history:{[date]:[3000]}}};
  const entries = [
    {...item([300,30,20,10]),meal:"Breakfast"},
    {...item([450,82.5,40,5]),meal:"Lunch"}
  ];
  const w = M.wheelProgress(state,date,entries);
  assert.deepEqual(w.total,[750,112.5,60,15]);
  assert.deepEqual(w.goals,[3000,112.5,412.5,100]);
  assert.deepEqual(w.ratios,[.25,1,60/412.5,.15]);
  assert.equal(M.dayStatus(state,date,entries),"logged");
  assert.deepEqual(state.nutrition.history[date],[3000]);
  assert.deepEqual(M.wheelProgress(state,date,[]).ratios,[0,0,0,0]);
});

test("wheel uses saved adult targets and keeps actual totals beyond a full ring", () => {
  const date = "2026-12-25";
  const state = {profile,nutrition:{history:{[date]:[2400,120,300,80]}}};
  const w = M.wheelProgress(state,date,[item([1200,90,75,20],2)]);
  assert.deepEqual(w.ratios,[1,1.5,.5,.5]);
  assert.equal(w.total[1],180);
  state.nutrition.history[date]=null;
  assert.deepEqual(M.wheelProgress(state,date,[]).ratios,[null,null,null,null]);
});

test("local products and mixed meals retain source units and scaled servings",()=>{
  assert.ok(foods.length>=770);
  assert.equal(new Set(foods.map(f=>f.name.toLowerCase())).size,foods.length);
  const get=id=>foods.find(f=>f.id===id);
  const maas=get("za-maas");
  assert.equal(maas.unit,"g");
  assert.equal(M.values(maas.base,250,1)[1],8.25);
  const plate=get("meal-pap-chakalaka");
  assert.equal(plate.portions[0][1],335);
  const totals=M.values(plate.base,335,1);
  const pap=M.values(get("pap").base,200,1), relish=M.values(get("za-chakalaka").base,135,1);
  totals.forEach((v,i)=>assert.ok(Math.abs(v-pap[i]-relish[i])<.002));
  assert.equal(get("14091").unit,"ml");
  for(const f of foods){
    for(const [label,amount] of f.portions){
      assert.ok(M.values(f.base,amount,2).every(Number.isFinite),f.name+" "+label);
    }
  }
});
