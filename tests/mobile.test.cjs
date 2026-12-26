const test = require("node:test");
const assert = require("node:assert/strict");
const read = name => require("node:fs").readFileSync(require.resolve("../"+name),"utf8");
const app = read("app.js");
const page = read("index.html");

test("phone navigation reuses each desktop destination and restores Install on resize",()=>{
  const views = [...page.matchAll(/class="nav-link[^"]*" data-view="([^"]+)"/g)].map(m=>m[1]);
  const elements = {};
  const element = () => ({
    dataset:{}, addEventListener(name,handler){this[name]=handler;},
    append(child){child.parent=this;}, before(child){child.parent=this.parent;},
    querySelector(){return {cloneNode:()=>({})};}, close(){this.open=false;}
  });
  const links = views.map(view=>Object.assign(element(),{dataset:{view},textContent:view}));
  const $ = selector=>elements[selector]??=element();
  const $$ = selector=>selector===".nav-link"?links:[];
  const media = Object.assign(element(),{matches:true});
  const children = [];
  $("#phone-links").append = item=>children.push(item);
  $("#open-session").parent = $(".topbar-right");
  $('.nav-link[data-view="nutrition"]').parent = $(".side-nav");
  const visits = [];
  const setup = app.slice(app.indexOf("const phoneScreen ="),app.indexOf('for (const button of $$("[data-jump]")'));
  Function("$","$$","document","window","showView","isAuthenticated",setup)($,$$,{createElement:element},
    {matchMedia:()=>media,scrollTo(){}},view=>visits.push(view),false);
  const primary = links.filter(link=>link.dataset.phoneLabel);
  assert.deepEqual(primary.map(l=>l.dataset.view),["overview","progress","nutrition"]);
  assert.equal($("#open-session").parent,$(".side-nav"));
  assert.equal($("#install-app").parent,$("#phone-menu"));
  for(const link of [...primary,...children]) link.click();
  assert.deepEqual(visits.sort(),views.sort());
  $("#phone-shop").click();
  assert.equal(visits.at(-1),"gems");
  media.matches=false;
  media.change();
  assert.equal($("#open-session").parent,$(".topbar-right"));
  assert.equal($("#install-app").parent,$(".topbar-right"));
});

test("phone shortcuts point to existing sections",()=>{
  const jumps = [...page.matchAll(/data-jump="#([\w-]+)(?: \.([\w-]+))?"/g)];
  assert.equal(jumps.length,8);
  for (const [,id,section] of jumps) {
    assert.ok(page.includes('id="'+id+'"'),id);
    if(section) assert.ok(page.slice(page.indexOf('id="'+id+'"')).includes(section));
  }
});

test("phone week runs Monday through Sunday, including year boundaries and leap days",()=>{
  const weekFor=Function(app.slice(app.indexOf("function localDate("),app.indexOf("function formatDate("))+
    app.slice(app.indexOf("function weekFor("),app.indexOf("function selectTrainingDate("))+"return weekFor")();
  assert.deepEqual(weekFor("2027-01-01"),["2026-12-28","2027-01-03"]);
  assert.deepEqual(weekFor("2027-01-03"),["2026-12-28","2027-01-03"]);
  assert.deepEqual(weekFor("2028-02-29"),["2028-02-28","2028-03-05"]);
});
