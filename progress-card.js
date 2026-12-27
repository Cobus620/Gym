// Only the public landing page belongs in an export, never a login or reset URL.
const ProgressCard = (() => {
  const appURL = "https://cobus620.github.io/Gym/";
  // Generated QR modules (version 3, M). Add a matching entry when changing domains.
  const codes = {
    "https://cobus620.github.io/Gym/": `11111110101011110110001111111
10000010101001110111001000001
10111010101101100011101011101
10111010010100110110001011101
10111010111011010011001011101
10000010001011100000001000001
11111110101010101010101111111
00000000011000100011100000000
10011111111001111100010010111
01000101001010100111010110110
11101110001010100110110010100
00100100100010110100110011001
10100010010011100001011000001
00000101001010000110011111111
00001011101100110101101000101
00100100010101101000100010101
00001111000110010011110101000
10111101010010000011110010110
11111111011111101001011001001
11111100101001011000001101100
11111110100001001001111111110
00000000101111001010100011000
11111110111111011001101011000
10000010110001010101100010010
10111010110111001001111111000
10111010111000110101000000010
10111010001011110010100110111
10000010001000000000001101101
11111110111101000000110110000`.split("\n")
  };

  function bests(markers, history) {
    return markers.filter(m=>m.current>0)
      .sort((a,b)=>Number(b.kind==="e1rm")-Number(a.kind==="e1rm"))
      .slice(0,3).map(m=>{
        const record=m.latestPR || history.find(r=>r.baseline && r.exercise===m.exercise);
        const estimate=record?.source==="workout" && record.reps>1;
        const label=m.kind==="reps" ? "MAX REPS" : estimate ? "EST. 1RM" : "1RM";
        return {name:m.name,label,value:Number(m.current.toFixed(1))+" "+m.unit};
      });
  }

  function snapshot(showBests) {
    const now=new Date(), today=localDate(now), progress=getProgress();
    const stats=MuscleMap.score(state.sessions,today,progress.trainingProfile);
    const levels=MuscleMap.stages.map(([name,,color])=>({name,color,count:0}));
    for (const muscle of Object.values(stats)) levels[MuscleMap.tier(muscle.points)].count++;
    return {
      month:now.toLocaleDateString("en-GB",{month:"short",year:"numeric"}).toUpperCase(),
      rank:progress.current.name, number:progress.rankIndex+1, xp:formatXP(progress.score),
      percent:progress.progressToNext, streak:calculateStreak(),
      sessions:uniqueWorkouts(state.sessions).filter(s=>sessionGems(s,today)).length,
      levels, lifts:showBests ? bests(strengthMarkers(ALL_PRESETS),state.prHistory) : []
    };
  }

  async function asset(src) {
    const image=new Image();
    image.src=src;
    try { await image.decode(); return image; } catch { return null; }
  }

  async function draw(data,height) {
    const [bg,helmet]=await Promise.all([asset("./backgrounds/Red-Clean.webp"),asset("./icon-512.png?v=13"),
      document.fonts?.load("900 64px Inter").catch(()=>{})]);
    const canvas=document.createElement("canvas");
    canvas.width=1080;
    canvas.height=height;
    const c=canvas.getContext("2d");
    const white="#f9f9fc", muted="#c3c3cd", red="#ff423d";
    function box(x,y,w,h,color) {
      c.fillStyle=color;
      c.fillRect(x,y,w,h);
    }
    function text(value,x,y,size,width,color=white,weight=800,align="left",italic=false) {
      c.save();
      c.translate(x,y);
      if (italic) c.transform(1,0,-.15,1,0,0);
      c.font=weight+" "+size+"px Inter, sans-serif";
      c.textAlign=align;
      c.fillStyle=color;
      c.fillText(value,0,0,width);
      c.restore();
    }
    box(0,0,1080,height,"#0c0b11");
    if (bg) c.drawImage(bg,(1080-height*16/9)/2,0,height*16/9,height);
    const shade=c.createLinearGradient(0,0,1080,0);
    shade.addColorStop(0,"#06070bec");
    shade.addColorStop(1,"#08081055");
    box(0,0,1080,height,shade);
    c.translate(0,(height-1350)/2);
    for (let i=0;i<3;i++) {
      c.save();
      c.transform(1,0,-.32,1,0,0);
      box(100+i*26,67,17,48,red);
      c.restore();
    }
    text("ASCND",159,115,65,320,white,900,"left",true);
    text(data.month,1008,109,31,340,muted,700,"right");
    if (helmet) {
      c.save();
      c.globalCompositeOperation="screen";
      c.drawImage(helmet,654,128,388,388);
      c.restore();
    }
    text("RANK  "+String(data.number).padStart(2,"0"),72,236,32,460,red);
    text(data.rank.toUpperCase(),65,348,112,570,white,900,"left",true);
    text(data.xp,72,418,44,540);
    box(72,451,550,12,"#44353b");
    box(72,451,550*data.percent/100,12,red);

    const top=data.lifts.length ? 534 : 594;
    box(52,top,976,192,"#101017ef");
    box(52,top,8,192,red);
    box(539,top+36,2,120,"#35353f");
    for (const [i,value] of [data.streak,data.sessions].entries()) {
      const x=296+i*488;
      text(value,x,top+105,94,396,white,900,"center",true);
      text(i?"SESSIONS":"DAY STREAK",x,top+156,28,376,muted,700,"center");
    }
    if (data.lifts.length) {
      const w=976/data.lifts.length;
      data.lifts.forEach((lift,i)=>{
        const x=52+w*i;
        box(x,742,w-4,176,"#101017ef");
        text(lift.name,x+22,789,32,w-44);
        text(lift.value,x+22,854,53,w-44,white,900);
        text(lift.label,x+22,895,25,w-44,red);
      });
    }
    const y=data.lifts.length ? 936 : 814;
    box(52,y,976,170,"#101017ef");
    text("MUSCLE LEVELS",78,y+44,26,500,muted);
    data.levels.forEach(({name,color,count},i)=>{
      const x=137+i*161;
      text(count,x,y+106,51,135,count?color:"#74747f",800,"center");
      text(name,x,y+145,26,146,count?white:muted,600,"center");
    });
    text("TRAIN WITH ASCND",68,1201,59,706,white,900,"left",true);
    text(appURL.replace("https://",""),72,1261,40,698,white,600);
    const qr=codes[appURL];
    if (qr) {
      box(832,1131,185,185,"white");
      qr.forEach((row,j)=>[...row].forEach((cell,i)=>{
        if (cell==="1") box(852+i*5,1151+j*5,5,5,"black");
      }));
    }
    return new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
  }

  const el=id=>document.getElementById("card-"+id);
  const dialog=document.getElementById("progress-card");
  const preview=el("image"), save=el("save"), share=el("share"), status=el("status");
  let generation=0, file=null, url=null;
  function release() {
    generation++;
    file=null;
    share.disabled=true;
    preview.hidden=true;
    preview.removeAttribute("src");
    preview.alt="Progress preview";
    save.removeAttribute("href");
    if (url) URL.revokeObjectURL(url);
    url=null;
  }
  function clear() {
    if (dialog.open) dialog.close();
    release();
  }
  async function refresh() {
    release();
    const id=generation;
    status.textContent="Preparing preview…";
    try {
      const data=snapshot(el("lifts").checked);
      const blob=await draw(data,Number(el("size").value));
      if (id!==generation || !dialog.open) return;
      if (!blob) throw Error("PNG unavailable");
      url=URL.createObjectURL(blob);
      preview.src=save.href=url;
      save.download="ASCND-progress.png";
      preview.alt=[data.rank,data.xp,data.streak+" day streak",data.sessions+" sessions",
        ...data.lifts.map(l=>l.name+" "+l.label+" "+l.value),
        ...data.levels.map(l=>l.count+" "+l.name+" muscles"),appURL].join(", ");
      preview.hidden=false;
      if (typeof File!=="undefined") file=new File([blob],save.download,{type:blob.type});
      share.hidden=!(file && navigator.share && navigator.canShare?.({files:[file]}));
      share.disabled=share.hidden;
      status.textContent=share.hidden ? "Save the image and paste the link into your post." : "Only the card and public app link are shared.";
    } catch {
      if (id===generation) status.textContent="Couldn’t prepare the card. Close and try again.";
    }
  }
  document.getElementById("open-card").onclick=()=>{
    if (!isAuthenticated || !state.profile) return;
    el("url").hidden=true;
    dialog.showModal();
    refresh();
  };
  el("close").onclick=clear;
  dialog.onclose=()=>{ if (!dialog.open) release(); };
  el("size").onchange=el("lifts").onchange=refresh;
  share.onclick=async()=>{
    if (!file) return;
    const id=generation;
    try {
      await navigator.share({files:[file],title:"ASCND",text:"Train with me on ASCND · "+appURL});
    } catch (error) {
      if (id===generation && error.name!=="AbortError") status.textContent="Sharing unavailable. Save the PNG and copy the app link.";
    }
  };
  el("copy").onclick=async()=>{
    try {
      await navigator.clipboard.writeText(appURL);
      status.textContent="App link copied.";
    } catch {
      const input=el("url");
      input.value=appURL;
      input.hidden=false;
      input.select();
      status.textContent="Select and copy the link below.";
    }
  };
  return {clear};
})();
