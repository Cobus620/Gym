const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const read=name=>fs.readFileSync(require.resolve("../"+name),"utf8");
const js=read("progress-card.js");
const {bests,appURL,codes}=new Function(js.slice(js.indexOf("  const appURL"),js.indexOf("  function snapshot"))+"return {bests,appURL,codes}")();

test("Card prioritises loaded bests, distinguishes estimated records and skips zeros",()=>{
  const lift={kind:"e1rm",unit:"kg",name:"Bench press",exercise:"benchPress",current:99.166};
  const pull={kind:"reps",unit:"reps",name:"Pull-ups",current:9};
  const baseline={baseline:true,exercise:"benchPress",source:"workout",reps:5};
  const squat={...lift,exercise:"squat",name:"Squat",current:120,latestPR:{source:"workout",reps:1}};
  assert.deepEqual(bests([pull,lift,squat],[baseline]),[
    {name:"Bench press",label:"EST. 1RM",value:"99.2 kg"},
    {name:"Squat",label:"1RM",value:"120 kg"},
    {name:"Pull-ups",label:"MAX REPS",value:"9 reps"}
  ]);
  assert.deepEqual(bests([{...pull,current:0}],[]),[]);
  assert.equal(bests([{...lift,latestPR:{source:"max"}}],[baseline])[0].label,"1RM");
  assert.equal(bests([pull,lift,squat,{...lift,name:"Deadlift"}],[])[2].name,"Deadlift");
});

test("Card uses a fixed public address and cached assets",()=>{
  assert.equal(appURL,"https://cobus620.github.io/Gym/");
  assert.equal(codes[appURL].length,29);
  for(const line of codes[appURL]) assert.match(line,/^[01]{29}$/);
  const shell=read("service-worker.js");
  const src=read("index.html").match(/src="([^"]*progress-card\.js\?v=\d+)"/)[1];
  for(const file of [src,...Array.from(js.matchAll(/asset\("([^"]+)"\)/g),m=>m[1])]) assert.ok(shell.includes('"'+file+'"'));
});
