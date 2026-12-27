const test = require("node:test");
const assert = require("node:assert/strict");
const read = name => require("node:fs").readFileSync(require.resolve("../"+name),"utf8");
const app = read("app.js");
const page = read("index.html");
const section = (start,end) => app.slice(app.indexOf(start),app.indexOf(end,app.indexOf(start)));

test("tutorial covers every navigation tab and uses existing controls", () => {
  const steps = Function(section("const GEMS_PER_SET", "function validRewardSet") +
    section("const TOUR_STEPS", "const tour =") + "return TOUR_STEPS")();
  const tabs = [...page.matchAll(/class="nav-link[^"]*" data-view="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(steps.length,tabs.length);
  assert.ok(steps.every(step=>step[3].length<=85));
  assert.deepEqual(new Set(steps.map(s=>s[0])),new Set(tabs));
  for (const [,selector,title,copy] of steps) {
    assert.ok(title && copy);
    for (const token of selector.split(" ")) {
      const key = token.slice(1);
      if (token.startsWith("#")) assert.ok(page.includes('id="'+key+'"'),selector);
      else assert.match(page,new RegExp('class="[^"]*\\b'+key+'\\b'),selector);
    }
  }
});

test("weight is a hint, never an implicit load or a required field for a saved routine", () => {
  const input = page.match(/<input id="exercise-weight"[^>]+>/)[0];
  assert.match(input,/placeholder="10"/);
  assert.doesNotMatch(input,/value=|required/);
  const fields = {};
  const $ = key => fields[key] ??= {classList:{toggle(){}}, value:""};
  const update = Function("$","BODYWEIGHT_EXERCISES","isTimedExercise","isCardioExercise","isCardioDistanceExercise",
    section("function updateExerciseLoadControls","function updateMaxFields")+"return updateExerciseLoadControls")($,["Push-ups"],()=>false,()=>false,()=>false);
  for (const exercise of ["Bench press","Push-ups","Cable flyes"]) {
    $("#exercise-name").value=exercise;
    $("#exercise-weight").value="23";
    update(true);
    assert.equal($("#exercise-weight").value,"");
    assert.ok(!$("#exercise-weight").required);
  }
  const parse = Function(section("function parseExerciseWeight","function exerciseError")+"return parseExerciseWeight")();
  assert.ok(Number.isNaN(parse("")));
  assert.equal(parse("0"),0);
  assert.equal(parse("10,5"),10.5);
});
