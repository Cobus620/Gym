const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const app = fs.readFileSync(require.resolve("../app.js"), "utf8");

test("only a fresh online device goes directly to signup", () => {
  const source = app.slice(app.indexOf("const firstVisit ="),app.indexOf("if (firstVisit)"));
  function fresh(accounts=[], migrationData=null, remembered=null, onLine=true) {
    return vm.runInNewContext(source+"firstVisit", {
      accounts,migrationData,localStorage:{getItem:()=>remembered},REMEMBERED_ACCOUNT_KEY:"key",navigator:{onLine}
    });
  }
  assert.equal(fresh(),true);
  assert.equal(fresh([{}]),false);
  assert.equal(fresh([],{}),false);
  assert.equal(fresh([],null,"stored"),false);
  assert.equal(fresh([],null,null,false),false);
});

test("signup blocks invalid pages and rechecks previous steps before saving", () => {
  const source = app.slice(app.indexOf("function advanceSetup()"), app.indexOf('$("#setup-back").addEventListener'));
  const fields = {1:[{value:" ",hasAttribute:()=>true,focus(){}}], 2:[{checkValidity:()=>false,focus(){}}]};
  const ctx = vm.createContext({
    setupPage:1,setupPages:Array(6),$:()=>({}),$$:selector=>fields[selector.match(/\d/)[0]] || [],
    showSetupPage(page){ctx.setupPage=page;}
  });
  const advance = () => vm.runInContext(source+"advanceSetup()",ctx);
  assert.equal(advance(),false);
  assert.equal(ctx.setupPage,1);
  fields[1][0].value="Alex";
  assert.equal(advance(),false);
  assert.equal(ctx.setupPage,2);
  assert.equal(advance(),false);
  assert.equal(ctx.setupPage,2);
  fields[2]=[];
  for(let i=3;i<=6;i++){
    assert.equal(advance(),false);
    assert.equal(ctx.setupPage,i);
  }
  assert.equal(advance(),true);
  fields[1][0].value="";
  assert.equal(advance(),false);
  assert.equal(ctx.setupPage,1);
});
