import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {initializeAuth} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import {firebaseConfig,inMemoryPersistence,signInWithEmailAndPassword,signOut,
  getDocsFromServer,collection,doc,runTransaction,serverTimestamp} from "../firebase-client.js?v=10";

// Isolate administrator credentials from the remembered workout account.
const app = initializeApp(firebaseConfig,"ascnd-admin");
const auth = initializeAuth(app,{persistence:inMemoryPersistence});
const db = getFirestore(app);
const $ = id => document.getElementById(id);
const status = message => $("status").textContent = message;
function add(parent,tag,text="") {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}
let members = [], selected, pageSize = 40, epoch = 0;
function render() {
  const active = days => members.filter(m => m.time >= Date.now()-days*86400000).length;
  $("stats").replaceChildren();
  for(const [name,count] of [["Accounts",members.length],["Active · 24h",active(1)],
      ["Active · 7 days",active(7)],["Banned",members.filter(m=>m.ban).length]]) {
    const tile = add($("stats"),"article");
    add(tile,"small",name);
    add(tile,"b",count.toLocaleString());
  }
  const term = $("search").value.trim().toLowerCase(), filter = $("filter").value;
  const results = members.filter(m => (filter==="all" || filter===(m.ban?"blocked":"open"))
    && (m.email+" "+m.id).toLowerCase().includes(term));
  $("rows").replaceChildren();
  if(!results.length) add($("rows"),"p",members.length?"No matching accounts.":"No accounts have checked in yet.");
  for(const m of results.slice(0,pageSize)) {
    const row = add($("rows"),"div");
    row.className = "row";
    const info = add(row,"div");
    add(info,"b",m.email);
    add(info,"small",m.id+(m.verified?"":" · Email unverified"));
    add(info,"small",m.time?"Last active "+new Date(m.time).toLocaleString():"No activity recorded");
    add(row,"span",m.ban?"Banned":"Allowed").className = m.ban?"blocked":"";
    if(m.id!==auth.currentUser.uid) add(row,"button",m.ban?"Review ban":"Ban account").onclick=()=>openEditor(m);
    else add(row,"small","Your account");
  }
  $("more").hidden = results.length<=pageSize;
}
function openEditor(m) {
  selected=m;
  $("heading").textContent=m.ban?"Review ban":"Ban account?";
  $("who").textContent=m.email;
  $("uid").textContent=m.id;
  $("reason").value=m.ban?.reason||"";
  $("reason").readOnly=!!m.ban;
  $("warning").textContent=m.ban?"Restoring access removes this message and allows sign-in again.":
    "This blocks cloud access immediately. Offline devices receive the message when they reconnect.";
  $("save").textContent=m.ban?"Restore access":"Confirm ban";
  $("error").textContent="";
  $("editor").showModal();
}
$("form").onsubmit=async event=>{
  event.preventDefault();
  const m=selected, reason=$("reason").value.trim(), by=auth.currentUser.uid;
  if(!m.ban && !reason) { $("error").textContent="Enter a reason."; return; }
  $("save").disabled=$("cancel").disabled=true;
  try {
    const ref=doc(db,"bans",m.id);
    await runTransaction(db,async tx=>{
      const member=await tx.get(doc(db,"directory",m.id)), current=await tx.get(ref);
      if(member.data()?.email!==m.email || current.exists()!==!!m.ban ||
          (m.ban && !m.ban.at.isEqual(current.data().at))) throw Error("stale");
      if(m.ban) tx.delete(ref);
      else tx.set(ref,{reason,at:serverTimestamp(),by});
    });
    $("editor").close();
    await refresh(m.ban?"Access restored.":"Account banned.");
  } catch(e) {
    $("error").textContent=e.message==="stale"?"Account changed. Cancel and refresh.":"Change unconfirmed. Check your connection and refresh.";
  } finally { $("save").disabled=$("cancel").disabled=false; }
};
$("editor").oncancel=e=>{if($("save").disabled)e.preventDefault()};
$("editor").onclose=()=>{selected=null; $("reason").value=$("uid").textContent=$("who").textContent=""};
$("cancel").onclick=()=>$("editor").close();
async function clear() {
  epoch++;
  members=[];
  $("rows").replaceChildren();
  $("stats").replaceChildren();
  $("search").value="";
  $("filter").value="all";
  $("panel").hidden=$("logout").hidden=true;
  $("gate").hidden=false;
  await signOut(auth);
}
async function refresh(note="") {
  const token=++epoch;
  status("Loading accounts…");
  $("refresh").disabled=true;
  try {
    const [users,bans]=await Promise.all(["directory","bans"].map(name=>getDocsFromServer(collection(db,name))));
    if(token!==epoch)return;
    const blocked=new Map(bans.docs.map(d=>[d.id,d.data()]));
    members=users.docs.map(d=>({id:d.id,email:d.data().email,verified:d.data().verified,
      time:d.data().seen?.toMillis()||0,ban:blocked.get(d.id)})).sort((a,b)=>b.time-a.time);
    $("gate").hidden=true;
    $("panel").hidden=$("logout").hidden=false;
    render();
    status(note+" Updated "+new Date().toLocaleTimeString());
  } catch(e) {
    if(token!==epoch)return;
    await clear();
    status(note+(e.code==="permission-denied"?" Owner access required.":" Unable to refresh. Connect and sign in again."));
  } finally { $("refresh").disabled=false; }
}
$("signin").onsubmit=async event=>{
  event.preventDefault();
  if($("login").disabled)return;
  $("login").disabled=true;
  status("Signing in…");
  try {
    const {user}=await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);
    if(!user.emailVerified){
      await clear();
      status("Verify your email in ASCND before signing in.");
      return;
    }
    $("email").value="";
    await refresh();
  } catch(e) {
    status(e.code==="auth/too-many-requests"?"Too many attempts. Try again later.":
      e.code==="auth/network-request-failed"?"Connection lost. Try again.":"Sign-in failed. Check your ASCND email and password.");
  } finally {
    $("password").value="";
    $("login").disabled=false;
  }
};
$("logout").onclick=async()=>{await clear();status("Signed out.")};
$("refresh").onclick=()=>refresh();
$("search").oninput=$("filter").onchange=()=>{pageSize=40;render()};
$("more").onclick=()=>{pageSize+=40;render()};
window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();
  $("install").hidden=false;
  $("install").onclick=()=>{e.prompt();$("install").hidden=true};
});
$("login").disabled=false;
status("Only the designated owner can view members.");
