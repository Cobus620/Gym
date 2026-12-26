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
  const stages = [["Wood",0,"#dfa368"],["Copper",30,"#ff8754"],["Iron",100,"#abb7c6"],["Steel",250,"#e0efff"],["Gold",500,"#ffce34"],["Diamond",1000,"#7fe7db"]];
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

  // A continuous figure in a full-length training suit, with mirrored hit regions.
  function figure(back,female,stats) {
    const id=back?"posterior":"anterior";
    const upper=female?".88":"1";
    const lower=female?"1.07":"1";
    const panels=[];
    function add(key,d) {
      const points=stats[key].points;
      const colour=points?tier(points):"rest";
      panels.push(`<path data-muscle="${key}" fill="url(#${id}${colour})" d="${d}"><title>${labels[key]} · ${points} pts</title></path>`);
    }
    const top="M0 43H13Q10 61 26 64L40 67Q60 67 55 99Q67 111 62 131C71 138 68 149 77 164L64 172Q48 161 43 135L37 122Q26 139 31 165H0Z";
    const leg=`M0 154H${female?23:30}C40 175 48 195 43 226L37 264Q34 276 39 286Q51 309 41 334Q36 350 38 371L22 372L22 344Q18 322 21 303Q24 287 14 271C9 255 4 227 4 202Q4 190 0 190Z`;
    add("side","M32 67Q61 65 54 99Q48 78 32 67Z");
    add(back?"rear":"front","M31 70Q46 73 53 100L42 101Q38 85 25 79Z");
    add(back?"triceps":"biceps","M44 100C56 97 60 116 56 131Q40 137 40 117Q40 107 44 100Z");
    add(back?"biceps":"triceps","M52 100Q65 105 61 130L56 135Q60 116 52 100Z");
    add("forearms","M44 133Q51 138 60 131Q70 140 70 153L76 164 65 171Q48 158 44 133Z");
    if (back) {
      add("traps","M.5 54Q10 55 22 63L38 68Q17 78 10 102L1 119Z");
      add("mid","M28 78C36 83 41 90 42 100Q30 111 11 103Q17 85 28 78Z");
      add("lats","M41 101Q37 128 24 142Q13 146 5 116L11 104Q28 112 41 101Z");
      add("lower","M.5 120L5 117Q13 145 25 142L30 155Q10 163 1 181Z");
    } else {
      add("traps","M1 64Q9 60 13 55Q14 64 33 67L25 78Q11 73 1 79Z");
      add("chest","M.5 90C1 74 32 68 42 100Q23 99 12 104Q1 108 .5 100Z");
      add("obliques","M1 106Q24 99 41 101L32 121Q25 140 29 151L10 178Q20 146 17 126Q15 114 1 111Z");
      add("abs","M.5 112Q17 114 16 128Q8 124 .5 127Z M.5 128Q9 125 16 129L15 141Q6 138 .5 140Z M.5 141Q10 139 15 142L13 155Q7 153 .5 154Z M.5 155L13 156Q11 172 4 185H.5Z");
    }
    const torso=panels.join("");
    panels.length=0;
    add("hips",`M${female?23:30} 155Q38 171 42 194L33 185 21 173Z`);
    if (back) {
      add("glutes","M1 182Q13 162 28 160Q44 181 39 193Q26 203 6 195L1 191Z");
      add("hams","M6 196Q16 201 24 199Q24 232 16 271Q6 251 6 196Z M25 199Q37 198 41 192Q49 218 34 276Q24 279 22 260Q26 217 25 199Z");
      add("calves","M23 284Q31 295 30 321L25 344Q16 319 23 284Z M32 282Q51 304 39 333L33 345Q28 308 32 282Z");
    } else {
      add("flexors","M8 182Q14 166 23 159L21 173 10 188Z");
      add("inner","M5 193Q16 184 23 173Q8 194 9 228Q5 218 5 193Z");
      add("quads","M24 174C15 185 12 203 22 244Q39 197 24 174Z M26 174C40 185 45 202 42 226L36 256Q31 266 24 243Q39 191 26 174Z M13 202Q14 219 22 246Q20 274 12 248Q7 226 13 202Z");
      add("calves","M23 285Q16 316 24 339L28 311Z M36 281Q51 306 40 334L36 342Q40 311 36 281Z");
      add("shins","M25 283Q34 276 36 297Q40 324 31 349Q30 314 25 283Z");
    }
    const legs=panels.join("");
    const hand="M65 168L75 163Q82 164 88 178Q89 184 82 179Q85 192 78 197Q66 204 64 194L65 185Q70 179 65 168Z";
    const foot=back?"M22 368Q33 369 38 368Q57 364 55 372Q51 379 42 381C39 396 21 399 22 386Z":"M22 368Q30 369 38 368Q44 379 60 387Q66 396 51 395Q35 394 21 387Z";
    const half=`<g transform="scale(${lower} 1)">
        <path d="${leg}" fill="#e7e7ee" stroke="none"/>
        <path d="${foot}" fill="#f5f4fa" stroke="none"/>
      </g>
      <g transform="scale(${upper} 1)">
        <path d="${top}" fill="#e7e7ee" stroke="none"/>
        <path d="${hand}" fill="#f5f4fa" stroke="none"/>
        ${torso}
      </g>
      <g transform="scale(${lower} 1)">${legs}</g>`;
    const head=`<g fill="#f3f2f8" stroke="none" transform="scale(${female?".92":"1"} 1)">
      <path d="M-20 31Q-28 24 -24 37L-19 41Q-17 48 -11 52L-11 60Q0 66 11 60L11 52Q17 48 19 41L24 37Q28 24 20 31Q22 7 0 7T-20 31Z"/>
      <path fill="#c6c6d3" d="${back?"M-21 34Q-29 4 0 6Q30 4 21 34L16 42 11 49Q0 44 -11 49L-17 42Z":"M-20 35Q-30 9 -9 7Q-3 6 14 2L11 7Q30 6 20 35L15 24Q7 27 -12 22L-17 25Z"}"/>
      ${female?'<ellipse cy="9" rx="13" ry="9" fill="#c6c6d3"/>':""}
    </g>`;
    const palettes=[
      ["bc8758","e4b578"],["cf673f","ff9971"],["778699","abb7c6"],
      ["99b9d0","d5ecfb"],["e9ac27","ffde6b"],["31bfb4","7fe7db"]
    ];
    return `<svg viewBox="-102 -3 204 404" aria-hidden="true">
      <defs>${[...palettes,["b6b8ca","d8d8e5"]].map(([shadow,light],i)=>
        `<linearGradient id="${id}${i===palettes.length?"rest":i}" x2=".22" y2="1">
        <stop stop-color="#${light}"/><stop offset="1" stop-color="#${shadow}"/></linearGradient>`).join("")}</defs>
      <g stroke="#ffffff" stroke-opacity=".64" stroke-width="1" stroke-linejoin="round">
        ${half}<g transform="scale(-1 1)">${half}</g>${head}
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
      <details><summary>How muscles level up</summary><p>Grey marks muscles with no logged sets. Your first set reveals the Wood colour. Each logged set gives 2 points to primary muscles and 1 to supporting muscles. Each muscle can earn up to 10 points per day. A timed or distance entry counts once. Removing a set recalculates progress.</p>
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
