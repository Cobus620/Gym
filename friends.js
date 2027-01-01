// Opt-in social data lives outside the encrypted training vault. No presence tracking.
const Friends = (() => {
  let epoch = 0, stopChat, stopLink, active = false;
  const node = id => document.getElementById(id);
  const note = text => { node("social-note").textContent = text; };
  const setup = "Friends could not load. Refresh or sign back in to retry.";
  const offline = "Connect to the internet to use Friends.";
  function hideDetail() {
    stopChat?.(); stopLink?.();
    stopChat = stopLink = null;
    node("friend-detail").replaceChildren();
    node("friend-detail").hidden = true;
  }
  function close() {
    epoch++;
    active = false;
    hideDetail();
    for (const id of ["search-results","friend-list","social-note"]) node(id).replaceChildren();
    for (const id of ["card-form","member-search"]) node(id).reset();
    node("hide-card").hidden = true;
  }
  function summary() {
    const now = new Date(), today = localDate(now);
    now.setDate(now.getDate()-364);
    const first = localDate(now), days = {};
    const record = (d,value) => {
      if (/^\d{4}-\d\d-\d\d$/.test(d) && d >= first && d <= today) days[d]=value;
    };
    for (const d of state.restDays) record(d,"rest");
    for (const s of state.sessions) record(s.date,"trained");
    return days;
  }
  function profileFields() {
    return {rank:getProgress().rankIndex,avatar:equippedAvatar(state.profile).id};
  }
  async function client() {
    const uid = activeAccountId;
    if (!uid || !isAuthenticated || !navigator.onLine) throw Error(offline);
    const api = await cloudClient();
    if ((await getCurrentFirebaseUser(api))?.uid !== uid || uid !== activeAccountId) throw Error("Sign in again to use Friends.");
    return api;
  }
  async function links(c,uid) {
    const fetchSide = field => c.getDocsFromServer(c.query(c.collection(c.db,"links"),c.where(field,"==",uid)));
    return (await Promise.all([fetchSide("a"),fetchSide("b")])).flatMap(s=>s.docs);
  }
  // Only refresh an existing public card and already granted shares.
  async function sync() {
    const uid = activeAccountId;
    try {
      const c = await client();
      const ref = c.doc(c.db,"cards",uid);
      const [card,list] = await Promise.all([c.getDocFromServer(ref),links(c,uid)]);
      if (uid!==activeAccountId || !state.profile?.community) return;
      const fields=profileFields(), days=summary();
      if (card.exists() && (card.data().rank!==fields.rank || card.data().avatar!==fields.avatar))
        await c.updateDoc(ref,fields);
      for (const doc of list) {
        const d=doc.data(), side=d.a===uid?"a":"b";
        if (uid!==activeAccountId) return;
        if (d.status==="friends" && d[side+"Share"]==="granted" &&
            JSON.stringify(d[side+"Days"])!==JSON.stringify(days)) {
          await c.updateDoc(doc.ref,{[side+"Days"]:days});
        }
      }
    } catch {
      if (active && uid===activeAccountId) note("Could not update shared details. Refresh to retry.");
    }
  }
  async function disconnect() {
    try {
      const uid=activeAccountId, c=await client();
      await c.deleteDoc(c.doc(c.db,"cards",uid));
      for (const row of await links(c,uid)) {
        const d=row.data();
        if (d.status!=="blocked" || d.sender===uid) await c.deleteDoc(row.ref);
      }
      close();
      return true;
    } catch { window.alert("Connect and retry to remove shared data before continuing."); return false; }
  }
  function person(card,id) {
    const wrap=document.createElement("div");
    wrap.className="member-row";
    const rank=RANKS[card?.rank]?.name || "";
    wrap.innerHTML=`<div class="member-info">${card ? avatarPortrait(getAvatar(card.avatar)) : ""}
      <div><strong>${escapeHtml(card?.name || "Unlisted member")}</strong>
      <small>${escapeHtml(rank)} · #${escapeHtml(id.slice(-6))}</small></div></div>`;
    return wrap;
  }
  function calendar(container,days) {
    let month = new Date();
    month.setDate(1);
    function draw() {
      const title=month.toLocaleDateString(undefined,{month:"long",year:"numeric"});
      const start=new Date(month);
      start.setDate(1-(start.getDay()+6)%7);
      container.innerHTML=`<div class="calendar-controls"><button class="icon-button" aria-label="Previous month">‹</button>
        <strong>${title}</strong><button class="icon-button" aria-label="Next month">›</button></div>
        <div class="calendar-weekdays">${["M","T","W","T","F","S","S"].map(x=>"<span>"+x+"</span>").join("")}</div>
        <div class="calendar-days"></div><p>Training and rest days only · Last 365 days</p>
        <div class="day-key"><span><i class="key-train"></i>Trained</span><span><i class="key-rest"></i>Rest</span></div>`;
      for(let i=0;i<42;i++) {
        const day=document.createElement("span"), value=days[localDate(start)];
        day.className="calendar-day"+(start.getMonth()!==month.getMonth()?" outside":"")+
          (value==="trained"?" has-session":value==="rest"?" has-rest":"");
        day.textContent=start.getDate();
        day.title=formatDate(localDate(start))+" · "+(value==="trained"?"Training":value==="rest"?"Rest":"—");
        container.querySelector(".calendar-days").appendChild(day);
        start.setDate(start.getDate()+1);
      }
      container.querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{month.setMonth(month.getMonth()+(i?1:-1));draw();});
    }
    draw();
  }

  async function open() {
    close();
    active=true;
    const token=epoch, uid=activeAccountId;
    const valid=()=>active && epoch===token && uid===activeAccountId && isAuthenticated;
    const forms=["card-form","member-search"].map(node);
    const list=node("friend-list"), results=node("search-results"), detail=node("friend-detail");
    const refresh=node("social-refresh");
    refresh.onclick=open;
    forms.forEach(f=>f.hidden=true);
    list.textContent="";
    note("Loading friends…");
    let c,card,rows;
    function failed(e) {
      if (!valid()) return;
      note(!navigator.onLine ? offline : e.code==="permission-denied"
        ? "Access denied. Refresh to check your permissions." : e.message || "Unable to connect. Try again.");
    }
    try {
      c=await client();
      if (!valid()) return;
      card=await c.getDocFromServer(c.doc(c.db,"cards",uid));
      if (!valid()) return;
      rows=await links(c,uid);
      if (!valid()) return;
    } catch(e) {
      if(valid() && e.code==="permission-denied") note(setup);
      else failed(e);
      return;
    }
    const directory=c.collection(c.db,"cards");
    const byId=new Map(rows.map(row=>[row.id,row]));
    const visible=card.exists();
    forms.forEach(f=>f.hidden=false);
    forms[0].querySelector("input").value=card.data()?.name || "";
    forms[0].querySelector("button").textContent=visible?"Update profile":"Publish profile";
    node("hide-card").hidden=!visible;
    note(visible?"Profile listed · Only friends can message you.":"Publish a nickname to receive and send friend requests.");
    if (visible) sync();
    let busy=false;
    async function act(fn, reload=true) {
      if (!valid() || busy) return;
      if (!navigator.onLine) return note(offline);
      busy=true;
      try { await fn(); if(valid() && reload) await open(); }
      catch(e) {failed(e);}
      finally {busy=false;}
    }
    function action(parent,text,fn,reload=true) {
      const button=document.createElement("button");
      button.type="button"; button.className="button button-secondary"; button.textContent=text;
      button.onclick=()=>act(fn,reload);
      parent.appendChild(button);
    }
    forms[0].onsubmit=e=>{
      e.preventDefault();
      const name=forms[0].querySelector("input").value.trim();
      if (!name) return note("Enter a nickname.");
      act(async()=>{
        if (!state.profile.community) {
          if (writingVault) throw Error("Finish saving and try again.");
          state.profile.community=true;
          try { await saveState(); } catch(error) {delete state.profile.community; throw error;}
        }
        if (valid()) await c.setDoc(card.ref,{name,key:name.toLowerCase(),...profileFields()});
      });
    };
    node("hide-card").onclick=()=>{
      if(confirm("Leave member search? Existing friendships and calendar permissions will remain until removed.")) act(()=>c.deleteDoc(card.ref));
    };
    forms[1].onsubmit=e=>{
      e.preventDefault();
      const key=forms[1].querySelector("input").value.trim().toLowerCase();
      if(!key) return;
      act(async()=>{
        const found=await c.getDocs(c.query(directory,c.where("key",">=",key),c.where("key","<",key+"\uf8ff"),c.orderBy("key"),c.limit(20)));
        if (!valid()) return;
        results.replaceChildren();
        const score=rankSearch(key);
        for(const item of [...found.docs].sort((a,b)=>score(a.data().name)-score(b.data().name) || a.data().name.length-b.data().name.length)) {
          if(item.id===uid) continue;
          const [a,b]=[uid,item.id].sort(), pair=a+"."+b;
          const link=byId.get(pair)?.data();
          if(link?.status==="blocked") continue;
          const row=person(item.data(),item.id);
          if(link) row.append(link.status==="friends"?"Friends":"Request pending");
          else if(visible) action(row,"Add friend",()=>c.setDoc(c.doc(c.db,"links",pair),{
            a,b,sender:uid,status:"pending",room:c.serverTimestamp(),aShare:"off",bShare:"off",aDays:{},bDays:{}
          }));
          results.appendChild(row);
        }
        if (!results.children.length) results.textContent="No matches. Try the start of a listed nickname.";
      },false);
    };
    function inspect(row,personCard,id,mode) {
      hideDetail();
      detail.hidden=false;
      const info=person(personCard,id);
      action(info,"← Friends",()=>{ hideDetail(); window.scrollTo({top:0}); },false);
      detail.appendChild(info);
      const body=document.createElement("div");
      detail.appendChild(body);
      detail.scrollIntoView({block:"nearest"});
      const side=row.data().a===uid?"b":"a";
      const end=()=>{if(valid()){hideDetail();note("Access changed. Refresh your friends.");}};
      stopLink=c.onSnapshot(row.ref,{includeMetadataChanges:true},s=>{
        if (!valid() || !body.isConnected || s.metadata.fromCache) return;
        const d=s.data();
        if(d?.status!=="friends" || d.room.toMillis()!==row.data().room.toMillis()) return end();
        if(mode==="calendar") {
          if (d[side+"Share"]!=="granted") return end();
          calendar(body,d[side+"Days"]);
        } else if(!stopChat) {
          const channel=c.collection(row.ref,"rooms",String(Math.floor(d.room.toMillis())),"messages");
          body.innerHTML='<p>Friends-only chat · Last 50 messages. Messages are stored in Firebase without end-to-end encryption.</p><div class="messages" role="log"></div><form><input required maxlength="1000" aria-label="Message" placeholder="Write a message"><button class="button button-primary">Send</button></form>';
          const messages=body.querySelector(".messages"), input=body.querySelector("input");
          stopChat=c.onSnapshot(c.query(channel,c.orderBy("sent","desc"),c.limit(50)),snapshot=>{
            if(!valid() || !body.isConnected) return;
            messages.replaceChildren();
            for (const msg of [...snapshot.docs].reverse()) {
              const bubble=document.createElement("p");
              const mine=msg.data().sender===uid;
              bubble.className=mine?"mine":"theirs";
              bubble.textContent=(mine?"You":personCard?.name || "Friend")+" · "+msg.data().text;
              messages.appendChild(bubble);
            }
            messages.scrollTop=messages.scrollHeight;
          },end);
          body.querySelector("form").onsubmit=e=>{
            e.preventDefault();
            const text=input.value.trim();
            if(text) act(async()=>{
              await c.addDoc(channel,{sender:uid,text,sent:c.serverTimestamp()});
              if(input.value.trim()===text) input.value="";
            },false);
          };
        }
      },end);
    }
    try {
      const cards=await Promise.all(rows.map(row=>{
        const d=row.data();
        return c.getDocFromServer(c.doc(directory,d.a===uid?d.b:d.a));
      }));
      if (!valid()) return;
      rows.forEach((row,i)=>{
        const d=row.data(), other=cards[i], item=person(other.data(),other.id);
        const mine=d.a===uid?"a":"b", their=mine==="a"?"b":"a";
        const remove=()=>c.deleteDoc(row.ref);
        const change=fields=>c.updateDoc(row.ref,fields);
        if(d.status==="blocked") {
          if(d.sender!==uid) return;
          action(item,"Unblock",remove);
        } else {
          if(d.status==="pending") {
            if(d.sender!==uid) action(item,"Accept friend",()=>change({status:"friends"}));
            action(item,d.sender===uid?"Cancel request":"Decline",remove);
          } else {
            action(item,"Chat",()=>inspect(row,other.data(),other.id,"chat"),false);
            const own=d[mine+"Share"], theirs=d[their+"Share"];
            if(theirs==="granted") action(item,"View calendar",()=>inspect(row,other.data(),other.id,"calendar"),false);
            else action(item,theirs==="asked"?"Cancel calendar request":"Request calendar",()=>change({[their+"Share"]:theirs==="asked"?"off":"asked"}));
            if(own==="asked") {
              item.append("Wants to see your calendar");
              action(item,"Allow calendar",()=>change({[mine+"Share"]:"granted",[mine+"Days"]:summary()}));
            }
            if(own!=="off") action(item,own==="asked"?"Decline calendar":"Stop sharing",()=>change({[mine+"Share"]:"off",[mine+"Days"]:{}}));
            action(item,"Remove friend",()=>confirm("End this friendship and revoke both calendars?") && remove());
          }
          action(item,"Block",()=>confirm("Block this member and end all sharing?") &&
            change({status:"blocked",sender:uid,aShare:"off",bShare:"off",aDays:{},bDays:{}}));
        }
        list.appendChild(item);
      });
      if (!list.children.length) list.textContent="No friends or requests yet.";
    } catch(e) {failed(e);}
  }
  return {open,close,sync,disconnect};
})();
