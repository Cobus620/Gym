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
      window:{crypto:webcrypto,addEventListener:(k,f)=>events[k]=f,alert:assert.fail},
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
  const handlers={}, files=new Map(), scope="https://example.invalid/Gym/";
  const cache={addAll:async list=>list.forEach(p=>{assert.equal(p.cache,"reload");files.set(p.url,p.url.replace(scope,"./"))}),
    match:async req=>files.get(new URL(req.url||req,scope).href)};
  vm.runInNewContext(read("service-worker.js"),{
    self:{registration:{scope},location:new URL(scope),addEventListener:(name,f)=>handlers[name]=f,skipWaiting(){}},
    caches:{open:async()=>cache},URL,Request,fetch:()=>assert.fail("unexpected network request")
  });
  let response;
  handlers.install({waitUntil:p=>response=p});await response;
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
