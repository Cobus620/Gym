const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const app = fs.readFileSync(require.resolve("../app.js"), "utf8");

test("only a fresh online device starts on the welcome screen", () => {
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

test("login asks for email before password and keeps recovery and migration available", () => {
  const fields = {};
  const $ = id => fields[id] ??= {dataset:{}, closest(){return this;}};
  const source = app.slice(app.indexOf("function showLoginStep"),app.indexOf("function showAuthModal"));
  const show = vm.runInNewContext(source+"showLoginStep",{$,migrationData:{}});
  $("#auth-email").value = "test@example.invalid";
  show("email");
  assert.equal($("#auth-password").disabled,true);
  assert.equal($("#auth-migrate-account").hidden,false);
  show("password");
  assert.equal($("#auth-password").required,true);
  assert.equal($("#auth-password").disabled,false);
  assert.equal($("#auth-email").hidden,true);
  assert.equal($("#auth-description").textContent,$("#auth-email").value);
  for(const step of ["recovery","migration"]){
    show(step);
    assert.equal($("#auth-email").hidden,false);
    assert.equal($("#auth-password").hidden,false);
    assert.equal($("#auth-password").required,true);
  }
});

test("Get started opens signup and can return to an existing draft", () => {
  const events = {};
  let starts = 0;
  const profileModal = {open:false};
  const $ = id => ({
    addEventListener(type,fn){events[id+type]=fn;},
    close(){}, focus(){},
    click(){assert.equal(id,"#auth-create-account");starts++; profileModal.open=true;}
  });
  vm.runInNewContext(app.slice(app.indexOf("const welcomeScreen ="),app.indexOf('$("#setup-complete").addEventListener')),{$,profileModal});
  events["#get-startedclick"]();
  events["#get-startedclick"]();
  assert.equal(starts,1);
});
