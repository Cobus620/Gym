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
  const stages = [["Wood",0,"#dfa368"],["Copper",30,"#ff8754"],["Iron",100,"#a1b4c8"],["Steel",250,"#e0efff"],["Gold",500,"#ffce34"],["Diamond",1000,"#58ebff"]];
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
    const upper=female?'scale(.87 1)':'scale(1.025 1)';
    const upperOutline="M0 34H12L13 51Q24 59 45 62Q67 61 68 93Q76 111 74 132Q86 144 87 178L73 179Q56 154 58 136Q49 122 46 106Q30 143 32 165L0 176Z";
    const legOutline="Q46 210 39 246L31 286Q32 300 35 310Q37 327 28 361L29 372 39 383 39 391 34 395 13 395 10 390 13 366Q12 348 8 331Q4 313 10 292L6 255Q3 222 0 214Z";
    add("traps","M3 42L12 49Q16 56 42 63L30 69 13 67Z");
    add("side","M41 64Q64 57 68 93Q64 91 57 99Q57 78 41 64Z");
    add(back?"rear":"front","M33 70Q42 60 50 73Q58 83 56 96L46 99Q45 86 33 70Z");
    add(back?"triceps":"biceps","M47 100Q57 99 62 94Q70 113 61 131Q48 124 47 100Z");
    add(back?"biceps":"triceps","M63 93L68 94Q77 112 72 130L64 134Q70 109 63 93Z");
    add("forearms","M62 135L72 131Q84 141 87 176L81 179Q77 157 62 135Z M59 137Q55 151 74 181L80 180Q74 153 59 137Z");
    if (back) {
      add("traps","M2 49Q12 65 35 68Q18 76 3 112Z");
      add("mid","M34 69Q44 81 46 97L29 108 11 101Q21 78 34 69Z");
      add("lats","M46 99Q43 121 31 137L13 151 7 112 11 104Q27 116 46 99Z");
      add("lower","M2 108Q9 118 12 153L30 141 29 155 3 178Z");
    } else {
      add("chest",female?"M2 75Q17 67 32 70Q43 82 45 96Q41 111 19 108Q4 107 2 100Z":"M2 74Q14 67 32 70Q43 80 46 99Q37 109 10 107Q2 106 2 99Z");
      add("obliques","M20 111Q35 110 43 104L39 116 21 126Z M21 129L38 119 33 132 19 143Z M18 146L32 135 30 154 14 166Z");
      add("abs","M2 112Q8 108 18 111L19 125Q12 122 2 125Z M2 128Q10 124 18 128L16 141Q8 139 2 142Z M2 145Q8 142 16 144L13 157 2 161Z M2 164L12 160 9 175 2 178Z");
    }
    const part=([key,d])=>{
      const level=tier(stats[key].points);
      const texture=level===0?"grain":level===5?"cut":"brush";
      return `<path data-muscle="${key}" fill="url(#${id}${level})" d="${d}"><title>${labels[key]} · ${stats[key].points} pts</title></path>
        <path pointer-events="none" fill="url(#${id}${texture})" d="${d}" stroke="#ffffff" stroke-opacity=".24" stroke-width=".48"/>`;
    };
    const torso=panels.map(part).join("");
    panels.length=0;
    add("hips","M30 159Q41 174 40 202L33 191 22 176Z");
    if(back){
      add("glutes","M3 181L21 171Q43 186 35 210Q17 220 3 210Z");
      add("hams","M16 218Q28 217 36 212Q43 240 28 282L21 258Z M4 213L14 218 19 260 12 283Q4 250 4 213Z");
      add("calves","M12 298Q27 304 18 344L15 353Q2 317 12 298Z M24 298Q44 311 26 352L22 337Z");
    } else {
      add("flexors","M13 175L24 164 32 189 15 202Z");
      add("inner","M3 208L16 201 11 252Q5 241 3 208Z");
      add("quads","M18 200L29 190Q34 224 21 269Q10 245 18 200Z M31 190Q53 225 29 279L24 274Q34 231 31 190Z M13 244Q18 262 20 274L16 285Q4 280 13 244Z");
      add("calves","M12 299Q3 320 16 350L18 317Z M29 298Q40 313 30 342L27 316Z");
      add("shins","M17 301L27 302Q30 320 24 361L19 364Q20 331 17 301Z");
    }
    const legs=panels.map(part).join("");
    const trim="#8da6bf";
    const glove=`<g pointer-events="none" stroke-linejoin="round" stroke-width=".95">
      <g transform="${back?"":"translate(166 0) scale(-1 1)"}">
      <path fill="#1c2c42" d="M${back?"75 182L86 179":"79 178L90 182"}Q88 184 92 187Q96 191 96 197L95 208Q94 211 92 209L91 203L91 214Q90 217 88 215L87 204L86 216Q84 219 82 216L82 203L81 212Q79 215 77 212L76 202L75 197Q72 202 70 201Q68 200 70 196L73 188Z"/>
      ${back?`<path fill="url(#${id}alloy)" d="M76 188L87 185L93 191L93 197L88 199L82 198L77 196Z"/>
      <path d="M79 191L86 189L90 193L84 195Z" fill="#23364b"/>`
      :`<path fill="#435971" d="M76 188L85 185L93 191L89 198L79 197Z"/>
      <path fill="url(#${id}alloy)" d="M69 199L73 189Q77 184 81 188L83 194L78 199L75 196L72 201Z"/>
      <path d="M83 191L90 193M84 194L89 196" stroke="#0c1c2d"/>`}
      <path d="M78 200L80 201 80 206 78 205Z M83 201H86V208H83Z M88 201L90 200 91 206 89 207Z M92 199L95 198 94 203 93 204Z" fill="#7c96b0" stroke-width=".55"/>
      <path stroke="#58748e" d="M79 208V211M84 210V215M89 209L90 213M94 205V207" stroke-linecap="round" fill="none"/>
      </g>
      <path fill="url(#${id}alloy)" d="M72 180L87 176L89 182L74 186Z"/>
      <path d="M75 182L86 179" stroke="#0b1a2b" stroke-width="1.7"/>
      <path d="M77 181.5L83 180" stroke="#83edff" stroke-width="1.15"/>
    </g>`;
    const half=`<g transform="${upper}"><path d="${upperOutline}"/>${torso}${glove}</g>
      <g transform="scale(${female?1.09:1} 1)"><path d="M0 170L${female?24:31} 154 36 179${legOutline}"/>
      <path d="M0 165L${female?24:31} 152 32 161 0 175Z" fill="#3d5064"/>${legs}
      <g pointer-events="none">
        <path d="M0 168L9 166 7 176 0 179Z M12 289L21 282 31 289 26 298 16 298Z M13 368L28 364 29 373 38 385 34 388 13 386Z" fill="#445c72"/>
        <path d="M15 290L21 287 28 290M15 374L27 372M16 378L30 376M18 382L32 380M12 389L37 391" fill="none" stroke="${trim}" stroke-width="1.1"/>
      </g></g>`;
    const helmet=`<g transform="scale(${female ? .93 : 1} 1)" stroke-width="1" pointer-events="none">
      <path d="M-12 35L-10 50L0 59L10 50L12 35Z" fill="#141f2d"/>
      <path d="M-8 46L0 51L8 46M-7 50L0 55L7 50" fill="none" stroke="#50677b"/>
      <path d="M-18 22Q-18 3 0 3T18 22L16 35L8 46Q0 50 -8 46L-16 35Z" fill="url(#${id}alloy)"/>
      <path d="M-15 13Q0 -3 15 13Q11 11 6 18H-6Q-11 11 -15 13Z" fill="#243952"/>
      <path d="M-8 6Q0 2 8 6L4 15L0 17L-4 15Z" fill="url(#${id}alloy)"/>
      <path d="M-16 21L-20 23V31L-15 35L-13 27Z M16 21L20 23V31L15 35L13 27Z" fill="#425b77"/>
      ${back?`<path fill="#101e30" d="M-16 19L0 24L16 19L14 30L9 34H-9L-14 30Z"/>
        <path fill="url(#${id}alloy)" d="M-13 22L0 26L13 22L11 28L0 32L-11 28Z"/>
        <path d="M-10 34H10L7 44H-7Z" fill="#233449"/>
        <path d="M-7 37H7M-6 40H6" stroke="#7590a7"/><path d="M-4 28H4" stroke="#91f9ff" stroke-width="1.5"/>`
      :`<path d="M-17 18Q0 14 17 18L15 28L7 34L0 31L-7 34L-15 28Z" fill="#061425"/>
        <path d="M-15 20L0 23L15 20L12 25L0 29L-12 25Z" stroke="none" fill="url(#${id}glass)"/>
        <path d="M-13 21L0 24L13 21" stroke="#e6ffff" fill="none"/>
        <path d="M-16 30L-10 32L-6 39L-8 44L-15 36Z M16 30L10 32L6 39L8 44L15 36Z" fill="#304961"/>
        <path d="M-8 37L-4 31L0 29L4 31L8 37L5 45H-5Z" fill="url(#${id}alloy)"/>
        <path d="M-5 36L0 34L5 36L3 40H-3Z" fill="#0b1b2c"/>
        <path d="M-3 43H3" stroke="#c0e9ff"/>`}
    </g>`;
    const palettes=[
      ["61301e","ce8c48","e9b977","a05c2b","61301e"],
      ["782514","f26832","ffd6a0","d94c24","812d19"],
      ["273145","657892","b1bdcc","53687c","313e52"],
      ["51697f","dceeff","ffffff","92afcc","5b7893"],
      ["99510a","ffbc0c","fffac0","ffc713","ba6602"],
      ["364fc5","04dbff","ffffff","52ecff","476ef1"]
    ];
    return `<svg viewBox="-102 0 204 400" aria-hidden="true">
      <defs>${palettes.map((stops,i)=>`<linearGradient id="${id}${i}" x2="100%" y2="32%">
        ${stops.map((c,n)=>`<stop offset="${[0,.26,.42,.72,1][n]}" stop-color="#${c}"/>`).join("")}
      </linearGradient>`).join("")}
      <pattern id="${id}grain" width="17" height="33" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
        <path d="M1 0Q8 12 2 21T1 33 M7 0Q14 12 8 23T7 33 M13 13Q7 24 14 28Q18 21 13 13Z" fill="none" stroke="#42170b" stroke-opacity=".39" stroke-width=".72"/>
      </pattern>
      <pattern id="${id}brush" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <path d="M2 0V4" stroke="white" opacity=".25" stroke-width=".55"/>
      </pattern>
      <pattern id="${id}cut" width="24" height="22" patternUnits="userSpaceOnUse">
        <path d="M0 0L13 13 0 19Z M13 13L24 0V6Z M13 13L24 22H9Z" fill="white" opacity=".56"/>
        <path d="M0 0H17L13 13Z M13 13L24 6V22Z" fill="#3932b7" opacity=".35"/>
        <path d="M0 19L13 13 17 0M0 0L13 13 24 6" stroke="white" fill="none" stroke-width=".6"/>
      </pattern>
      <linearGradient id="${id}alloy" x2="90%" y2="35%"><stop stop-color="#344860"/><stop offset=".26" stop-color="#94b2cb"/><stop offset=".55" stop-color="#546f8b"/><stop offset=".85" stop-color="#273951"/><stop offset="1" stop-color="#66849d"/></linearGradient>
      <linearGradient id="${id}glass" x2="0" y2="1"><stop stop-color="#0889ca"/><stop offset=".5" stop-color="#83ffff"/><stop offset="1" stop-color="#1171b4"/></linearGradient>
      </defs>
      <g fill="#202e41" stroke="#070e18" stroke-width="1.35" stroke-linejoin="round">
        <g>${half}</g><g transform="scale(-1 1)">${half}</g>
        ${helmet}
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
        <b>${next?(next[1]-points)+" pts to "+next[0]:name+" reached · Highest level"}</b>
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
