// The scores describe logged activity, independently of strength measurements.
const MuscleMap = (() => {
  const labels = {
    upperChest:"Upper chest", lowerChest:"Lower chest", front:"Front delts", side:"Side delts", rear:"Rear delts",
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
  assign("Lunges|Box squats · bodyweight|Sumo squats · bodyweight|Single-leg sit-to-stands|Kneeling squats|Lateral bounds","quads glutes","inner hips hams");
  assign("Squat to calf raises","quads glutes calves","hams");
  assign("Standing knee raises|Knee tucks|Standing bicycle crunches","abs flexors","obliques");
  assign("Plank walkouts|Inchworms","abs front","triceps hams");
  assign("Spiderman push-ups|Tempo push-ups|Kneeling diamond push-ups|Hindu push-ups","upperChest lowerChest triceps","front abs");
  assign("Jumping pull-ups|Negative chin-ups","lats biceps","forearms mid");
  assign("Assisted bench dips","triceps","front lowerChest");
  assign("Wall angels","mid rear","traps");
  assign("Power clean|Hang clean","glutes hams traps","quads lower forearms abs");
  assign("Clean and jerk|Snatch","quads glutes traps","hams lower front side triceps abs forearms");
  assign("Muscle-ups","lats triceps","biceps forearms mid lowerChest abs");
  assign("Reverse curls","forearms","biceps");
  assign("Forearm curls|Reverse wrist curls|Dead hangs","forearms");
  assign("Bench press|Dumbbell press|Push-ups|Archer push-ups|One-arm push-ups","upperChest lowerChest","front triceps");
  assign("Incline bench press|Incline dumbbell press|Decline push-ups","upperChest","lowerChest front triceps");
  assign("Decline bench press|Decline dumbbell press|Incline push-ups","lowerChest","upperChest front triceps");
  assign("Dumbbell flyes|Cable flyes|Cable crossovers|Pec deck","upperChest lowerChest","front");
  assign("Diamond push-ups","triceps upperChest lowerChest","front");
  assign("Dips","triceps lowerChest","upperChest front");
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
  assign("Swimming","lats front","upperChest lowerChest triceps abs glutes");
  assign("Rowing machine","quads mid lats","glutes biceps lower");
  assign("Heavy bag work|Heavy bag sprints|Sparring|General boxing","front obliques","upperChest lowerChest triceps abs calves");
  assign("General kickboxing","obliques flexors","front quads glutes abs calves hips");

  assign("Cable curls|Cable hammer curls|Bayesian cable curls|Cable preacher curls|High cable curls|Single-arm cable curls|Cable concentration curls","biceps","forearms");
  assign("Reverse cable curls","forearms","biceps");
  assign("Cable wrist curls|Reverse cable wrist curls","forearms","");
  assign("Cable rope pushdowns|Reverse-grip cable pushdowns|Single-arm cable pushdowns|Overhead cable tricep extensions|Cable tricep kickbacks|Cross-body cable tricep extensions|Lying cable tricep extensions","triceps","");
  assign("Low-to-high cable flyes","upperChest","front");
  assign("High-to-low cable flyes|Single-arm cable flyes","lowerChest","front");
  assign("Standing cable chest press|Single-arm cable chest press","upperChest lowerChest","front triceps");
  assign("Incline cable chest press","upperChest","front triceps");
  assign("Decline cable chest press","lowerChest","front triceps");
  assign("Cable shoulder press","front side","triceps");
  assign("Cable front raises","front","upperChest");
  assign("Cable lateral raises|Lean-away cable lateral raises|Cable upright rows","side","traps");
  assign("Reverse cable flyes|Cable rear delt rows","rear","mid");
  assign("Cable shrugs","traps","forearms");
  assign("Single-arm cable rows|Wide-grip cable rows|Standing cable rows|High cable rows|Chest-supported cable rows","lats mid","rear biceps forearms");
  assign("Single-arm cable pulldowns|Close-grip cable pulldowns|Reverse-grip cable pulldowns|Neutral-grip cable pulldowns","lats","biceps mid forearms");
  assign("Straight-arm cable pulldowns|Cable pullovers","lats","triceps abs");
  assign("Kneeling cable crunches|Standing cable crunches|Cable reverse crunches","abs","obliques");
  assign("Cable woodchops|Low-to-high cable chops|Cable Pallof press|Cable side bends|Cable torso rotations","obliques","abs");
  assign("Cable pull-throughs|Cable Romanian deadlifts","glutes hams","lower");
  assign("Cable glute kickbacks","glutes","hams");
  assign("Cable squats|Cable reverse lunges|Cable split squats","quads glutes","hams");
  assign("Standing cable leg curls","hams","");
  assign("Cable leg extensions","quads","");
  assign("Cable hip abductions","hips","glutes");
  assign("Cable hip adductions","inner","");
  assign("Cable knee drives","flexors","abs");
  assign("Front squats|Goblet squats|Hack squats|Smith machine squats|Box squats|Dumbbell squats|Weighted step-ups|Barbell split squats|Dumbbell walking lunges|Weighted Bulgarian split squats|Belt squats|Landmine squats","quads glutes","hams lower abs");
  assign("Sumo squats|Weighted lateral lunges","glutes inner","quads hams");
  assign("Sumo deadlift|Trap bar deadlift|Dumbbell deadlift|Rack pulls","glutes hams lower","quads forearms traps");
  assign("Good mornings|Single-leg Romanian deadlifts|Kettlebell swings|Stiff-leg deadlifts","hams glutes","lower");
  assign("Barbell glute bridges|Machine hip thrusts","glutes","hams");
  assign("Hip abduction machine","hips","glutes");
  assign("Hip adduction machine","inner","");
  assign("Seated leg curls|Lying leg curls|Single-leg curls","hams","");
  assign("Single-leg press","quads","glutes");
  assign("Seated calf raises|Leg press calf raises|Standing calf machine","calves","");
  assign("Weighted tibialis raises","shins","");
  assign("Machine chest press|Dumbbell floor press|Smith machine bench press|Barbell floor press","upperChest lowerChest","front triceps");
  assign("Incline machine press|Incline Smith machine press","upperChest","front triceps");
  assign("Decline dumbbell press|Weighted dips","lowerChest","front triceps");
  assign("Incline dumbbell flyes","upperChest","front");
  assign("Close-grip bench press","triceps","upperChest lowerChest front");
  assign("Dumbbell kickbacks|EZ-bar overhead extensions|Seated dip machine","triceps","");
  assign("EZ-bar curls|Spider curls|Zottman curls|Cross-body hammer curls|Machine curls|Weighted chin-ups","biceps","forearms");
  assign("Military press|Seated dumbbell shoulder press|Machine shoulder press|Landmine press|Push press","front side","triceps traps");
  assign("Machine lateral raises|Dumbbell upright rows","side","traps");
  assign("Reverse pec deck|Bent-over rear delt raises","rear","mid");
  assign("Bent-over barbell rows|Chest-supported dumbbell rows|Pendlay rows|Machine rows|Landmine rows|Seal rows","mid lats","biceps rear forearms");
  assign("Weighted pull-ups|Machine pulldowns","lats","biceps mid forearms");
  assign("Dumbbell pullovers","lats","lowerChest triceps");
  assign("Weighted crunches|Machine crunches|Weighted sit-ups","abs","obliques");
  assign("Dumbbell side bends|Weighted Russian twists","obliques","abs");
  assign("Wide push-ups|Knee push-ups|Clap push-ups|Ring push-ups|Deficit push-ups","upperChest lowerChest","front triceps");
  assign("Bench dips|Close-grip push-ups|Bodyweight tricep extensions","triceps","front lowerChest");
  assign("Handstand push-ups|Elevated pike push-ups","front side","triceps abs");
  assign("Neutral-grip pull-ups|Wide-grip pull-ups|Negative pull-ups|Ring rows|Scapular pull-ups","lats mid","biceps forearms");
  assign("Hanging knee raises|Toes to bar|V-ups|Ab wheel rollouts|Dead bugs|Heel taps|Jackknifes|Plank shoulder taps","abs","flexors obliques");
  assign("Side crunches|Windshield wipers|Side plank dips","obliques","abs");
  assign("Reverse lunges|Walking lunges|Jump squats|Pistol squats|Split squats|Box jumps|Forward lunges|Jump lunges","quads glutes","hams calves");
  assign("Single-leg glute bridges|Donkey kicks|Frog pumps","glutes","hams");
  assign("Fire hydrants|Side-lying leg raises|Clamshells","hips","glutes");
  assign("Lateral lunges|Cossack squats","inner","glutes quads");
  assign("Back extensions|Supermans","lower","glutes hams");
  assign("Nordic curls|Sliding leg curls","hams","glutes");
  assign("Single-leg calf raises","calves","");
  assign("Tibialis raises","shins","");
  assign("Burpees","quads glutes","lowerChest upperChest triceps calves");
  assign("Hollow body hold|L-sit","abs","flexors");
  assign("Wall sit","quads","glutes");
  assign("Copenhagen plank","inner obliques","abs");
  assign("Bear plank","abs","front quads");
  assign("Kayaking|Canoeing","lats mid","abs biceps");
  assign("Trail running|Treadmill running|Mountain biking|Stationary cycling|Treadmill walking","quads glutes","calves hams");
  assign("Shadow boxing|Pad work|Battle ropes","front obliques","calves abs");
  assign("Jumping jacks|Shuttle runs|Football|Tennis|Basketball|Netball|Squash|Dancing","calves quads","glutes hips");
  assign("High knees|Step aerobics","quads flexors","calves abs");
  assign("Ski erg","lats triceps","abs");

  assign("Dumbbell squeeze press|Dumbbell bench press · neutral grip|Single-arm machine chest press|Cable floor press|Cable squeeze press|Single-arm dumbbell bench press","upperChest lowerChest","front triceps");
  assign("Incline dumbbell squeeze press|Reverse-grip bench press|Landmine chest press|Incline cable flyes","upperChest","front triceps lowerChest");
  assign("Decline Smith machine press|Decline dumbbell flyes|Decline cable flyes","lowerChest","front triceps");
  assign("JM press|Close-grip floor press|Smith machine close-grip bench press","triceps","front lowerChest");
  assign("Dumbbell preacher curls|Barbell preacher curls|Cable spider curls|Drag curls|Alternating dumbbell curls|Incline hammer curls|Cable rope preacher curls|EZ-bar reverse curls|Double-arm cable drag curls|Waiter curls|Dumbbell partial curls","biceps","forearms");
  assign("Wrist roller curls|Dumbbell wrist rotations|Behind-the-back wrist curls|Plate pinches · reps","forearms","biceps");
  assign("Seated barbell shoulder press|Standing dumbbell shoulder press|Single-arm dumbbell shoulder press|Single-arm cable shoulder press|Z press|Bradford press|Smith machine shoulder press|Kettlebell strict press","front side","triceps abs");
  assign("Seated lateral raises|Incline lateral raises|Lying cable lateral raises|Cable Y raises|Barbell upright rows|Dumbbell partial lateral raises","side","traps");
  assign("Single-arm cable front raises|Plate front raises","front","upperChest");
  assign("Cable external rotations|Dumbbell external rotations|Incline rear delt flyes|Prone Y raises|Prone T raises|Cable high face pulls","rear","mid traps");
  assign("Smith machine shrugs|Dumbbell shrugs|Barbell shrugs|Trap bar shrugs","traps","forearms");
  assign("Meadows rows|Chest-supported T-bar rows|Smith machine rows|Underhand barbell rows|Dumbbell bent-over rows|Kroc rows|One-arm machine rows|Low cable rows|Kneeling cable rows|Single-arm landmine rows|Cable archer rows|Wide-grip machine rows|High machine rows","lats mid","rear biceps forearms");
  assign("Wide-grip lat pulldowns|Kneeling lat pulldowns|Single-arm machine pulldowns|Half-kneeling cable pulldowns","lats","biceps mid forearms");
  assign("Pendulum squats|Zercher squats|Safety bar squats|Heels-elevated goblet squats|Dumbbell split squats|Dumbbell reverse lunges|Barbell walking lunges|Smith machine lunges|Smith machine split squats|Landmine reverse lunges|Horizontal leg press|Narrow-stance leg press|Cable goblet squats|Cable step-ups|Cable lateral lunges|Kettlebell front squats","quads","glutes inner hams");
  assign("Dumbbell Romanian deadlifts|Smith machine Romanian deadlifts|B-stance Romanian deadlifts|Single-leg cable Romanian deadlifts|Kettlebell deadlift|Deficit deadlift|Paused deadlift|Snatch-grip deadlift|Block pulls|Dumbbell sumo deadlift","glutes hams","lower forearms");
  assign("Single-leg hip thrusts · weighted|Smith machine hip thrusts|Dumbbell hip thrusts|Machine glute kickbacks|Cable bent-knee kickbacks|Cable hip thrusts|Weighted frog pumps","glutes","hams hips");
  assign("Weighted back extensions|Reverse hyperextensions|Cable good mornings","lower glutes","hams");
  assign("Donkey calf raises|Smith machine calf raises|Dumbbell calf raises|Single-leg seated calf raises|Cable calf raises","calves","shins");
  assign("Decline weighted sit-ups|Cable sit-ups|Cable dead bugs|Weighted leg raises|Dumbbell crunches","abs","obliques");
  assign("Cable Russian twists|Cable anti-rotation walkouts|Kettlebell windmills|Landmine rotations|Machine torso rotations","obliques","abs");
  assign("Dumbbell thrusters|Barbell thrusters|Kettlebell clean and press|Dumbbell clean and press|Dumbbell snatch|Kettlebell snatch|Kettlebell cleans|Hang power clean|Power snatch|Medicine ball wall throws","glutes quads front","hams triceps abs");
  assign("Turkish get-ups|Dumbbell renegade rows with push-up","abs front glutes","obliques quads");
  assign("Renegade rows","mid lats abs","rear biceps");
  assign("Wall push-ups|Scapular push-ups|Hand-release push-ups|Staggered push-ups|Band chest press|Band flyes|Band-resisted push-ups|Explosive push-ups","upperChest lowerChest","front triceps");
  assign("Ring dips|Band-assisted dips|Negative dips|Straight bar dips","triceps lowerChest","front");
  assign("Band tricep pushdowns|Band overhead tricep extensions","triceps","");
  assign("Band curls|Band hammer curls","biceps","forearms");
  assign("Band-assisted pull-ups|Band-assisted chin-ups|Close-grip pull-ups|Commando pull-ups|Chest-to-bar pull-ups|Ring pull-ups|Towel pull-ups|Australian chin-ups|Suspension rows|Band rows|Band lat pulldowns","lats mid","biceps rear forearms");
  assign("Band pull-aparts|Band face pulls|Band external rotations|Reverse snow angels|Wall slides","rear mid","traps");
  assign("Band shoulder press|Handstand shoulder taps|Wall walks","front side","triceps");
  assign("Banded lateral walks|Monster walks with band|Band hip abductions|Banded clamshells|Band glute kickbacks","glutes hips","quads");
  assign("Band good mornings|Band Romanian deadlifts|Glute bridge march|Single-leg hip thrusts|Hip thrusts · bodyweight","glutes hams","lower");
  assign("Air squats · paused|Chair squats|Assisted pistol squats|Shrimp squats|Skater squats|Curtsy lunges|Lateral step-ups|Step-downs|Banded squats|Squat pulses|Sissy squats|Broad jumps|Tuck jumps|Skater jumps","quads glutes","hams inner");
  assign("Bent-knee calf raises|Pogo jumps|Seated bodyweight calf raises","calves","shins");
  assign("Captain’s chair knee raises|Captain’s chair leg raises|Hanging leg circles|Hanging knee twists|Seated knee tucks|Scissor kicks|Leg lowers|Dragon flags|Hollow rocks|Decline sit-ups|GHD sit-ups|Stability ball crunches","abs flexors","obliques");
  assign("Plank jacks|Plank up-downs|Long-lever crunches|Toe touches|Body saws|Suspension knee tucks|Stability ball rollouts|Band crunches","abs","obliques front");
  assign("Hanging oblique knee raises|Side plank rotations|Standing side crunches|Band Pallof press|Band woodchops","obliques","abs");
  assign("High plank|Long-lever plank|RKC plank|Single-leg plank|Hollow plank","abs","obliques front");
  assign("Boat hold|Hanging knee hold|Tuck L-sit","abs flexors","obliques");
  assign("Superman hold|Reverse plank","lower glutes","hams");
  assign("Split squat hold|Squat hold","quads glutes","hams");
  assign("Flexed-arm hang|Active hang|Towel hang","forearms","lats biceps");
  assign("Wall handstand hold|Push-up hold","front triceps","abs");
  assign("Incline treadmill walking|Rucking|Jogging|Trail walking|Cross-country running|Road cycling|Recumbent cycling|Indoor track running|Stair running|Speed walking|Cross-country skiing|Roller skating","quads glutes","calves hams");
  assign("Open-water swimming|Freestyle swimming|Backstroke swimming|Stand-up paddleboarding|Outdoor rowing","lats mid","biceps abs");
  assign("Spinning class|Air bike|Sled pushes|Sled drags|Stair climbing|Hill sprints|Rugby|Cricket|Hockey|Badminton|Padel|Volleyball|Table tennis|Skating drills","quads glutes","calves hams");
  assign("Muay Thai|Karate|Taekwondo|Kickboxing drills|Boxing drills|Speed bag|Martial arts forms","front obliques","calves abs");
  assign("Wrestling|Brazilian jiu-jitsu|Judo|Grappling drills|Indoor climbing|Bouldering|Rock climbing","mid forearms","abs glutes lats");
  assign("Pilates|Yoga|Circuit training|HIIT|Aerobics|Bear crawls|Mountain climber intervals","abs glutes","obliques front");

  assign("Dumbbell skull crushers|Single-arm overhead tricep extensions|Machine tricep extensions|Cable V-bar pushdowns|Single-arm overhead cable extensions|Cable skull crushers|Cable katana extensions","triceps","forearms");
  assign("Machine decline chest press","lowerChest","upperChest triceps front");
  assign("Single-leg extensions","quads","");
  assign("Band lateral raises","side","traps");
  assign("Double unders","calves","shins forearms");
  assign("Machine pullovers|Barbell pullovers|Single-arm straight-arm cable pulldowns","lats","lowerChest triceps");
  assign("Glute ham raises|Hamstring walkouts|Stability ball leg curls","hams","glutes");
  assign("Glute bridge hold","glutes","hams");
  assign("Dumbbell push press","front side triceps","quads glutes abs");
  const tier = points => stages.filter(([,threshold])=>points>=threshold).length-1;
  // Compare like with like. A cable stack or a dumbbell is not a barbell max.
  const liftFields=new Map([["Bench press","benchPressMax"],["Barbell squats","squatMax"],["Deadlift","deadliftMax"]]);
  const repFields=new Map([["Pull-ups","pullups"],["Dips","dips"],["Hanging leg raises","hangingLegRaises"]]);
  // Game credit only. Never convert a related movement into a lift record.
  const anchors = {
    benchPressMax:["upperChest","lowerChest","front","side"],
    squatMax:["quads","calves","hips","inner","shins"],
    deadliftMax:["hams","glutes","lower","traps"],
    pullups:["biceps","lats","mid","rear","forearms"],
    dips:["triceps"], hangingLegRaises:["abs","obliques","flexors"]
  };
  function relatedEffort(set,profile) {
    const regions=moves.get(weightedNames[set.name] || set.name);
    if (!regions || !profile || !(set.reps>0)) return null;
    let total=0, credits=0;
    const load=Math.max(0,Number(set.weight)||0), body=Number(profile.weight)||0;
    for (const [field,keys] of Object.entries(anchors)) {
      const credit=keys.reduce((sum,key)=>sum+(regions[key]||0),0);
      if (!credit || profile[field]==null || profile[field]==="") continue;
      const start=Number(profile[field]);
      let ratio;
      if (profile.anchorMetrics?.[field] ? profile.anchorMetrics[field]==="kg" : field.endsWith("Max")) {
        if (!(start>0)) continue;
        ratio=(load || body*.6)/(.75*start)*Math.sqrt(set.reps/8);
      } else {
        if (!(start>=0)) continue;
        ratio=Math.sqrt(set.reps/Math.max(1,start));
        if (load && body) ratio*=(set.isBodyweight || weightedNames[set.name]) ? 1+load/body : Math.sqrt(load/(body*.3));
      }
      total+=credit*Math.min(2,Math.max(.25,ratio));
      credits+=credit;
    }
    return credits ? total/credits : null;
  }
  function recordBonus(set,profile) {
    const effort=relatedEffort(set,profile);
    return effort==null ? 0 : Math.min(5,Math.ceil(effort*3));
  }
  const weightedNames={"Weighted pull-ups":"Pull-ups","Weighted dips":"Dips","Weighted chin-ups":"Chin-ups"};
  function setFactor(set,profile,first) {
    const reps=Number(set.reps);
    if (!profile) return 1;
    if (!(reps>0)) {
      const metric=set.distance>0 ? "distance" : "duration";
      const key=set.name+"|"+metric;
      if (!first.has(key)) first.set(key,Number(set[metric]));
      return Math.max(.5,Math.min(1.5,Math.sqrt(set[metric]/first.get(key))));
    }
    const name=set.name==="Squats" && !set.isBodyweight && set.weight>0 ? "Barbell squats" :
      weightedNames[set.name] || set.name;
    const weight=Math.max(0,Number(set.weight)||0);
    const field=profile.anchorNames ? Object.keys(profile.anchorNames).find(k=>profile.anchorNames[k]===name) :
      liftFields.get(name) || repFields.get(name);
    const isLift=profile.anchorMetrics?.[field] ? profile.anchorMetrics[field]==="kg" : field?.endsWith("Max");
    const lift=isLift ? Number(profile[field]) : 0;
    const start=field && !isLift ? profile[field] : null;
    const body=Number(profile.weight)||0;
    let ratio;
    if (lift>0 && weight>0) {
      // Eight reps at 75% of the initial max receive standard set credit.
      ratio=weight/(.75*lift)*Math.sqrt(reps/8);
    } else if (start!=null && start!=="") {
      ratio=Math.sqrt(reps/Math.max(1,Number(start))) * (body>0 ? 1+weight/body : 1);
    } else {
      const load=(set.isBodyweight || weightedNames[set.name] ? body : 0)+weight;
      const work=Math.max(1,load)*Math.sqrt(reps);
      if (!first.has(name)) first.set(name,work);
      const effort=relatedEffort(set,profile);
      ratio=work/first.get(name);
      if (effort!=null) ratio*=Math.pow(effort,.15);
    }
    // Bound each set. Extra load or reps cannot earn unlimited rewards.
    return Math.max(.5,Math.min(1.5,Math.sqrt(ratio)));
  }
  function score(sessions,today,profile) {
    const first=new Map();
    const stats = Object.fromEntries(Object.keys(labels).map(k=>[k,{points:0,sets:0,days:new Map()}]));
    // The app and map use the same validated history, including linked PRs.
    const history=typeof uniqueWorkouts==="function" ? uniqueWorkouts(sessions) : sessions;
    const ordered=history.filter(s=>s.date && s.date<=today).sort((a,b)=>
      a.date.localeCompare(b.date) || (a.createdAt||"").localeCompare(b.createdAt||""));
    for (const {date,exercises} of ordered) {
      for (const set of exercises || []) {
        if (typeof validRewardSet==="function" && !validRewardSet(set)) continue;
        if (!(set.reps>0 || set.duration>0 || set.distance>0)) continue;
        const factor=setFactor(set,profile,first);
        for (const [key,credit] of Object.entries(moves.get(weightedNames[set.name] || set.name)||{})) {
          const stat=stats[key];
          const prior=stat.days.get(date)||0;
          const current=Math.min(10,Math.round((prior+credit*factor)*100)/100);
          stat.days.set(date,current);
          stat.points=Math.round((stat.points+current-prior)*100)/100;
          stat.sets++;
        }
      }
    }
    return stats;
  }

  function maleFigure(back,add,panels) {
    // Each side shares the same outline in front and back views.
    const outline="M0 40H13Q12 51 19 55Q28 60 45 62C60 63 66 76 65 94Q74 109 71 131Q72 138 77 144C80 155 78 168 80 181L69 185C65 170 55 160 56 139Q48 127 46 112C41 124 32 136 33 152Q34 163 37 176C44 197 43 222 38 245Q34 265 34 277C35 289 42 300 40 318Q38 334 34 349Q32 359 34 372L18 372Q20 357 16 337C11 320 12 305 15 288Q16 279 11 262C6 244 4 229 3 209Q2 201 0 201Z";
    const hand=back
      ? "M69 183Q71 188 67 196L66 203Q67 206 70 203L72 198L74 214Q76 218 78 214L78 205L79 216Q82 218 83 213L83 204L84 212Q87 213 87 207L87 200Q91 209 91 202L89 193Q87 187 80 180Z"
      : "M69 183Q68 190 68 196L67 207Q69 211 71 206L72 201L72 213Q74 216 76 212L76 203L77 216Q80 218 81 214L81 202L82 212Q85 215 86 210L84 195Q91 206 92 199L87 189 80 180Z";
    const foot=back?"M18 364L33 364Q35 373 43 377Q50 380 47 385Q45 387 36 387Q33 395 24 394Q16 394 17 385Z":"M18 364L33 364Q36 374 46 382C54 387 51 394 45 394Q31 394 19 389Q15 387 17 380Z";
    const body=`<g stroke="none" fill="#ebebf3"><path d="${outline}"/><path fill="#f5f4fa" d="${hand} ${foot}"/></g>`;
    add("side","M37 63C55 60 67 75 64 95Q61 90 54 90C52 78 45 68 37 63Z");
    add(back?"rear":"front","M29 69Q37 60 46 75Q52 82 54 91L47 99Q42 79 29 69Z");
    add(back?"triceps":"biceps","M48 100C55 90 61 94 63 106Q66 121 59 134C51 129 45 112 48 100Z");
    add(back?"biceps":"triceps","M60 93Q75 101 70 131L63 136Q69 110 60 93Z");
    add("forearms","M57 136Q64 140 70 134C81 148 76 166 80 181L70 183C65 169 52 154 57 136Z");
    if(back){
      add("traps","M.5 54Q10 50 18 55L40 63C22 70 17 95 1 119Z");
      add("mid","M32 70Q43 81 46 99Q30 108 11 104Q22 79 32 70Z");
      add("lats","M46 100C46 115 37 134 25 145Q14 146 5 115L11 105Q31 110 46 100Z");
      add("lower","M.5 120L5 115Q16 153 32 140L34 164Q19 166 1 185Z");
      add("glutes","M1 186Q18 166 33 166Q41 184 39 200C30 209 11 209 2 202Z");
      add("hams","M4 205Q12 209 23 208Q17 249 15 271Q6 249 4 205Z M24 208Q34 207 40 201C44 222 34 250 32 272Q24 280 19 262Z");
      add("calves","M18 286Q25 291 26 309Q25 328 22 340Q9 327 18 286Z M28 308Q27 294 32 286Q47 313 30 339Z");
    }else{
      add("traps","M1 66L13 50Q17 57 39 62L28 71Q12 70 1 78Z");
      add("upperChest","M.5 82C5 72 21 68 30 73Q35 77 39 85Q17 84 .5 92Z");
      add("lowerChest","M.5 92Q17 84 39 85Q43 92 46 100Q32 111 8 108Q1 108 .5 102Z");
      add("obliques","M9 110Q32 114 45 102C40 122 27 134 33 157L13 179Q21 143 17 124Q16 117 9 110Z");
      add("abs","M.5 113C6 110 16 113 16 127Q8 124 .5 126Z M.5 128Q8 125 17 129L16 141Q8 139 .5 140Z M.5 142Q8 140 16 143L14 156Q7 154 .5 155Z M.5 157L14 158Q10 182 4 188H.5Z");
      add("flexors","M9 187Q15 173 32 159L25 177 8 196Z");
      add("inner","M4 201L24 178C14 195 10 212 9 236Q4 222 4 201Z");
      add("quads","M25 179C35 201 26 226 22 248C13 228 12 200 25 179Z M27 178C49 198 39 232 33 258Q27 263 24 247C28 221 35 205 27 178Z M13 211Q15 237 22 251C24 265 16 270 12 253Q7 236 13 211Z");
      add("calves","M17 287Q8 311 19 337Q23 325 17 287Z M33 285Q45 312 34 336L31 306Z");
      add("shins","M20 288Q29 282 31 308Q32 332 25 351Z");
    }
    add("hips",back?"M33 160Q40 175 41 195L35 175Z":"M33 159Q40 180 40 197L26 177Z");
    return body+panels.join("");
  }

  function femaleFigure(back,add,panels) {
    const top="M0 43H13Q10 61 26 64L40 67Q60 67 55 99Q67 111 62 131C71 138 68 149 77 164L64 172Q48 161 43 135L37 122Q26 139 31 165H0Z";
    const leg=`M0 154H23C40 175 48 195 43 226L37 264Q34 276 39 286Q51 309 41 334Q36 350 38 371L22 372L22 344Q18 322 21 303Q24 287 14 271C9 255 4 227 4 202Q4 190 0 190Z`;
    add("side","M32 67Q61 65 54 99Q48 78 32 67Z");
    add(back?"rear":"front","M31 70Q46 73 53 100L42 101Q38 85 25 79Z");
    add(back?"triceps":"biceps","M43 101C52 96 58 111 56 130C47 134 39 119 43 101Z");
    add(back?"biceps":"triceps","M52 100Q65 105 61 130L56 135Q60 116 52 100Z");
    add("forearms","M44 133Q51 138 60 131Q70 140 70 153L76 164 65 171Q48 158 44 133Z");
    if (back) {
      add("traps","M.5 54Q10 55 22 63L38 68Q17 78 10 102L1 119Z");
      add("mid","M28 78C36 83 41 90 42 100Q30 111 11 103Q17 85 28 78Z");
      add("lats","M41 101Q37 128 24 142Q13 146 5 116L11 104Q28 112 41 101Z");
      add("lower","M.5 120L5 117Q13 145 25 142L30 155Q10 163 1 181Z");
    } else {
      add("traps","M1 64Q9 60 13 55Q14 64 33 67L25 78Q11 73 1 79Z");
      add("upperChest","M.5 90C1 74 21 71 33 85Q14 83 .5 93Z");
      add("lowerChest","M.5 93Q14 83 33 85Q39 91 42 100Q23 99 12 104Q1 108 .5 100Z");
      add("obliques","M1 106Q24 99 41 101L32 121Q25 140 29 151L10 178Q20 146 17 126Q15 114 1 111Z");
      add("abs","M.5 112Q17 114 16 128Q8 124 .5 127Z M.5 128Q9 125 16 129L15 141Q6 138 .5 140Z M.5 141Q10 139 15 142L13 155Q7 153 .5 154Z M.5 155L13 156Q11 172 4 185H.5Z");
    }
    const torso=panels.join("");
    panels.length=0;
    add("hips",`M23 155Q38 171 42 194L33 185 21 173Z`);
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
    const hand="M64 171L76 163Q82 167 86 178Q87 184 82 180L79 176L81 195Q79 199 77 195L76 185L76 199Q74 202 72 199L71 187L71 198Q69 201 67 198L66 186L66 195Q63 198 62 194Q61 182 64 171Z";
    const foot=back?"M22 366H38Q39 374 48 378Q53 381 49 385L41 386Q38 395 27 394Q20 394 21 386Z":"M22 366H38Q41 377 51 384Q57 394 48 394Q35 394 21 387Z";
    return `<g transform="scale(1.07 1)">
        <path d="${leg}" fill="#e7e7ee" stroke="none"/>
        <path d="${foot}" fill="#f5f4fa" stroke="none"/>
      </g>
      <g transform="scale(.88 1)">
        <path d="${top}" fill="#e7e7ee" stroke="none"/>
        <path d="${hand}" fill="#f5f4fa" stroke="none"/>
        ${torso}
      </g>
      <g transform="scale(1.07 1)">${legs}</g>`;
  }

  // A continuous figure in a full-length training suit, with mirrored hit regions.
  function figure(back,female,stats) {
    const id=back?"posterior":"anterior";
    const panels=[];
    function add(key,d) {
      const points=stats[key].points;
      const colour=tier(points);
      panels.push(`<path data-muscle="${key}" fill="url(#${id}${colour})" d="${d}"><title>${labels[key]} · ${points} pts</title></path>`);
    }
    const half=(female ? femaleFigure(back,add,panels) : maleFigure(back,add,panels))
      .replaceAll(/#(?:ebebf3|e7e7ee|f5f4fa)/g,`url(#${id}-suit)`);
    const head=`<g stroke="none">
      <path fill="#677688" d="M-10 42H10V59Q0 65 -10 59Z"/>
      <ellipse cy="29" rx="${female?18:19}" ry="24" fill="url(#${id}-hood)"/>
    </g>`;
    // A stepped highlight gives metal a sharper reflection than wood.
    const palettes=[
      ["844624","e8af78","bf8050","8e522f"],["953f26","ffb98a","d26e46","94492d"],
      ["4d586e","b0bdce","8391a8","596782"],["626f86","f4faff","acbfd6","73889d"],
      ["b07414","fff2ac","ffcb4d","c48411"],["287e96","f4ffff","88f9f1","32a6b8"]
    ];
    return `<svg viewBox="-102 -3 204 404" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-hood" cx=".4" cy=".28" r=".8">
          <stop stop-color="#b8c6d4"/><stop offset="1" stop-color="#536377"/>
        </radialGradient>
        <linearGradient id="${id}-suit" x2=".8" y2=".36">
          <stop stop-color="#afbdcb"/><stop offset=".65" stop-color="#728498"/><stop offset="1" stop-color="#526176"/>
        </linearGradient>
        ${palettes.map(([edge,glint,face,shade],i)=>
          `<linearGradient id="${id}${i}" x2=".86" y2=".42">
            <stop stop-color="#${edge}"/><stop offset=".31" stop-color="#${glint}"/>
            <stop offset="${i===0 ? .66 : i===5 ? .32 : .45}" stop-color="#${face}"/>
            <stop offset=".82" stop-color="#${face}"/><stop offset="1" stop-color="#${shade}"/>
          </linearGradient>`).join("")}
      </defs>
      <g stroke="#211e26" stroke-opacity=".78" stroke-width=".95" stroke-linejoin="round">
        ${half}<g transform="scale(-1 1)">${half}</g>${head}
      </g></svg>`;
  }

  let selected="upperChest";
  function render(profile,sessions,today) {
    const root=document.getElementById("muscle-map");
    if (!root) return;
    if (!["Male","Female"].includes(profile.gender)) {
      root.innerHTML='<h2>Muscle levels</h2><p>Choose your gender in Edit profile to see your muscle map.</p>';
      root.onclick=null;
      return;
    }
    const stats=score(sessions,today,profile);
    // Preserve unseen upgrades when the map is rebuilt behind another tab.
    // Clearing the map on sign-out also clears this comparison.
    const upgrades=new Set();
    for (const button of root.querySelectorAll(".mm-list button[data-tier]")) {
      const key=button.dataset.muscle;
      const change=tier(stats[key].points)-Number(button.dataset.tier);
      if (change>0 || (change===0 && button.classList.contains("mm-upgrade"))) upgrades.add(key);
    }
    root.innerHTML=`<div class="mm-head"><div><p class="eyebrow">Training history</p><h2>Muscle levels</h2></div>
      <div class="mm-key">${stages.map(([name,min,color])=>`<span style="--metal:${color}">${name} · ${min}</span>`).join("")}</div></div>
      <p class="mm-hint">Select a muscle on the map or in the list to see its progress.</p>
      <div class="mm-body"><div class="mm-map">${["Front","Back"].map((side,i)=>`<figure>${figure(i,profile.gender==="Female",stats)}<figcaption>${side}</figcaption></figure>`).join("")}</div>
      <div class="mm-info"><div class="mm-readout" aria-live="polite"></div>
      <div class="mm-list">${Object.entries(labels).map(([key,name])=>{
        const level=tier(stats[key].points);
        const [material,,color]=stages[level];
        return `<button type="button" data-tier="${level}" data-muscle="${key}" style="--metal:${color}">${name}<small>${material}</small></button>`;
      }).join("")}</div></div></div>
      <details><summary>How muscles level up</summary><p>Each set helps the muscles you use. The main muscles earn more points than the ones that help.</p>
      <p>Each muscle has a daily limit. Once you reach it, that muscle can earn points again tomorrow.</p>
      <p>Levels show your training history. They don’t measure muscle size or change your rank.</p></details>`;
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
        <div class="mm-bar" role="progressbar" aria-label="${labels[key]} level progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(percent)}"><div style="width:${percent}%"></div></div>
        <b>${next?Math.round((next[1]-points)*100)/100+" pts to "+next[0]:name+" reached · Highest level"}</b>
        <details><summary>Exercises that count</summary>${examples.map(([move,credits])=>`<div class="mm-move"><span>${move}</span><strong>${credits[key]===2?"Main":"Support"}</strong></div>`).join("")}</details></div>`;
    }
    root.onclick=event=>{
      const hit=event.target.closest("[data-muscle]");
      if (hit) {
        select(hit.dataset.muscle);
        const panel=root.querySelector(".mm-readout");
        if (panel.getBoundingClientRect().bottom>window.innerHeight-80 || panel.getBoundingClientRect().top<60) {
          panel.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
        }
      }
    };
    if (!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      for (const node of root.querySelectorAll("[data-muscle]")) {
        if (!upgrades.has(node.dataset.muscle)) continue;
        node.classList.add("mm-upgrade");
        node.addEventListener("animationend",()=>node.classList.remove("mm-upgrade"),{once:true});
      }
    }
    select(selected);
  }
  return {render,score,tier,labels,stages,moves,recordBonus};
})();
