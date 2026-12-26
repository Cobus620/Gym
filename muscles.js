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

  // Mirrored muscle regions on an athlete in gym clothes. Each region is an independent hit target.
  function figure(back,female,stats) {
    const id=back?"posterior":"anterior";
    const panels=[];
    const add=(key,d)=>panels.push([key,d]);
    const upper=female?'scale(.855 1)':'scale(1 1)';
    const skin=`url(#${id}skin)`;
    const top="M0 41L12 40Q10 53 22 56L40 62Q67 60 67 91Q76 105 73 129C73 139 84 139 86 177L75 180C70 166 55 152 58 132Q51 126 46 104C40 119 28 139 32 161H0Z";
    const leg="M0 204L42 213C44 249 33 269 32 285Q30 293 35 307C42 330 25 352 29 372L12 375C16 349 1 327 10 302Q12 293 8 280C4 260 4 236 0 218Z";
    add("traps","M12 51Q16 57 39 62L26 64Q17 62 12 51Z");
    add("side","M39 64C55 59 67 72 66 93Q54 92 52 82Q48 69 39 64Z");
    add(back?"rear":"front","M33 67C45 60 52 82 55 93Q44 92 33 67Z");
    add(back?"triceps":"biceps","M49 93C55 91 60 95 63 103Q67 118 61 129Q49 121 49 93Z");
    add(back?"biceps":"triceps","M63 94Q76 107 70 129L64 132Q68 114 63 94Z");
    add("forearms","M62 134Q73 127 79 148L85 175Q73 159 62 134Z M60 137Q58 151 76 176Q77 166 60 137Z");
    if(back){
      add("traps","M1 64Q12 65 32 66Q16 76 2 111Z");
      add("mid","M33 70Q35 88 45 97Q30 109 12 100Q20 77 33 70Z");
      add("lats","M45 99Q39 126 13 147Q7 120 10 103Q27 112 45 99Z");
      add("lower","M1 105Q9 117 11 149L30 133L29 154Q16 158 1 157Z");
    } else {
      add("chest","M1 79Q1 72 30 68Q36 85 45 98Q33 109 8 106Q1 105 1 98Z");
      add("obliques","M19 110Q33 109 43 102Q32 118 20 125Z M20 128L36 117Q31 133 17 141Z M16 144L31 132 29 151 13 156Z");
      add("abs","M1 113Q3 106 17 110L18 124Q10 121 1 124Z M1 128Q9 124 17 127L15 139Q9 137 1 140Z M1 144Q6 140 15 142L11 156 1 157Z");
    }
    const part=([key,d])=>{
      const level=tier(stats[key].points);
      return `<path data-muscle="${key}" fill="url(#${id}${level})" fill-opacity="${level ? .92 : .72}" d="${d}"><title>${labels[key]} · ${stats[key].points} pts</title></path>${level===5?`<path pointer-events="none" d="${d}" fill="url(#${id}facets)"/>`:""}`;
    };
    const torso=panels.map(part).join("");
    panels.length=0;
    add("hips","M30 172Q40 182 39 202Q30 191 27 182Z");
    if(back){
      add("glutes","M2 179Q22 165 31 193Q39 215 6 211Q0 207 2 179Z");
      add("hams","M16 225L39 223Q40 251 28 281Q21 258 16 225Z M4 226L14 225 18 257 12 281Q6 252 4 226Z");
      add("calves","M13 299Q26 305 18 343Q1 321 13 299Z M25 300Q42 315 26 344Q18 329 25 300Z");
    } else {
      add("flexors","M7 174Q25 168 32 195L14 210Z");
      add("inner","M4 225L14 225 11 251Q5 242 4 225Z");
      add("quads","M16 225L29 224Q31 243 21 271Q11 248 16 225Z M32 224L40 223Q42 252 28 279Q24 277 24 269Q32 243 32 224Z M12 247Q26 283 13 283Q7 279 12 247Z");
      add("calves","M12 300Q4 318 16 343Q19 323 12 300Z M30 301Q39 314 30 336Q26 315 30 301Z");
      add("shins","M18 301Q28 295 28 312L22 351Q17 330 18 301Z");
    }
    const legs=panels.map(part).join("");
    const hand=`<g pointer-events="none" transform="${back?"":"translate(162 0) scale(-1 1)"}">
      <path fill="${skin}" d="M76 174Q76 181 72 187L68 197Q69 201 73 196L76 192 75 207Q76 213 79 209L80 198 80 214Q82 218 84 214L85 199 86 212Q89 215 90 211L90 198 92 206Q95 209 95 204L94 193Q93 188 88 183L86 174Z"/>
      <path d="${back?"M79 185L80 196M83 185L86 195":"M76 191Q82 191 83 185M79 195L90 193"}" stroke="#864432" stroke-width=".85" fill="none"/>
    </g>`;
    const half=`<g transform="${upper}">
      <path fill="${skin}" d="${top}"/>
      <path fill="#323942" d="M0 ${back?"62Q13 62":"73Q15 73"} 20 56L34 60Q31 86 46 101Q27 141 33 165H0Z"/>
      <path fill="none" stroke="#abb2bb" stroke-width="1.6" d="M0 ${back?"62Q13 62":"73Q15 73"} 20 56M34 60Q31 86 46 101"/>
      ${torso}${hand}
      </g>
      <g transform="scale(${female?1.08:1} 1)">
        <path fill="${skin}" d="${leg}"/>
        <path d="M0 159L${female?25:32} 156Q43 182 44 222L3 226 0 210Z" fill="#212837"/>
        <path d="M0 165L${female?28:34} 162M4 221L43 217M33 169Q40 191 40 217" fill="none" stroke="#939ba3" stroke-width="1.2"/>
        ${legs}
        <g pointer-events="none">
          <path d="M13 287Q21 296 28 287M16 302L20 337" stroke="#94543a" fill="none" stroke-width="1.3"/>
          <path d="M13 350L30 349 29 372H13Z" fill="#e3e5e6"/>
          <path d="M14 355H29M14 358H29" stroke="#273149" stroke-width="1.9"/>
          <path d="M12 369Q20 375 28 367Q30 376 39 381Q47 388 40 393H11Q8 382 12 369Z" fill="#39455a"/>
          <path d="M10 389Q24 392 43 387L42 393Q26 397 10 394Z" fill="#eceef2"/>
          <path d="${back?"M14 377H28M14 381H28":"M19 375L29 373M20 379L32 377M23 383L35 381"}" stroke="#bdc6cd" stroke-width="1.7"/>
        </g>
      </g>`;
    const head=`<g pointer-events="none" transform="scale(${female ? .92 : 1} 1)" stroke="none">
      <path fill="#b97550" d="M-12 34L-12 52Q0 68 12 52L12 34Z"/>
      <path fill="#83412c" d="M-12 36L-10 42Q1 51 12 41Z"/>
      <path fill="#ba7750" d="M-15 25Q-23 19 -17 34L-13 35M15 25Q23 19 17 34L13 35"/>
      <path fill="${skin}" d="M-16 24Q-17 7 0 7T16 24L13 38Q4 49 0 48Q-4 49 -13 38Z"/>
      ${back?`<path d="M-16 26Q-16 31 -12 40Q0 36 12 40L16 26 17 15 -15 15Z" fill="#312321"/>`
      :`<path d="M-14 32Q-9 39 -6 39Q0 41 6 39L14 32L12 39Q0 56 -12 39Z" fill="#6f3828" opacity="${female?0:.48}"/>
        <path d="M-12 24Q-9 21 -2 25L-3 26Q-8 24 -12 24M12 24Q9 21 2 25L3 26Q8 24 12 24" fill="#34211b"/>
        <path d="M-11 27Q-8 25 -4 28Q-9 30 -11 27M11 27Q8 25 4 28Q9 30 11 27" fill="#fff0d5"/>
        <circle cx="-7.4" cy="27.4" r="1.5" fill="#261817"/><circle cx="7.4" cy="27.4" r="1.5" fill="#261817"/>
        <path d="M0 27L-2 34L2 34M-5 38Q0 40 5 38" stroke="#763626" stroke-linecap="round" fill="none" stroke-width="1.2"/>`}
      <path fill="#291e1c" d="${female?"M-15 29Q-23 13 -10 6Q0 0 11 7Q23 15 15 29Q14 19 1 13Q-6 20 -13 19Z":"M-15 28L-19 13 -16 14 -19 8 -12 9Q-9 2 0 4L-1 1Q10 1 15 10L19 8 16 28 12 16Q5 21 -10 16Z"}"/>
      <path fill="#513830" d="M-14 13Q-3 3 9 9Q0 7 -4 14L-2 9Z"/>
      ${female?`<ellipse cx="0" cy="${back?21:7}" rx="10" ry="7" fill="#372523"/>`:""}
    </g>`;
    const palettes=[
      ["925634","d69b63","a56238"],
      ["b44b29","ff9460","d55830"],
      ["485973","849ab4","556a81"],
      ["93abc5","dcefff","adc8da"],
      ["dc8709","ffe16a","fabc15"],
      ["2681cf","92faff","44cdeb"]
    ];
    return `<svg viewBox="-102 0 204 400" aria-hidden="true">
      <defs>${palettes.map((stops,i)=>`<linearGradient id="${id}${i}" x2="100%" y2="32%">
        ${stops.map((c,n)=>`<stop offset="${[0,.5,1][n]}" stop-color="#${c}"/>`).join("")}
      </linearGradient>`).join("")}
      <linearGradient id="${id}skin"><stop stop-color="#b66a45"/><stop offset=".46" stop-color="#f1b682"/><stop offset="1" stop-color="#b66842"/></linearGradient>
      <pattern id="${id}facets" width="24" height="22" patternUnits="userSpaceOnUse">
        <path d="M0 0L13 13 0 19Z M13 13L24 0V6Z M13 13L24 22H9Z" fill="white" opacity=".36"/>
        <path d="M0 0H17L13 13Z M13 13L24 6V22Z" fill="#3932b7" opacity=".25"/>
      </pattern>
      </defs>
      <g fill="none" stroke="none" stroke-linejoin="round">
        <g>${half}</g><g transform="scale(-1 1)">${half}</g>
        ${head}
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
