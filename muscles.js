// The scores describe logged activity, independently of strength measurements.
const MuscleMap = (() => {
  const labels = {
    chest:"Chest", front:"Front delts", side:"Side delts", rear:"Rear delts",
    biceps:"Biceps", triceps:"Triceps", forearms:"Forearms",
    traps:"Traps", mid:"Mid back", lats:"Lats", lower:"Lower back",
    abs:"Abs", obliques:"Obliques", flexors:"Hip flexors",
    glutes:"Glutes", hips:"Hip abductors", inner:"Inner thighs",
    quads:"Quads", hams:"Hamstrings", calves:"Calves", shins:"Shins"
  };
  const stages = [["Wood",0,"#dfa368"],["Copper",30,"#ff8754"],["Iron",100,"#a1b4c8"],["Steel",250,"#b5f5ff"]];
  const moves = new Map();
  function assign(names,main,support="") {
    const points = {};
    for (const key of support.split(" ").filter(Boolean)) points[key]=1;
    for (const key of main.split(" ")) points[key]=2;
    for (const name of names.split("|")) moves.set(name,points);
  }
  assign("Bicep curls|Barbell curls|Preacher curls|Concentration curls|Incline dumbbell curls|Hammer curls","biceps","forearms");
  assign("Reverse curls","forearms","biceps");
  assign("Forearm curls|Reverse wrist curls|Dead hangs","forearms");
  assign("Bench press|Dumbbell press|Incline bench press|Incline dumbbell press|Decline bench press|Push-ups|Incline push-ups|Decline push-ups|Archer push-ups|One-arm push-ups","chest","front triceps");
  assign("Dumbbell flyes|Cable flyes|Cable crossovers|Pec deck","chest","front");
  assign("Diamond push-ups|Dips","triceps chest","front");
  assign("Shoulder press|Arnold press|Pike push-ups","front side","triceps traps");
  assign("Lateral raises","side","traps");
  assign("Front raises|Hitler Salutes","front");
  assign("Reverse flyes|Face pulls","rear mid","traps");
  assign("Shrugs","traps");
  assign("Farmer’s carries","forearms traps","abs obliques");
  assign("Rows|Seated cable rows|Single-arm dumbbell rows|T-bar rows|Inverted rows","mid lats","rear traps biceps forearms");
  assign("Pull-ups|Archer pull-ups|Lat pulldowns","lats","biceps mid forearms");
  assign("Chin-ups","lats biceps","mid forearms");
  assign("Skull crushers|Tricep pushdowns|Overhead tricep extensions","triceps");
  assign("Squats|Barbell squats|Leg press","quads glutes","inner hams");
  assign("Bulgarian split squats|Weighted lunges|Step-ups","quads glutes","hips inner hams");
  assign("Leg extensions","quads");
  assign("Leg curls","hams");
  assign("Deadlift","glutes hams lower","quads traps forearms inner");
  assign("Romanian deadlifts","glutes hams","lower forearms");
  assign("Hip thrusts|Glute bridges","glutes","hams");
  assign("Weighted calf raises|Calf raises|Skipping rope","calves","shins");
  assign("Sit-ups|Hanging leg raises|Lying leg raises|Leg raises|Flutter kicks","abs flexors","obliques");
  assign("Crunches|Reverse crunches|Plank","abs","obliques");
  assign("Crossover sit-ups|Russian twists|Bicycle crunches","obliques abs","flexors");
  assign("Side plank","obliques","abs hips");
  assign("Mountain climbers","abs flexors","quads front");
  assign("Bird dogs","lower","abs glutes obliques");
  assign("Running|Sprinting","calves quads hams","glutes flexors hips shins");
  assign("Walking|Hiking","calves glutes","shins quads hips");
  assign("Cycling|Elliptical|Stair climber","quads glutes","hams calves flexors");
  assign("Swimming","lats front","chest triceps abs glutes");
  assign("Rowing machine","quads mid lats","glutes biceps lower");
  assign("Heavy bag work|Heavy bag sprints|Sparring|General boxing","front obliques","chest triceps abs calves");
  assign("General kickboxing","obliques flexors","front quads glutes abs calves hips");

  const tier = points => stages.filter(([,threshold])=>points>=threshold).length-1;
  function score(sessions,today) {
    const stats = Object.fromEntries(Object.keys(labels).map(k=>[k,{points:0,sets:0,days:new Map()}]));
    for (const {date,exercises} of sessions) {
      if (!date || date>today) continue;
      for (const set of exercises) {
        if (!(set.reps>0 || set.duration>0 || set.distance>0)) continue;
        for (const [key,credit] of Object.entries(moves.get(set.name)||{})) {
          const stat=stats[key];
          const prior=stat.days.get(date)||0;
          const add=Math.min(credit,10-prior);
          stat.days.set(date,prior+add);
          stat.points+=add;
          stat.sets++;
        }
      }
    }
    return stats;
  }

  // Mirrored panels of a training suit. Each region is an independent hit target.
  function figure(back,female,stats) {
    const id=back?"posterior":"anterior";
    const panels=[];
    const add=(key,d)=>panels.push([key,d]);
    const upper=female?'scale(.86 1)':'';
    const upperOutline=`M0 5 Q18 4 18 24 L16 38 11 46 12 53 45 65 Q64 64 66 95 L73 126 74 139 Q86 155 88 184 L96 198 94 212 89 219 80 214 76 199 73 184 Q59 166 58 143 L47 113 35 137 30 159 36 179 L0 205Z`;
    const legOutline=`Q46 213 38 249 L31 286 Q32 302 35 317 L28 369 39 388 38 395 13 394 10 383 13 367 6 320 10 298 6 262 0 220Z`;
    add("traps","M4 39 L13 50 Q24 59 45 64 L28 78 12 72 3 58Z");
    add("side","M42 66 Q64 61 66 94 L56 101 48 84Z");
    add(back?"rear":"front","M33 69 Q48 58 57 90 L48 99 40 90Z");
    add(back?"triceps":"biceps","M48 100 L58 91 65 99 Q71 117 62 134 Q51 128 48 100Z");
    add(back?"biceps":"triceps","M65 94 Q74 118 73 132 L65 137 62 134 Q70 118 65 94Z");
    add("forearms","M62 136 L72 133 Q83 141 87 180 L81 184 72 164Z M60 141 Q57 156 75 183 L80 184Z");
    if (back) {
      add("traps","M2 53 L13 60 39 67 24 79 3 111Z");
      add("mid","M31 74 L46 100 30 110 11 104Z");
      add("lats","M46 101 Q43 125 31 141 L12 152 8 112 14 106 29 112Z");
      add("lower","M3 108 L9 118 13 151 29 144 27 163 4 177Z");
    } else {
      add("chest","M2 75 Q14 68 34 72 L46 99 Q31 113 4 105 L2 101Z");
      add("obliques","M20 111 L42 106 37 122 22 132Z M21 135 L35 125 30 157 15 172Z");
      add("abs","M2 109 L18 111 18 127 2 125Z M2 128 L18 130 16 145 2 144Z M2 147 L16 148 13 163 2 166Z M2 169 L13 166 10 181 2 187Z");
    }
    const part=([key,d])=>`<path data-muscle="${key}" fill="url(#${id}${tier(stats[key].points)})" d="${d}"><title>${labels[key]} · ${stats[key].points} pts</title></path>`;
    const torso=panels.map(part).join("");
    panels.length=0;
    add("hips","M29 161 Q40 174 40 199 L30 189 22 175Z");
    if(back){
      add("glutes","M3 182 L22 173 Q44 194 33 212 L14 217 3 210Z");
      add("hams","M16 219 L34 214 Q40 240 28 283 L20 258Z M5 216 L14 220 19 260 12 286 Q6 253 5 216Z");
      add("calves","M13 301 Q24 307 20 347 L16 360 Q3 320 13 301Z M25 299 Q43 315 25 353 L22 336Z");
    } else {
      add("flexors","M13 175 L25 164 32 188 15 202Z");
      add("inner","M3 207 L16 201 12 248 7 239Z");
      add("quads","M18 199 L28 190 30 238 21 270 15 241Z M31 192 Q49 224 29 278 L24 274 32 238Z M13 243 L20 273 16 286 Q5 281 13 243Z");
      add("calves","M12 301 Q3 320 16 350 L18 317Z M29 300 Q39 312 30 341 L27 316Z");
      add("shins","M19 302 L27 303 24 362 19 365Z");
    }
    const legs=panels.map(part).join("");
    const half=`<g transform="${upper}"><path d="${upperOutline}"/>${torso}</g>
      <g transform="scale(${female?1.11:1} 1)"><path d="M0 156 L${female?23:29} 155 36 179${legOutline}"/>${legs}
      <path d="M12 291 L21 284 31 290 26 298 16 298Z M13 370 L28 369 38 390 14 388Z" fill="#405061"/></g>`;
    const palettes=[["774329","e3ae71","874524"],["a13f1a","ffbe80","bd5026"],["3e4a60","a3b6c9","53627a"],["4e859d","eeffff","74c8eb"]];
    return `<svg viewBox="-102 0 204 400" aria-hidden="true">
      <defs>${palettes.map(([a,b,c],i)=>`<pattern id="${id}${i}" width="40" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(${i?35:9})">
      <linearGradient id="${id}g${i}"><stop stop-color="#${a}"/><stop offset=".44" stop-color="#${b}"/><stop offset=".67" stop-color="#${c}"/><stop offset="1" stop-color="#${a}"/></linearGradient>
      <rect width="40" height="36" fill="url(#${id}g${i})"/>
      <path d="${i?'M5 0V36 M16 0V36 M19 0V36 M30 0V36':'M5 0Q12 9 5 20T5 36 M15 0Q25 12 15 22T15 36 M27 0Q34 22 27 36 M12 17Q4 26 12 31Q19 26 12 17'}" stroke="#151116" opacity=".24" fill="none" stroke-width=".85"/>
      </pattern>`).join("")}</defs>
      <g fill="#273444" stroke="#080e15" stroke-width="1.55" stroke-linejoin="round">
        <g>${half}</g><g transform="scale(-1 1)">${half}</g>
        <path d="M-17 18Q-16 4 0 4Q16 4 17 18L15 36 7 47H-7L-15 36Z" fill="#435163"/>
        ${back?'<path d="M-13 30H13L8 42H-8Z"/>':'<path d="M-17 21L0 25 17 21 13 31 0 35 -13 31Z" fill="#0a111b"/><path d="M-11 27L0 29 11 27" stroke="#acddd8" fill="none"/>'}
      </g></svg>`;
  }

  let selected="chest";
  function render(profile,sessions,today) {
    const root=document.getElementById("muscle-map");
    if (!root) return;
    if (!["Male","Female"].includes(profile.gender)) {
      root.innerHTML='<h2>Muscle levels</h2><p>Choose your gender in Edit profile to see your muscle map.</p>';
      root.onclick=null;
      return;
    }
    const stats=score(sessions,today);
    root.innerHTML=`<div class="mm-head"><div><p class="eyebrow">TRAINING HISTORY</p><h2>Muscle levels</h2></div>
      <div class="mm-key">${stages.map(([name,min,color])=>`<span style="--metal:${color}">${name} · ${min}</span>`).join("")}</div></div>
      <div class="mm-body"><div class="mm-map">${["Front","Back"].map((side,i)=>`<figure>${figure(i,profile.gender==="Female",stats)}<figcaption>${side}</figcaption></figure>`).join("")}</div>
      <div class="mm-info"><div class="mm-readout" aria-live="polite"></div>
      <div class="mm-list">${Object.entries(labels).map(([key,name])=>{
        const [material,,color]=stages[tier(stats[key].points)];
        return `<button type="button" data-muscle="${key}" style="--metal:${color}">${name}<small>${material}</small></button>`;
      }).join("")}</div></div></div>
      <details><summary>How muscles level up</summary><p>Each logged set gives 2 points to primary muscles and 1 to supporting muscles. Each muscle can earn up to 10 points per day. A timed or distance entry counts once. Removing a set recalculates progress.</p>
      <p>These levels track exercise history. They don’t measure muscle size or strength and never affect your rank.</p></details>`;
    function select(key) {
      selected=key;
      for (const node of root.querySelectorAll("[data-muscle]")) {
        const active=node.dataset.muscle===key;
        node.classList.toggle("mm-active",active);
        if (node.tagName==="BUTTON") node.setAttribute("aria-pressed",String(active));
      }
      const {points,sets,days}=stats[key];
      const index=tier(points);
      const [name,start,color]=stages[index], next=stages[index+1];
      const percent=next?100*(points-start)/(next[1]-start):100;
      const examples=[...moves].filter(([move,credits])=>credits[key] && !["Cable crossovers","Leg raises"].includes(move))
        .sort((a,b)=>b[1][key]-a[1][key]);
      root.querySelector(".mm-readout").innerHTML=`<div style="--metal:${color}">
        <div class="mm-head"><h3>${labels[key]}</h3><strong>${name}</strong></div>
        <p>${points} pts · ${sets} ${sets===1?"set":"sets"} · ${days.size} training ${days.size===1?"day":"days"}</p>
        <div class="mm-bar"><div style="width:${percent}%"></div></div>
        <b>${next?(next[1]-points)+" pts to "+next[0]:"Steel reached · Highest level"}</b>
        <details><summary>Exercises that count</summary>${examples.map(([move,credits])=>`<div class="mm-move"><span>${move}</span><strong>+${credits[key]}</strong></div>`).join("")}</details></div>`;
    }
    root.onclick=event=>{
      const hit=event.target.closest("[data-muscle]");
      if (hit) select(hit.dataset.muscle);
    };
    select(selected);
  }
  return {render,score,tier,labels,moves};
})();
