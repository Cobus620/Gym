// Exercise the app's persistence code with isolated browser storage and a fake transaction API.
const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const {webcrypto} = require("node:crypto");
const read = f => fs.readFileSync(path.join(__dirname,"..",f),"utf8");
const app = read("app.js");
function part(a,b) {
  const start = app.indexOf(a), end = app.indexOf(b,start);
  assert.ok(start>=0 && end>start,a);
  return app.slice(start,end);
}
const persistence = [
  part("const STORAGE_KEY", "const WEIGHTED_EXERCISES"),
  part("const initialStorage", "const appScriptUrl"),
  part("function emptyState", "function openRememberedKeyDatabase"),
  part("async function restoreRememberedLogin", "function showInstallInstructions"),
  part("let shellReady =", "function registerServiceWorker"),
  part("function updateSyncStatus", "function showAuthModal"),
  part("function retryConnection", "updateSyncStatus();\n$(\"#today-label\")")
].join("\n");

function fixture() {
  const store = new Map(), users = new Map(), keys = new Map();
  const cloud = {
    uid:"one", calls:0,
    onAuthStateChanged(_,next){ next({uid:cloud.uid}); return ()=>{}; },
    doc:(_,collection,id)=>id,
    serverTimestamp:()=>0,
    getDocFromServer:id=>cloud.getDoc(id),
    getDoc:async id=>({exists:()=>users.has(id),data:()=>users.get(id)}),
    async runTransaction(_,action) {
      if (cloud.fail) throw new Error("Network unavailable");
      await action({get:cloud.getDoc,set:(id,value)=>users.set(id,value)});
      if (cloud.dropAck) throw new Error("Acknowledgement lost");
      if (cloud.pause) await cloud.pause;
    }
  };
  function boot(online) {
    const timers = new Map(), events = {}, status = {};
    const context = vm.createContext({
      navigator:{onLine:online}, console:{warn(){},error(){}}, TextEncoder,TextDecoder,atob,btoa,
      window:{crypto:webcrypto,addEventListener:(k,f)=>events[k]=f,alert:assert.fail,confirm:()=>true},
      document:{addEventListener:(k,f)=>events[k]=f},
      localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
      setTimeout:(fn,delay)=>{timers.set(fn,delay);return fn;},clearTimeout:fn=>timers.delete(fn),
      cloudClient:async()=>{cloud.calls++;return cloud;}, loadRememberedKey:async id=>keys.get(id),
      NutritionModel:{settings:()=>({})}, $:id=>id==="#sync-status"?status:{},
      earnedAvatarRank:()=>0, awardBadges:()=>[], render:()=>{}, keys
    });
    const run = code=>vm.runInContext(code,context);
    run(persistence+'\nfunction hydrateState(data){Object.assign(state,data)}; authMode="login";');
    return {run,events,status,async flush(){
      const next=run("syncPendingVault");
      assert.ok(timers.has(next),"automatic retry scheduled");
      timers.delete(next);
      await next();
    }};
  }
  async function start() {
    const {run}=boot(true);
    await run('state.profile={name:"Fixture"};createVault("fixture-password","one")');
    run('keys.set("one",sessionKey);localStorage.setItem(REMEMBERED_ACCOUNT_KEY,"one")');
  }
  return {boot,start,store,users,cloud};
}

test("cold offline reopen, encrypted edits, retry after failed reconnect and fresh login",async()=>{
  const f=fixture();
  await f.start();
  let page=f.boot(false);
  const calls=f.cloud.calls;
  await page.run("restoreRememberedLogin()");
  await page.run('state.sessions.push({id:"fixture-workout"});saveState()');
  await page.run('state.nutritionEntries.push({id:"fixture-meal"});saveState()');
  assert.match(page.status.textContent,/Offline/);
  assert.equal(f.users.get("one").revision,1);
  assert.ok(![...f.store.values()].join("").includes("fixture-meal"));
  page=f.boot(false);
  await page.run("restoreRememberedLogin()");
  assert.equal(page.run("state.sessions[0].id"),"fixture-workout");
  assert.equal(page.run("state.nutritionEntries[0].id"),"fixture-meal");
  assert.equal(f.cloud.calls,calls);
  f.cloud.fail=true;
  page.run("navigator.onLine=true");
  page.events.online();
  await page.flush();
  assert.ok(page.run('pendingFor("one")'));
  f.cloud.fail=false;
  await page.flush();
  assert.equal(f.users.get("one").revision,2);
  assert.equal(page.run('pendingFor("one")'),null);
  page=f.boot(true);
  await page.run("restoreRememberedLogin()");
  assert.equal(page.run("state.sessions.length+state.nutritionEntries.length"),2);
});

test("edits in flight survive the first upload, and retries are idempotent",async()=>{
  const f=fixture();await f.start();
  const page=f.boot(true);
  await page.run("restoreRememberedLogin()");
  await page.run('state.sessions.push({id:"a"});saveState()');
  let finish;
  f.cloud.pause=new Promise(resolve=>finish=resolve);
  const upload=page.flush();
  await new Promise(resolve=>setImmediate(resolve));
  await page.run('state.sessions.push({id:"b"});saveState()');
  finish();await upload;
  assert.equal(page.run('pendingFor("one").revision'),2);
  f.cloud.dropAck=true;
  await page.flush();
  f.cloud.dropAck=false;
  await page.flush();
  assert.equal(f.users.get("one").revision,3);
  assert.equal(page.run('pendingFor("one")'),null);
  const reopened=f.boot(false);
  await reopened.run("restoreRememberedLogin()");
  assert.equal(reopened.run('state.sessions.length'),2);
});

test("an unrelated login and a newer cloud revision cannot consume the offline queue",async()=>{
  const f=fixture();await f.start();
  const page=f.boot(false);
  await page.run("restoreRememberedLogin()");
  await page.run('state.sessions.push({id:"a"});saveState()');
  f.cloud.uid="other";
  page.run("navigator.onLine=true");
  page.events.online();
  await page.flush();
  assert.equal(f.users.size,1);
  assert.ok(page.run('pendingFor("one")'));
  f.cloud.uid="one";
  f.users.get("one").revision++;
  page.events.online();
  await page.flush();
  assert.ok(page.run('pendingFor("one")'));
  assert.match(page.status.textContent,/paused/);
});

test("service worker serves navigation and all local dependencies offline without caching account traffic",async()=>{
  let activations=0;
  const handlers={}, files=new Map(), scope="https://example.invalid/Gym/";
  const cache={addAll:async list=>list.forEach(p=>{assert.equal(p.cache,"reload");files.set(p.url,p.url.replace(scope,"./"))}),
    match:async req=>files.get(new URL(req.url||req,scope).href)};
  vm.runInNewContext(read("service-worker.js"),{
    self:{registration:{scope},location:new URL(scope),addEventListener:(name,f)=>handlers[name]=f,skipWaiting(){activations++;}},
    caches:{open:async()=>cache},URL,Request,fetch:()=>assert.fail("unexpected network request")
  });
  let response;
  handlers.install({waitUntil:p=>response=p});await response;
  assert.equal(activations,0);
  handlers.message({data:{type:"UNRELATED"}});
  assert.equal(activations,0);
  handlers.message({data:{type:"APPLY_UPDATE"},waitUntil:p=>response=p});
  assert.equal(activations,1);
  async function request(url,mode) {
    response=null;
    handlers.fetch({request:{url,method:"GET",mode},respondWith:p=>response=p});
    return response;
  }
  assert.equal(await request(scope+"?installed","navigate"),"./index.html");
  for (const url of files.keys()) assert.ok(await request(url,"cors"));
  assert.equal(await request("https://firestore.googleapis.com/test","cors"),null);
  assert.equal(await request(scope+"private-data","cors"),null);
});

test("recovery code preserves later changes, rotates the vault and leaves the new session key non-extractable", async()=>{
  const f=fixture();
  await f.start();
  const page=f.boot(true);
  await page.run("restoreRememberedLogin()");
  await assert.rejects(page.run('createRecoveryCode("incorrect")'),/Check the password/);
  const code=await page.run('createRecoveryCode("fixture-password")');
  assert.match(code,/^RISE-[\w-]{43}$/);
  await page.flush();
  await page.run('state.sessions.push({id:"new-workout"});saveState()');
  await page.flush();
  assert.ok(!JSON.stringify(f.users.get("one")).includes(code));
  const fresh=f.boot(true);
  await fresh.run('var saved;loadForLogin("one").then(s=>saved=s)');
  const previous=f.users.get("one");
  await assert.rejects(fresh.run('recoverHistory("one",saved,"after-reset","RISE-'+'a'.repeat(43)+'")'),/could not unlock/);
  assert.equal(previous,f.users.get("one"));
  const result=await fresh.run('recoverHistory("one",saved,"after-reset",'+JSON.stringify(code)+')');
  assert.equal(result.key.extractable,false);
  assert.equal(result.account.sessions[0].id,"new-workout");
  assert.equal(f.users.get("one").vault.recovery,undefined);
  assert.equal(f.users.get("one").revision,previous.revision+1);
  await assert.rejects(fresh.run('unlockVault("fixture-password",saved.vault)'));
  assert.equal((await fresh.run('unlockVault("after-reset",saved.vault)')).account.profile.name,"Fixture");
});

test("remembered device and previous password recovery respect concurrent revisions",async()=>{
  const f=fixture();
  await f.start();
  const page=f.boot(true);
  await page.run('var saved;loadForLogin("one").then(s=>saved=s)');
  await assert.rejects(page.run('recoverHistory("one",saved,"new-password","",null)'),/No backup code/);
  f.users.get("one").revision++;
  await assert.rejects(page.run('recoverHistory("one",saved,"new-password","",keys.get("one"))'),{code:"revision-conflict"});
  await page.run('loadForLogin("one").then(s=>saved=s)');
  await page.run('recoverHistory("one",saved,"new-password","",keys.get("one"))');
  const result=await page.run('recoverHistory("one",saved,"another-password","new-password",null)');
  assert.equal(result.account.profile.name,"Fixture");
});

test("app updates wait for consent, block while saving and reload only on activation",()=>{
  const target=()=>({addEventListener(type,fn){this[type]=fn}});
  const button={...target(),hidden:true}, workers={...target(),controller:{}};
  let request, reloads=0;
  const registration={...target(),waiting:null,installing:null};
  const context={recoverySession:null,writingVault:true,uploading:false,pendingFor:()=>null,activeAccountId:"one",
    registration,workers,window:{...target(),alert(){},confirm:()=>true},document:target(),
    location:{reload(){reloads++}},$$:()=>[button],$:()=>({}),setInterval(){},setTimeout(){},clearTimeout(){}};
  vm.runInNewContext(part("function watchUpdates","function registerServiceWorker")+"watchUpdates(registration,workers)",context);
  assert.equal(button.hidden,true);
  const worker={...target(),state:"installing",postMessage(msg){request=msg.type}};
  registration.installing=worker;
  registration.updatefound();
  assert.equal(button.hidden,true);
  worker.state="installed";
  worker.statechange();
  assert.equal(button.hidden,false);
  button.click();
  assert.equal(request,undefined);
  context.writingVault=false;
  button.click();
  assert.equal(request,"APPLY_UPDATE");
  assert.equal(reloads,0);
  workers.controllerchange();
  assert.equal(reloads,1);
});

test("a reset interrupted before profile completion can reopen without a backup code",async()=>{
  const f=fixture();
  await f.start();
  const page=f.boot(true);
  await page.run("restoreRememberedLogin()");
  await page.run("Object.assign(state,emptyState());saveState()");
  await page.flush();
  const login=f.boot(true);
  const saved=await login.run('loadForLogin("one").then(s=>unlockVault("fixture-password",s.vault))');
  assert.equal(saved.account.profile,null);
  await login.run("restoreRememberedLogin()");
  assert.equal(login.run("isAuthenticated && !state.profile"),true);
  await assert.rejects(login.run('unlockVault("wrong",vaultRecord)'),{code:"history-locked"});
  await assert.rejects(login.run('unlockVault("fixture-password",{...vaultRecord,iv:"Zg=="})'),/incomplete/);
});
