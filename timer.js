// Times are seconds in the saved layout and milliseconds in the running clock.
const RoundTimer=(()=>{
  const fmt=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
  function seconds(input) {
    const text=String(input).trim();
    if (!/^([0-9]{1,4}|[0-9]{1,2}:[0-5][0-9])$/.test(text)) return NaN;
    const n=text.split(":").reduce((sum,v)=>sum*60+Number(v),0);
    return n<=5999 ? n : NaN;
  }
  function plan(count,work,rest,taps=false) {
    if (!Number.isInteger(count)||count<1||count>50||!(rest>=0)||!(taps?rest:work)) return [];
    const rows=[];
    for(let i=0;i<count;i++){
      if(!taps) rows.push({kind:"Train",duration:work,tap:false});
      if(taps || (i+1<count && rest)) rows.push({kind:"Rest",duration:rest,tap:taps});
    }
    return rows;
  }
  function clock(rows,now,signal=()=>{}) {
    let index=-1,mode,deadline,left,lastBeep;
    function advance(t) {
      const row=rows[++index];
      if (!row) {mode="done";left=0;return;}
      lastBeep=0;
      left=row.duration*1000;
      mode=row.tap?"waiting":"running";
      deadline=t+left;
    }
    advance(now);
    function tick(t,skipping=false) {
      // Collapse missed transitions into one bell sequence after a delayed browser tick.
      const before=index;
      while(mode==="running" && t>=deadline) advance(deadline);
      if(index!==before) signal("bell");
      if(mode==="running") {
        left=deadline-t;
        const remaining=Math.ceil(left/1000);
        if(!skipping && remaining<=3 && remaining!==lastBeep) {
          lastBeep=remaining;
          signal("beep");
        }
      }
      return {index,mode,left};
    }
    function action(key,t) {
      const before=index;
      tick(t,key==="next");
      if (before!==index || mode==="done") return;
      if (key==="next") advance(t);
      if (key==="pause" && mode==="running") mode="paused";
      else if ((key==="pause" && mode==="paused") || (key==="tap" && mode==="waiting")) {
        deadline=t+left;
        mode="running";
      }
    }
    return {tick,action};
  }

  const el=id=>document.getElementById("tm-"+id);
  let owner,rows,run,interval,audio,wake,busy=false,dirty=false;
  function quickChanged(changed) {
    dirty=changed;
    el("start").textContent=changed?"Build intervals to apply times":"Start timer";
    el("start").disabled=changed;
    el("save").disabled=changed||busy;
  }
  function report(message) {
    const status=el("status");
    status.textContent=message;
    if(message) status.scrollIntoView?.({block:"nearest"});
  }
  function total() {
    const time=rows.reduce((sum,r)=>sum+r.duration,0);
    el("total").textContent=rows.length+" rounds · "+(Number.isFinite(time)?fmt(time)+" timed":"Check times");
  }
  function draw() {
    total();
    const list=el("rows");
    list.replaceChildren();
    rows.forEach((r,i)=>{
      const node=document.createElement("div");
      node.className="tm-row";
      const label="round "+(i+1);
      node.innerHTML='<b>'+(i+1)+'</b><select aria-label="Type of '+label+'"><option>Train</option><option>Rest</option></select>'+
        '<input aria-label="Duration of '+label+'" maxlength="5" placeholder="m:ss">'+
        '<select aria-label="Start mode of '+label+'"><option>Auto</option><option>Tap</option></select>'+
        '<div class="tm-order"><button aria-label="Move '+label+' up">↑</button><button aria-label="Move '+label+' down">↓</button><button aria-label="Remove '+label+'">×</button></div>';
      const [kind,mode]=node.querySelectorAll("select"),input=node.querySelector("input");
      kind.value=r.kind;
      mode.value=r.tap?"Tap":"Auto";
      input.value=Number.isFinite(r.duration)?fmt(r.duration):"";
      kind.onchange=()=>{r.kind=kind.value;};
      mode.onchange=()=>{r.tap=mode.value==="Tap";};
      input.oninput=()=>{r.duration=seconds(input.value);total();};
      input.onblur=()=>{if(r.duration) input.value=fmt(r.duration);};
      const [up,down,remove]=node.querySelectorAll("button");
      up.disabled=!i; down.disabled=i===rows.length-1; remove.disabled=rows.length===1;
      const move=j=>{[rows[i],rows[j]]=[rows[j],rows[i]];draw();};
      up.onclick=()=>move(i-1);
      down.onclick=()=>move(i+1);
      remove.onclick=()=>{rows.splice(i,1);draw();};
      list.append(node);
    });
  }
  function valid() {
    const index=rows.findIndex(r=>!Number.isInteger(r.duration)||r.duration<1||r.duration>5999);
    if(index<0) return true;
    report("Enter 0:01 to 99:59 for round "+(index+1)+".");
    el("rows").querySelectorAll("input")[index].focus();
    return false;
  }
  function build(taps) {
    const next=plan(Number(el("count").value),seconds(el("work").value),seconds(el("rest").value),taps);
    if(!next.length) return report("Choose 1–50 rounds and valid times. Tap rests need a rest duration.");
    rows=next;quickChanged(false);
    el("name").value="";
    draw();report("");
    el("start").scrollIntoView?.({block:"nearest"});
  }
  function add(tap) {
    if(rows.length>=100) return report("Layouts can have up to 100 rounds.");
    const kind=tap || rows.at(-1).kind==="Train"?"Rest":"Train";
    rows.push({kind,tap,duration:seconds(el(kind==="Rest"?"rest":"work").value)||60});
    draw();report("");
  }
  function refresh() {
    if(!rows) return;
    const list=el("saved");
    list.replaceChildren();
    if(!state.timerLayouts.length) list.textContent="Name a layout to save it here.";
    for(const item of state.timerLayouts) {
      const line=document.createElement("div");
      line.className="tm-actions";
      const load=document.createElement("button"), remove=document.createElement("button");
      load.className=remove.className="button";
      load.textContent=item.name+" · "+item.rows.length;
      load.disabled=remove.disabled=busy;
      load.onclick=()=>{
        rows=structuredClone(item.rows);quickChanged(false);
        el("name").value=item.name;
        draw();report("");
        el("start").scrollIntoView?.({block:"nearest"});
      };
      remove.textContent="×";
      remove.setAttribute("aria-label","Delete "+item.name);
      remove.onclick=()=>{
        if(window.confirm("Delete "+item.name+" from saved layouts?"))
          persist(state.timerLayouts.filter(x=>x.id!==item.id),"Layout removed.");
      };
      line.append(load,remove);
      list.append(line);
    }
  }
  async function persist(next,message) {
    if(busy || owner!==activeAccountId || !isAuthenticated) return;
    const old=state.timerLayouts;
    state.timerLayouts=next;
    busy=true;el("save").disabled=true;
    refresh();
    try { await saveState(); if(rows) report(message); }
    catch { if(state.timerLayouts===next) state.timerLayouts=old; if(rows) report("Could not save this change. Try again."); }
    finally { busy=false;el("save").disabled=dirty;refresh(); }
  }
  function save() {
    if(!valid()) return;
    const name=el("name").value.trim();
    if(!name) { report("Give your layout a name.");el("name").focus();return; }
    const match=state.timerLayouts.find(x=>x.name.toLowerCase()===name.toLowerCase());
    if(match && !window.confirm("Replace the saved layout "+match.name+"?")) return;
    const item={id:match?.id||crypto.randomUUID(),name,rows:structuredClone(rows)};
    return persist([...state.timerLayouts.filter(x=>x!==match),item],"Layout saved.");
  }
  const playing=new Set();
  let bellBytes,bellBuffer,decoding;
  function preload() {
    if(!bellBytes && typeof fetch==="function") {
      bellBytes=fetch("./round-bell.wav").then(response=>{
        if(!response.ok) throw Error("Sound unavailable");
        return response.arrayBuffer();
      }).catch(()=>{ bellBytes=null; return null; });
    }
  }
  function enableSound() {
    try {
      audio??=new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state!=="running") audio.resume().catch(()=>{});
      preload();
      if(!bellBuffer && !decoding && bellBytes) {
        decoding=bellBytes.then(async bytes=>{
          if(bytes) bellBuffer=await audio.decodeAudioData(bytes);
        }).catch(()=>{bellBytes=null;}).finally(()=>{decoding=null;});
      }
      return decoding;
    } catch { /* Timing remains available without Web Audio. */ }
  }
  function silence() {
    for(const source of playing) source.stop();
    playing.clear();
  }
  function play(source,gain,time) {
    source.connect(gain);
    gain.connect(audio.destination);
    source.onended=()=>playing.delete(source);
    source.start(time);
    playing.add(source);
  }
  function cue(name) {
    if(!audio) return;
    try {
      const now=audio.currentTime;
      if(name==="beep") {
        const tone=audio.createOscillator(), gain=audio.createGain();
        tone.frequency.value=660;
        gain.gain.setValueAtTime(0,now);
        gain.gain.linearRampToValueAtTime(.24,now+.008);
        gain.gain.setValueAtTime(.24,now+.14);
        gain.gain.linearRampToValueAtTime(0,now+.18);
        play(tone,gain,now);
        tone.stop(now+.19);
        return;
      }
      // Schedule all three strikes on the audio clock, independent of UI refreshes.
      for(const offset of [0,.32,.64]) {
        const t=now+offset, gain=audio.createGain();
        if(bellBuffer) {
          const bell=audio.createBufferSource();
          bell.buffer=bellBuffer;
          bell.playbackRate.value=1.22;
          gain.gain.value=.85;
          play(bell,gain,t);
        } else {
          // A very short round can finish before the sample has decoded.
          const tone=audio.createOscillator();
          tone.frequency.value=1320;
          gain.gain.setValueAtTime(.22,t);
          gain.gain.exponentialRampToValueAtTime(.001,t+.48);
          play(tone,gain,t);
          tone.stop(t+.5);
        }
      }
    } catch { /* A suspended device must not interrupt the clock. */ }
  }
  async function keepAwake() {
    if(!run || document.hidden || !navigator.wakeLock || (wake && !wake.released)) return;
    const current=run;
    try {
      const lock=await navigator.wakeLock.request("screen");
      if(run!==current) await lock.release();
      else wake=lock;
    } catch { /* Screen locks depend on device settings. */ }
  }
  function release() {
    clearInterval(interval);
    wake?.release().catch(()=>{});
    wake=null;
  }
  function stop() {
    run=null;release();silence();
    if(el("live").open) el("live").close();
  }
  function paint() {
    if(!run) return;
    const {index,mode,left}=run.tick(Date.now()),row=rows[index],next=rows[index+1];
    const done=mode==="done",wait=mode==="waiting";
    el("live").dataset.kind=row?.kind||"Done";
    el("position").textContent=done?"SESSION COMPLETE":"ROUND "+(index+1)+" / "+rows.length;
    el("kind").textContent=row?.kind||"Finished";
    el("clock").textContent=fmt(Math.ceil(left/1000));
    el("ring").style.setProperty("--remaining",(done?100:left/(row.duration*10))+"%");
    const action=done?"Tap to close":wait?"Tap anywhere to start":mode==="paused"?"Paused":"In progress";
    if(el("action").textContent!==action) el("action").textContent=action;
    el("next").textContent=next?"Next · "+next.kind+" · "+fmt(next.duration)+(next.tap?" · Tap":""):done?"":"Last round";
    el("pause").hidden=wait||done;
    el("pause").textContent=mode==="paused"?"Resume":"Pause";
    el("skip").hidden=done;
    el("stop").textContent=done?"Done":"End";
    if(done) {run=null;release();}
  }
  function interact(key) {
    if(!run) return;
    if(key==="next") silence();
    enableSound();
    run.action(key,Date.now());paint();
  }
  function start() {
    if(!valid()) return;
    report("");
    enableSound();
    run=clock(rows,Date.now(),cue);
    el("live").showModal();
    paint();interval=setInterval(paint,120);keepAwake();
  }
  function clear() {
    if(!rows) return;
    stop();owner=null;rows=null;
    document.removeEventListener("visibilitychange",keepAwake);
    el("saved").replaceChildren();el("rows").replaceChildren();el("name").value="";
    report("");
  }
  function sync(profile) {
    if(!profile || activeAccountId!==owner) clear();
  }
  function open() {
    preload();
    sync(state.profile);
    if(!rows) {
      owner=activeAccountId;
      rows=plan(3,180,60);
      quickChanged(false);
      for(const id of ["count","work","rest"]) el(id).oninput=()=>quickChanged(true);
      el("count").value="3";el("work").value="3:00";el("rest").value="1:00";
      el("build").onclick=()=>build(false);
      el("taps").onclick=()=>build(true);
      el("add").onclick=()=>add(false);el("add-tap").onclick=()=>add(true);
      el("save").onclick=save;el("start").onclick=start;
      el("face").onclick=()=>run?interact("tap"):stop();
      el("pause").onclick=()=>interact("pause");
      el("skip").onclick=()=>interact("next");
      el("stop").onclick=stop;
      el("live").oncancel=stop;
      document.addEventListener("visibilitychange",keepAwake);
      draw();
    }
    refresh();
  }
  return {open,sync,clear,refresh,clock,plan,seconds};
})();
