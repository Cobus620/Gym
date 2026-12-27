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
  const fields = {1:[{value:" ",hasAttribute:()=>true,closest:()=>null,focus(){}}], 2:[{checkValidity:()=>false,closest:()=>null,focus(){}}]};
  const ctx = vm.createContext({
    setupPage:1,setupPages:Array(8),$:()=>({checked:true}),$$:selector=>fields[selector.match(/\d/)[0]] || [],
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
  for(let i=3;i<=8;i++){
    assert.equal(advance(),false);
    assert.equal(ctx.setupPage,i);
  }
  assert.equal(advance(),true);
  fields[1][0].value="";
  assert.equal(advance(),false);
  assert.equal(ctx.setupPage,1);
});

test("login shows both credentials and keeps migration separate", () => {
  const fields = {};
  const $ = id => fields[id] ??= {reset(){},showModal(){}};
  const source = app.slice(app.indexOf("function showAuthModal"),app.indexOf("function getSessionsOn"));
  const show = vm.runInNewContext(source+";showAuthModal",{$,migrationData:{}});
  show("login");
  assert.equal($("#auth-submit-label").textContent,"Log in");
  assert.equal($("#auth-confirm-field").hidden,true);
  assert.equal($("#forgot-password").hidden,false);
  assert.equal($("#unlock-options").hidden,true);
  const html = fs.readFileSync(require.resolve("../index.html"),"utf8");
  for (const field of ["email","password"]) {
    const label = html.match(new RegExp('<label [^>]*for="auth-'+field+'"[^>]*>.*?</label>'))[0];
    assert.doesNotMatch(label,/hidden|disabled/);
  }
  show("migrate");
  assert.equal($("#auth-confirm-field").hidden,false);
  assert.equal($("#forgot-password").hidden,true);
});

test("reset accepts Firebase password codes and links only for the reset action", () => {
  const source = app.slice(app.indexOf("function resetActionCode"),app.indexOf("let verifiedReset"));
  const parse = vm.runInNewContext(source+"resetActionCode",{URL});
  assert.equal(parse("  Sample_123-AB "),"Sample_123-AB");
  assert.equal(parse("https://example.invalid/__/auth/action?mode=resetPassword&oobCode=Sample_123-AB&lang=en"),"Sample_123-AB");
  for (const text of ["","https://example.invalid/?mode=verifyEmail&oobCode=test","http://example.invalid/?mode=resetPassword&oobCode=x","https://example.invalid/?mode=resetPassword","not a code"]) {
    assert.equal(parse(text),"");
  }
});

test("Get started opens signup and can return to an existing draft", () => {
  const events = {};
  let starts = 0;
  const profileModal = {open:false};
  const $ = id => ({
    addEventListener(type,fn){events[id+type]=fn;},
    close(){}, closest:()=>null,focus(){},
    click(){assert.equal(id,"#auth-create-account");starts++; profileModal.open=true;}
  });
  vm.runInNewContext(app.slice(app.indexOf("const welcomeScreen ="),app.indexOf('$("#setup-complete").addEventListener')),{$,profileModal});
  events["#get-startedclick"]();
  events["#get-startedclick"]();
  assert.equal(starts,1);
});

test("a signup retry verifies the password before encrypting a new profile", async () => {
  const source = app.slice(app.indexOf("async function registrationUser"),app.indexOf("async function createVault"));
  const register = vm.runInNewContext(source+"registrationUser");
  const email = "tester@example.invalid";
  const user = {email};
  const cloud = {auth:{currentUser:user},signInWithEmailAndPassword:async (_,address,password)=>{
    assert.equal(address,email);
    if(password!=="test-secret") throw new Error("invalid credential");
    return {user};
  }};
  await assert.rejects(register(cloud,email,"wrong"),/invalid credential/);
  assert.equal(await register(cloud,email,"test-secret"),user);
});

test("signup skips all strength pages by default even after going back",()=>{
  const source=app.slice(app.indexOf("function advanceSetup()"),app.indexOf('$("#setup-back").addEventListener'));
  const ctx=vm.createContext({
    setupPage:2,setupPages:Array(8),$:()=>({checked:false}),
    $$:selector=>{assert.doesNotMatch(selector,/setup="[345]"/);return [];},
    showSetupPage(page){ctx.setupPage=page;}
  });
  assert.equal(vm.runInContext(source+"advanceSetup()",ctx),false);
  assert.equal(ctx.setupPage,6);
  assert.equal(vm.runInContext("advanceSetup()",ctx),false);
  assert.equal(ctx.setupPage,7);
  assert.equal(vm.runInContext("advanceSetup()",ctx),false);
  assert.equal(ctx.setupPage,8);
  assert.equal(vm.runInContext("advanceSetup()",ctx),true);
});

test("policy acceptance is unchecked by default and required again on final submit",()=>{
  const html=fs.readFileSync(require.resolve("../index.html"),"utf8");
  const policies=html.match(/<section id="setup-policies"[^]*?<\/section>/)[0];
  assert.match(policies,/href="\.\/terms.html"/);
  assert.match(policies,/href="\.\/privacy.html"/);
  const input=policies.match(/<input[^>]*id="accept-policies"[^>]*>/)[0];
  assert.match(input,/required/);
  assert.doesNotMatch(input,/checked/);
  const box={id:"accept-policies",type:"checkbox",checked:false,value:"on",hasAttribute:()=>true,closest:()=>null,focus(){}};
  const ctx=vm.createContext({setupPage:7,setupPages:Array(8),$:()=>({checked:false}),
    $$:s=>s.includes('data-setup="7"')?[box]:[],showSetupPage(page){ctx.setupPage=page;}});
  const source=app.slice(app.indexOf("function advanceSetup()"),app.indexOf('$("#setup-back").addEventListener'));
  vm.runInContext(source,ctx);
  assert.equal(ctx.advanceSetup(),false);
  assert.equal(ctx.setupPage,7);
  box.checked=true;
  assert.equal(ctx.advanceSetup(),false);
  assert.equal(ctx.setupPage,8);
  assert.equal(ctx.advanceSetup(),true);
  box.checked=false;
  assert.equal(ctx.advanceSetup(),false);
  assert.equal(ctx.setupPage,7);
});
