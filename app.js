const STORAGE_KEY = "rise-data-v1";
const LEGACY_STORAGE_KEY = "ironlog-data-v1";
const ACCOUNTS_STORAGE_KEY = "rise-accounts-v1";
const REMEMBERED_ACCOUNT_KEY = "rise-remembered-account-v1";
const REMEMBERED_KEY_DATABASE = "rise-device-session-v1";
const INSTALLED_APP_KEY = "rise-installed-app-v1";
const PENDING_SYNC_KEY = "rise-pending-sync-v1";
const VAULT_VERSION = 1;
const PBKDF2_ITERATIONS = 310000;
const WEIGHTED_EXERCISES = [
  "Bicep curls",
  "Hammer curls",
  "Bench press",
  "Power clean",
  "Clean and jerk",
  "Snatch",
  "Hang clean",
  "Dumbbell press",
  "Incline bench press",
  "Incline dumbbell press",
  "Shoulder press",
  "Lateral raises",
  "Rows",
  "Shrugs",
  "Forearm curls",
  "Barbell curls",
  "Reverse curls",
  "Dumbbell flyes",
  "Hitler Salutes",
  "Skull crushers",
  "Barbell squats",
  "Deadlift",
  "Cable flyes",
  "Decline bench press",
  "Pec deck",
  "Lat pulldowns",
  "Seated cable rows",
  "Single-arm dumbbell rows",
  "T-bar rows",
  "Front raises",
  "Reverse flyes",
  "Face pulls",
  "Arnold press",
  "Preacher curls",
  "Concentration curls",
  "Incline dumbbell curls",
  "Tricep pushdowns",
  "Overhead tricep extensions",
  "Leg press",
  "Leg extensions",
  "Leg curls",
  "Romanian deadlifts",
  "Weighted lunges",
  "Hip thrusts",
  "Weighted calf raises",
  "Reverse wrist curls",
  "Farmer’s carries",
  "Front squats",
  "Goblet squats",
  "Hack squats",
  "Smith machine squats",
  "Box squats",
  "Dumbbell squats",
  "Weighted step-ups",
  "Barbell split squats",
  "Dumbbell walking lunges",
  "Weighted Bulgarian split squats",
  "Belt squats",
  "Landmine squats",
  "Sumo squats",
  "Weighted lateral lunges",
  "Sumo deadlift",
  "Trap bar deadlift",
  "Dumbbell deadlift",
  "Rack pulls",
  "Good mornings",
  "Single-leg Romanian deadlifts",
  "Kettlebell swings",
  "Stiff-leg deadlifts",
  "Barbell glute bridges",
  "Machine hip thrusts",
  "Hip abduction machine",
  "Hip adduction machine",
  "Seated leg curls",
  "Lying leg curls",
  "Single-leg curls",
  "Single-leg press",
  "Seated calf raises",
  "Leg press calf raises",
  "Standing calf machine",
  "Weighted tibialis raises",
  "Machine chest press",
  "Dumbbell floor press",
  "Smith machine bench press",
  "Barbell floor press",
  "Incline machine press",
  "Incline Smith machine press",
  "Decline dumbbell press",
  "Weighted dips",
  "Incline dumbbell flyes",
  "Close-grip bench press",
  "Dumbbell kickbacks",
  "EZ-bar overhead extensions",
  "Seated dip machine",
  "EZ-bar curls",
  "Spider curls",
  "Zottman curls",
  "Cross-body hammer curls",
  "Machine curls",
  "Weighted chin-ups",
  "Military press",
  "Seated dumbbell shoulder press",
  "Machine shoulder press",
  "Landmine press",
  "Push press",
  "Machine lateral raises",
  "Dumbbell upright rows",
  "Reverse pec deck",
  "Bent-over rear delt raises",
  "Bent-over barbell rows",
  "Chest-supported dumbbell rows",
  "Pendlay rows",
  "Machine rows",
  "Landmine rows",
  "Seal rows",
  "Weighted pull-ups",
  "Machine pulldowns",
  "Dumbbell pullovers",
  "Weighted crunches",
  "Machine crunches",
  "Weighted sit-ups",
  "Dumbbell side bends",
  "Weighted Russian twists",
  "Cable curls",
  "Cable hammer curls",
  "Bayesian cable curls",
  "Cable preacher curls",
  "High cable curls",
  "Single-arm cable curls",
  "Cable concentration curls",
  "Reverse cable curls",
  "Cable wrist curls",
  "Reverse cable wrist curls",
  "Cable rope pushdowns",
  "Reverse-grip cable pushdowns",
  "Single-arm cable pushdowns",
  "Overhead cable tricep extensions",
  "Cable tricep kickbacks",
  "Cross-body cable tricep extensions",
  "Lying cable tricep extensions",
  "Low-to-high cable flyes",
  "High-to-low cable flyes",
  "Single-arm cable flyes",
  "Standing cable chest press",
  "Single-arm cable chest press",
  "Incline cable chest press",
  "Decline cable chest press",
  "Cable shoulder press",
  "Cable front raises",
  "Cable lateral raises",
  "Lean-away cable lateral raises",
  "Cable upright rows",
  "Reverse cable flyes",
  "Cable rear delt rows",
  "Cable shrugs",
  "Single-arm cable rows",
  "Wide-grip cable rows",
  "Standing cable rows",
  "High cable rows",
  "Chest-supported cable rows",
  "Single-arm cable pulldowns",
  "Close-grip cable pulldowns",
  "Reverse-grip cable pulldowns",
  "Neutral-grip cable pulldowns",
  "Straight-arm cable pulldowns",
  "Cable pullovers",
  "Kneeling cable crunches",
  "Standing cable crunches",
  "Cable reverse crunches",
  "Cable woodchops",
  "Low-to-high cable chops",
  "Cable Pallof press",
  "Cable side bends",
  "Cable torso rotations",
  "Cable pull-throughs",
  "Cable Romanian deadlifts",
  "Cable glute kickbacks",
  "Cable squats",
  "Cable reverse lunges",
  "Cable split squats",
  "Standing cable leg curls",
  "Cable leg extensions",
  "Cable hip abductions",
  "Cable hip adductions",
  "Cable knee drives",
  "Dumbbell squeeze press",
  "Dumbbell bench press · neutral grip",
  "Machine decline chest press",
  "Single-arm machine chest press",
  "Cable floor press",
  "Cable squeeze press",
  "Single-arm dumbbell bench press",
  "Incline dumbbell squeeze press",
  "Reverse-grip bench press",
  "Landmine chest press",
  "Incline cable flyes",
  "Decline Smith machine press",
  "Decline dumbbell flyes",
  "Decline cable flyes",
  "JM press",
  "Close-grip floor press",
  "Smith machine close-grip bench press",
  "Dumbbell skull crushers",
  "Single-arm overhead tricep extensions",
  "Machine tricep extensions",
  "Cable V-bar pushdowns",
  "Single-arm overhead cable extensions",
  "Cable skull crushers",
  "Cable katana extensions",
  "Dumbbell preacher curls",
  "Barbell preacher curls",
  "Cable spider curls",
  "Drag curls",
  "Alternating dumbbell curls",
  "Incline hammer curls",
  "Cable rope preacher curls",
  "EZ-bar reverse curls",
  "Double-arm cable drag curls",
  "Waiter curls",
  "Dumbbell partial curls",
  "Wrist roller curls",
  "Dumbbell wrist rotations",
  "Behind-the-back wrist curls",
  "Plate pinches · reps",
  "Seated barbell shoulder press",
  "Standing dumbbell shoulder press",
  "Single-arm dumbbell shoulder press",
  "Single-arm cable shoulder press",
  "Z press",
  "Bradford press",
  "Smith machine shoulder press",
  "Kettlebell strict press",
  "Seated lateral raises",
  "Incline lateral raises",
  "Lying cable lateral raises",
  "Cable Y raises",
  "Barbell upright rows",
  "Dumbbell partial lateral raises",
  "Single-arm cable front raises",
  "Plate front raises",
  "Cable external rotations",
  "Dumbbell external rotations",
  "Incline rear delt flyes",
  "Prone Y raises",
  "Prone T raises",
  "Cable high face pulls",
  "Smith machine shrugs",
  "Dumbbell shrugs",
  "Barbell shrugs",
  "Trap bar shrugs",
  "Meadows rows",
  "Chest-supported T-bar rows",
  "Smith machine rows",
  "Underhand barbell rows",
  "Dumbbell bent-over rows",
  "Kroc rows",
  "One-arm machine rows",
  "Low cable rows",
  "Kneeling cable rows",
  "Single-arm landmine rows",
  "Cable archer rows",
  "Wide-grip machine rows",
  "High machine rows",
  "Wide-grip lat pulldowns",
  "Kneeling lat pulldowns",
  "Single-arm machine pulldowns",
  "Machine pullovers",
  "Barbell pullovers",
  "Single-arm straight-arm cable pulldowns",
  "Half-kneeling cable pulldowns",
  "Pendulum squats",
  "Zercher squats",
  "Safety bar squats",
  "Heels-elevated goblet squats",
  "Dumbbell split squats",
  "Dumbbell reverse lunges",
  "Barbell walking lunges",
  "Smith machine lunges",
  "Smith machine split squats",
  "Landmine reverse lunges",
  "Single-leg extensions",
  "Horizontal leg press",
  "Narrow-stance leg press",
  "Cable goblet squats",
  "Cable step-ups",
  "Cable lateral lunges",
  "Kettlebell front squats",
  "Dumbbell Romanian deadlifts",
  "Smith machine Romanian deadlifts",
  "B-stance Romanian deadlifts",
  "Single-leg cable Romanian deadlifts",
  "Kettlebell deadlift",
  "Deficit deadlift",
  "Paused deadlift",
  "Snatch-grip deadlift",
  "Block pulls",
  "Dumbbell sumo deadlift",
  "Single-leg hip thrusts · weighted",
  "Smith machine hip thrusts",
  "Dumbbell hip thrusts",
  "Machine glute kickbacks",
  "Cable bent-knee kickbacks",
  "Cable hip thrusts",
  "Weighted frog pumps",
  "Weighted back extensions",
  "Reverse hyperextensions",
  "Cable good mornings",
  "Donkey calf raises",
  "Smith machine calf raises",
  "Dumbbell calf raises",
  "Single-leg seated calf raises",
  "Cable calf raises",
  "Decline weighted sit-ups",
  "Cable sit-ups",
  "Cable dead bugs",
  "Weighted leg raises",
  "Dumbbell crunches",
  "Cable Russian twists",
  "Cable anti-rotation walkouts",
  "Kettlebell windmills",
  "Landmine rotations",
  "Machine torso rotations",
  "Dumbbell thrusters",
  "Barbell thrusters",
  "Kettlebell clean and press",
  "Dumbbell clean and press",
  "Dumbbell snatch",
  "Kettlebell snatch",
  "Kettlebell cleans",
  "Dumbbell push press",
  "Hang power clean",
  "Power snatch",
  "Medicine ball wall throws",
  "Turkish get-ups",
  "Dumbbell renegade rows with push-up",
  "Renegade rows"
];
const BODYWEIGHT_EXERCISES = [
  "Lunges", "Box squats · bodyweight", "Sumo squats · bodyweight", "Squat to calf raises",
  "Single-leg sit-to-stands", "Kneeling squats", "Lateral bounds", "Standing knee raises",
  "Knee tucks", "Standing bicycle crunches", "Plank walkouts", "Inchworms",
  "Spiderman push-ups", "Tempo push-ups", "Kneeling diamond push-ups", "Hindu push-ups",
  "Jumping pull-ups", "Negative chin-ups", "Assisted bench dips", "Wall angels",
  "Push-ups",
  "Muscle-ups",
  "Incline push-ups",
  "Decline push-ups",
  "Archer push-ups",
  "Diamond push-ups",
  "One-arm push-ups",
  "Pull-ups",
  "Archer pull-ups",
  "Chin-ups",
  "Sit-ups",
  "Crossover sit-ups",
  "Hanging leg raises",
  "Lying leg raises",
  "Flutter kicks",
  "Plank",
  "Dead hangs",
  "Dips",
  "Squats",
  "Bulgarian split squats",
  "Calf raises",
  "Inverted rows",
  "Pike push-ups",
  "Crunches",
  "Reverse crunches",
  "Russian twists",
  "Bicycle crunches",
  "Side plank",
  "Mountain climbers",
  "Glute bridges",
  "Step-ups",
  "Bird dogs",
  "Wide push-ups",
  "Knee push-ups",
  "Clap push-ups",
  "Ring push-ups",
  "Deficit push-ups",
  "Bench dips",
  "Close-grip push-ups",
  "Bodyweight tricep extensions",
  "Handstand push-ups",
  "Elevated pike push-ups",
  "Neutral-grip pull-ups",
  "Wide-grip pull-ups",
  "Negative pull-ups",
  "Ring rows",
  "Scapular pull-ups",
  "Hanging knee raises",
  "Toes to bar",
  "V-ups",
  "Ab wheel rollouts",
  "Dead bugs",
  "Heel taps",
  "Jackknifes",
  "Plank shoulder taps",
  "Side crunches",
  "Windshield wipers",
  "Side plank dips",
  "Reverse lunges",
  "Walking lunges",
  "Jump squats",
  "Pistol squats",
  "Split squats",
  "Box jumps",
  "Forward lunges",
  "Jump lunges",
  "Single-leg glute bridges",
  "Donkey kicks",
  "Frog pumps",
  "Fire hydrants",
  "Side-lying leg raises",
  "Clamshells",
  "Lateral lunges",
  "Cossack squats",
  "Back extensions",
  "Supermans",
  "Nordic curls",
  "Sliding leg curls",
  "Single-leg calf raises",
  "Tibialis raises",
  "Burpees",
  "Hollow body hold",
  "L-sit",
  "Wall sit",
  "Copenhagen plank",
  "Bear plank",
  "Wall push-ups",
  "Scapular push-ups",
  "Hand-release push-ups",
  "Staggered push-ups",
  "Band chest press",
  "Band flyes",
  "Band-resisted push-ups",
  "Explosive push-ups",
  "Ring dips",
  "Band-assisted dips",
  "Negative dips",
  "Straight bar dips",
  "Band tricep pushdowns",
  "Band overhead tricep extensions",
  "Band curls",
  "Band hammer curls",
  "Band-assisted pull-ups",
  "Band-assisted chin-ups",
  "Close-grip pull-ups",
  "Commando pull-ups",
  "Chest-to-bar pull-ups",
  "Ring pull-ups",
  "Towel pull-ups",
  "Australian chin-ups",
  "Suspension rows",
  "Band rows",
  "Band lat pulldowns",
  "Band pull-aparts",
  "Band face pulls",
  "Band external rotations",
  "Reverse snow angels",
  "Wall slides",
  "Band shoulder press",
  "Band lateral raises",
  "Handstand shoulder taps",
  "Wall walks",
  "Banded lateral walks",
  "Monster walks with band",
  "Band hip abductions",
  "Banded clamshells",
  "Band glute kickbacks",
  "Band good mornings",
  "Band Romanian deadlifts",
  "Glute bridge march",
  "Single-leg hip thrusts",
  "Hip thrusts · bodyweight",
  "Hamstring walkouts",
  "Stability ball leg curls",
  "Glute ham raises",
  "Air squats · paused",
  "Chair squats",
  "Assisted pistol squats",
  "Shrimp squats",
  "Skater squats",
  "Curtsy lunges",
  "Lateral step-ups",
  "Step-downs",
  "Banded squats",
  "Squat pulses",
  "Sissy squats",
  "Broad jumps",
  "Tuck jumps",
  "Skater jumps",
  "Bent-knee calf raises",
  "Pogo jumps",
  "Seated bodyweight calf raises",
  "Captain’s chair knee raises",
  "Captain’s chair leg raises",
  "Hanging leg circles",
  "Hanging knee twists",
  "Seated knee tucks",
  "Scissor kicks",
  "Leg lowers",
  "Dragon flags",
  "Hollow rocks",
  "Decline sit-ups",
  "GHD sit-ups",
  "Stability ball crunches",
  "Plank jacks",
  "Plank up-downs",
  "Long-lever crunches",
  "Toe touches",
  "Body saws",
  "Suspension knee tucks",
  "Stability ball rollouts",
  "Band crunches",
  "Hanging oblique knee raises",
  "Side plank rotations",
  "Standing side crunches",
  "Band Pallof press",
  "Band woodchops",
  "High plank",
  "Long-lever plank",
  "RKC plank",
  "Single-leg plank",
  "Hollow plank",
  "Boat hold",
  "Hanging knee hold",
  "Tuck L-sit",
  "Superman hold",
  "Glute bridge hold",
  "Reverse plank",
  "Split squat hold",
  "Squat hold",
  "Flexed-arm hang",
  "Active hang",
  "Towel hang",
  "Wall handstand hold",
  "Push-up hold"
];
const CARDIO_DISTANCE_EXERCISES = [
  "Running",
  "Sprinting",
  "Walking",
  "Cycling",
  "Swimming",
  "Rowing machine",
  "Hiking",
  "Kayaking",
  "Canoeing",
  "Trail running",
  "Treadmill running",
  "Mountain biking",
  "Stationary cycling",
  "Treadmill walking",
  "Incline treadmill walking",
  "Rucking",
  "Jogging",
  "Trail walking",
  "Cross-country running",
  "Road cycling",
  "Recumbent cycling",
  "Indoor track running",
  "Stair running",
  "Speed walking",
  "Cross-country skiing",
  "Roller skating",
  "Open-water swimming",
  "Freestyle swimming",
  "Backstroke swimming",
  "Stand-up paddleboarding",
  "Outdoor rowing"
];
const CARDIO_DURATION_EXERCISES = [
  "Heavy bag work",
  "Heavy bag sprints",
  "Sparring",
  "General kickboxing",
  "General boxing",
  "Skipping rope",
  "Elliptical",
  "Stair climber",
  "Shadow boxing",
  "Pad work",
  "Battle ropes",
  "Jumping jacks",
  "Shuttle runs",
  "Football",
  "Tennis",
  "Basketball",
  "Netball",
  "Squash",
  "Dancing",
  "High knees",
  "Step aerobics",
  "Ski erg",
  "Spinning class",
  "Air bike",
  "Sled pushes",
  "Sled drags",
  "Stair climbing",
  "Hill sprints",
  "Rugby",
  "Cricket",
  "Hockey",
  "Badminton",
  "Padel",
  "Volleyball",
  "Table tennis",
  "Skating drills",
  "Muay Thai",
  "Karate",
  "Taekwondo",
  "Kickboxing drills",
  "Boxing drills",
  "Speed bag",
  "Martial arts forms",
  "Wrestling",
  "Brazilian jiu-jitsu",
  "Judo",
  "Grappling drills",
  "Indoor climbing",
  "Bouldering",
  "Rock climbing",
  "Pilates",
  "Yoga",
  "Circuit training",
  "HIIT",
  "Aerobics",
  "Bear crawls",
  "Double unders",
  "Mountain climber intervals"
];
const CARDIO_EXERCISES = [...CARDIO_DISTANCE_EXERCISES, ...CARDIO_DURATION_EXERCISES];
const isCable = name => /cable|lat pulldowns/i.test(name) || ["Face pulls", "Lat pulldowns", "Tricep pushdowns"].includes(name);
const isBand = name => /\bband(?:ed)?\b/i.test(name);
const EXERCISE_GROUPS = [
  { label: "WEIGHTED", exercises: WEIGHTED_EXERCISES.filter(name => !isCable(name)) },
  { label: "CABLE", exercises: WEIGHTED_EXERCISES.filter(isCable) },
  { label: "BODYWEIGHT", exercises: BODYWEIGHT_EXERCISES.filter(name=>!isBand(name)) },
  { label: "RESISTANCE BAND", exercises: BODYWEIGHT_EXERCISES.filter(isBand) },
  { label: "CARDIO", exercises: CARDIO_EXERCISES }
];
const MAX_EXERCISE_GROUPS = EXERCISE_GROUPS.filter(group=>group.label!=="CARDIO");
const EXERCISES = EXERCISE_GROUPS.flatMap((group) => group.exercises);
const MAX_EXERCISES = MAX_EXERCISE_GROUPS.flatMap((group) => group.exercises);
const TIMED_EXERCISES = [
  "Flutter kicks",
  "Plank",
  "Dead hangs",
  "Side plank",
  "Hollow body hold",
  "L-sit",
  "Wall sit",
  "Copenhagen plank",
  "Bear plank",
  "High plank",
  "Long-lever plank",
  "RKC plank",
  "Single-leg plank",
  "Hollow plank",
  "Boat hold",
  "Hanging knee hold",
  "Tuck L-sit",
  "Superman hold",
  "Glute bridge hold",
  "Reverse plank",
  "Split squat hold",
  "Squat hold",
  "Flexed-arm hang",
  "Active hang",
  "Towel hang",
  "Wall handstand hold",
  "Push-up hold"
];
const RECENT_EXERCISE_DAYS = 30;
const LEGACY_EXERCISE_NAMES = { "Leg raises": "Lying leg raises" };
const PROFILE_MAX_LIFTS = [
  {key:"benchPress",profileField:"benchPressMax",name:"Bench press",exercise:"Bench press",legacyExercises:["Bench Press"]},
  {key:"squat",profileField:"squatMax",name:"Barbell squat",exercise:"Barbell squats",legacyExercises:["Squat","Barbell squat"]},
  {key:"deadlift",profileField:"deadliftMax",name:"Deadlift",exercise:"Deadlift",legacyExercises:[]}
];
const RANK_PRESETS = [
  ...PROFILE_MAX_LIFTS.map(lift=>({...lift,metric:"kg",unit:"kg",kind:"e1rm"})),
  ...[["pullups","Pull-ups"],["dips","Dips"],["hangingLegRaises","Hanging leg raises"]]
    .map(([key,name])=>({key,profileField:key,name,exercise:name,metric:"reps",unit:"reps",kind:"reps"}))
];
const OPTIONAL_GROUPS = [
  {label:"Pressing", metric:"kg", exercises:["Machine chest press","Military press","Shoulder press","Incline bench press","Decline bench press","Close-grip bench press","Dumbbell press","Incline dumbbell press","Push press","Weighted dips"]},
  {label:"Pulling", metric:"kg", exercises:["Bent-over barbell rows","Pendlay rows","T-bar rows","Lat pulldowns","Seated cable rows","Barbell curls","Bicep curls","Weighted pull-ups","Weighted chin-ups"]},
  {label:"Legs & hips", metric:"kg", exercises:["Goblet squats","Dumbbell squats","Smith machine squats","Front squats","Leg press","Hack squats","Romanian deadlifts","Sumo deadlift","Trap bar deadlift","Hip thrusts"]},
  {label:"Olympic lifts & variations", metric:"kg", exercises:["Power clean","Hang clean","Clean and jerk","Snatch"]},
  {label:"Bodyweight", metric:"reps", exercises:["Glute bridges","Bench dips","Incline push-ups","Chair squats","Split squats","Lunges","Crunches","Hanging knee raises","Band-assisted pull-ups","Negative pull-ups","Knee push-ups","Lying leg raises","Reverse crunches","Push-ups","Muscle-ups","Chin-ups","Sit-ups","Squats","Diamond push-ups","Handstand push-ups","Pistol squats","Inverted rows","Burpees","Toes to bar"]}
];
const OPTIONAL_PRESETS = OPTIONAL_GROUPS.flatMap(({metric,exercises})=>exercises.map(name=>({
  key:"extra-"+name.toLowerCase().replaceAll(" ","-"), name, exercise:name, optional:true,
  metric, unit:metric, kind:metric==="kg" ? "e1rm" : "reps",
  legacyExercises:name==="Bicep curls" ? ["Bicep Curl"] : []
})));
const ALL_PRESETS = [...RANK_PRESETS,...OPTIONAL_PRESETS];
const BASELINE_OPTIONS = {
  benchPress:["Machine chest press","Dumbbell press","Incline bench press","Incline push-ups","Shoulder press"],
  squat:["Squats","Chair squats","Split squats","Lunges","Goblet squats","Dumbbell squats","Smith machine squats","Leg press","Hack squats","Front squats"],
  deadlift:["Glute bridges","Romanian deadlifts","Trap bar deadlift","Hip thrusts","Sumo deadlift"],
  pullups:["Inverted rows","Chin-ups","Band-assisted pull-ups","Negative pull-ups"],
  dips:["Bench dips","Push-ups","Knee push-ups","Diamond push-ups"],
  hangingLegRaises:["Hanging knee raises","Crunches","Lying leg raises","Reverse crunches","Sit-ups"]
};
function baselineChoices(slot) {
  return [slot,...BASELINE_OPTIONS[slot.key].map(rankPresetForName)];
}
function selectedBaselines(profile) {
  return RANK_PRESETS.map(slot=>baselineChoices(slot).find(p=>p.key===profile?.baselineChoices?.[slot.key]) || slot);
}
function maxGroups(profile) {
  const active=selectedBaselines(profile);
  return [
    ...["reps","kg"].map(metric=>({label:"Baseline · "+metric,exercises:active.filter(p=>p.metric===metric).map(p=>p.exercise)})),
    {label:"Other lifts & reps",exercises:RANK_PRESETS.filter(p=>!active.includes(p)).map(p=>p.exercise)},
    ...OPTIONAL_GROUPS.map(group=>({...group,exercises:group.exercises.filter(name=>!active.includes(rankPresetForName(name)))}))
  ];
}
const RANKS = [
  { id: "sleeper", name: "Novice", threshold: 0, symbol: "◌", kicker: "RANK 01 · THE BEGINNING", motto: "Every journey begins with a first step." },
  { id: "awakened", name: "Contender", threshold: 300, symbol: "✦", kicker: "RANK 02 · FIRST SPARK", motto: "You have entered the climb." },
  { id: "ascended", name: "Challenger", threshold: 800, symbol: "⚡", kicker: "RANK 03 · BREAK THE SKY", motto: "You are rising beyond the old limits." },
  { id: "transcended", name: "Expert", threshold: 1600, symbol: "✧", kicker: "RANK 04 · BEYOND FORM", motto: "Discipline is becoming transformation." },
  { id: "supreme", name: "Master", threshold: 2800, symbol: "✹", kicker: "RANK 05 · FORCE OF NATURE", motto: "Your strength changes the atmosphere." },
  { id: "sacred", name: "Grandmaster", threshold: 4500, symbol: "❖", kicker: "RANK 06 · THE UNTOUCHED", motto: "Mastery, earned one impossible rep at a time." },
  { id: "divine", name: "Champion", threshold: 7000, symbol: "☼", kicker: "RANK 07 · ASCENDANT", motto: "You have become the standard." },
  { id: "legend", name: "Legend", threshold: 10000, symbol: "★", kicker: "RANK 08 · LEGENDARY", motto: "Your work inspires the next generation." },
  { id: "mythic", name: "Mythic", threshold: 15000, symbol: "✷", kicker: "RANK 09 · MYTH MADE REAL", motto: "You have pushed beyond the extraordinary." },
  { id: "overlord", name: "Overlord", threshold: 22000, symbol: "♛", kicker: "RANK 10 · THE PINNACLE", motto: "You stand above every limit." }
];
// Rows follow the portrait sheets. The last number is the RANKS index.
// Older profiles only recorded IDs. Preserve the amounts they actually spent.
const ORIGINAL_PRICES = { frostwolf:25, spartan:50, minotaur:75, cerberus:100, phoenix:125 };
// Stable IDs live inside the encrypted profile. Thresholds never depend on list order.
const BADGES = [
  ["spark","First spark","trainingRun",1,"consecutive workout days"],
  ["charged","Charged","trainingRun",3,"consecutive workout days"],
  ["lightning","Lightning week","trainingRun",7,"consecutive workout days"],
  ["firebird","Firebird","trainingRun",10,"consecutive workout days","solara"],
  ["steady","Steady rhythm","routine",14,"days in a row with workouts or planned rest","contour"],
  ["current","Unbroken","routine",30,"days in a row with workouts or planned rest"],
  ["firstset","On the board","sets",1,"completed sets"],
  ["warmup","In motion","sets",25,"completed sets"],
  ["century","Century club","sets",100,"completed sets","caldera"],
  ["quarter","Iron habit","sets",250,"completed sets"],
  ["bell","Heavy metal","sets",500,"completed sets","warden"],
  ["plate","Full stack","sets",1000,"completed sets"],
  ["trail","Trailhead","days",5,"different training days"],
  ["hill","First ascent","days",10,"different training days","neon"],
  ["route","Pathfinder","days",25,"different training days"],
  ["trek","Expedition","days",50,"different training days","stag"],
  ["flags","Long haul","days",100,"different training days"],
  ["summit","Summit","days",200,"different training days"],
  ["gem","New look","avatars",1,"avatars bought with gems"],
  ["vault","Collector","avatars",5,"avatars bought with gems","tusker"],
  ["regalia","Royal wardrobe","avatars",10,"avatars bought with gems"],
  ["decor","Room makeover","walls",1,"backgrounds bought with gems"],
  ["curator","Curator","walls",5,"backgrounds bought with gems","skyrealm"],
  ["orbiting","Gem orbit","earnings",1000,"lifetime gems earned"],
  ["mix","Mix it up","moves",3,"different exercises logged"],
  ["range","Range finder","moves",10,"different exercises logged"],
  ["flight","Take flight","moves",25,"different exercises logged"],
  ["atlas","Atlas","moves",40,"different exercises logged"],
  ["plan","Blueprint","templates",1,"saved workout templates"],
  ["playbook","Playbook","templates",3,"saved workout templates"],
  ["lift","Lift off","rank",1,"rank promotions"],
  ["dawn","Daybreak","rank",3,"rank promotions"],
  ["wings","Wings of gold","rank",5,"rank promotions"],
  ["ace","Ace","rank",7,"rank promotions"],
  ["crest","Crowned","rank",9,"rank promotions"],
  ["legacy","Legacy","sessions",100,"workouts logged"],
  ["roots","Roots","weeks",2,"different weeks with a workout"],
  ["evergreen","Evergreen","weeks",4,"different weeks with a workout","chameleon"],
  ["compass","True north","weeks",12,"different weeks with a workout"],
  ["season","Season pass","months",3,"different months with a workout"],
  ["solstice","Solstice","months",6,"different months with a workout","moonlit"],
  ["annual","Full circle","months",12,"different months with a workout"],
  ["stride","Stride","cardioDays",3,"days with cardio"],
  ["pace","Set the pace","cardioDays",10,"days with cardio","manta"],
  ["voltage","Voltage","cardioDays",25,"days with cardio","thunder"],
  ["engine","Endurance","cardioDays",50,"days with cardio"],
  ["switchback","Switchback","cardioMoves",3,"different cardio activities"],
  ["finish","Across the line","cardioMoves",6,"different cardio activities","scorpion"],
  ["forge","In the forge","weightedDays",5,"days with weighted exercises"],
  ["foundry","Foundry","weightedDays",25,"days with weighted exercises","bison"],
  ["control","Body control","bodyDays",5,"days with bodyweight exercises"],
  ["gravity","Defy gravity","bodyDays",25,"days with bodyweight exercises","bat"],
  ["versatile","Versatile","mixedDays",3,"days with both cardio and strength work"],
  ["hybrid","Hybrid","mixedDays",10,"days with both cardio and strength work"],
  ["equinox","Equinox","mixedDays",25,"days with both cardio and strength work"],
  ["galaxy","Galaxy","moves",60,"different exercises logged"],
  ["constellation","Constellation","templates",5,"saved workout templates"],
  ["facet","Many facets","avatars",15,"avatars bought with gems","unicorn"],
  ["exhibit","Exhibition","walls",10,"backgrounds bought with gems"],
  ["royal","Royal reserve","earnings",5000,"lifetime gems earned"]
].map(([id,name,metric,target,description,reward],icon)=>({id,name,metric,target,description,reward,icon}));
const badgeFor = id => BADGES.find(b=>b.reward===id);
function ownsItem(profile,item) {
  return item.badge ? !!profile?.achievements?.includes(item.badge.id) : !!profile?.purchases?.includes(item.id);
}
const GEM_PRICES = {
  frostwolf:60, spartan:180, minotaur:300, cerberus:420, phoenix:540,
  apex:120, rewind:120, abyss:240, orbit:360, outlaw:240, anubis:540,
  pulse:300, jester:360, riptide:240, aerosol:360, relic:480, inferno:720,
  shogun:720, crimson:480, vega:660, snowcat:360, zola:720, mantis:300,
  rhino:420, tempest:780, plague:540, orca:360, blaze:600, amethyst:720, nitro:420,
  kingfisher:60, ram:180, diver:360, buzz:120, mystic:540, wilddog:240,
  polarBear:420, redpanda:180, powder:300, dart:120, engineer:480, peacock:600,
  emberfox:120, hare:60, rooster:180, sailfish:240,
  octo:300, turtle:180, reef:360, penguin:120, croc:300,
  hornbill:240, giraffe:180, beetle:120, roo:240, coyote:420,
  flamingo:180, sablecat:120, lunaMoth:300, butterfly:240,
  kudu:180, wolverine:360, snowyowl:240, basilisk:420, firemane:480, vulture:240, jackal:300, marlin:180, sabretooth:540, kirin:600
};
const WALLPAPERS = [
  {id:"cederberg", name:"Cederberg Stars", price:480},
  {id:"atlantic", name:"Atlantic Swell", price:360},
  {id:"carbon", name:"Carbon Flow", price:240},
  {id:"drivetrain", name:"Drivetrain", price:300},
  {id:"beacon", name:"Beacon", price:360},
  {id:"courtside", name:"Courtside", price:300},
  {id:"glacial", name:"Glacial Vault", price:420},
  {id:"berg", name:"Drakensberg", price:480},
  {id:"nightrail", name:"Night Rail", price:540},
  {id:"saturn", name:"Saturn", price:600},
  {id:"mainspring", name:"Mainspring", price:360},
  {id:"lanes", name:"Trackside", price:180},
  {id:"kelp", name:"Kelp Forest", price:240},
  {id:"thunder", name:"Highveld Storm", price:0},
  {id:"swell", name:"Breakwater", price:300},
  {id:"form", name:"Form Study", price:120},
  {id:"bamboo", name:"Firefly Grove", price:420},
  {id:"moonlit", name:"Moonlit Pines", price:0},
  {id:"highveld", name:"Highveld", price:240},
  {id:"redline", name:"Redline", price:300},
  {id:"undertow", name:"Undertow", price:360},
  {id:"afterhours", name:"After Hours", price:480},
  {id:"moonrise", name:"Moonrise", price:540},
  {id:"fynbos", name:"Fynbos Ridge", price:300},
  {id:"circuit", name:"Night Circuit", price:420},
  {id:"polar", name:"Polar Drift", price:540},
  {id:"grove", name:"Quiet Grove", price:600},
  {id:"eclipse", name:"Solar Eclipse", price:720},
  {id:"savanna", name:"Bushveld", price:120},
  {id:"ripple", name:"Blue Hour", price:180},
  {id:"pagoda", name:"Red Moon", price:300},
  {id:"nighttrain", name:"Midnight Express", price:360},
  {id:"quartz", name:"Quartz", price:420},
  {id:"dunes", name:"Sossusvlei", price:480},
  {id:"medusa", name:"Abyssal Bloom", price:540},
  {id:"alpine", name:"First Light", price:600},
  {id:"neon", name:"Neon Rain", price:0},
  {id:"contour", name:"Contours", price:0},
  {id:"caldera", name:"Molten Tide", price:0},
  {id:"skyrealm", name:"Sky Realm", price:0}
].map(w=>({...w,badge:badgeFor(w.id)}));
const AVATARS = [
  ["dragon","Dragon",7], ["phoenix","Phoenix",6], ["griffin","Eagle",0], ["cerberus","Cerberus",4],
  ["valkyrie","Valkyrie",2], ["titan","Titan",5], ["kitsune","Kitsune",0], ["minotaur","Minotaur",3],
  ["frostwolf","Frostwolf",1], ["ninja","Ninja",0], ["panther","Panther",0], ["spartan","Spartan",2],
  ["raven","Raven",0], ["lynx","Lynx",0], ["barn-owl","Owl",0], ["cobra","Cobra",0],
  ["springbok","Springbok",0], ["badger","Badger",0], ["fire-tiger","Tiger",1], ["oni","Oni",3],
  ["lion","Sun Lion",4], ["ice-king","Ice King",6], ["leviathan","Leviathan",8], ["emperor","Emperor",9],
  ["apex","Apex"], ["rewind","Rewind"], ["abyss","Abyss"], ["orbit","Orbit"],
  ["outlaw","Outlaw"], ["anubis","Anubis"], ["pulse","Pulse"], ["jester","Jester"],
  ["riptide","Riptide"], ["aerosol","Aerosol"], ["relic","Relic"], ["inferno","Inferno"],
  ["shogun","Shogun"], ["crimson","Red Fury"], ["vega","Vega"], ["snowcat","Snow Leopard"],
  ["zola","Queen Zola"], ["mantis","Mantis"], ["rhino","Rhino"], ["tempest","Tempest"],
  ["plague","Plague Doctor"], ["orca","Orca"], ["blaze","Blaze"], ["amethyst","Amethyst"],
  ["nitro","Nitro"],
  ["kingfisher","Kingfisher"], ["ram","Ram"], ["diver","Diver"], ["buzz","Buzz"],
  ["mystic","Mystic"], ["wilddog","Wild Dog"], ["polarBear","Polar Bear"], ["redpanda","Red Panda"],
  ["powder","Powder"], ["dart","Dart"], ["engineer","Engineer"], ["peacock","Peacock"],
  ["solara","Solara"], ["warden","Void Warden"], ["stag","Astral Stag"], ["tusker","Tusker"],
  ["emberfox","Ember Fox"], ["hare","Hare"], ["rooster","Rooster"], ["scorpion","Scorpion"], ["sailfish","Sailfish"], ["bison","Bison"],
  ["octo","Octopus"], ["turtle","Turtle"], ["reef","Reef Shark"], ["penguin","Penguin"], ["manta","Manta"], ["croc","Croc"],
  ["hornbill","Hornbill"], ["giraffe","Giraffe"], ["beetle","Beetle"], ["roo","Kangaroo"], ["coyote","Coyote"], ["chameleon","Chameleon"],
  ["bat","Bat"], ["flamingo","Flamingo"], ["sablecat","Sable Cat"], ["lunaMoth","Luna Moth"], ["unicorn","Unicorn"], ["butterfly","Butterfly"],
  ["kudu", "Kudu"], ["wolverine", "Wolverine"], ["snowyowl", "Snowy Owl"], ["basilisk", "Basilisk"], ["firemane", "Fire Mane"], ["vulture", "Vulture"], ["jackal", "Jackal"], ["marlin", "Marlin"], ["sabretooth", "Sabretooth"], ["kirin", "Kirin"]
].map(([id,name,rank],index)=>{
  const sheet=index>=89?6:index>=65?5:index>=49?4:index>=36?3:Math.floor(index/12);
  const cell=index-[0,12,24,36,49,65,89][sheet];
  const columns=sheet===6?5:sheet===5?6:4;
  return {id,name,rank:GEM_PRICES[id]?null:rank,price:GEM_PRICES[id]||0,badge:badgeFor(id),sheet,
    position:`${cell%columns*100/(columns-1)}% ${Math.floor(cell/columns)*100/(sheet===6?1:sheet>=3?3:2)}%`};
}).sort((a,b)=>(a.rank ?? (a.badge?.id ? .75 : .5))-(b.rank ?? (b.badge?.id ? .75 : .5)));
const LEGACY_AVATARS = {
  wolf: "cerberus",
  tiger: "minotaur",
  eagle: "griffin",
  bear: "titan",
  fox: "kitsune",
  owl: "valkyrie",
  bull: "minotaur"
};
const EXERCISE_ICONS = {
  "Bench press": "↗",
  "Bicep curls": "◉",
  "Hammer curls": "◉",
  "Dumbbell press": "↗",
  "Incline bench press": "↗",
  "Incline dumbbell press": "↗",
  "Shoulder press": "↑",
  "Lateral raises": "↔",
  "Rows": "↙",
  "Shrugs": "↗",
  "Forearm curls": "◉",
  "Barbell curls": "◉",
  "Reverse curls": "◉",
  "Dumbbell flyes": "↔",
  "Hitler Salutes": "↑",
  "Crossover sit-ups": "⤨",
  "Skull crushers": "↓",
  "Barbell squats": "⌄",
  "Deadlift": "↗",
  "Incline push-ups": "↑",
  "Decline push-ups": "↑",
  "Archer push-ups": "↑",
  "Diamond push-ups": "↑",
  "One-arm push-ups": "↑",
  "Push-ups": "↑",
  "Pull-ups": "⌃",
  "Archer pull-ups": "⌃",
  "Chin-ups": "⌃",
  "Sit-ups": "⌁",
  "Hanging leg raises": "⌁",
  "Lying leg raises": "⌁",
  "Flutter kicks": "⌁",
  "Plank": "—",
  "Dead hangs": "⌃",
  "Dips": "↓",
  "Squats": "⌄",
  "Bulgarian split squats": "⌄",
  "Calf raises": "↑",
  "Inverted rows": "↙"
};
const initialStorage = loadStoredData();
const state = emptyState();
let accounts = initialStorage.accounts;
let activeAccountId = null;
let vaultRecord = null;
let migrationData = initialStorage.migration;
let migrationKey = initialStorage.migrationKey;
let sessionKey = null;
let isAuthenticated = false;
let authMode = "";
let cloudRevision = 0;
const appScriptUrl = document.currentScript?.src;
const firebaseClientUrl = appScriptUrl
  ? new URL("./firebase-client.js?v=10", appScriptUrl).href
  : new URL("./firebase-client.js?v=10", document.baseURI).href;
// Loading the app and opening a remembered vault must not require the Firebase CDN.
let clientPromise;
function cloudClient() {
  if (!navigator.onLine) throw new Error("Connect to the internet to sign in or create an account.");
  if (!clientPromise) {
    clientPromise = import(firebaseClientUrl).then(async cloud => {
      // Complete an offline sign-out before reusing the Firebase client.
      if (!localStorage.getItem(REMEMBERED_ACCOUNT_KEY) && !isAuthenticated) {
        const user = await getCurrentFirebaseUser(cloud);
        if (user) await cloud.signOut(cloud.auth);
      }
      return cloud;
    }).catch(error => {
      clientPromise = null;
      throw error;
    });
  }
  return clientPromise;
}

let selectedDate = localDate(new Date());
let visibleMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let draftExercises = [];
let sessionMode = "log";
let editingTemplateId = null;
let avatarChanged = false;
let selectedAvatar = equippedAvatar(state.profile).id;
let selectedProgressionExercise = null;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function emptyState() {
  return { backupId:null, draft:null, profile: null, sessions: [], weighIns: [], nutritionEntries: [], nutrition: NutritionModel.settings(), maxEntries: [], prHistory: [], savedSessions: [], timerLayouts: [], plans: [], restDays: [], goals: [] };
}

function loadStoredData() {
  try {
    const storedAccounts = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    const accounts = storedAccounts ? JSON.parse(storedAccounts).accounts : [];
    if (!Array.isArray(accounts)) throw new Error("The saved account list is invalid.");
    let migration = null;
    let migrationKey = null;
    for (const key of [STORAGE_KEY, LEGACY_STORAGE_KEY]) {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const saved = JSON.parse(raw);
      if (saved.vaultVersion === VAULT_VERSION) {
        if (!accounts.some((account) => account.id === saved.salt)) {
          accounts.push({ id: saved.salt, label: "Existing account", vault: saved });
        }
      } else if (saved.profile && !migration) {
        migration = saved;
        migrationKey = key;
      }
    }
    return { accounts, migration, migrationKey };
  } catch (error) {
    console.error("Could not read ASCND data from this browser.", error);
    return { accounts: [], migration: null, migrationKey: null };
  }
}

function encodeBytes(bytes) {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function decodeBytes(encoded) {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function requireSecureCrypto() {
  if (!window.crypto || !window.crypto.subtle || !window.crypto.getRandomValues) {
    throw new Error("Secure password storage is unavailable. Open ASCND in a modern browser over HTTPS or localhost.");
  }
}

async function deriveVaultKey(password, salt, forWrapping = false) {
  requireSecureCrypto();
  const material = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return window.crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    forWrapping,
    ["encrypt", "decrypt"]
  );
}

// Keep offline changes separate across accounts, including the previous single-slot format.
function pendingKey(id) {
  return PENDING_SYNC_KEY + ":" + id;
}

function pendingFor(id) {
  if (!id) return null;
  for (const key of [pendingKey(id), PENDING_SYNC_KEY]) {
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    let item;
    try { item = JSON.parse(raw); } catch { continue; }
    if (item?.accountId === id && item.vault) return item;
  }
  return null;
}

function clearPending(id) {
  localStorage.removeItem(pendingKey(id));
  const old = localStorage.getItem(PENDING_SYNC_KEY);
  if (old && pendingFor(id)) localStorage.removeItem(PENDING_SYNC_KEY);
}

let managingData=false;
let writingVault = false;
let uploading = false;
let syncProblem = "";
let syncTimer;
let retryDelay = 5000;
let lastSynced = 0;

function scheduleSync(delay = 0) {
  clearTimeout(syncTimer);
  if (navigator.onLine && activeAccountId && isAuthenticated && pendingFor(activeAccountId)) {
    syncTimer = setTimeout(syncPendingVault, delay);
  }
}

function cacheSyncedAccount(account, vault, revision) {
  account.vault = vault;
  account.revision = revision;
  try { persistAccounts(); } catch (error) {
    console.warn("Could not update this device’s encrypted account cache.", error);
    return false;
  }
  return true;
}

async function saveState() {
  if (writingVault) throw new Error("A save is in progress. Please try again in a moment.");
  writingVault = true;
  const profile = state.profile;
  const previousRank = profile?.avatarRank;
  const previousBadges = profile?.achievements;
  let fresh=[], result;
  try {
    if (profile) profile.avatarRank = earnedAvatarRank();
    if(profile) fresh=awardBadges(state);
    result=await writeVault();
  } catch (error) {
    globalThis.ascndDiagnostics?.record("save",error,"app.js");
    if (profile) { profile.avatarRank = previousRank; profile.achievements = previousBadges; }
    throw error;
  } finally {
    writingVault = false;
    scheduleSync();
    updateSyncStatus();
  }
  if(profile && profile===state.profile && Number.isInteger(previousRank) && profile.avatarRank>previousRank) {
    announceBadges([{promotion:RANKS[profile.avatarRank]}]);
  }
  if(profile && profile===state.profile && fresh.length) {
    announceBadges(fresh);
    renderBadges(localDate(new Date()));
  }
  return result;
}

async function encryptAccount(data,key,salt) {
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await window.crypto.subtle.encrypt(
    { name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(data))
  );
  return {
    vaultVersion: VAULT_VERSION, salt, iv: encodeBytes(iv),
    ciphertext: encodeBytes(new Uint8Array(ciphertext))
  };
}

async function writeVault() {
  const id = activeAccountId;
  const key = sessionKey;
  const salt = vaultRecord?.salt;
  if (!key || !salt || !id) throw new Error("Unlock your ASCND account before saving changes.");
  const account = accounts.find(item => item.id === id);
  if (!account) throw new Error("The active ASCND account could not be found.");
  if (!state.backupId) state.backupId=encodeBytes(window.crypto.getRandomValues(new Uint8Array(32)));
  const nextVault = await encryptAccount(state,key,salt);
  if (vaultRecord.recovery) nextVault.recovery = vaultRecord.recovery;
  if (id !== activeAccountId || key !== sessionKey) throw new Error("This account was locked.");
  const existing = pendingFor(id);
  if (existing && existing.vault.ciphertext !== vaultRecord.ciphertext) {
    throw new Error("Another tab has unsynced edits. Reopen this account before saving.");
  }
  // A new account must be registered in the cloud before it can be used offline.
  if (!vaultRecord.ciphertext) {
    cloudRevision = await saveCloudVault(id, nextVault, 0);
    vaultRecord = nextVault;
    cacheSyncedAccount(account, nextVault, cloudRevision);
    return true;
  }
  // Each snapshot includes every earlier edit. Commit locally before network I/O.
  const pending = {
    accountId: id, revision: cloudRevision, vault: nextVault,
    attempts: existing?.attempts || []
  };
  try {
    localStorage.setItem(pendingKey(id), JSON.stringify(pending));
  } catch {
    throw new Error("Could not save on this device. Free some browser storage and try again.");
  }
  vaultRecord = nextVault;
  return false;
}

// Merge independent edits only. Deletions need a known, matching ancestor.
function combineHistory(base, local, remote) {
  const equal = (a,b) => JSON.stringify(a) === JSON.stringify(b);
  const conflict = () => { throw Object.assign(Error("Review both copies in My profile."),{code:"revision-conflict"}); };
  if (!base?.profile || !local?.profile || !remote?.profile ||
      base.profile.createdAt !== local.profile.createdAt || base.profile.createdAt !== remote.profile.createdAt) conflict();
  function merge(a,b,c,path) {
    if (equal(b,c) || equal(a,b)) return c;
    if (equal(a,c)) return b;
    if (path === "backupId" && !a) return c;
    if (path === "prHistory") return []; // Recomputed from the merged records.
    if (path === "profile.avatarRank" || path === "profile.rankCredit") return Math.max(b,c);
    if (path==="profile.maxStarts" && !a) a={};
    if (["profile","profile.maxStarts","nutrition","nutrition.history",""].includes(path) &&
        [a,b,c].every(x=>x && typeof x==="object" && !Array.isArray(x))) {
      const out = {};
      for (const k of new Set([...Object.keys(a),...Object.keys(b),...Object.keys(c)])) {
        if (["__proto__","constructor","prototype"].includes(k)) conflict();
        const value=merge(a[k],b[k],c[k],path ? path+"."+k : k);
        if (value!==undefined) out[k]=value;
      }
      return out;
    }
    if (path==="plans") { a ??= []; b ??= []; c ??= []; }
    if (path==="timerLayouts" && !a) a=[];
    if (["plans","timerLayouts","sessions","weighIns","nutritionEntries","maxEntries","savedSessions","restDays","goals",
         "nutrition.foods","nutrition.meals","nutrition.favourites","profile.achievements"].includes(path)
        && [a,b,c].every(Array.isArray)) {
      function indexed(rows) {
        const m=new Map();
        for (const row of rows) {
          const key=row?.id!=null ? "id:"+row.id : JSON.stringify(row);
          if (m.has(key)) conflict();
          m.set(key,row);
        }
        return m;
      }
      const [before,left,right]=[a,b,c].map(indexed), out=[];
      for (const key of new Set([...right.keys(),...left.keys(),...before.keys()])) {
        const row=merge(before.get(key),left.get(key),right.get(key),"record");
        if (row!==undefined) out.push(row);
      }
      return out;
    }
    conflict();
  }
  const result=merge(base,local,remote,"");
  result.prHistory=[];
  return result;
}

function archiveCopy(id,item) {
  const key=pendingKey(id)+":conflict:"+Date.now()+"-"+item.vault.iv;
  localStorage.setItem(key,JSON.stringify({...item,accountId:id}));
  return key;
}

async function reconcilePending(id,key,pending) {
  const remote=await loadCloudVault(id);
  const base=accounts.find(x=>x.id===id);
  if (!base || base.revision!==pending.revision || remote.revision<=pending.revision ||
      remote.vault.salt!==pending.vault.salt || base.vault.salt!==remote.vault.salt ||
      base.vault.recovery!==remote.vault.recovery || base.vault.recovery!==pending.vault.recovery ||
      base.vault.iv===pending.vault.iv || remote.vault.iv===base.vault.iv) return false;
  const data=combineHistory(...await Promise.all([base.vault,pending.vault,remote.vault].map(v=>decryptVaultWithKey(key,v))));
  const vault=await encryptAccount(data,key,remote.vault.salt);
  if (remote.vault.recovery) vault.recovery=remote.vault.recovery;
  if (activeAccountId!==id || sessionKey!==key || pendingFor(id)?.vault.iv!==pending.vault.iv ||
      writingVault || vaultRecord.iv!==pending.vault.iv || document.querySelector?.("dialog[open]")) return false;
  localStorage.setItem(pendingKey(id),JSON.stringify({accountId:id,vault,revision:remote.revision,attempts:[]}));
  cloudRevision=remote.revision;
  vaultRecord=vault;
  cacheSyncedAccount(base,remote.vault,remote.revision);
  hydrateState(data);
  render();
  return true;
}

async function syncPendingVault() {
  const id = activeAccountId;
  const key = sessionKey;
  if (!id || !isAuthenticated || managingData || uploading || !navigator.onLine) return;
  if (writingVault) return scheduleSync(300);
  const pending = pendingFor(id);
  if (!pending || pending.vault.ciphertext !== vaultRecord?.ciphertext) return;
  uploading = true;
  syncProblem = "";
  updateSyncStatus();
  let retry = false;
  try {
    const cloud = await cloudClient();
    const user = await getCurrentFirebaseUser(cloud);
    if (id !== activeAccountId || key !== sessionKey) return;
    if (user?.uid !== id) {
      syncProblem = "Changes saved here. Sign in again to sync this account.";
      return;
    }
    if (pendingFor(id)?.vault.iv !== pending.vault.iv) return;
    // Record an attempted upload so a lost acknowledgement can be reconciled.
    pending.attempts ||= [];
    if (!pending.attempts.includes(pending.vault.iv)) pending.attempts.push(pending.vault.iv);
    localStorage.setItem(pendingKey(id), JSON.stringify(pending));
    const cached = accounts.find(item => item.id === id);
    const base = pending.revision == null ? cached?.vault : null;
    const revision = await saveCloudVault(id, pending.vault, pending.revision, pending.attempts, base);
    if (id !== activeAccountId || key !== sessionKey) return;
    const latest = pendingFor(id);
    cloudRevision = revision;
    const account = accounts.find(item => item.id === id);
    if (!cacheSyncedAccount(account, pending.vault, revision)) {
      syncProblem = "Cloud updated. Device storage is full. Free space before reopening.";
      return;
    }
    if (latest?.vault.iv === pending.vault.iv) {
      clearPending(id);
      lastSynced = Date.now();
      if (state.profile?.community) Friends.sync();
      setTimeout(updateSyncStatus, 4000);
    } else if (latest?.attempts?.includes(pending.vault.iv)) {
      // More edits landed while the transaction was running. Send those next.
      localStorage.setItem(pendingKey(id), JSON.stringify({
        accountId:id, revision, vault:latest.vault
      }));
    }
    retryDelay = 5000;
  } catch (error) {
    if (id !== activeAccountId || key !== sessionKey) return;
    if (error.code === "revision-conflict") {
      try {
        if (await reconcilePending(id,key,pending)) { retry=true; retryDelay=100; }
      } catch { /* Keep the encrypted queue intact for manual review. */ }
      if (!retry && id===activeAccountId) syncProblem = "Sync paused. Open My profile → Data & privacy to review both copies.";
    } else {
      retry = true;
      globalThis.ascndDiagnostics?.record("sync",error,"app.js");
      syncProblem = "Saved on this device. ASCND will retry syncing automatically.";
    }
    console.warn("Pending changes remain on this device.", error);
  } finally {
    uploading = false;
    updateSyncStatus();
    if (retry) {
      scheduleSync(retryDelay);
      retryDelay = Math.min(60000, retryDelay * 2);
    } else if (!syncProblem && pendingFor(activeAccountId)?.vault?.iv !== pending.vault.iv) scheduleSync();
  }
}

async function loadForLogin(id, remote) {
  const saved = remote || await loadCloudVault(id);
  const pending = pendingFor(id);
  if (!pending) return saved;
  if (pending.vault.ciphertext === saved.vault.ciphertext) {
    clearPending(id);
    return saved;
  }
  const sameBase = pending.revision == null &&
    accounts.find(item => item.id === id)?.vault?.ciphertext === saved.vault.ciphertext;
  if (sameBase || (pending.attempts?.includes(saved.vault.iv) &&
      pending.vault.salt === saved.vault.salt && pending.revision + 1 === saved.revision)) {
    const rebased = { accountId:id, vault:pending.vault, revision:saved.revision };
    localStorage.setItem(pendingKey(id), JSON.stringify(rebased));
    return rebased;
  }
  if (pending.revision !== saved.revision) {
    if (pending.vault.salt===saved.vault.salt && pending.revision!=null && pending.revision<saved.revision) {
      // Unlock locally first. The sync transaction can then compare all three snapshots.
      return pending;
    }
    // Preserve both versions. Never replay a pre-upgrade or conflicting vault over cloud data.
    archiveCopy(id,pending);
    clearPending(id);
    window.alert("Cloud data and offline changes could not be safely combined. The offline copy is preserved encrypted on this browser. ASCND will open the cloud version.");
    return saved;
  }
  return pending;
}

async function saveCloudVault(userId, vault, expectedRevision, attempts = [], cachedBase = null) {
  const cloud = await cloudClient();
  const reference = cloud.doc(cloud.db, "users", userId);
  let nextRevision = expectedRevision;
  await cloud.runTransaction(cloud.db, async (transaction) => {
    const snapshot = await transaction.get(reference);
    const remote = snapshot.exists() ? snapshot.data() : null;
    const currentRevision = Number(remote?.revision || 0);
    if (remote?.vault?.ciphertext === vault.ciphertext) {
      nextRevision = currentRevision;
      return;
    }
    const sameBase = cachedBase && remote?.vault?.ciphertext === cachedBase.ciphertext;
    const acknowledged = attempts.includes(remote?.vault?.iv) &&
      remote.vault.salt === vault.salt && currentRevision === expectedRevision + 1;
    if (currentRevision !== expectedRevision && !acknowledged && !sameBase) {
      throw Object.assign(new Error("This account changed on another device."), {code:"revision-conflict"});
    }
    nextRevision = currentRevision + 1;

    transaction.set(reference, {
      vault,
      revision: nextRevision,
      updatedAt: cloud.serverTimestamp()
    });
  });
  return nextRevision;
}

// Keep bans separate from encrypted vaults. Only a server response can clear a ban.
let stopAccessWatch, watchingId, lastPulse = 0;
function stopAccess() {
  stopAccessWatch?.();
  stopAccessWatch = watchingId = null;
  lastPulse = 0;
}
function denyAccess(id, reason) {
  localStorage.setItem("ascnd-denied:"+id,"1");
  const message = "Access suspended. " + reason + "  •  Appeal at gymwebsite620@gmail.com";
  if (isAuthenticated && activeAccountId === id) {
    stopAccess();
    sessionStorage.setItem("ascnd-access-notice",message);
    // Drop the unlocked session, retaining encrypted pending edits for reinstatement.
    location.reload();
  }
  return Object.assign(Error(message),{code:"permission-denied",accessNotice:true});
}
async function watchAccess() {
  const id = activeAccountId;
  if (!id || !isAuthenticated || !navigator.onLine || document.hidden) return;
  try {
    const c = await cloudClient();
    const u = await getCurrentFirebaseUser(c);
    if (id !== activeAccountId || u?.uid !== id || !isAuthenticated) return;
    if (watchingId !== id) {
      stopAccess();
      watchingId = id;
      stopAccessWatch = c.onSnapshot(c.doc(c.db,"bans",id), {includeMetadataChanges:true}, snap => {
        if (watchingId !== id || activeAccountId !== id || snap.metadata.fromCache) return;
        if (snap.exists()) denyAccess(id,snap.data().reason);
      }, () => { if (watchingId === id) stopAccess(); });
    }
    if (Date.now()-lastPulse >= 30*60000) {
      lastPulse = Date.now();
      await c.setDoc(c.doc(c.db,"directory",id),{
        email:u.email, verified:u.emailVerified, seen:c.serverTimestamp()
      });
    }
  } catch { if (activeAccountId === id) lastPulse = 0; }
}
setInterval(watchAccess, 60000);
window.addEventListener("online",watchAccess);
document.addEventListener("visibilitychange",watchAccess);

async function loadCloudVault(userId) {
  const cloud = await cloudClient();
  // Never diagnose a password mismatch from a stale Firestore cache.
  // Remembered offline sessions use their own encrypted local copy.
  const ban = await cloud.getDocFromServer(cloud.doc(cloud.db,"bans",userId));
  if (ban.exists()) throw denyAccess(userId,ban.data().reason);
  localStorage.removeItem("ascnd-denied:"+userId);
  const snapshot = await cloud.getDocFromServer(cloud.doc(cloud.db, "users", userId));
  if (!snapshot.exists()) throw Object.assign(Error("No ASCND data was found for this account."),{code:"missing-account"});
  const data = snapshot.data();
  if (!data.vault || !Number.isInteger(Number(data.revision))) {
    throw new Error("The saved ASCND account data is incomplete.");
  }
  return { vault: data.vault, revision: Number(data.revision) };
}

async function getCurrentFirebaseUser(cloud) {
  return new Promise((resolve, reject) => {
    let unsubscribe = () => {};
    unsubscribe = cloud.onAuthStateChanged(cloud.auth, (user) => {
      unsubscribe();
      resolve(user);
    }, (error) => {
      unsubscribe();
      reject(error);
    });
  });
}

function firebaseErrorMessage(error) {
  if (error.accessNotice) return error.message;
  const messages = {
    "auth/popup-blocked": "Allow pop-ups for ASCND and try Google again.",
    "auth/popup-closed-by-user": "Google sign-in cancelled.",
    "auth/operation-not-allowed": "This sign-in option is unavailable. Try email and password.",
    "auth/account-exists-with-different-credential": "This email already uses another sign-in method. Log in with your original method.",
    "auth/email-already-in-use": "That email already has an ASCND account. Log in instead.",
    "auth/invalid-action-code": "This link is invalid or already used. Request a new email.",
    "auth/expired-action-code": "This link has expired. Request a new email.",
    "auth/wrong-password": "The email or password is incorrect.",
    "auth/user-not-found": "The email or password is incorrect.",
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/network-request-failed": "Could not connect to Firebase. Check your internet connection and try again.",
    "auth/too-many-requests": "Too many attempts. Wait a little while, then try again.",
    "auth/unauthorized-domain": "This website is not authorized in Firebase Authentication. Add this site to the authorized domains.",
    "auth/weak-password": "Choose a stronger password with at least 8 characters.",
    "permission-denied": "Firebase denied access to the account data. Check the Firestore security rules and authorized domain.",
    "unavailable": "The cloud database is temporarily unavailable. Check your connection and try again."
  };
  return messages[error?.code] || error?.message || "The cloud account request failed. Try again.";
}

function persistAccounts() {
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify({ accounts:accounts.map(({id,vault,revision})=>({id,vault,revision})) }));
  if (!migrationData) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } else {
    const obsoleteKey = migrationKey === STORAGE_KEY ? LEGACY_STORAGE_KEY : STORAGE_KEY;
    localStorage.removeItem(obsoleteKey);
  }
}

// Only new encrypted profiles opt into this gate. No device key is remembered
// until verification succeeds, so an interrupted sign-up resumes via login.
async function verifyRegistration(cloud,user,sendNow=false) {
  if (user.emailVerified) return;
  // Enable only after deploying ascndVerifyEmail with a verified sending domain.
  const brandedEmail=false;
  const dialog=$("#verify-registration"), status=$("#verification-status");
  const check=$("#verification-check"), resend=$("#verification-resend"), exit=$("#verification-exit");
  const retryKey="ascnd.verify."+user.uid;
  const change=$("#verification-change"), address=$("#verification-new"), sendNew=$("#verification-send-new");
  const help=$("#verification-help");
  help.open=false;
  $("#verification-sender").textContent=brandedEmail ? "Verify your ASCND email address" : "noreply@rise-gym-tracker.firebaseapp.com";
  address.value="";
  let next=0, pendingEmail="";
  try { next=Number(sessionStorage.getItem(retryKey)) || 0; } catch {}
  $("#verification-address").textContent=user.email;
  $("#verification-backup").hidden=!sendNow || !$("#setup-code").textContent;
  status.textContent="Open your verification link, then tap I’ve verified. If you need a new link, tap Resend email.";
  dialog.oncancel=event=>event.preventDefault();
  dialog.showModal();
  return new Promise(resolve=>{
    let busy=false;
    function update(){
      const seconds=Math.ceil((next-Date.now())/1000);
      resend.textContent=seconds>0 ? "Resend in "+seconds+"s" : "Resend email";
      resend.disabled=busy || seconds>0;
      sendNew.disabled=resend.disabled;
      address.disabled=busy;
      check.disabled=exit.disabled=busy;
    }
    const timer=setInterval(update,1000);
    async function action(task,candidate=""){
      if(busy) return;
      busy=true;
      update();
      try {
        if(cloud.auth.currentUser?.uid!==user.uid) throw Error();
        if(task==="send"){
          if(Date.now()<next) return;
          status.textContent="Sending verification link…";
          const target=candidate || pendingEmail;
          const site = ["https://ascndgym.web.app", "https://ascndgym.firebaseapp.com", "https://rise-gym-tracker.web.app", "https://rise-gym-tracker.firebaseapp.com"].includes(location.origin) ? location.origin + "/" : "https://cobus620.github.io/Gym/";
          const settings={url:site+"verify.html?return=1",handleCodeInApp:false};
          async function standardEmail(){
            const send=options=>target ? cloud.verifyBeforeUpdateEmail(user,target,options) : cloud.sendEmailVerification(user,options);
            try { await send(settings); }
            catch(error){
              if(!["auth/unauthorized-continue-uri","auth/invalid-continue-uri"].includes(error?.code)) throw error;
              await send();
            }
          }
          if(target) await standardEmail();
          else if(brandedEmail){
            const response=await fetch("https://us-central1-rise-gym-tracker.cloudfunctions.net/ascndVerifyEmail",{
              method:"POST",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",
              signal:AbortSignal.timeout(15000),headers:{Authorization:"Bearer "+await user.getIdToken()}
            });
            if(response.status===429) throw {code:"auth/too-many-requests"};
            if(!response.ok) throw Error("Verification unavailable");
          } else await standardEmail();
          pendingEmail=target;
          if(target){
            $("#verification-address").textContent=target;
            address.value="";
            help.open=false;
            dialog.scrollTop=0;
          }
          next=Date.now()+60000;
          try { sessionStorage.setItem(retryKey,String(next)); } catch {}
          status.textContent=target
            ? "Check the new inbox. Open the link to change your login, then tap I’ve verified. If signed out, log in with the new address."
            : brandedEmail ? "Tap Verify email in the ASCND message and confirm on the page. Then return here and tap I’ve verified."
            : "Check for a message from noreply@rise-gym-tracker.firebaseapp.com. Follow the link, confirm your email, then return here and tap I’ve verified.";
        } else {
          await cloud.reload(user);
          if(!user.emailVerified){
            status.textContent="Still waiting for verification. Open the latest email link, then try again.";
            return;
          }
          await user.getIdToken(true);
          if(cloud.auth.currentUser?.uid!==user.uid) throw Error();
          clearInterval(timer);
          change.onsubmit=null;
          address.value="";
          check.onclick=resend.onclick=exit.onclick=null;
          dialog.close();
          resolve();
        }
      } catch(error) {
        const messages={
          "auth/too-many-requests":"Too many requests. Wait a few minutes before trying again.",
          "auth/quota-exceeded":"The email service has reached its limit. Please try again later.",
          "auth/network-request-failed":"Check your connection and try again.",
          "auth/email-already-in-use":"That address is unavailable. Use another address or sign in separately.",
          "auth/invalid-email":"Check the spelling of your email address.",
          "auth/requires-recent-login":"Sign out and log in again before changing your address.",
          "auth/user-token-expired":"Sign in again. If you verified another address, use it with your existing password."
        };
        status.textContent=messages[error?.code] ? messages[error.code]
          : task==="send" ? "Email couldn’t be sent. Check your connection and tap Resend email."
          : "Couldn’t check verification. Reconnect and try again or return to login.";
      } finally { busy=false; update(); }
    }
    change.onsubmit=event=>{
      event.preventDefault();
      if(busy || Date.now()<next) return;
      const candidate=address.value.trim();
      if(!candidate || candidate.toLowerCase()===user.email.toLowerCase()){
        status.textContent="Enter a different email address or use Resend email.";
        return;
      }
      return action("send",candidate);
    };
    check.onclick=()=>action("check");
    resend.onclick=()=>action("send");
    exit.onclick=async()=>{
      if(busy) return;
      busy=true;
      update();
      try { await cloud.signOut(cloud.auth); }
      catch { busy=false; update(); status.textContent="Reconnect to sign out."; return; }
      clearInterval(timer);
      location.reload();
    };
    update();
    if(sendNow) action("send");
  });
}

// If Firebase registration succeeded but the initial save failed, verify the
// password again before using it to encrypt a retry of the first save.
async function registrationUser(cloud,email,password) {
  const retry = cloud.auth.currentUser?.email?.toLowerCase() === email.toLowerCase();
  const result = retry
    ? await cloud.signInWithEmailAndPassword(cloud.auth,email,password)
    : await cloud.createUserWithEmailAndPassword(cloud.auth,email,password);
  return result.user;
}

async function createVault(password, userId, protect=false) {
  requireSecureCrypto();
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  sessionKey = await deriveVaultKey(password, salt);
  const encodedSalt = encodeBytes(salt);
  vaultRecord = { vaultVersion: VAULT_VERSION, salt: encodedSalt };
  let code;
  if (protect) {
    const pair=await wrapRecovery(await deriveVaultKey(password,salt,true));
    vaultRecord.recovery=pair.wrapped;
    code=pair.code;
  }
  activeAccountId = userId;
  cloudRevision = 0;
  accounts.push({ id: activeAccountId, label: state.profile.name, vault: vaultRecord });
  try {
    await saveState();
    return code;
  } catch (error) {
    accounts = accounts.filter((account) => account.id !== userId);
    stopAccess();
    activeAccountId = null;
    vaultRecord = null;
    sessionKey = null;
    cloudRevision = 0;
    throw error;
  }
}

async function unlockVault(password, accountVault) {
  if (!accountVault || !accountVault.salt || !accountVault.iv || !accountVault.ciphertext) {
    throw new Error("The encrypted account data is incomplete.");
  }
  const key = await deriveVaultKey(password, decodeBytes(accountVault.salt));
  const account = await decryptVaultWithKey(key, accountVault);
  return { account, key };
}

async function decryptVaultWithKey(key, accountVault) {
  if (!accountVault || !accountVault.iv || !accountVault.ciphertext) {
    throw new Error("The encrypted account data is incomplete.");
  }
  const iv = decodeBytes(accountVault.iv);
  const payload = decodeBytes(accountVault.ciphertext);
  if (iv.length !== 12 || payload.length < 16) throw new Error("The saved account data is incomplete.");
  let plaintext;
  try {
    plaintext = await window.crypto.subtle.decrypt({name:"AES-GCM",iv},key,payload);
  } catch (error) {
    if (error.name !== "OperationError") throw error;
    throw Object.assign(new Error("Could not unlock the encrypted history."), {code:"history-locked"});
  }
  const account = JSON.parse(new TextDecoder().decode(plaintext));
  // Reset account saves an empty profile before the user fills in the form.
  // This snapshot has already authenticated and must resume setup, not recovery.
  const resetting = account?.profile === null && Array.isArray(account.sessions) &&
    Array.isArray(account.weighIns) && Array.isArray(account.nutritionEntries);
  if (!resetting && !account?.profile) throw new Error("The saved profile is incomplete. Your data has not been changed.");
  return account;
}

// Only a temporary, password-verified key is wrappable. Session keys stay non-extractable.
async function createRecoveryCode(password) {
  const current = vaultRecord;
  const id = activeAccountId;
  const key = await deriveVaultKey(password, decodeBytes(current.salt), true);
  try { await decryptVaultWithKey(key,current); }
  catch { throw new Error("Check the password that unlocks your existing history."); }
  const pair=await wrapRecovery(key);
  if (!id || activeAccountId !== id || vaultRecord !== current || writingVault || uploading) {
    throw new Error("Your account changed. Try again after syncing.");
  }
  vaultRecord = {...current, recovery:pair.wrapped};
  try { await saveState(); }
  catch (error) { vaultRecord = current; throw error; }
  return pair.code;
}

async function wrapRecovery(key) {
  const secret = window.crypto.getRandomValues(new Uint8Array(32));
  const wrappingKey = await window.crypto.subtle.importKey("raw",secret,"AES-KW",false,["wrapKey"]);
  const wrapped = await window.crypto.subtle.wrapKey("raw",key,wrappingKey,"AES-KW");
  return {wrapped:encodeBytes(new Uint8Array(wrapped)),code:"ASCND-" + encodeBytes(secret).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
}

async function recoveryKey(code, vault) {
  const bytes = decodeBytes(code.trim().replace(/^(?:RISE|ASCND)-/,"").replace(/-/g,"+").replace(/_/g,"/"));
  const key = await window.crypto.subtle.importKey("raw",bytes,"AES-KW",false,["unwrapKey"]);
  return window.crypto.subtle.unwrapKey("raw",decodeBytes(vault.recovery),key,"AES-KW","AES-GCM",false,["decrypt"]);
}

async function recoverHistory(id, saved, password, proof, deviceKey, resetConfirmed = false, renewCode = false) {
  let account;
  if (deviceKey) {
    try { account = await decryptVaultWithKey(deviceKey,saved.vault); } catch { /* try manual proof */ }
  }
  if (!account && proof) {
    try {
      const previous = saved.vault.recovery && /^(?:RISE|ASCND)-[A-Za-z0-9_-]{43}$/.test(proof.trim())
        ? await recoveryKey(proof,saved.vault)
        : await deriveVaultKey(proof,decodeBytes(saved.vault.salt));
      account = await decryptVaultWithKey(previous,saved.vault);
    } catch { throw new Error("That entry could not unlock your history. No data was changed."); }
  }
  if (!account) {
    const help = saved.vault.recovery
      ? "You can use the backup code you saved in My profile, or the password used before a reset."
      : "No backup code is set up. If you never changed your password, keep any signed-in device open. Do not clear app data or reset your account.";
    throw new Error("Password accepted. ASCND couldn't open your saved data. " + help);
  }
  if (!resetConfirmed && !window.confirm("Protect your existing history with your new password? This replaces the old recovery code. Save a new code in My profile after login.")) {
    throw new Error("Password update cancelled. Your history is unchanged.");
  }
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveVaultKey(password,salt);
  const vault = await encryptAccount(account,key,encodeBytes(salt));
  const replacement=renewCode ? await wrapRecovery(await deriveVaultKey(password,salt,true)) : null;
  if (replacement) vault.recovery=replacement.wrapped;
  const pending = pendingFor(id);
  if (pending && pending.vault.ciphertext !== saved.vault.ciphertext) throw new Error("Another tab has pending edits. Sync those changes first.");
  // A reset on another device may coincide with an older offline queue.
  // Keep a local encrypted copy before rotating a pending vault.
  if (pending) archiveCopy(id,pending);
  const revision = await saveCloudVault(id,vault,saved.revision);
  if (pending && pendingFor(id)?.vault.ciphertext === pending.vault.ciphertext) clearPending(id);
  Object.assign(saved,{vault,revision});
  return {account,key,code:replacement?.code};
}

function openRememberedKeyDatabase() {
  if (!window.indexedDB) throw new Error("This browser does not support remembered logins.");
  return new Promise((resolve, reject) => {
    let settled = false;
    const request = window.indexedDB.open(REMEMBERED_KEY_DATABASE, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("rememberedKeys")) {
        request.result.createObjectStore("rememberedKeys", { keyPath: "accountId" });
      }
    };
    request.onsuccess = (event) => {
      const database = event.target.result;
      database.onversionchange = () => database.close();
      if (settled) {
        database.close();
        return;
      }
      settled = true;
      resolve(database);
    };
    request.onerror = () => {
      if (settled) return;
      settled = true;
      reject(request.error || new Error("Could not open remembered-login storage."));
    };
    request.onblocked = () => {
      if (settled) return;
      settled = true;
      reject(new Error("Remembered-login storage is blocked by another browser tab."));
    };
  });
}

async function withRememberedKeys(mode, action) {
  const database = await openRememberedKeyDatabase();
  return new Promise((resolve, reject) => {
    let transaction;
    try {
      transaction = database.transaction("rememberedKeys", mode);
      action(transaction.objectStore("rememberedKeys"));
    } catch (error) {
      database.close();
      reject(error);
      return;
    }
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Could not access remembered-login storage."));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Remembered-login storage was interrupted."));
    };
  });
}

async function loadRememberedKey(accountId) {
  let record = null;
  await withRememberedKeys("readonly", (store) => {
    const request = store.get(accountId);
    request.onsuccess = () => { record = request.result || null; };
  });
  return record?.key || null;
}

async function rememberLogin(accountId, key) {
  const previousAccountId = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
  localStorage.setItem(REMEMBERED_ACCOUNT_KEY, accountId);
  try {
    await withRememberedKeys("readwrite", (store) => {
      if (previousAccountId && previousAccountId !== accountId) store.delete(previousAccountId);
      store.put({ accountId, key });
    });
  } catch (error) {
    try {
      if (previousAccountId) localStorage.setItem(REMEMBERED_ACCOUNT_KEY, previousAccountId);
      else localStorage.removeItem(REMEMBERED_ACCOUNT_KEY);
    } catch (restoreError) {
      console.error("Could not restore the previous remembered-login setting.", restoreError);
    }
    throw error;
  }
}

async function forgetRememberedLogin(accountId) {
  if (localStorage.getItem(REMEMBERED_ACCOUNT_KEY) === accountId) {
    localStorage.removeItem(REMEMBERED_ACCOUNT_KEY);
  }
  await withRememberedKeys("readwrite", (store) => store.delete(accountId));
}

async function restoreRememberedLogin() {
  const id = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
  if (!id) {
    render();
    if (!navigator.onLine) $("#auth-error").textContent = "Sign in online and choose Keep me logged in for offline access on this device.";
    return;
  }
  const key = await loadRememberedKey(id);
  if (!key) throw new Error("The saved key is unavailable. Please sign in again.");
  const cached = accounts.find(account => account.id === id);
  const local = pendingFor(id) || cached;
  let saved;
  let timer;
  // A connection can disappear without the browser firing an offline event.
  if (navigator.onLine) {
    try {
      const load = async () => {
        const cloud = await cloudClient();
        const user = await getCurrentFirebaseUser(cloud);
        if (user?.uid !== id) throw Object.assign(new Error("Please sign in again."), {code:"signed-out"});
        return loadCloudVault(id);
      };
      const remote = await Promise.race([load(), new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("Connection timed out.")), 6000);
      })]);
      saved = await loadForLogin(id, remote);
    } catch (error) {
      if (["missing-account","signed-out","permission-denied","unauthenticated"].includes(error.code) || !local?.vault) throw error;
    } finally { clearTimeout(timer); }
  }
  if (localStorage.getItem("ascnd-denied:"+id)) throw Error("Connect to check your suspended account.");
  saved ||= local;
  if (!saved?.vault) throw new Error("Connect once to download your encrypted ASCND account.");
  let decrypted;
  try { decrypted = await decryptVaultWithKey(key, saved.vault); }
  catch { throw new Error("This device needs a fresh login. Enter your current email and password."); }
  if (isAuthenticated || $("#auth-submit").disabled || localStorage.getItem(REMEMBERED_ACCOUNT_KEY) !== id || authMode !== "login" || $("#recovery-modal").open || $("#profile-modal").open) return;
  cloudRevision = saved.revision ?? null;
  activeAccountId = id;
  vaultRecord = saved.vault;
  sessionKey = key;
  if (!cached) accounts.push({id,label:decrypted.profile?.name || "Finish profile",vault:saved.vault,revision:cloudRevision});
  if (!pendingFor(id)) cacheSyncedAccount(cached || accounts.at(-1),saved.vault,cloudRevision);
  hydrateState(decrypted);
  isAuthenticated = true;
  watchAccess();
  render();
  scheduleSync();
}

function showInstallInstructions() {
  const userAgent = navigator.userAgent;
  const isAppleMobile = /iPhone|iPad|iPod/i.test(userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  $("#install-instructions-copy").textContent = isAppleMobile
    ? "In Safari, tap Share, then choose Add to Home Screen."
    : /Android/i.test(userAgent)
      ? "Open your browser menu and choose Install app or Add to Home screen."
      : "Use the install icon in your browser's address bar, or open the browser menu and choose Install ASCND.";
  if (!$("#install-modal").open) $("#install-modal").showModal();
}

function configureInstallButton() {
  const buttons = $$("#install-app, [data-install-app]");
  const standalone = window.matchMedia?.("(display-mode: standalone)");
  let installPrompt = null;
  let installed = false;
  function refresh() {
    const hidden = standalone?.matches || navigator.standalone === true || installed;
    buttons.forEach(button => { button.hidden = hidden; });
  }
  function remember(value) {
    installed = value;
    refresh();
    try {
      if (value) localStorage.setItem(INSTALLED_APP_KEY, "true");
      else localStorage.removeItem(INSTALLED_APP_KEY);
    } catch { /* Installation still works with storage disabled. */ }
  }
  try {
    installed = localStorage.getItem(INSTALLED_APP_KEY) === "true";
  } catch { /* Use display mode alone. */ }
  refresh();
  standalone?.addEventListener?.("change", refresh);
  window.addEventListener("storage", event => {
    if (event.key !== INSTALLED_APP_KEY) return;
    installed = event.newValue === "true";
    if (installed) installPrompt = null;
    refresh();
  });
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    remember(false);
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    remember(true);
    if ($("#install-modal").open) $("#install-modal").close();
  });
  async function install() {
    if (!installPrompt) return showInstallInstructions();
    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      if ((await prompt.userChoice).outcome === "accepted") remember(true);
    } catch (error) {
      console.error("Could not start the ASCND installation prompt.", error);
      showInstallInstructions();
    }
  }
  buttons.forEach(button => button.addEventListener("click", install));
}

let shellReady = false;
function showOfflineReadiness() {
  const hint = $("#offline-access");
  if (!hint) return;
  const remembered = activeAccountId && localStorage.getItem(REMEMBERED_ACCOUNT_KEY) === activeAccountId;
  const saved = accounts.find(account => account.id === activeAccountId);
  const cached = saved?.vault?.ciphertext || pendingFor(activeAccountId)?.vault;
  hint.textContent = !isAuthenticated ? "" :
    !("serviceWorker" in navigator) ? "This browser cannot reopen ASCND offline." :
    !remembered ? "To reopen offline, sign in online with Keep me logged in selected on this device." :
    !cached ? "Account data unavailable on this device. Connect and sign in again." :
    shellReady ? "Ready for offline use on this device." :
    "Waiting for the offline download. Stay connected until it finishes.";
}

// Do not reload after interaction, on an account action or while saving changes.
let websiteInUse=false;
for(const event of ["pointerdown","keydown","input","submit"]) {
  window.addEventListener(event,()=>{websiteInUse=true;},{capture:true,once:true});
}
function canRefreshWebsite() {
  return !websiteInUse && performance.now()<20000 && !location.search && !location.hash &&
    !recoverySession && !writingVault && !uploading && !pendingFor(activeAccountId) &&
    !$("#auth-submit").disabled && !$("#session-modal").open && !$("#setup-complete").open;
}
function watchUpdates(registration, workers) {
  const buttons = $$(".app-update");
  let waiting = null;
  let applying = false;
  let changed = false;
  let timer;
  const display=window.matchMedia("(display-mode: standalone), (display-mode: window-controls-overlay)");
  const installed=()=>display.matches || navigator.standalone===true;
  function paint() {
    const available=!!waiting || changed;
    for (const button of buttons) {
      button.hidden=!installed();
      button.disabled=!available || applying;
      button.textContent=!available ? "" : applying ? "Updating…" : "Update app";
      button.setAttribute("aria-label",button.textContent || "App up to date");
      button.title=button.getAttribute("aria-label");
    }
  }
  display.addEventListener?.("change",paint);
  paint();
  const offer = worker => {
    waiting=worker;
    paint();
    // Browser tabs adopt a cached release at startup, never interrupt a live workout.
    if(!installed() && worker && !applying && canRefreshWebsite()) {
      applying=true;
      worker.postMessage({type:"APPLY_UPDATE"});
    }
  };
  const watch = worker => {
    if (!worker) return;
    const check = () => {
      if (worker.state === "installed" && workers.controller) offer(worker);
    };
    worker.addEventListener("statechange",check);
    check();
  };
  const initial = workers.controller;
  workers.addEventListener("controllerchange", () => {
    if (applying && (installed() || canRefreshWebsite())) return location.reload();
    applying=false;
    if (initial || waiting) {
      changed = true;
      offer(null);
    }
  });
  if (registration.waiting && workers.controller) offer(registration.waiting);
  watch(registration.installing);
  registration.addEventListener("updatefound", () => watch(registration.installing));
  for (const button of buttons) button.addEventListener("click", () => {
    if (applying) return;
    if (recoverySession) return window.alert("Finish password recovery before updating.");
    if (writingVault || uploading || $("#auth-submit").disabled || pendingFor(activeAccountId)) {
      return window.alert("Finish signing in and sync your changes before updating.");
    }
    if (!window.confirm("Update ASCND and reload? Unsaved form entries will be lost.")) return;
    if (changed || waiting?.state === "activated") return location.reload();
    const worker = registration.waiting || waiting;
    if (!worker || worker.state !== "installed") return location.reload();
    applying = true;
    paint();
    worker.postMessage({type:"APPLY_UPDATE"});
    clearTimeout(timer);
    timer = setTimeout(() => {
      applying = false;
      offer(registration.waiting);
    },15000);
  });
  let lastCheck = 0;
  function checkForUpdate() {
    if (!navigator.onLine || document.hidden || Date.now()-lastCheck < 60000) return;
    lastCheck = Date.now();
    registration.update().catch(() => { lastCheck = 0; });
  }
  if(!installed()) checkForUpdate();
  window.addEventListener("online",checkForUpdate);
  document.addEventListener("visibilitychange",checkForUpdate);
  setInterval(checkForUpdate, 30*60*1000);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  navigator.serviceWorker.ready.then(() => {
    shellReady = true;
    showOfflineReadiness();
  });
  navigator.serviceWorker.register("./service-worker.js",{updateViaCache:"none"})
    .then(registration => watchUpdates(registration,navigator.serviceWorker)).catch((error) => {
      console.error("Could not register the ASCND offline app shell.", error);
    });
}

function hydrateState(account) {
  if (typeof ProgressCard !== "undefined") ProgressCard.clear();
  if (typeof RoundTimer!=="undefined") RoundTimer.sync(account.profile);
  Friends.close();
  $("#day-plans").replaceChildren();
  $("#muscle-map").replaceChildren();
  $("#muscle-map").onclick=null;
  $("#n-day-records").replaceChildren();
  $("#gem-history").replaceChildren();
  $("#gem-shop").replaceChildren();
  $("#wall-shop").replaceChildren();
  $("#wall-target").value = "all";
  switchShop("see-portraits");
  $("#collection-info").textContent="";
  $("#see-owned").textContent="My items";
  for (const id of ["phone-balance","gem-balance","gem-today","gem-totals"]) $("#"+id).textContent = "";
  hideGemReward();
  clearBadges();
  $("#shop-note").textContent = "";
  Nutrition.clear();
  state.nutrition = NutritionModel.settings(account.nutrition);
  state.profile = account.profile || null;
  refreshAge();
  state.draft = account.draft || null;
  state.backupId=account.backupId || null;
  draftExercises=[];
  $("#session-form").reset();
  $("#session-exercises").replaceChildren();
  // Older youth profiles stored null in place of a daily plan. Keep past days unscored.
  const today = localDate(new Date());
  if (NutritionModel.growthEnergy(state.profile) && !NutritionModel.datedPlan(state,today)) {
    state.nutrition.history[today] = NutritionModel.snapshot(state.profile);
  }
  state.sessions = Array.isArray(account.sessions) ? account.sessions : [];
  state.weighIns = Array.isArray(account.weighIns) ? account.weighIns : [];
  state.nutritionEntries = Array.isArray(account.nutritionEntries) ? account.nutritionEntries : [];
  state.maxEntries = Array.isArray(account.maxEntries) ? account.maxEntries : [];
  state.prHistory = Array.isArray(account.prHistory) ? account.prHistory : [];
  state.plans = Array.isArray(account.plans) ? account.plans : [];
  state.timerLayouts = Array.isArray(account.timerLayouts) ? account.timerLayouts : [];
  state.savedSessions = Array.isArray(account.savedSessions) ? account.savedSessions : [];
  state.restDays = Array.isArray(account.restDays) ? account.restDays : [];
  state.goals = Array.isArray(account.goals) ? account.goals : [];
  // Credit existing accounts before a profile or workout edit can lower their rank.
  if (state.profile) {
    const progress=getProgress();
    state.profile.rankCredit=progress.carry;
    state.profile.avatarRank=progress.rankIndex;
    awardBadges(state);
  }
}

function updateSyncStatus() {
  const status = $("#sync-status");
  if (!status) return;
  const pending = Boolean(pendingFor(activeAccountId));
  const message = !isAuthenticated ? "" :
    !navigator.onLine ? (pending ? "Offline · Saved here. Changes will sync when you reconnect." : "Offline · Changes will be saved on this device.") :
    syncProblem || (pending ? (uploading ? "Syncing changes…" : "Saved here · Waiting to sync") :
    Date.now() - lastSynced < 3800 ? "All changes synced" : "");
  status.hidden = !message;
  status.className = "sync-status " + (pending || !navigator.onLine || syncProblem ? "sync-pending" : "sync-online");
  status.textContent = message;
  showOfflineReadiness();
}

function showAuthModal(mode) {
  authMode = mode;
  const migrating = mode === "migrate";
  $("#auth-form").reset();
  $("#auth-email").required = true;
  $("#auth-title").textContent = migrating ? "Secure your account" : "Log in to ASCND";
  $("#auth-description").hidden = !migrating;
  $("#auth-description").textContent = migrating ? "Add an email and password to encrypt and sync your existing ASCND data." : "";
  $("#auth-submit-label").textContent = migrating ? "Secure and continue" : "Log in";
  $("#google-login").hidden = true;
  // Load the SDK before a click so the account chooser can open promptly.
  if (!migrating && navigator.onLine) cloudClient().catch(() => {});
  $("#auth-create-account").hidden = migrating;
  $("#auth-migrate-account").hidden = migrating || !migrationData;
  $("#auth-confirm-field").hidden = !migrating;
  $("#auth-password-confirm").required = migrating;
  $("#auth-password").minLength = migrating ? 8 : 6;
  $("#forgot-password").hidden = migrating;
  $("#unlock-options").hidden = true;
  $("#unlock-options").open = false;
  $("#unlock-secret").value = "";
  $("#auth-submit").disabled = false;

  $("#auth-password").autocomplete = migrating ? "new-password" : "current-password";
  $("#auth-error").textContent = "";
  if (!$("#auth-modal").open) $("#auth-modal").showModal();
}

function localDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(key, options = { month: "short", day: "numeric", year: "numeric" }) {
  return dateFromKey(key).toLocaleDateString(undefined, options);
}

function getSessionsOn(date) {
  return state.sessions.filter((session) => session.date === date)
    .sort((a, b) => (a.createdAt || "").localeCompare(b.createdAt || ""));
}

function getAllSets() {
  return state.sessions.flatMap((session) => session.exercises.map((exercise) => ({
    ...exercise,
    date: session.date,
    createdAt: session.createdAt || session.date
  })));
}

function bestRepsFor(name) {
  const matching = getAllSets().filter((set) => set.name === name);
  const loggedMaxes = state.maxEntries
    .filter((entry) => maxEntryExercise(entry) === name && maxEntryMetric(entry) === "reps")
    .map((entry) => Number(entry.value));
  const values = [...matching.map((set) => Number(set.reps) || 0), ...loggedMaxes];
  return values.length ? Math.max(...values) : null;
}

function oneRepMax(weight, reps) {
  return Number(reps) === 1 ? Number(weight) : Number(weight) * (1 + Math.min(Number(reps),15) / 30);
}

function maxEntryExercise(entry) {
  if (entry.exerciseName) return entry.exerciseName;
  return PROFILE_MAX_LIFTS.find((lift) => lift.key === entry.liftKey)?.exercise || "";
}

function maxEntryMetric(entry) {
  return entry.metric || "kg";
}

function prTimestamp(entry) {
  if (entry.baseline && entry.date) return new Date(entry.date+"T00:00:00").getTime()-1;
  if (entry.createdAt && entry.date) {
    const time=new Date(entry.createdAt);
    return new Date(entry.date+"T00:00:00").setHours(time.getHours(),time.getMinutes(),time.getSeconds(),time.getMilliseconds());
  }
  if (entry.createdAt) return new Date(entry.createdAt).getTime();
  if (entry.date) return dateFromKey(entry.date).getTime();
  return 0;
}

function rankPresetForName(name) {
  if (!name) return null;
  for (const preset of ALL_PRESETS) {
    if (preset.exercise === name) return preset;
    if ((preset.legacyExercises || []).includes(name)) return preset;
  }
  return null;
}

function recordName(set) {
  if (set.weight>0) {
    if (set.name==="Squats" && !set.isBodyweight) return "Barbell squats";
    if (["Pull-ups","Dips","Chin-ups"].includes(set.name)) return "Weighted "+set.name.toLowerCase();
  }
  return set.name;
}

function rankPresetForEntry(entry) {
  const preset = rankPresetForName(entry.exerciseName || "");
  if (preset) return preset;
  const lift = PROFILE_MAX_LIFTS.find((item) => item.key === entry.liftKey);
  if (lift) return rankPresetForName(lift.exercise) || null;
  return null;
}

function prMetricForSet(set, preset) {
  if (preset.metric === "reps") {
    if (set.weight>0) return null;
    const reps = Number(set.reps) || 0;
    return reps > 0 ? reps : null;
  }
  const weight = Number(set.weight) || 0;
  const reps = Number(set.reps) || 0;
  if (weight <= 0 || reps <= 0) return null;
  return oneRepMax(weight, reps);
}

function prMetricForMaxEntry(entry, preset) {
  const exerciseName = maxEntryExercise(entry);
  if (exerciseName !== preset.exercise && !(preset.legacyExercises || []).includes(exerciseName)) return null;
  const metric = maxEntryMetric(entry);
  const value = Number(entry.value);
  if (!Number.isFinite(value) || value <= 0) return null;
  if (preset.metric === "reps") return metric === "reps" ? value : null;
  return metric === "kg" ? value : null;
}

function collectPrCandidates() {
  const out = [];
  const today=localDate(new Date());
  for (const session of uniqueWorkouts(state.sessions)) {
    if (session.maxId) continue; // Its linked max entry supplies the exact value.
    if (!session.date || session.date>today) continue;
    const byExercise = new Map();
    for (const exercise of session.exercises) {
      if (!validRewardSet(exercise)) continue;
      // Older RISE releases used Squats for a loaded barbell squat.
      const preset = rankPresetForName(recordName(exercise));
      if (!preset) continue;
      const metric = prMetricForSet(exercise, preset);
      if (metric === null) continue;
      const existing = byExercise.get(preset.key);
      if (!existing || metric > existing.metric) byExercise.set(preset.key, { exercise, metric, date: session.date, createdAt: session.createdAt });
    }
    for (const [key, candidate] of byExercise) {
      const preset = ALL_PRESETS.find((item) => item.key === key);
      out.push({
        exercise: key,
        exerciseName: preset ? preset.name : key,
        metric: candidate.metric,
        value: candidate.metric,
        weight: Number(candidate.exercise.weight)||0,
        reps: Number(candidate.exercise.reps),
        date: candidate.date,
        createdAt: candidate.createdAt,
        source: "workout"
      });
    }
  }
  for (const entry of state.maxEntries) {
    if (entry.date>today) continue;
    const preset = rankPresetForEntry(entry);
    if (!preset) continue;
    const metric = prMetricForMaxEntry(entry, preset);
    if (metric === null) continue;
    out.push({
      exercise: preset.key,
      exerciseName: preset.name,
      metric,
      value: metric,
      weight: preset.metric === "kg" ? metric : 0,
      reps: preset.metric === "reps" ? metric : 1,
      date: entry.date || localDate(new Date()),
      createdAt: entry.createdAt || entry.date || "",
      source: "max"
    });
  }
  return out;
}

function markerStart(profile,preset) {
  if (preset.optional) return profile.maxStarts?.[preset.exercise];
  return {value:profile[preset.profileField],date:profile.createdAt};
}
function afterMarkerStart(start,entry) {
  if (!start || entry.date<start.date) return false;
  return entry.date!==start.date || !start.createdAt ||
    Date.parse(entry.createdAt)>=Date.parse(start.createdAt);
}
function validStartingValue(profile,preset) {
  const raw=markerStart(profile,preset)?.value;
  if (raw==null || raw==="") return false;
  const value=Number(raw);
  return preset.metric==="kg" ? Number.isFinite(value) && value>0 : Number.isInteger(value) && value>=0;
}

function buildPrHistory() {
  if (!state.profile) return [];
  const byKey = new Map();
  for (const preset of ALL_PRESETS) {
    if (!validStartingValue(state.profile,preset)) continue;
    const start=markerStart(state.profile,preset);
    const created=start.date || localDate(new Date());
    const baseline=Number(start.value);
    byKey.set(preset.key, [{
      id: `baseline-${preset.key}`,
      exercise: preset.key,
      exerciseName: preset.name,
      metric: preset.metric,
      value: baseline,
      weight: preset.metric === "kg" ? baseline : 0,
      reps: preset.metric === "reps" ? baseline : 0,
      date: created,
      createdAt: `${created}T00:00:00.000`,
      source: "profile",
      baseline: true
    }]);
  }
  const automatic=new Set([...RANK_PRESETS,...selectedBaselines(state.profile)].map(p=>p.key));
  for (const key of state.profile.previousBaselines || []) automatic.add(key);
  const candidates = collectPrCandidates().sort((a, b) => a.date.localeCompare(b.date) || prTimestamp(a) - prTimestamp(b) || (a.source || "").localeCompare(b.source || ""));
  for (const candidate of candidates) {
    const list = byKey.get(candidate.exercise);
    if (!list) {
      // collectPrCandidates already reduced each session to its best set.
      // Derive missing starts from synced records, so edits and deletions replay cleanly.
      const preset=automatic.has(candidate.exercise) && ALL_PRESETS.find(p=>p.key===candidate.exercise);
      if (!preset || !Number.isFinite(candidate.value) || candidate.value<=0) continue;
      byKey.set(preset.key,[{...candidate,id:"baseline-"+preset.key,metric:preset.metric,baseline:true}]);
      continue;
    }
    if (candidate.date < list[0].date) continue;
    const start=state.profile.maxStarts?.[candidate.exerciseName];
    if (start && !afterMarkerStart(start,candidate)) continue;
    const currentBest = Math.max(...list.map((entry) => entry.value));
    if (candidate.metric > currentBest) {
      list.push({
        id: `pr-${candidate.exercise}-${candidate.date}-${candidate.metric.toFixed(4)}`,
        exercise: candidate.exercise,
        exerciseName: candidate.exerciseName,
        metric: candidate.metric,
        value: candidate.metric,
        weight: candidate.weight,
        reps: candidate.reps,
        date: candidate.date,
        createdAt: candidate.createdAt,
        source: candidate.source,
        baseline: false
      });
    }
  }
  return [...byKey.values()].flat().sort((a, b) => prTimestamp(a) - prTimestamp(b) || (a.baseline ? -1 : 0) - (b.baseline ? -1 : 0) || (a.date || "").localeCompare(b.date || ""));
}

function syncPrHistory() {
  const next = buildPrHistory();
  if (JSON.stringify(state.prHistory) !== JSON.stringify(next)) state.prHistory = next;
  return state.prHistory;
}

function getPrBest(exerciseKey) {
  const history = syncPrHistory();
  const entries = history.filter((entry) => entry.exercise === exerciseKey);
  if (!entries.length) return null;
  return Math.max(...entries.map((entry) => entry.value));
}

function strengthMarkers(presets=selectedBaselines(state.profile)) {
  if (!state.profile) return [];
  const history = syncPrHistory();
  const markers = [];
  for (const preset of presets) {
    const entries = history.filter((entry) => entry.exercise === preset.key);
    const baselineEntry = entries.find((entry) => entry.baseline);
    if (!baselineEntry) continue;
    const prs = entries.filter((entry) => !entry.baseline).sort((a, b) => prTimestamp(a) - prTimestamp(b) || (a.date || "").localeCompare(b.date || ""));
    const current = prs.length ? Math.max(...prs.map((entry) => entry.value)) : baselineEntry.value;
    markers.push({
      name: preset.name,
      exercise: preset.key,
      baseline: baselineEntry.value,
      current,
      unit: preset.unit,
      kind: preset.kind,
      baselineSource: baselineEntry.source,
      prs,
      latestPR: prs[prs.length - 1] || null
    });
  }
  return markers;
}

function markerGain(marker) {
  if (marker.current === null || marker.current === undefined) return null;
  if (marker.baseline === 0) return marker.current > 0 ? 100 : 0;
  return Math.max(0, ((marker.current - marker.baseline) / marker.baseline) * 100);
}

function getProgress() {
  const markers=strengthMarkers();
  const trainingProfile={...state.profile};
  trainingProfile.anchorNames={};
  trainingProfile.anchorMetrics={};
  for (const [index,preset] of selectedBaselines(state.profile).entries()) {
    const field=RANK_PRESETS[index].profileField;
    trainingProfile.anchorNames[field]=preset.exercise;
    trainingProfile.anchorMetrics[field]=preset.metric;
    const marker=markers.find(m=>m.exercise===preset.key);
    if (marker) trainingProfile[field]=marker.baseline;
    else delete trainingProfile[field];
  }
  return {markers,trainingProfile,...rankProgress(state.profile,markers,state.sessions,localDate(new Date()),state.maxEntries,trainingProfile)};
}

// XP is derived from dated history, so replaying a sync cannot pay a milestone twice.
function rankWeek(date) {
  const day=Date.parse(date+"T00:00:00Z")/86400000;
  return Math.floor((day+3)/7); // Monday through Sunday across calendar years
}
function rankRecord(set,active) {
  // Baseline exercises already pay strength XP. Compare other movements in like units.
  const preset=rankPresetForName(recordName(set));
  if (preset && active.includes(preset)) return null;
  if (set.distance>0) return ["km",Number(set.distance)];
  if (set.duration>0) return ["seconds",Number(set.duration)];
  if (set.weight>0) return ["kg",oneRepMax(set.weight,set.reps)];
  if (set.isBodyweight || BODYWEIGHT_EXERCISES.includes(set.name)) return ["reps",Number(set.reps)];
  return null;
}
function rankActivity(sessions,today,profile={},maxEntries=[],trainingProfile=profile) {
  const active=selectedBaselines(profile);
  const days=new Map();
  for (const session of uniqueWorkouts(sessions)) {
    const date=session.date;
    if (!date || date>today || !Number.isFinite(rankWeek(date))) continue;
    for (const set of session.exercises || []) {
      if (!validRewardSet(set)) continue;
      if (!days.has(date)) days.set(date,new Map());
      const record=rankRecord(set,active);
      if (!record || !Number.isFinite(record[1])) continue;
      const [unit,value]=record;
      const name=recordName(set);
      const preset=rankPresetForName(name);
      const start=preset && markerStart(profile,preset);
      const tracked=!!preset && validStartingValue(profile,preset) && afterMarkerStart(start,session) && unit===preset?.metric;
      const id=name+"|"+unit+(tracked?"|tracked":"");
      const daily=days.get(date);
      if (value>(daily.get(id)?.value || 0)) daily.set(id,{name,value,set,tracked});
    }
  }
  const weeks=new Map(), best=new Map();
  let consistency=days.size*15, records=0;
  // Linked PRs already contribute a training day through their workout.
  const trained=new Set(days.keys());
  for (const entry of maxEntries) {
    const preset=rankPresetForEntry(entry);
    if (!preset || active.includes(preset) || !entry.date || entry.date>today) continue;
    const name=preset.exercise, start=markerStart(profile,preset);
    const value=prMetricForMaxEntry(entry,preset);
    if (!validStartingValue(profile,preset) || !afterMarkerStart(start,entry) || !value) continue;
    if (!days.has(entry.date)) days.set(entry.date,new Map());
    const daily=days.get(entry.date), id=name+"|"+preset.metric+"|tracked";
    if (value>(daily.get(id)?.value||0)) daily.set(id,{name,value,tracked:true});
  }
  for (const date of [...days.keys()].sort()) {
    const week=rankWeek(date);
    if (!weeks.has(week)) weeks.set(week,{days:0,paid:new Set(),tracked:0});
    const stats=weeks.get(week);
    if (trained.has(date)) stats.days++;
    const paidToday=new Set();
    for (const [id,{name,value,set,tracked}] of days.get(date)) {
      const prior=best.get(id) ?? (tracked ? Number(markerStart(profile,rankPresetForName(name)).value) : undefined);
      if (prior!==undefined && value<=prior+1e-7) continue;
      best.set(id,value); // Track records even after the weekly bonus limit.
      if (prior===undefined || paidToday.has(name)) continue;
      if (tracked) {
        if (stats.tracked>=5) continue;
        stats.tracked++;
      } else {
        if (stats.paid.size>=3 || stats.paid.has(name)) continue;
        stats.paid.add(name);
      }
      paidToday.add(name);
      records+=20;
      if (set && typeof MuscleMap!=="undefined") records+=MuscleMap.recordBonus(set,trainingProfile);
    }
  }
  let previous,run=0;
  for (const [week,stats] of weeks) {
    if (stats.days<3) continue;
    run=week===previous+1 ? run+1 : 1;
    previous=week;
    consistency+=30;
    if (run%4===0) consistency+=150;
    if (run%12===0) consistency+=500;
  }
  const thisWeek=weeks.get(rankWeek(today));
  return {consistency,records,weekDays:thisWeek?.days||0,weekRecords:thisWeek?.paid.size||0,weekMaxes:thisWeek?.tracked||0};
}
function strengthXP(markers) {
  let strength=0;
  for (const m of markers) {
    const gain=Math.max(0,m.current-m.baseline);
    const steps=m.kind==="e1rm" ? Math.floor(gain*20/m.baseline+1e-8) : Math.floor(gain);
    // Taper very large gains so one tiny starting value cannot unlock the ladder.
    strength+=50*Math.min(20,steps)+10*Math.min(50,Math.max(0,steps-20));
  }
  if (markers.length===6 && markers.every(m=>m.current>m.baseline)) strength+=250;
  return strength;
}
function rankProgress(profile,markers,sessions,today,maxEntries=[],trainingProfile=profile) {
  const activity=rankActivity(sessions,today,profile,maxEntries,trainingProfile);
  const strength=strengthXP(markers);
  const earned=strength+activity.consistency+activity.records;
  const saved=profile?.avatarRank;
  const floor=Number.isInteger(saved) && RANKS[saved] ? saved : 0;
  // Existing accounts start at least at their previously unlocked tier. Freeze the
  // difference once, before the first new workout, so subsequent XP counts immediately.
  const carry=profile?.rankCredit ?? Math.max(0,RANKS[floor].threshold-earned);
  const protectedXP=Math.max(0,RANKS[floor].threshold-earned-carry);
  const score=earned+carry+protectedXP;
  let rankIndex=floor;
  while (RANKS[rankIndex+1]?.threshold<=score) rankIndex++;
  const current=RANKS[rankIndex], next=RANKS[rankIndex+1] || null;
  const progressToNext=next ? Math.max(0,100*(score-current.threshold)/(next.threshold-current.threshold)) : 100;
  return {strength,...activity,carry,protectedXP,score,rankIndex,current,next,progressToNext};
}
const formatXP=points=>points.toLocaleString("en-US")+" XP";

function ageOn(birthDate, today=localDate(new Date())) {
  if (!isCalendarDate(birthDate) || birthDate>today) return NaN;
  return Number(today.slice(0,4))-Number(birthDate.slice(0,4))-Number(today.slice(5)<birthDate.slice(5));
}
function refreshAge() {
  const p=state.profile;
  if(!p?.birthDate) return false; // Legacy profiles keep their age until the user supplies a birthday.
  const age=ageOn(p.birthDate);
  if(!Number.isFinite(age) || age===p.age) return false;
  p.age=age;
  state.nutrition.history[localDate(new Date())]=NutritionModel.snapshot(p);
  return true;
}
function currentWeight() {
  const checkins = state.weighIns.filter(w=>w.date<=localDate(new Date())).sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  return checkins.length ? Number(checkins[checkins.length - 1].weight) : Number(state.profile?.weight);
}

function render() {
  refreshAge();
  updateSyncStatus();
  paintBackdrop(backdrop.dataset.view || "overview");
  if (!isAuthenticated) {
    $("#profile-modal").close();
    showAuthModal("login");
    return;
  }
  $("#auth-modal").close();
  if (!state.profile) {
    if (!$("#profile-modal").open) resumeProfileSetup();
    return;
  }
  $("#profile-modal").close();
  const progress=getProgress();
  if (typeof RoundTimer!=="undefined") RoundTimer.refresh();
  renderProfileBits(progress);
  renderOverview(progress);
  renderProgress(progress);
  renderProfile(progress);
  renderLevelUp();
  renderNutrition();
  renderGoals();
  renderGems();
}

function resumeProfileSetup() {
  $("#manual-starts").hidden=true;
  $("#optional-starts").hidden=false;
  $("#profile-form").reset();
  loadBaselineFields();
  selectedAvatar = AVATARS[0].id;
  setPasswordSetupVisible(false);
  $("#profile-modal-title").textContent = "Finish your profile.";
  $("#profile-submit-label").textContent = "Save profile";
  $("#profile-error").textContent = "";
  renderAvatarPicker();
  $("#profile-modal .close-modal").hidden = true;
  $(".account-switch-prompt").hidden = true;
  $("#profile-modal .privacy-note").hidden = true;
  $("#profile-modal").showModal();
}

function setPasswordSetupVisible(visible) {
  $("#setup-policies").hidden=true;
  $("#accept-risks").disabled=!visible;
  $("#accept-risks").checked=false;
  $("#accept-policies").disabled=!visible;
  $("#accept-policies").checked=false;
  const fields = $("#password-setup-fields");
  fields.hidden = !visible;
  fields.querySelectorAll("input").forEach((input) => {
    if (input.type === "checkbox") return;
    input.required = visible;
    if (!visible) input.value = "";
  });
}

function renderProfileBits(progress = getProgress()) {
  const name = state.profile.name || "Athlete";
  document.documentElement.dataset.rank = progress.current.id;
  $("#welcome-title").textContent = `Welcome, ${name.split(/\s+/)[0]}`;
  $("#sidebar-name").textContent = name;
  $("#sidebar-avatar").innerHTML = avatarPortrait(equippedAvatar(state.profile));
  $("#phone-profile .avatar").innerHTML = $("#sidebar-avatar").innerHTML;
  $("#sidebar-rank").textContent = progress.current.name;
  $("#today-label").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }).toUpperCase();
}

function getAvatar(id) {
  const resolvedId = LEGACY_AVATARS[id] || id;
  return AVATARS.find((avatar) => avatar.id === resolvedId) || AVATARS[0];
}

function earnedAvatarRank() {
  if (!state.profile) return 0;
  const saved = state.profile.avatarRank;
  return Math.max(Number.isInteger(saved) && RANKS[saved] ? saved : 0, getProgress().rankIndex);
}

function canEquip(avatar, profile, rank = profile?.avatarRank || 0) {
  return avatar.price || avatar.badge ? ownsItem(profile,avatar) : avatar.rank <= rank;
}

function equippedAvatar(profile) {
  const avatar = getAvatar(profile?.avatar);
  return canEquip(avatar, profile) ? avatar : AVATARS[0];
}

function avatarPortrait(avatar) {
  return `<span class="avatar-glyph" data-sheet="${avatar.sheet}" aria-hidden="true" style="background-position: ${avatar.position}"></span>`;
}

function renderAvatarPicker() {
  avatarChanged = false;
  const picker = $("#avatar-picker");
  if (!picker) return;
  const earned = earnedAvatarRank();
  let previousGroup;
  const unlocked = AVATARS.filter(a => canEquip(a, state.profile, earned));
  $("#avatar-count").textContent = `${unlocked.length} / ${AVATARS.length} unlocked`;
  picker.innerHTML = (isAuthenticated ? AVATARS : unlocked).map(avatar => {
    const locked = !unlocked.includes(avatar);
    const rank = avatar.badge ? avatar.badge.name : avatar.price ? avatar.price + " gems" : RANKS[avatar.rank].name;
    const label = locked ? `${avatar.name} · Unlock at ${rank}` : `${avatar.name} avatar`;
    const group = avatar.badge ? "Achievements" : avatar.price ? "Gem shop" : avatar.rank ? "Rank rewards" : "Free";
    const heading = group === previousGroup ? "" : `<strong class="avatar-group">${group}</strong>`;
    previousGroup = group;
    return `${heading}<button class="avatar-option" type="button" data-avatar="${avatar.id}" aria-pressed="${selectedAvatar === avatar.id}"
      aria-label="${label}" ${locked ? "disabled" : ""}>${avatarPortrait(avatar)}
      <span class="avatar-name">${avatar.name}</span>
      ${locked ? `<span class="avatar-lock">${rank}</span>` : ""}</button>`;
  }).join("");
  picker.querySelectorAll("[data-avatar]").forEach((button) => button.addEventListener("click", () => {
    if (!unlocked.some(a => a.id === button.dataset.avatar)) return;
    avatarChanged = true;
    selectedAvatar = button.dataset.avatar;
    picker.querySelectorAll("[data-avatar]").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
  }));
}

function renderOverview(progress = getProgress()) {
  const today=localDate(new Date());
  const sessions = uniqueWorkouts(state.sessions).filter(s=>sessionGems(s,today)).sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || "").localeCompare(a.createdAt || ""));
  const [monday] = weekFor(today);
  const days = [...new Set(sessions.map(session=>session.date))];
  const trainingCount=(id,count,period)=>{
    const number=$(id);
    number.textContent=String(count);
    number.nextSibling.textContent=" training "+(count===1?"day":"days")+" this "+period;
  };
  trainingCount("#days-week",days.filter(key=>key>=monday).length,"week");
  trainingCount("#days-month",days.filter(key=>key.slice(0,7)===today.slice(0,7)).length,"month");
  const weight = currentWeight();
  const weightDelta = weight - Number(state.profile.weight);
  $("#stat-rank").textContent = progress.current.name;
  $("#home-xp").textContent = formatXP(progress.score);
  refreshDraftLink();
  $(".rank-mini-track").setAttribute("aria-valuenow",Math.round(progress.progressToNext));
  $("#rank-mini-fill").style.width = `${progress.progressToNext}%`;
  $("#rank-next-label").textContent = progress.next
    ? `${formatXP(progress.next.threshold-progress.score)} to ${progress.next.name}`
    : "Top rank reached";
  $("#stat-sessions").textContent = String(sessions.length);
  $("#stat-weight").textContent = Number.isFinite(weight) ? weight.toFixed(1) : "—";
  $("#weight-change").textContent = `${weightDelta > 0 ? "+" : ""}${weightDelta.toFixed(1)} kg from start`;
  $("#weight-change").classList.toggle("accent-text", weightDelta >= 0);
  $("#streak-value").textContent = String(calculateStreak());
  renderGoalBanner();
  renderCalendar();
  renderSelectedDay();
  renderRecent(sessions.slice(0, 3));
}

// Recompute rewards from saved exercises, including history. Replays, retries and
// duplicate sets never credit a second time. Owned items survive log corrections.
function wallet(sessions, profile, today) {
  const days = new Map();
  for (const session of uniqueWorkouts(sessions)) {
    const reward = sessionGems(session,today);
    if (reward) days.set(session.date,(days.get(session.date) || 0) + reward);
  }
  for (const [day,n] of days) if(n>=3*GEMS_PER_SET) days.set(day,n+DAILY_BONUS);
  const amounts = [...days]
    .sort(([a],[b]) => b.localeCompare(a));
  const earned = amounts.reduce((sum,[,n]) => sum + n,0);
  const spent = [...AVATARS,...WALLPAPERS].reduce((sum,item) => {
    if (!item.price || !profile?.purchases?.includes(item.id)) return sum;
    return sum + (profile.paidGems?.[item.id] ?? ORIGINAL_PRICES[item.id] ?? item.price);
  },0);
  return {amounts, earned, spent, balance: Math.max(0, earned - spent)};
}

// Workout logs have one row per set. Templates never enter the wallet.
const GEMS_PER_SET = 4;
const DAILY_BONUS = 12;
function validRewardSet(e) {
  if (!e || typeof e.name!=="string" || !e.name.trim()) return false;
  const weight=Number(e.weight ?? 0), reps=Number(e.reps ?? 0);
  const duration=Number(e.duration ?? 0), distance=Number(e.distance ?? 0);
  return Number.isFinite(weight) && weight>=0 && weight<=1000 &&
    Number.isInteger(reps) && reps>=0 && reps<=1000 &&
    Number.isFinite(duration) && duration>=0 && Number.isFinite(distance) && distance>=0 &&
    (reps>0 || duration>0 || distance>0);
}
// Keep legacy sessions without IDs and every repeated set within a session.
function uniqueWorkouts(sessions) {
  const seen=new Set();
  return sessions.filter(session=>{
    const key=session.maxId ? "pr:"+session.maxId : session.id ? "session:"+session.id : null;
    if (!key) return true;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function sessionGems(session,today) {
  if (!session.date || session.date > today || !Number.isFinite(Date.parse(session.date))) return 0;
  const sets = (session.exercises || []).filter(validRewardSet);
  return sets.length * GEMS_PER_SET;
}

let rewardAudio, rewardTimer;
function prepareRewardAudio() {
  // Unlock audio during the submit gesture, before the asynchronous vault write.
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!rewardAudio || rewardAudio.state === "closed") rewardAudio = new Audio();
    if (rewardAudio.state !== "running") rewardAudio.resume().catch(()=>{});
  } catch { /* Sound is optional on restricted devices. */ }
}

function hideGemReward() {
  clearTimeout(rewardTimer);
  $("#gem-reward").hidden = true;
  $("#gem-message").textContent = "";
}

function showGemReward(gems) {
  hideGemReward();
  $("#gem-reward").hidden = false;
  $("#gem-message").textContent = "You got " + gems + " gems!";
  rewardTimer = setTimeout(hideGemReward,3600);
  try {
    const audio = rewardAudio;
    if (audio?.state !== "running") return;
    const start = audio.currentTime;
    [659.25,987.77,1318.51].forEach((frequency,i)=>{
      const time = start + i * .085;
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      tone.frequency.value = frequency;
      gain.gain.setValueAtTime(0,time);
      gain.gain.linearRampToValueAtTime(.055,time+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,time+.48);
      tone.connect(gain);
      gain.connect(audio.destination);
      tone.start(time);
      tone.stop(time+.5);
    });
  } catch { /* Keep the visual confirmation when sound is unavailable. */ }
}

function longestRun(dates) {
  const days=new Set([...dates].map(date=>Date.parse(date+"T00:00:00Z")/86400000).filter(Number.isInteger));
  let best=0;
  for(const day of days) {
    if(days.has(day-1)) continue;
    let end=day+1;
    while(days.has(end)) end++;
    best=Math.max(best,end-day);
  }
  return best;
}

function achievementStats(account,today) {
  const {sessions,profile,restDays,savedSessions}=account;
  const dates=new Set(), moves=new Set(), purchased=new Set(profile.purchases);
  const weeks=new Set(), months=new Set(), cardio=new Set(), weighted=new Set(), body=new Set(), cardioMoves=new Set();
  let sets=0, workouts=0;
  for(const session of uniqueWorkouts(sessions)) {
    if(!sessionGems(session,today)) continue;
    dates.add(session.date);
    // Monday starts a new week. Use UTC calendar days to avoid local DST shifts.
    const day=Date.parse(session.date+"T00:00:00Z")/86400000;
    if(Number.isInteger(day)) {
      weeks.add(Math.floor((day+3)/7));
      months.add(session.date.slice(0,7));
    }
    workouts++;
    for(const set of session.exercises.filter(validRewardSet)) {
      sets++;
      moves.add(set.name.trim().toLowerCase());
      if(CARDIO_EXERCISES.includes(set.name)) {
        cardio.add(session.date);
        cardioMoves.add(set.name);
      } else if(BODYWEIGHT_EXERCISES.includes(set.name)) {
        body.add(session.date);
        if(set.weight>0) weighted.add(session.date);
      } else if(WEIGHTED_EXERCISES.includes(set.name)) weighted.add(session.date);
    }
  }
  const routine=new Set([...dates,...restDays.filter(d=>d<=today)]);
  return {trainingRun:longestRun(dates),routine:longestRun(routine),sets,days:dates.size,
    weeks:weeks.size, months:months.size, cardioDays:cardio.size, cardioMoves:cardioMoves.size,
    weightedDays:weighted.size, bodyDays:body.size,
    mixedDays:[...cardio].filter(d=>body.has(d)||weighted.has(d)).length,
    avatars:AVATARS.filter(a=>a.price && purchased.has(a.id)).length,
    walls:WALLPAPERS.filter(w=>w.price && purchased.has(w.id)).length,
    earnings:wallet(sessions,profile,today).earned,moves:moves.size,templates:savedSessions.length,
    rank:profile.avatarRank||0,sessions:workouts};
}

function awardBadges(account,today=localDate(new Date())) {
  const stats=achievementStats(account,today);
  const earned=new Set(account.profile.achievements);
  const fresh=BADGES.filter(b=>!earned.has(b.id) && stats[b.metric]>=b.target);
  if(fresh.length) account.profile.achievements=[...earned,...fresh.map(b=>b.id)];
  return fresh;
}

function badgeImage(b) {
  const second=b.icon>=36;
  const cell=second?b.icon-36:b.icon;
  return `<span class="badge-art${second?" badge-series-two":""}" aria-hidden="true" style="background-position:${cell%6*20}% ${Math.floor(cell/6)*100/(second?3:5)}%"></span>`;
}
function badgeReward(b) {
  if(!b.reward) return "";
  const avatar=AVATARS.find(a=>a.id===b.reward);
  return avatar ? avatar.name+" avatar" : WALLPAPERS.find(w=>w.id===b.reward).name+" background";
}
function renderBadges(today) {
  const stats=achievementStats(state,today);
  const owned=new Set(state.profile.achievements);
  const count=BADGES.filter(b=>owned.has(b.id)).length;
  $("#see-badges").textContent=`Achievements · ${count}/${BADGES.length}`;
  $("#badge-grid").innerHTML=[...BADGES.slice(36),...BADGES.slice(0,36)].map(b=>{
    const done=owned.has(b.id);
    const progress=done?b.target:Math.min(stats[b.metric],b.target);
    const reward=badgeReward(b);
    const goal=b.target===1?({spark:"Log your first workout",firstset:"Complete your first set",gem:"Buy your first avatar",decor:"Buy your first background",plan:"Save your first workout",lift:"Earn your first promotion"})[b.id]:b.target+" "+b.description;
    return `<article tabindex="-1" id="award-${b.id}" class="badge-card ${done?"earned":""}">
      ${badgeImage(b)}<div><strong>${b.name}</strong><p>${goal}</p>
      <progress max="${b.target}" value="${progress}" aria-label="${b.name}"></progress>
      <small>${done?"✓ Unlocked":progress+" / "+b.target}</small>
      ${reward?`<div class="badge-prize">${done?"Unlocked":"Unlocks"} · ${reward}</div>`:""}</div></article>`;
  }).join("");
}

const badgeQueue=[];
let badgeTimer;
function clearBadges() {
  badgeQueue.length=0;
  clearTimeout(badgeTimer);
  $("#badge-toast").hidden=true;
  $("#badge-toast").replaceChildren();
  $("#badge-grid").replaceChildren();
  $("#see-badges").textContent="Achievements";
}
function announceBadges(fresh) {
  if(!fresh.length) return;
  badgeQueue.push(...fresh);
  if(!$("#badge-toast").hidden) return;
  nextBadge();
}
function nextBadge() {
  clearTimeout(badgeTimer);
  const toast=$("#badge-toast");
  const b=badgeQueue.shift();
  toast.hidden=!b;
  if(!b) return;
  toast.dataset.kind=b.promotion?"rank":"badge";
  if (b.promotion) {
    toast.innerHTML=`<span class="promotion-icon" aria-hidden="true">${b.promotion.symbol}</span><span>Rank up<strong>${b.promotion.name}</strong>See your progress →</span>`;
  } else {
    const reward=badgeReward(b);
    toast.innerHTML=`${badgeImage(b)}<span>Achievement unlocked<strong>${b.name}</strong>${reward?"New "+reward:"View achievements"}</span>`;
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && toast.animate) {
    toast.animate([{opacity:0,scale:".95"},{opacity:1,scale:"1.02"},{opacity:1,scale:"1"}],{duration:b.promotion?500:300});
  }
  badgeTimer=setTimeout(nextBadge,4100);
}

function renderGems() {
  const today = localDate(new Date());
  const {amounts,earned,spent,balance} = wallet(state.sessions,state.profile,today);
  const daily = amounts.find(([date]) => date === today)?.[1] || 0;
  $("#gem-balance").textContent = "◆ " + balance;
  $("#phone-balance").textContent = balance.toLocaleString();
  $("#phone-shop").setAttribute("aria-label", "Shop · " + balance + " gems");
  const sets = (daily-(daily>=3*GEMS_PER_SET ? DAILY_BONUS : 0))/GEMS_PER_SET;
  const bonus=sets>=3 ? " · Daily bonus included" : "";
  renderBadges(today);
  $("#gem-today").textContent = sets + (sets===1?" set":" sets") + " today · " + daily + " gems earned"+bonus;
  $("#gem-totals").textContent = earned + " earned · " + spent + " spent" +
    (spent > earned ? ` · Next ${spent-earned} gems offset removed logs` : "");
  $("#gem-history").innerHTML = amounts.slice(0,10).map(([date,n]) =>
    `<div class="earn-row"><span>${formatDate(date)}</span><strong>+ ${n} ◆</strong></div>`).join("") || "Log an exercise to start earning.";
  const avatars = AVATARS.filter(a => a.price || a.badge).sort((a,b) => b.sheet-a.sheet || (a.price || Infinity)-(b.price || Infinity));
  const collection = inCollection();
  const ownedItems = [...avatars,...WALLPAPERS].filter(item=>ownsItem(state.profile,item));
  $("#see-portraits").textContent = "Avatars · " + avatars.length;
  $("#see-walls").textContent = "Backgrounds · " + WALLPAPERS.length;
  $("#see-owned").textContent = "My items · " + ownedItems.length;
  $("#collection-info").textContent = ownedItems.length
    ? "Unequip any item and keep it here. Removing an avatar switches back to Eagle."
    : "Your purchases and achievement rewards will appear here.";
  $("#badge-gallery").hidden=shopMode!=="see-badges";
  if (shopMode==="see-badges") {
    $("#portrait-shop").hidden=$("#wall-section").hidden=true;
    return;
  }
  $("#portrait-shop").hidden = collection ? !ownedItems.some(item => item.sheet !== undefined) : shopMode==="see-walls";
  $("#wall-section").hidden = collection ? !ownedItems.some(item => item.sheet === undefined) : shopMode==="see-portraits";
  $("#gem-shop").innerHTML = avatars.filter(a => !collection || ownedItems.includes(a)).map(a => {
    const owned = canEquip(a,state.profile);
    return `<article data-owned="${owned}" data-equipped="${equippedAvatar(state.profile).id===a.id}">${avatarPortrait(a)}<strong>${a.name}</strong>
      ${shopControl(a,owned,equippedAvatar(state.profile).id===a.id,balance)}</article>`;
  }).join("");
  renderWalls(balance);
}

let shopMode = "see-portraits";
function inCollection() { return shopMode==="see-owned"; }

function switchShop(mode) {
  shopMode=mode;
  $("#shop-back").hidden=mode==="see-portraits";
  for (const button of $$(".shop-switch button")) button.setAttribute("aria-pressed",String(button.id===mode));
  $("#portrait-shop").hidden=mode==="see-walls";
  $("#wall-section").hidden=mode==="see-portraits";
  for (const id of ["collection-info","owned-avatars","owned-backgrounds"]) $("#"+id).hidden=!inCollection();
  $("#wall-tip").hidden=inCollection();
  $("#shop-note").textContent="";
}

function shopControl(item,owned,equipped,balance) {
  if (inCollection() && equipped) return `<small>Equipped</small>
    <button class="button button-secondary" data-unequip="${item.id}" aria-label="Unequip ${item.name}">Unequip</button>`;
  if(item.badge && !owned) return `<small>Achievement</small><button class="n-link" data-badge="${item.badge.id}">${item.badge.name} ↗</button>`;
  const short = item.price-balance;
  const text = equipped ? "Equipped" : owned ? "Equip" : short>0 ? short+" more" : "Buy";
  return `<small>${owned ? "Owned" : item.price+" gems"}</small>
    <button class="button button-secondary" data-buy="${item.id}" aria-label="${item.name} · ${text}"
      ${equipped || (!owned && short>0) ? "disabled" : ""}>${text}</button>`;
}

function ownedWall(profile,view) {
  const id = profile?.wallpapers?.[view];
  return WALLPAPERS.find(w => w.id===id && ownsItem(profile,w));
}

function selectedTabs() {
  const target = $("#wall-target").value;
  return viewIds.includes(target) ? [target] : viewIds;
}

function renderWalls(balance) {
  const targets = selectedTabs();
  $("#restore-walls").disabled = !targets.some(id => ownedWall(state.profile,id));
  $("#wall-shop").innerHTML = WALLPAPERS.filter(w => !inCollection() || ownsItem(state.profile,w)).map(w => {
    const owned = ownsItem(state.profile,w);
    const equipped = targets.every(id => ownedWall(state.profile,id)===w);
    const applied = viewIds.filter(id => ownedWall(state.profile,id)===w);
    const usage = applied.length === viewIds.length ? "All tabs" :
      applied.map(id => tabLabel(id)).join(", ");
    const partial = !equipped && targets.some(id => applied.includes(id));
    return `<article data-owned="${owned}" data-equipped="${equipped}">
      <button class="wall-thumb" data-preview="${w.id}" aria-label="Preview ${w.name}">
        <img loading="lazy" decoding="async" src="shop/${w.id}.webp" alt="" /><span>Preview</span>
      </button>
      <div class="n-head"><strong>${w.name}</strong>${shopControl(w,owned,equipped,balance)}
        ${inCollection() && partial ? `<button class="button button-secondary" data-unequip="${w.id}">Unequip</button>` : ""}
      </div>
      ${inCollection() && usage ? `<div class="wall-usage">In use · ${escapeHtml(usage)}</div>` : ""}
    </article>`;
  }).join("");
}

for (const nav of $$(".nav-link")) {
  const option=document.createElement("option");
  option.value=nav.dataset.view;
  option.textContent=nav.textContent.trim();
  $("#wall-target").appendChild(option);
}
$("#wall-target").addEventListener("change",()=> {
  $("#shop-note").textContent="";
  renderWalls(wallet(state.sessions,state.profile,localDate(new Date())).balance);
});
function tabLabel(id) {
  return $$(".nav-link").find(nav => nav.dataset.view===id)?.textContent.trim() || id;
}
$("#badge-toast").addEventListener("click",()=>{
  const promotion=$("#badge-toast").dataset.kind==="rank";
  nextBadge();
  if(promotion) {
    showView("progress");
    $("#rank-panel").scrollIntoView({block:"start"});
    return;
  }
  showView("gems");
  switchShop("see-badges");
  renderGems();
  $("#badge-gallery").scrollIntoView({block:"start"});
});
for (const button of $$(".shop-switch button")) {
  button.addEventListener("click",()=>{
    switchShop(button.id);
    renderGems();
  });
}

$("#shop-panel").addEventListener("click",async event => {
  const button = event.target.closest("button");
  if (!button || button.disabled || writingVault || !isAuthenticated || !state.profile) return;
  if(button.dataset.badge) {
    switchShop("see-badges");
    renderGems();
    const card=document.getElementById("award-"+button.dataset.badge);
    card?.scrollIntoView({block:"center"});
    card?.focus({preventScroll:true});
    return;
  }
  const preview = WALLPAPERS.find(w=>w.id===button.dataset.preview);
  if (preview) {
    $("#wall-title").textContent=preview.name;
    $("#wall-image").src="shop/"+preview.id+".webp";
    $("#wall-preview").showModal();
    return;
  }
  const restore = button.id==="restore-walls";
  const removing = !!button.dataset.unequip;
  const id = button.dataset.unequip || button.dataset.buy;
  const wall = WALLPAPERS.find(w=>w.id===id);
  const item = wall || AVATARS.find(a=>(a.price || a.badge) && a.id===id);
  if (!item && !restore) return;
  const old = state.profile;
  const next = {...old};
  if (item && (item.badge || removing || inCollection()) && !ownsItem(old,item)) return;
  const targets = selectedTabs();
  const scope = targets.length===1 ? tabLabel(targets[0]) : "all tabs";
  if (item && !ownsItem(old,item)) {
    const balance = wallet(state.sessions,old,localDate(new Date())).balance;
    if (balance < item.price || !confirm(`Spend ${item.price} gems to unlock and equip ${item.name}${wall ? " on "+scope : ""}? You’ll have ${balance-item.price} left.`)) return;
    next.purchases=[...(old.purchases || []),item.id];
    next.paidGems={...old.paidGems,[item.id]:item.price};
  }
  if (wall || restore) {
    next.wallpapers={...old.wallpapers};
    for (const id of targets) {
      if (removing && next.wallpapers[id]!==wall.id) continue;
      if (restore || removing) delete next.wallpapers[id];
      else next.wallpapers[id]=wall.id;
    }
  } else next.avatar=removing ? AVATARS[0].id : item.id;
  state.profile=next;
  try {
    await saveState();
  } catch (error) {
    state.profile=old;
    $("#shop-note").textContent=error.message;
    return;
  }
  $("#shop-note").textContent = restore ? "Original background restored for "+scope+"." :
    removing ? item.name+" unequipped. Still in My items." :
    item.name+" equipped"+(wall ? " on "+scope : "")+".";
  render();
});

function calculateStreak() {
  const workoutDays = new Set([...state.sessions.filter(s=>!s.exercises || s.exercises.some(validRewardSet)).map(session => session.date), ...state.restDays]);
  let day = dateFromKey(localDate(new Date()));
  if (!workoutDays.has(localDate(day))) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (workoutDays.has(localDate(day))) {
    streak += 1;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

function goalCountdown(goal) {
  const today = dateFromKey(localDate(new Date()));
  const target = dateFromKey(goal.date);
  const milliseconds = target.getTime() - today.getTime();
  return Math.ceil(milliseconds / 86400000);
}

function renderGoalBanner() {
  const banner = $("#goal-banner");
  if (!banner) return;
  const goals = [...(state.goals || [])]
    .filter((goal) => goalCountdown(goal) >= 0)
    .sort((a, b) => a.date.localeCompare(b.date));
  const goal = goals[0];
  if (!goal) {
    banner.hidden = true;
    return;
  }
  const days = goalCountdown(goal);
  banner.hidden = false;
  $("#goal-banner-description").textContent = `${goal.description} · ${formatDate(goal.date, { day: "numeric", month: "long", year: "numeric" })}`;
  $("#goal-banner-days").textContent = String(days);
  $("#goal-banner-unit").textContent = days === 1 ? "DAY LEFT" : "DAYS LEFT";
}

function renderGoals() {
  const list = $("#goals-list");
  if (!list) return;
  const goals = [...(state.goals || [])].sort((a, b) => a.date.localeCompare(b.date));
  if (!goals.length) {
    list.innerHTML = `<div class="nutrition-empty">No goals set yet.</div>`;
    return;
  }
  list.innerHTML = goals.map((goal) => {
    const days = goalCountdown(goal);
    const countdown = days < 0 ? "Goal date passed" : days === 0 ? "Today" : `${days} ${days === 1 ? "day" : "days"} left`;
    return `<article class="goal-card"><div><strong>${escapeHtml(goal.description)}</strong><span>${formatDate(goal.date, { day: "numeric", month: "long", year: "numeric" })}</span></div><b>${escapeHtml(countdown)}</b><button class="goal-remove" type="button" data-remove-goal="${escapeHtml(goal.id)}" aria-label="Remove goal">×</button></article>`;
  }).join("");
}

// Calendar dates are local. Use calendar arithmetic across month and year boundaries.
function weekFor(key) {
  const start = dateFromKey(key);
  start.setDate(start.getDate() - (start.getDay()+6)%7);
  const end = new Date(start);
  end.setDate(end.getDate()+6);
  return [localDate(start),localDate(end)];
}

// Local calendar boundaries, including month changes and DST.
function dayWindow(now=new Date()) {
  const offset=n=>localDate(new Date(now.getFullYear(),now.getMonth(),now.getDate()+n));
  return {yesterday:offset(-1),today:offset(0),tomorrow:offset(1),lastPlan:offset(10)};
}
function isCalendarDate(date) {
  return typeof date==="string" && /^\d{4}-\d{2}-\d{2}$/.test(date) && localDate(dateFromKey(date))===date;
}
function canLogFood(date,days=dayWindow()) {
  return date===days.today || date===days.yesterday || date===days.tomorrow;
}
function canLogDay(date, days=dayWindow()) {
  return isCalendarDate(date) && date<=days.lastPlan;
}
function canRest(date, days=dayWindow()) {
  return date===days.tomorrow && !getSessionsOn(date).length && !state.plans.some(p=>p.date===date);
}
function selectTrainingDate(key) {
  selectedDate = key;
  const date = dateFromKey(key);
  visibleMonth = new Date(date.getFullYear(),date.getMonth(),1);
  renderCalendar();
  renderSelectedDay();
}

function renderCalendar() {
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  $("#calendar-month").textContent = visibleMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);
  const workoutDays = new Set(state.sessions.map((session) => session.date));
  const planDays = new Set(state.plans.map(p=>p.date));
  const restDays = new Set(state.restDays || []);
  const days = new Map();
  for (const entry of state.nutritionEntries) {
    if (!days.has(entry.date)) days.set(entry.date, []);
    days.get(entry.date).push(entry);
  }
  $("#n-month").textContent = $("#calendar-month").textContent;
  $("#n-days").replaceChildren();
  const today = localDate(new Date());
  const calendar = $("#calendar-days");
  const [monday,sunday] = weekFor(selectedDate);
  const shortDay = {day:"numeric",month:"short"};
  $("#week-range").textContent = formatDate(monday,monday.slice(0,7) === sunday.slice(0,7) ? {day:"numeric"} : shortDay)
    + " – " + formatDate(sunday,shortDay);
  calendar.innerHTML = "";
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = localDate(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    if (date.getMonth() !== month) button.classList.add("outside");
    if (key === today) { button.classList.add("today"); button.setAttribute("aria-current","date"); }
    if (key === selectedDate) button.classList.add("selected");
    if (workoutDays.has(key)) button.classList.add("has-session");
    if (planDays.has(key)) button.classList.add("has-plan");
    const status = NutritionModel.dayStatus(state,key,days.get(key) || []);
    if (status) button.classList.add(status === "complete" ? "has-nutrition" : "nutrition-partial");
    if (restDays.has(key) && !workoutDays.has(key)) button.classList.add("has-rest");
    button.textContent = String(date.getDate());
    const labels = [
      planDays.has(key) ? "workout planned" : "",
      workoutDays.has(key) ? "training logged" : "",
      status === "complete" ? "nutrition targets met" : status ? "food logged" : "",
      restDays.has(key) && !workoutDays.has(key) ? "rest planned" : ""
    ].filter(Boolean);
    button.setAttribute("aria-label", `${formatDate(key)}${labels.length ? `, ${labels.join(", ")}` : ""}`);
    button.setAttribute("aria-pressed", String(key === selectedDate));
    const nutritionDay = button.cloneNode(true);
    if (key >= monday && key <= sunday) button.classList.add("in-week");
    button.addEventListener("click", () => selectTrainingDate(key));
    calendar.appendChild(button);
    nutritionDay.addEventListener("click", () => Nutrition.go(key));
    $("#n-days").appendChild(nutritionDay);
  }

}

function workoutReward(session,today) {
  const history=uniqueWorkouts(state.sessions);
  if (uniqueWorkouts([...history,session]).length===history.length) return 0;
  const previous=history.filter(s=>s.date===session.date).reduce((sum,s)=>sum+sessionGems(s,today),0);
  const base=sessionGems(session,today);
  return base+(previous<3*GEMS_PER_SET && previous+base>=3*GEMS_PER_SET ? DAILY_BONUS : 0);
}

function renderPlans(date,days) {
  const list=$("#day-plans");
  list.replaceChildren();
  for(const plan of state.plans.filter(p=>p.date===date)) {
    const row=document.createElement("article");
    row.className="day-session";
    const ready=date<=days.today;
    row.innerHTML=`<div class="day-session-head"><strong>Planned workout</strong>
      ${ready ? '<button class="button button-primary" type="button">Log</button>' : ""}
      <button class="remove-log" type="button">Remove</button></div>
      ${plan.exercises.map(e=>`<div class="day-exercise"><span>${escapeHtml(e.name)}</span><span>${escapeHtml(formatExerciseResult(e))}</span></div>`).join("")}`;
    row.querySelector(".button")?.addEventListener("click",()=>resolvePlan(plan,true));
    row.querySelector(".remove-log").addEventListener("click",()=>resolvePlan(plan,false));
    list.appendChild(row);
  }
}

async function resolvePlan(plan,log) {
  const days=dayWindow();
  if(writingVault || !state.plans.includes(plan) || plan.date!==selectedDate) return;
  if(log && (plan.date>days.today || !canLogDay(plan.date) || state.restDays.includes(plan.date))) {
    renderOverview();
    return;
  }
  if(!log && !confirm("Remove this planned workout?")) return;
  const previous=state.plans;
  const session={...plan,createdAt:new Date().toISOString()};
  const previousXP=log ? getProgress().score : 0;
  const reward=log ? workoutReward(session,days.today) : 0;
  if(reward) prepareRewardAudio();
  state.plans=previous.filter(p=>p!==plan);
  if(log) state.sessions.push(session);
  try { await saveState(); }
  catch(error) {
    state.plans=previous;
    if(log) state.sessions.pop();
    window.alert(error.message);
    return;
  }
  render();
  if(reward) showGemReward(reward);
  if(log) showWorkoutSummary(session,previousXP,reward);
}

function requireDay() {
  if(canLogDay(selectedDate)) return true;
  $("#day-help").textContent="This date is outside the workout window.";
  return false;
}

// Move the existing forms into a dialog so validation and saves stay identical.
const dayEditor=$("#day-editor");
let editorHome;
function editorDate(selector) {
  return dayEditor.open && dayEditor.contains($(selector)) ? dayEditor.dataset.date : dayWindow().today;
}
function finishDayEditor(selector) {
  if(!dayEditor.open || !dayEditor.contains($(selector))) return false;
  dayEditor.close();
  return true;
}
function openDayEditor(selector,focus) {
  if(!requireDay()) return;
  if(selector===".checkin-card" && selectedDate>dayWindow().today) return;
  if(selector===".max-log-panel" && (selectedDate>dayWindow().today || state.restDays.includes(selectedDate))) {
    $("#day-help").textContent="Log a PR after training, today or earlier. Cancel rest first if needed.";
    return;
  }
  const panel=$(selector);
  editorHome=document.createElement("div");
  panel.before(editorHome);
  $("#day-slot").appendChild(panel);
  dayEditor.dataset.date=selectedDate;
  $("#day-caption").textContent=formatDate(selectedDate);
  if(selector===".goal-form-panel") $("#goal-date").value=selectedDate<dayWindow().today ? dayWindow().today : selectedDate;
  if(selector===".max-log-panel") updateMaxFields();
  dayEditor.showModal();
  $(focus).focus({preventScroll:true});
}
dayEditor.addEventListener("close",()=>{
  if(editorHome) editorHome.replaceWith($("#day-slot").firstElementChild);
  editorHome=null;
});
$("#day-back").addEventListener("click",()=>dayEditor.close());
$("#day-pr").addEventListener("click",()=>openDayEditor(".max-log-panel","#max-exercise-search"));
$("#day-weight").addEventListener("click",()=>openDayEditor(".checkin-card","#checkin-weight"));
$("#day-goal").addEventListener("click",()=>openDayEditor(".goal-form-panel","#goal-description"));
$("#marker-back").addEventListener("click",()=>navigateTo("progress"));
$("#shop-back").addEventListener("click",()=>{
  switchShop("see-portraits");
  renderGems();
  window.scrollTo({top:0});
});
for(const button of $$("[data-home]")) button.addEventListener("click",()=>window.scrollTo({top:0}));

let displayedToday;
function refreshDayBoundary() {
  const today=dayWindow().today;
  if(!isAuthenticated || !state.profile || displayedToday===today) return;
  // Never move a food entry or an open editor onto a different date.
  if(selectedDate===displayedToday && $("#overview-view").classList.contains("active") && !$("dialog[open]")) {
    selectedDate=today;
    visibleMonth=dateFromKey(today);
  }
  if(refreshAge()) { renderProfile(); renderNutrition(); }
  renderOverview();
  if(sessionMode==="log" && $("#session-modal").open) updateSessionDate();
}
window.addEventListener("focus",refreshDayBoundary);
document.addEventListener("visibilitychange",()=>{ if(!document.hidden) refreshDayBoundary(); });
window.setInterval?.(refreshDayBoundary,30000);

function renderSelectedDay() {
  displayedToday=dayWindow().today;
  const sessions = getSessionsOn(selectedDate);
  const weighIns = state.weighIns.filter((checkin) => checkin.date === selectedDate);
  const nutritionEntries = state.nutritionEntries.filter((entry) => entry.date === selectedDate);
  const planned = state.restDays.includes(selectedDate);
  const isRestDay = !sessions.length && planned;
  const isToday = selectedDate === localDate(new Date());
  $("#selected-date-title").textContent = formatDate(selectedDate, { weekday: "long" });
  $("#selected-date-badge").textContent = formatDate(selectedDate, { month: "short", day: "numeric" }).toUpperCase();
  const days=dayWindow(), allowed=canLogDay(selectedDate,days), future=selectedDate>days.today;
  $("#jump-today").hidden=isToday;
  for(const button of $$("#day-actions button")) button.disabled=!allowed;
  $("#toggle-rest-day").disabled=!planned && !canRest(selectedDate,days);
  $("#day-weight").disabled=!allowed || future;
  $("#log-day-food").disabled=!canLogFood(selectedDate,days);
  $("#day-pr").disabled=!allowed || future || planned;
  $("#log-selected-day").disabled=!allowed || planned;
  $("#today-label").textContent=formatDate(selectedDate,{weekday:"short",month:"short",day:"numeric"}).toUpperCase();
  $("#log-selected-day").textContent=future ? "Plan workout" : "Workout";
  $("#toggle-rest-label").textContent=planned ? "Cancel rest" : "Rest";
  $("#day-help").textContent="";
  renderPlans(selectedDate, days);
  const content = $("#selected-day-content");
  const records = $("#n-day-records");
  records.replaceChildren();
  $("#n-day-logs summary").textContent = "Manage logs · " + formatDate(selectedDate);
  if (!sessions.length && !weighIns.length && !nutritionEntries.length && !isRestDay) {
    records.textContent = "No activity logged.";
    content.replaceChildren();
    return;
  }
  const removals = [];
  function removeButton(label, change, text = "Remove") {
    const i = removals.push({label, change}) - 1;
    return `<button type="button" class="remove-log" data-remove="${i}" aria-label="Remove ${escapeHtml(label)}">${text}</button>`;
  }
  const weightMarkup = weighIns.map((checkin) => `<article class="day-session"><div class="day-session-head"><strong>Weight check-in</strong><span>${Number(checkin.weight).toFixed(1)} kg</span>${removeButton("weight check-in", () => { state.weighIns = state.weighIns.filter(w => w !== checkin); })}</div></article>`).join("");
  const restMarkup = isRestDay
    ? `<article class="day-session rest-day-detail"><div class="day-session-head"><strong>Rest day planned</strong><span>Recovery</span></div></article>`
    : "";
  function removeWorkout(session) {
    state.sessions=state.sessions.filter(s=>s!==session);
    if(session.maxId) state.maxEntries=state.maxEntries.filter(m=>m.id!==session.maxId);
  }
  function removeSet(session, exercise) {
    if(session.maxId) return removeWorkout(session);
    const rest = session.exercises.filter(e => e !== exercise);
    state.sessions = rest.length ? state.sessions.map(s => s === session ? {...s,exercises:rest} : s)
      : state.sessions.filter(s => s !== session);
  }
  const sessionMarkup = sessions.map((session) => {
    const summary = `${session.exercises.length} ${session.exercises.length === 1 ? "set" : "sets"}`;
    return `<article class="day-session"><div class="day-session-head"><strong>${session.maxId ? "Personal record" : "Training session"}</strong><span>${summary}</span>${removeButton("whole session", () => removeWorkout(session), "Remove session")}</div>${session.exercises.map((exercise) => `<div class="day-exercise"><span>${escapeHtml(exercise.name)}</span><span>${escapeHtml(formatExerciseResult(exercise))}</span>${removeButton(exercise.name + " set", () => removeSet(session, exercise))}</div>`).join("")}</article>`;
  }).join("");
  const nutritionMarkup = nutritionEntries.map((entry) => `<div class="day-exercise nutrition-day-entry"><span>${escapeHtml(nutritionEntryLabel(entry))}</span>${removeButton(nutritionEntryLabel(entry), () => { state.nutritionEntries = state.nutritionEntries.filter(e => e !== entry); })}</div>`).join("");
  const nutritionSection = nutritionMarkup
    ? `<article class="day-session"><div class="day-session-head"><strong>Nutrition</strong><span>${nutritionEntries.length} ${nutritionEntries.length === 1 ? "entry" : "entries"}</span></div>${nutritionMarkup}<button class="n-link" id="open-day-food">View nutrition &amp; edit</button></article>`
    : "";
  content.innerHTML = `${restMarkup}${weightMarkup}${sessionMarkup}${nutritionSection}`;
  records.innerHTML = restMarkup + weightMarkup + sessionMarkup + nutritionMarkup;
  const date = selectedDate;
  for (const box of [records, content]) {
    box.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", async () => {
      const item = removals[button.dataset.remove];
      if (date !== selectedDate || writingVault || !confirm(`Remove ${item.label} from ${formatDate(date)}?`)) return;
      const {sessions, weighIns, nutritionEntries, prHistory, maxEntries} = state;
      item.change();
      try { await saveState(); }
      catch (error) {
        Object.assign(state, {sessions, weighIns, nutritionEntries, prHistory, maxEntries});
        window.alert(error.message || "Could not remove log.");
      }
      render();
    }));
  }
  $("#open-day-food")?.addEventListener("click", () => {
    showView("nutrition");
    $("#n-top").scrollIntoView({block:"start"});
  });
}

function nutritionEntryLabel(entry) {
  if (entry.type === "food") return entry.meal + " · " + Nutrition.label(entry);
  if (entry.type !== "meal") return "Snack";
  const size = ["small", "medium", "large"].includes(entry.size) ? entry.size : null;
  return size ? `${size[0].toUpperCase()}${size.slice(1)} meal` : "Meal";
}

function renderNutrition() {
  Nutrition.render();
}

function renderRecent(sessions) {
  const list = $("#recent-list");
  $(".recent-panel").hidden = !sessions.length;
  if (!sessions.length) {
    list.innerHTML = `<div class="no-sessions">Your first session is waiting to be logged.</div>`;
    return;
  }
  list.innerHTML = sessions.map((session) => {
    const names = [...new Set(session.exercises.map((exercise) => exercise.name))];
    const title = names.slice(0, 2).join(" · ") + (names.length > 2 ? ` +${names.length - 2}` : "");
    const sets = session.exercises.length;
    const reps = session.exercises.reduce((total, exercise) => total + (isTimedExercise(exercise.name) || isCardioExercise(exercise.name) ? 0 : Number(exercise.reps || 0)), 0);
    const duration = session.exercises.reduce((total, exercise) => total + (isTimedExercise(exercise.name) || isCardioExercise(exercise.name) ? Number(exercise.duration) || 0 : 0), 0);
    const distance = session.exercises.reduce((total, exercise) => total + (Number(exercise.distance) || 0), 0);
    const summary = [
      `${sets} ${sets === 1 ? "set" : "sets"}`,
      reps ? `${reps} total reps` : "",
      duration ? `${formatDuration(duration)} timed` : "",
      distance ? `${distance.toFixed(distance % 1 ? 1 : 0)} km` : ""
    ].filter(Boolean).join(" · ");
    return `<div class="recent-row"><div class="recent-main"><span class="recent-icon">↗</span><span><strong>${escapeHtml(title || "Training session")}</strong><small>${escapeHtml(summary)}</small></span></div><span class="recent-date">${escapeHtml(formatDate(session.date, { month: "short", day: "numeric" }))}</span></div>`;
  }).join("");
}

function renderProgress(progress = getProgress()) {
  MuscleMap.render(progress.trainingProfile,state.sessions,localDate(new Date()));
  const rank = progress.current;
  document.documentElement.dataset.rank = rank.id;
  $("#rank-panel").dataset.rank = rank.id;
  $("#rank-panel").dataset.symbol = rank.symbol;
  $("#progress-rank-symbol").textContent = rank.symbol;
  $("#stat-rank-icon").textContent = rank.symbol;
  $("#progress-rank-kicker").textContent = rank.kicker;
  $("#progress-rank").textContent = progress.current.name;
  $("#progress-summary").textContent = rank.motto;
  $("#progress-score").textContent = formatXP(progress.score);
  const sources=[["Strength",progress.strength],["Consistency",progress.consistency],["Records",progress.records]];
  if (progress.carry) sources.push(["Previous rank",progress.carry]);
  if (progress.protectedXP) sources.push(["Rank protection",progress.protectedXP]);
  $("#xp-sources").innerHTML=sources.map(([label,value])=>
    `<div><span>${label}</span><strong>${formatXP(value)}</strong></div>`).join("");
  const weekly=progress.weekDays>=3 ? "Weekly bonus earned" : `${progress.weekDays}/3 training days`;
  $("#xp-week").textContent=`This week · ${weekly} · ${progress.weekMaxes}/5 optional PRs · ${progress.weekRecords}/3 other records`;
  $("#progress-fill").style.width = `${progress.progressToNext}%`;
  $("#progress-current-label").textContent = progress.current.name;
  $("#progress-next-label").textContent = progress.next
    ? `${progress.next.name} at ${formatXP(progress.next.threshold)}`
    : "Highest level";
  $("#rank-ladder").innerHTML = RANKS.map((rank, index) => {
    const active = index <= progress.rankIndex;
    const current = index === progress.rankIndex;
    const rewards = AVATARS.filter(a => a.rank === index);
    const rewardText = index ? rewards.map(a => a.name).join(" · ") : "10 starters";
    return `<div class="ladder-level${active ? " active" : ""}${current ? " current" : ""}" data-rank="${rank.id}"${current ? ' aria-current="true"' : ""}><strong><span class="ladder-sigil" aria-hidden="true">${rank.symbol}</span>${rank.name}</strong><span>${formatXP(rank.threshold)}${current ? " · YOU" : ""}</span><small class="rank-rewards">${rewardText}</small></div>`;
  }).join("");
  const chosen=selectedBaselines(state.profile);
  const other=ALL_PRESETS.filter(p=>!chosen.includes(p));
  const maxSelect=$("#max-exercise");
  const lineup=chosen.map(p=>p.key).join(",");
  if (maxSelect.dataset.lineup!==lineup) {
    maxSelect.dataset.lineup=lineup;
    renderExerciseOptions(maxSelect,$("#max-exercise-search").value);
    updateMaxFields();
  }
  const progressionStarts=new Set(syncPrHistory().filter(e=>e.baseline).map(e=>e.exercise));
  const available=other.filter(p=>!progressionStarts.has(p.key));
  $("#marker-choices").hidden=!available.length;
  $("#marker-choices summary").textContent=`More exercises · ${available.length}`;
  $("#marker-list").innerHTML=available.map(p=>`<button class="button button-secondary" type="button" data-pick-max="${p.exercise}">${p.name} · ${p.unit}</button>`).join("");
  $("#strength-markers").innerHTML = [...progress.markers.filter(m=>m.exercise!=="hangingLegRaises"),...strengthMarkers(other)].map((marker) => {
    const gain = marker.current-marker.baseline;
    const current = marker.current === null || marker.current === undefined
      ? "—"
      : marker.kind === "e1rm" ? `${marker.current.toFixed(1)}` : String(marker.current);
    const base = marker.kind === "e1rm" ? `${marker.baseline.toFixed(1)} kg` : `${marker.baseline} reps`;
    const prs = marker.prs || [];
    const latest = prs[prs.length - 1] || null;
    const note = `${marker.baselineSource==="workout" && marker.kind==="e1rm" ? "Estimated start" : "Start"} · ${base}${latest ? " · "+formatDate(latest.date) : ""}`;
    const badge = prs.length ? `+${gain.toFixed(marker.kind==="e1rm"?1:0)} ${marker.unit}` : "START";
    return `<div class="marker-card"><div class="marker-title"><span>${escapeHtml(marker.name)}</span><span>${badge}</span></div><div class="marker-values"><span>Best</span><strong>${current}</strong><span>${escapeHtml(marker.unit)}</span></div><div class="marker-note">${note}</div></div>`;
  }).join("");
  renderStrengthProgression();
}

function renderStrengthProgression() {
  const container = $("#progression-list");
  const summary = $("#progression-summary");
  const exercises = $("#progression-exercises");
  if (!container || !summary || !exercises) return;
  syncPrHistory();
  const graph = $("#progression-graph");
  $("#record-browser").hidden=true;
  $("#record-detail").textContent="";
  $("#record-prev").onclick=$("#record-next").onclick=null;
  if (graph) graph.innerHTML = "";
  const presets = ALL_PRESETS.filter((preset) => state.prHistory.some((entry) => entry.exercise === preset.key && entry.baseline));
  if (!presets.length) {
    exercises.innerHTML = "";
    summary.innerHTML = "";
    container.innerHTML = `<div class="progression-empty"><span>▱</span><strong>No strength progression yet</strong><p>Log a baseline exercise or enter a max in Level Up to start your chart.</p></div>`;
    return;
  }
  if (!selectedProgressionExercise || !presets.some((preset) => preset.key === selectedProgressionExercise)) selectedProgressionExercise = presets[0].key;
  if (presets.length>8) {
    const picker=document.createElement("select");
    picker.setAttribute("aria-label","Strength history exercise");
    picker.innerHTML=presets.map(p=>`<option value="${p.key}">${escapeHtml(p.name)}</option>`).join("");
    picker.value=selectedProgressionExercise;
    picker.onchange=()=>{selectedProgressionExercise=picker.value;renderStrengthProgression();};
    exercises.replaceChildren(picker);
  } else exercises.innerHTML = presets.map((preset) => `<button type="button" class="progression-pill${preset.key === selectedProgressionExercise ? " active" : ""}" data-progression-exercise="${preset.key}">${escapeHtml(preset.name)}</button>`).join("");
  exercises.querySelectorAll("[data-progression-exercise]").forEach((button) => button.addEventListener("click", () => {
    selectedProgressionExercise = button.dataset.progressionExercise;
    renderStrengthProgression();
  }));
  const preset = ALL_PRESETS.find((p) => p.key === selectedProgressionExercise);
  const entries = state.prHistory.filter((entry) => entry.exercise === preset.key).sort((a, b) => prTimestamp(a) - prTimestamp(b) || (a.baseline ? -1 : 0) - (b.baseline ? -1 : 0) || (a.date || "").localeCompare(b.date || ""));
  const baseline = entries.find((entry) => entry.baseline);
  const prs = entries.filter((entry) => !entry.baseline);
  const current = prs.length ? Math.max(...prs.map((entry) => entry.value)) : baseline.value;
  const delta = current - baseline.value;
  const pct = baseline.value > 0 ? (delta / baseline.value) * 100 : (current>0 ? 100 : 0);
  summary.innerHTML = `<div class="progression-summary-row"><span>BASELINE</span><strong>${baseline.value.toFixed(preset.metric === "kg" ? 1 : 0)}</strong><span>${preset.unit}</span></div><div class="progression-summary-row"><span>CURRENT BEST</span><strong>${current.toFixed(preset.metric === "kg" ? 1 : 0)}</strong><span>${preset.unit}</span></div><div class="progression-summary-row progression-summary-gain"><span>IMPROVEMENT</span><strong>${delta >= 0 ? "+" : ""}${delta.toFixed(preset.metric === "kg" ? 1 : 0)}</strong><span>${preset.unit}${baseline.value > 0 ? ` · ${pct >= 0 ? "+" : ""}${pct.toFixed(0)}%` : ""}</span></div>`;
  container.innerHTML = entries.map((entry) => {
    const detail = entry.source==="max" ? "Manual max" : preset.metric === "kg" ? `${entry.weight.toFixed(1)} kg × ${entry.reps} reps ≈ ${entry.value.toFixed(1)} kg e1RM` : `${entry.reps} reps`;
    return `<div class="progression-row"><span>${formatDate(entry.date)}</span><div><strong>${entry.value.toFixed(preset.metric === "kg" ? 1 : 0)}</strong><span>${preset.unit}</span></div><span class="progression-type ${entry.baseline ? "baseline" : "pr"}">${entry.baseline ? "Baseline" : "New PR"}</span><span class="progression-detail">${entry.baseline ? "" : detail}</span></div>`;
  }).join("");
  drawProgressionChart(graph, preset, entries);
}

function drawProgressionChart(container, preset, entries) {
  if (!container || !preset) return;
  container.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "progression-chart-wrap";
  container.appendChild(wrap);
  const width = Math.max(wrap.clientWidth || 700, 260);
  const height = 300;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("preserveAspectRatio", "none");
  wrap.appendChild(svg);
  const baseline = entries.find((entry) => entry.baseline);
  if (!baseline) return;
  const values = entries.map((entry) => entry.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    const pad = min === 0 ? 1 : Math.abs(min) * 0.2;
    min -= pad;
    max += pad;
  }
  const range = max - min;
  min -= range * 0.08;
  max += range * 0.08;
  const fullRange = max - min;
  const left = 56;
  const right = 40;
  const top = 30;
  const bottom = height - 46;
  const plotW = width - left - right;
  const plotH = bottom - top;
  const n = entries.length;
  const points = entries.map((entry, i) => ({
    x: n === 1 ? left + plotW / 2 : left + (i / (n - 1)) * plotW,
    y: bottom - ((entry.value - min) / fullRange) * plotH,
    entry
  }));
  const baselineY = bottom - ((baseline.value - min) / fullRange) * plotH;
  const baselineLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
  baselineLine.setAttribute("d", `M ${left} ${baselineY} L ${left + plotW} ${baselineY}`);
  baselineLine.setAttribute("stroke", "var(--muted-copy)");
  baselineLine.setAttribute("stroke-width", "1");
  baselineLine.setAttribute("stroke-dasharray", "4,3");
  svg.appendChild(baselineLine);
  if (n >= 2) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < n - 1; i++) {
      const p0 = i === 0 ? points[0] : points[i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = i + 2 < n ? points[i + 2] : points[i + 1];
      const cp1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
      const cp2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
      d += ` C ${cp1.x} ${cp1.y} ${cp2.x} ${cp2.y} ${p2.x} ${p2.y}`;
    }
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "var(--lime)");
    path.setAttribute("stroke-width", "2.5");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
  }
  const middle = Math.floor((n-1)/2);
  const xLabels = n === 1 ? [0] : points[middle].x >= 185 && width-points[middle].x >= 185
    ? [0,middle,n-1] : [0,n-1];
  xLabels.forEach((i) => {
    const anchor = n === 1 ? "middle" : i === 0 ? "start" : i === n - 1 ? "end" : "middle";
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", anchor === "start" ? 10 : anchor === "end" ? width-10 : points[i].x);
    text.setAttribute("y", height - 12);
    text.setAttribute("fill", "var(--muted-copy)");
    text.setAttribute("text-anchor", anchor);
    text.textContent = formatDate(entries[i].date);
    svg.appendChild(text);
  })
  // Keep every point interactive, but leave room between printed values.
  const browser=$("#record-browser");
  let currentIndex=n-1;
  function selectRecord(index) {
    currentIndex=Math.max(0,Math.min(n-1,index));
    const entry=entries[currentIndex];
    const value=entry.value.toFixed(preset.metric==="kg" ? 1 : 0)+" "+preset.unit;
    const type=entry.baseline ? "Baseline" : "Personal best";
    $("#record-detail").textContent=formatDate(entry.date)+" · "+type+" · "+value;
    $("#record-prev").disabled=currentIndex===0;
    $("#record-next").disabled=currentIndex===n-1;
    svg.querySelectorAll(".progression-point").forEach((point,i)=>{
      point.setAttribute("aria-pressed",String(i===currentIndex));
      point.setAttribute("r",i===currentIndex ? 7 : 5);
    });
  }
  $("#record-prev").onclick=()=>selectRecord(currentIndex-1);
  $("#record-next").onclick=()=>selectRecord(currentIndex+1);
  let lastLabelX = -Infinity;
  points.forEach((point,index) => {
    const entry = point.entry;
    const isBaseline = entry.baseline;
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", point.x);
    circle.setAttribute("cy", point.y);
    circle.setAttribute("r", isBaseline ? 4 : 5);
    circle.setAttribute("fill", isBaseline ? "transparent" : "var(--lime)");
    circle.setAttribute("stroke", "var(--lime-dark)");
    circle.setAttribute("stroke-width", isBaseline ? 2 : 1);
    circle.setAttribute("tabindex", "0");
    circle.setAttribute("role", "button");
    circle.setAttribute("aria-label", `${escapeHtml(preset.name)} · ${isBaseline ? "Original baseline" : "New PR"} · ${formatDate(entry.date)} · ${entry.value.toFixed(preset.metric === "kg" ? 1 : 0)} ${preset.unit}`);
    circle.classList.add("progression-point");
    circle.addEventListener("click",()=>selectRecord(index));
    circle.addEventListener("keydown",event=>{
      if (!["Enter"," ","ArrowLeft","ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      selectRecord(index+(event.key==="ArrowLeft"?-1:event.key==="ArrowRight"?1:0));
      svg.querySelectorAll(".progression-point")[currentIndex].focus({preventScroll:true});
    });
    circle.addEventListener("pointerenter", () => showProgressionTooltip(circle, point.x, point.y, svg, preset, entry));
    circle.addEventListener("pointerleave", hideProgressionTooltip);
    circle.addEventListener("focus", () => showProgressionTooltip(circle, point.x, point.y, svg, preset, entry));
    circle.addEventListener("blur", hideProgressionTooltip);
    svg.appendChild(circle);
    if (index && index < n-1 && (point.x-lastLabelX < 84 || points[n-1].x-point.x < 72)) return;
    lastLabelX = point.x;
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", point.x);
    label.setAttribute("y", point.y - (isBaseline ? 14 : 10));
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("fill", isBaseline ? "var(--muted-copy)" : "var(--lime)");
    label.textContent = isBaseline ? "Baseline" : `${entry.value.toFixed(preset.metric === "kg" ? 1 : 0)}`;
    svg.appendChild(label);
  });
  browser.hidden=false;
  selectRecord(n-1);
}

function ensureProgressionTooltip() {
  let tooltip = $("#progression-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "progression-tooltip";
    tooltip.className = "progression-tooltip";
    tooltip.style.visibility = "hidden";
    document.body.appendChild(tooltip);
  }
  return tooltip;
}

function showProgressionTooltip(circle, x, y, svg, preset, entry) {
  const tooltip = ensureProgressionTooltip();
  const detail = entry.metric === "kg" ? `${entry.weight.toFixed(1)} kg × ${entry.reps} reps ≈ ${entry.value.toFixed(1)} kg e1RM` : `${entry.reps} reps`;
  tooltip.innerHTML = `<strong>${escapeHtml(preset.name)}</strong><div style="margin-top:2px">${entry.baseline ? "Original baseline" : "New PR"} · <span style="color:var(--lime)">${entry.value.toFixed(preset.metric === "kg" ? 1 : 0)} ${preset.unit}</span></div><div style="margin-top:2px;color:var(--muted-copy)">${formatDate(entry.date)} · ${entry.baseline ? "" : detail}</div>`;
  const ctm = svg.getScreenCTM();
  const pt = svg.createSVGPoint();
  pt.x = x;
  pt.y = y;
  const screen = pt.matrixTransform(ctm);
  tooltip.style.visibility = "visible";
  let left = screen.x - tooltip.offsetWidth / 2;
  let top = screen.y - tooltip.offsetHeight - 14;
  const rect = tooltip.getBoundingClientRect();
  if (left < 10) left = 10;
  if (left + rect.width > window.innerWidth - 10) left = window.innerWidth - rect.width - 10;
  if (top < 10) top = screen.y + 14;
  tooltip.style.left = `${Math.max(0, left)}px`;
  tooltip.style.top = `${Math.max(0, top)}px`;
}

function hideProgressionTooltip() {
  const tooltip = $("#progression-tooltip");
  if (tooltip) tooltip.style.visibility = "hidden";
}

function renderProfile(rank = getProgress()) {
  const profile = state.profile;
  const name = profile.name || "Athlete";
  document.documentElement.dataset.rank = rank.current.id;
  $("#profile-avatar").innerHTML = avatarPortrait(equippedAvatar(profile));
  $("#profile-avatar").setAttribute("aria-label", `${equippedAvatar(profile).name} avatar`);
  $("#profile-name-display").textContent = name;
  $("#profile-rank-symbol").textContent = rank.current.symbol;
  $("#profile-rank-name").textContent = rank.current.name;
  $("#member-since").textContent = formatDate(profile.createdAt || localDate(new Date()), { month: "short", year: "numeric" });
  $("#profile-height").textContent = String(profile.height);
  $("#profile-nutrition").textContent = profile.age ? [profile.gender, profile.age + " years",
    NutritionModel.routine(profile) ? "Weekly routine · "+NutritionModel.sports[profile.routine.sport][0] : NutritionModel.activities[profile.activity]?.[0],profile.age >= 18 ? "Nutrition goal · " + (profile.goal || "maintain") : ""].filter(Boolean).join(" · ")
    : "Edit profile to complete your nutrition details.";
  $("#profile-start-weight").textContent = Number(profile.weight).toFixed(1);
  $("#profile-rank").textContent = rank.current.name;
  $("#profile-progress").textContent = `${formatXP(rank.score)}`;
  const missing=selectedBaselines(profile).filter(p=>!rank.markers.some(m=>m.exercise===p.key));
  $("#missing-starts").hidden=!missing.length;
  $("#missing-starts").textContent=missing.length ? "Your first workout sets each missing baseline automatically. You can also enter maxes in Level Up." : "";
  $("#baseline-markers").innerHTML = selectedBaselines(profile).map(p=>{
    const marker=rank.markers.find(m=>m.exercise===p.key);
    const label=marker?.baselineSource==="workout" ? (p.metric==="kg"?"Estimated from first workout":"First workout") : "Your starting max";
    return `<div class="marker-card"><div class="marker-title"><span>${p.name}</span><span>START</span></div><div class="marker-values"><strong>${marker?marker.baseline.toFixed(p.metric==="kg"?1:0):"—"}</strong><span>${p.unit}</span></div><div class="marker-note">${marker?label:"Waiting for first workout"}</div></div>`;
  }).join("");
  const history = [...state.weighIns].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  $("#checkin-history").innerHTML = history.map((entry) => `<div class="checkin-row"><span>${escapeHtml(formatDate(entry.date, { month: "short", day: "numeric", year: "numeric" }))}</span><strong>${Number(entry.weight).toFixed(1)} kg</strong></div>`).join("");
  $("#checkin-weight").value = "";
}

function renderLevelUp() {
  const maxHistory = [...state.maxEntries]
    .filter(entry=>maxEntryExercise(entry))
    .sort((a, b) => (b.createdAt || b.date || "").localeCompare(a.createdAt || a.date || ""))
    .slice(0, 8);
  $("#max-history").innerHTML = maxHistory.map((entry) => {
    const preset = rankPresetForEntry(entry);
    const date = entry.date || localDate(new Date());
    const value = Number(entry.value);
    const metric = maxEntryMetric(entry);
    const formattedValue = metric === "reps" ? `${value} reps` : `${value.toFixed(1)} kg`;
    return `<div class="checkin-row"><span>${escapeHtml(preset ? preset.name : maxEntryExercise(entry) || "Strength max")} · ${escapeHtml(formatDate(date, { month: "short", day: "numeric" }))}</span><strong>${formattedValue}</strong></div>`;
  }).join("");
  $("#max-value").value = "";
  updateMaxFields();
}

// Short, literal names beat aliases, prefixes and incidental word matches across groups.
function rankSearch(query) {
  const fold=value=>String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,"")
    .replace(/[^a-z0-9\u0080-\uffff]+/g," ").replace(/[·–—]/g," ").trim().replace(/\s+/g," ");
  const stem=w=>w.length>3 ? w.replace(/ies$/,"y").replace(/([^s])s$/,"$1") : w;
  const words=str=>str.split(" ").map(stem);
  const q=fold(query), terms=words(q), flat=terms.join("");
  const oneEdit=(a,b)=>{
    if(a.length<5 || Math.abs(a.length-b.length)>1) return false;
    let i=0;
    while(i<a.length && a[i]===b[i]) i++;
    return a.slice(i+1)===b.slice(i+1) || a.slice(i+1)===b.slice(i) || a.slice(i)===b.slice(i+1) ||
      (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
  };
  return (name,aliases="")=>{
    const text=fold(name), list=words(text), key=list.join("");
    if(!q || text===q) return 0;
    if(key===flat || stem(text.replaceAll(" ",""))===stem(q.replaceAll(" ",""))) return 1;
    if(text.split(" ")[0] && stem(text.split(" ")[0])===flat && String(name).includes("·")) return 10;
    if(key.startsWith(flat)) return 100+key.length;
    if(list.some((_,i)=>list.slice(i).join("").startsWith(flat))) return 200+key.length;
    if(terms.every(term=>list.some(w=>w.startsWith(term)))) return 300+key.length;
    if(key.includes(flat)) return 400+key.length;
    const extra=words(fold(aliases));
    if(aliases && (extra.join("").includes(flat) || terms.every(t=>[...list,...extra].some(w=>w.startsWith(t))))) return 500+key.length;
    if(oneEdit(flat,key) || terms.every(t=>list.some(w=>w===t || oneEdit(t,w)))) return 600+key.length;
    return Infinity;
  };
}
function renderExerciseOptions(select, search = "") {
  const previousValue = select.value;

  const expanded=search.toLowerCase().trim()
    .replace(/\bdb\b/g,"dumbbell").replace(/\bbb\b/g,"barbell").replace(/\bkb\b/g,"kettlebell")
    .replace(/\brdls?\b/g,"romanian deadlift").replace(/\bohp\b/g,"military press")
    .replace(/\bback squat/g,"barbell squat").replace(/\boverhead press\b/g,"military press")
    .replace(/\bbjj\b/g,"brazilian jiu-jitsu").replace(/\bjump rope\b/g,"skipping rope")
    .replace(/\btriceps\b/g,"tricep").replace(/\bbiceps\b/g,"bicep");
  const score=rankSearch(expanded);
  const aliases={"Squats":"normal squats bodyweight squats air squats unweighted squats","Push-ups":"normal push ups press ups pushups","Pull-ups":"pullups","Bench press":"barbell bench press flat","Dumbbell press":"dumbbell bench press flat",
    "Barbell squats":"back squat","Seated cable rows":"cable row seated","Leg curls":"hamstring curl",
    "Lat pulldowns":"lat pull down","Tricep pushdowns":"cable tricep pushdown","Face pulls":"cable face pull",
    "Pec deck":"machine chest fly","Stair climber":"stairmaster","Inverted rows":"australian pull ups",
    "Dips":"parallel bar dips","Double unders":"skipping rope double unders","Deadlift":"conventional barbell deadlift"};
  const groups = select.id === "max-exercise" ? maxGroups(state.profile) : EXERCISE_GROUPS;
  const recentExercises = select.id === "exercise-name" ? getRecentExerciseNames() : new Set();
  select.replaceChildren();
  let firstValue = "";
  let matchCount = 0;
  const visible=expanded ? [{label:"Closest matches",exercises:groups.flatMap(group=>
    group.exercises.map(name=>({name,score:score(name,(aliases[name] || "")+" "+group.label)})))
    .filter(item=>Number.isFinite(item.score)).sort((a,b)=>a.score-b.score).map(item=>item.name)}] : groups;
  visible.forEach((group) => {
    const matches=group.exercises;
    if (!matches.length) return;
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;
    matches.forEach((name) => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = `${recentExercises.has(name) ? "★ " : ""}${name}`;
      optgroup.append(option);
      if (!firstValue) firstValue = name;
      matchCount += 1;
    });
    select.append(optgroup);
  });
  if (!matchCount) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No exercises found";
    option.disabled = true;
    select.append(option);
    return;
  }
  select.value = !expanded && [ ...select.options ].some((option) => option.value === previousValue) ? previousValue : firstValue;
}

function getRecentExerciseNames() {
  const today = localDate(new Date());
  const cutoff = dateFromKey(today);
  cutoff.setDate(cutoff.getDate() - RECENT_EXERCISE_DAYS);
  const cutoffKey = localDate(cutoff);
  return new Set(state.sessions
    .filter((session) => session.date >= cutoffKey && session.date <= today)
    .flatMap((session) => session.exercises.map((exercise) => exercise.name)));
}

function formatExerciseLoad(exercise) {
  const weight = Number(exercise.weight) || 0;
  if (exercise.isBodyweight) return weight > 0 ? `Bodyweight + ${displayMass(weight)} kg` : "Bodyweight";
  return `${displayMass(weight)} kg`;
}

function isTimedExercise(name) {
  return TIMED_EXERCISES.includes(name);
}

function isCardioExercise(name) {
  return CARDIO_EXERCISES.includes(name);
}

function isCardioDistanceExercise(name) {
  return CARDIO_DISTANCE_EXERCISES.includes(name);
}

function isValidCardioEntry(name, duration, distance) {
  const seconds = duration === "" || duration === null || duration === undefined ? 0 : Number(duration);
  const kilometers = distance === "" || distance === null || distance === undefined ? 0 : Number(distance);
  if (!Number.isFinite(seconds) || !Number.isFinite(kilometers)) return false;
  if (seconds !== 0 && (!Number.isInteger(seconds) || seconds < 1 || seconds > 36000)) return false;
  if (kilometers !== 0 && (kilometers < 0.01 || kilometers > 1000)) return false;
  if (isCardioDistanceExercise(name)) return seconds > 0 || kilometers > 0;
  return seconds > 0;
}

function formatDuration(seconds) {
  const duration = Number(seconds) || 0;
  const minutes = Math.floor(duration / 60);
  const remainingSeconds = duration % 60;
  if (!minutes) return `${duration} sec`;
  return remainingSeconds ? `${minutes} min ${remainingSeconds} sec` : `${minutes} min`;
}

function formatExerciseResult(exercise) {
  if (isCardioExercise(exercise.name)) {
    const distance = Number(exercise.distance) > 0 ? `${Number(exercise.distance)} km` : "";
    const duration = Number(exercise.duration) > 0 ? formatDuration(exercise.duration) : "";
    return [distance, duration].filter(Boolean).join(" · ");
  }
  if (isTimedExercise(exercise.name)) return formatDuration(exercise.duration);
  return `${formatExerciseLoad(exercise)} × ${exercise.reps}`;
}

// Cache the most recent session per exercise for the lifetime of this editor.
const lastExercises = new Map();
let removedDraft = null;
function indexExerciseHistory() {
  lastExercises.clear();
  const today = localDate(new Date());
  const sessions = uniqueWorkouts(state.sessions).filter(s => !s.maxId && s.date <= today)
    .sort((a,b)=>b.date.localeCompare(a.date) || (b.createdAt || "").localeCompare(a.createdAt || ""));
  for (const session of sessions) {
    for (const set of session.exercises) {
      if (!validRewardSet(set)) continue;
      if (!lastExercises.has(set.name)) lastExercises.set(set.name,{session,sets:[]});
      const last = lastExercises.get(set.name);
      if (last.session === session) last.sets.push(set);
    }
  }
}

function exerciseShortcuts() {
  const list = $("#exercise-shortcuts");
  const select = $("#exercise-name");
  const searching = $("#exercise-search").value.trim();
  const names = searching ? Array.from(select.options,option=>option.value).filter(Boolean)
    : [...lastExercises.keys()].filter(name=>EXERCISES.includes(name));
  list.replaceChildren();
  list.hidden = !names.length;
  list.setAttribute("aria-label",searching ? "Matching exercises" : "Recent exercises");
  for (const name of names.slice(0,5)) {
    const button=document.createElement("button");
    button.type="button";
    button.textContent=name;
    button.addEventListener("click",()=>{
      $("#exercise-search").value="";
      renderExerciseOptions(select);
      select.value=name;
      updateExerciseLoadControls(true);
      exerciseShortcuts();
      $("#exercise-inputs input:enabled").focus();
      queueDraft();
    });
    list.append(button);
  }
}
function showLastExercise() {
  const last = lastExercises.get($("#exercise-name").value);
  const note = $("#exercise-last");
  note.hidden = !last;
  note.textContent = "";
  if (!last) return;
  const results = last.sets.map(formatExerciseResult);
  const runs = [];
  for (const value of results) {
    if (runs.at(-1)?.value === value) runs.at(-1).count++;
    else runs.push({value,count:1});
  }
  const details = runs.slice(0,3).map(({value,count})=>count===1 ? value : count+" sets of "+value).join(" · ")
    + (runs.length>3 ? " …" : "");
  note.textContent = "Last logged · "+formatDate(last.session.date,{day:"numeric",month:"short"})+" — "+details;
}

function refreshDraftLink() {
  const draft=state.draft;
  $("#resume-workout").hidden=!draft;
  if (!draft) return;
  const count=(draft.groups || []).reduce((total,group)=>total+group.sets.length,0);
  $("#resume-detail").textContent=count ? count+" "+(count===1?"entry":"entries")+" added" : "Continue editing";
}
$("#resume-workout").addEventListener("click",()=>openSession());
$("#undo-remove").addEventListener("click",()=>{
  if (!removedDraft) return;
  const {index,group,replaced}=removedDraft;
  draftExercises.splice(index,replaced ? 1 : 0,group);
  removedDraft=null;
  renderDraftExercises();
  queueDraft(true);
  revealDraft(index);
});
function revealDraft(index) {
  const group=$("#session-exercises").children[index];
  const row=group?.querySelector(".draft-set:last-of-type");
  if (!row) return;
  (group.querySelector(".repeat-set") || row).scrollIntoView({block:"nearest"});
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    row.animate([{opacity:.35,transform:"translateY(-5px)"},{opacity:1,transform:"none"}],{duration:200});
  }
}

$("#workout-summary").addEventListener("close",()=>{
  if (!$("#badge-toast").hidden) {
    clearTimeout(badgeTimer);
    badgeTimer=setTimeout(nextBadge,4100);
  }
});
function showWorkoutSummary(session,previousXP,gems) {
  const sets = session.exercises;
  const counts = new Map();
  for (const set of sets) counts.set(set.name,(counts.get(set.name)||0)+1);
  const records=buildPrHistory().filter(entry=>!entry.baseline && entry.source==="workout"
    && entry.date===session.date && entry.createdAt===session.createdAt);
  const change=getProgress().score-previousXP;
  $("#summary-date").textContent=formatDate(session.date);
  $("#summary-xp").textContent=(change>0?"+":"")+formatXP(change);
  $("#summary-gems").textContent="+"+gems+" gems";
  const countLabel=(n,word)=>n+" "+word+(n===1?"":"s");
  const cardio=sets.filter(set=>isCardioExercise(set.name)).length;
  $("#summary-count").textContent=[countLabel(counts.size,"exercise"),
    cardio<sets.length && countLabel(sets.length-cardio,"set"),cardio && (cardio===1?"1 cardio activity":cardio+" cardio activities")].filter(Boolean).join(" · ");
  $("#summary-list").innerHTML=[...counts].map(([name,count])=>
    '<li><strong>'+escapeHtml(name)+'</strong><span>'+(isCardioExercise(name) ? count+" × cardio" : countLabel(count,"set"))+'</span></li>').join("");
  $("#summary-pr").textContent=records.length ? "Personal bests · "+records.map(record=>record.exerciseName).join(", ") : "No new personal records this session.";
  // Leave the rank and achievement notifications for after the modal closes.
  if (!$("#badge-toast").hidden) clearTimeout(badgeTimer);
  $("#workout-summary").showModal();
}

function updateExerciseLoadControls(reset = false) {
  showLastExercise();
  const name = $("#exercise-name").value;
  const isBodyweight = BODYWEIGHT_EXERCISES.includes(name);
  const isTimed = isTimedExercise(name);
  const isCardio = isCardioExercise(name);
  const hasDistance = isCardioDistanceExercise(name);
  const inputs = $("#exercise-inputs");
  inputs.classList.toggle("timed", isTimed);
  inputs.classList.toggle("cardio", isCardio);
  inputs.classList.toggle("cardio-duration-only", isCardio && !hasDistance);
  const mode = $("#exercise-load-mode");
  if (reset) {
    mode.value = isBodyweight ? "bodyweight" : "weighted";
    $("#exercise-weight").value = "";
    $("#exercise-duration").value = "";
    $("#exercise-distance").value = "";
  }
  $("#exercise-load-mode-field").hidden = !isBodyweight || isTimed || isCardio;
  $("#exercise-duration-field").hidden = !isTimed && !isCardio;
  $("#exercise-duration-unit").textContent = isCardio ? "minutes" : "seconds";
  $("#exercise-duration").min = isCardio ? "0.1" : "1";
  $("#exercise-duration").max = isCardio ? "600" : "36000";
  $("#exercise-duration").step = isCardio ? "0.1" : "1";
  $("#exercise-duration").placeholder = isCardio ? "30" : "60";
  $("#exercise-distance-field").hidden = !hasDistance;
  $("#exercise-reps-field").hidden = isTimed || isCardio;
  $("#exercise-sets-field").hidden = isCardio;
  const bodyweightOnly = isTimed || (isBodyweight && mode.value === "bodyweight");
  $("#exercise-weight-field").hidden = bodyweightOnly || isCardio;
  // Validate weight on Add exercise. A blank editor must not block saving a template.
  for (const field of ["weight", "reps", "sets", "duration", "distance"]) {
    $("#exercise-" + field).disabled = $("#exercise-" + field + "-field").hidden;
  }
  if (bodyweightOnly || isCardio) $("#exercise-weight").value = "";
}

function updateMaxFields() {
  const preset=rankPresetForName($("#max-exercise").value);
  const isBodyweight=preset?.metric==="reps";
  const start=preset && state.profile && syncPrHistory().find(e=>e.exercise===preset.key && e.baseline);
  const first=preset && !start;
  $("#max-value").min=first && preset.optional && isBodyweight ? "0" : "1";
  $("#max-form button[type=submit]").textContent=first ? "Save starting max" : "Save new max";
  $("#max-error").textContent="";
  const hint=preset?.name.startsWith("Weighted ") ? "Enter added weight only. " : "";
  $("#max-hint").textContent=hint+(first ? "Your first entry sets your starting max. Beat it to earn XP." :
    start?.value!=null ? `Start · ${start.value.toFixed(isBodyweight?0:1)} ${preset.unit}  /  Best · ${Number(getPrBest(preset.key)).toFixed(isBodyweight?0:1)} ${preset.unit}` : "");
  $("#max-value-label").textContent = isBodyweight ? "MAX REPS" : "ONE-REP MAX";
  $("#max-unit").textContent = isBodyweight ? "REPS" : "KG";
  $("#max-value").step = isBodyweight ? "1" : "any";
  $("#max-value").placeholder = isBodyweight ? "25" : "80.0";
}

function copyTemplateExercises(template) {
  return template.exercises.map((exercise) => {
    const name = LEGACY_EXERCISE_NAMES[exercise.name] || exercise.name;
    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      isBodyweight: exercise.isBodyweight === true,
      bodyweightOnly: exercise.bodyweightOnly === true,
      sets: exercise.sets.map((set) => ({
        weight: Number(set.weight) || 0,
        reps: Number(set.reps) || 0,
        duration: Number(set.duration) || 0,
        distance: Number(set.distance) || 0
      }))
    };
  });
}

// One unfinished workout travels with the encrypted account. Never count it as a session.
const draftFields=["session-date","session-template-picker","exercise-search","exercise-name",
  "exercise-load-mode","exercise-weight","exercise-reps","exercise-duration","exercise-distance","exercise-sets"];
let draftTimer, draftWrite, draftSerial=0;
function captureDraft() {
  const fields=Object.fromEntries(draftFields.map(id=>[id,$("#"+id).value]));
  return {fields,groups:structuredClone(draftExercises)};
}
function restoreDraft(draft) {
  $("#exercise-search").value=draft.fields["exercise-search"];
  renderExerciseOptions($("#exercise-name"),$("#exercise-search").value);
  for (const id of draftFields) {
    $("#"+id).value=draft.fields[id] || "";
    if (id==="exercise-name") updateExerciseLoadControls(true);
    if (id==="exercise-load-mode") updateExerciseLoadControls();
  }
  draftExercises=structuredClone(draft.groups);
  $("#draft-notice").hidden=false;
  $("#draft-status").textContent="Resumed unfinished workout · "+$("#session-date").value;
}
function queueDraft(immediate=false) {
  if (!isAuthenticated || sessionMode!=="log" || !$("#session-modal").open) return;
  clearTimeout(draftTimer);
  const owner=activeAccountId, serial=++draftSerial;
  state.draft=captureDraft();
  $("#draft-notice").hidden=false;
  $("#draft-status").textContent="Saving draft…";
  const flush=()=>{
    draftTimer=null;
    if (serial!==draftSerial || owner!==activeAccountId || !state.draft) return;
    if (writingVault) { draftTimer=setTimeout(flush,60); return; }
    // Avoid running badge and rank updates on every keystroke.
    writingVault=true;
    draftWrite=writeVault().then(()=>{
      if (serial===draftSerial) $("#draft-status").textContent="Draft saved on this device";
    }).catch(error=>{
      if (serial===draftSerial) {
        $("#draft-status").textContent="Draft not saved";
        window.alert(error.message);
      }
    }).finally(()=>{
      draftWrite=null;
      writingVault=false;
      scheduleSync(1200);
      updateSyncStatus();
    });
  };
  if (immediate) flush(); else draftTimer=setTimeout(flush,220);
}
function stopDraft() {
  clearTimeout(draftTimer);
  draftTimer=null;
  draftSerial++;
}
$("#session-form").addEventListener("input",()=>queueDraft());
$("#session-form").addEventListener("change",()=>queueDraft());
$("#session-modal").addEventListener("close",()=>{
  refreshDraftLink();
  if (syncProblem && !draftTimer) scheduleSync();
  if (draftTimer && sessionMode==="log") {
    // The dialog has closed. Flush the last captured values without reading a new form.
    scheduleDraftClose();
  }
});
async function scheduleDraftClose() {
  const serial=draftSerial;
  if (draftWrite) await draftWrite;
  if (serial!==draftSerial || !draftTimer || writingVault) return;
  stopDraft();
  try { await saveState(); } catch (error) { window.alert(error.message); }
}
document.addEventListener("visibilitychange",()=>{
  if (document.visibilityState==="hidden" && draftTimer) queueDraft(true);
});
$("#discard-draft").addEventListener("click",async()=>{
  if (!window.confirm("Discard this unfinished workout?")) return;
  stopDraft();
  if (draftWrite) await draftWrite;
  const old=state.draft;
  state.draft=null;
  try { await saveState(); }
  catch(error) { state.draft=old; $("#session-error").textContent=error.message; return; }
  $("#session-modal").close();
  openSession(selectedDate);
});

function updateSessionDate() {
  const input=$("#session-date"), days=dayWindow();
  input.removeAttribute("min");
  input.max=sessionMode==="log" ? days.lastPlan : "";
  if(sessionMode!=="log") return;
  const plan=input.value>days.today;
  $("#session-modal h2").textContent=plan ? "Plan a session." : "Log a session.";
  $("#session-submit span").textContent=plan ? "Save plan" : "Log session";
}
$("#session-date").addEventListener("change",updateSessionDate);
function openSession(date = selectedDate, template = null, mode = "log") {
  if (!state.profile) {
    $("#profile-modal").showModal();
    return;
  }
  indexExerciseHistory();
  removedDraft=null;
  $("#session-tips").setAttribute("aria-expanded","false");
  sessionMode = mode;
  editingTemplateId = mode === "edit-template" && template ? template.id : null;
  draftExercises = [];
  $("#session-form").reset();
  $("#exercise-sets").classList.remove("edited");
  $("#exercise-search").value = "";
  renderExerciseOptions($("#exercise-name"));
  updateExerciseLoadControls(true);
  $("#session-date").value = canLogDay(date) ? date : "";
  $("#session-date-field").hidden = mode !== "log";
  $("#session-date").required = mode === "log";
  $("#session-template-picker-field").hidden = mode !== "log";
  $("#session-template-name-field").hidden = mode === "log";
  $("#session-template-name").required = mode !== "log";
  $("#session-template-name").value = template?.name || "";
  $("#session-modal").querySelector("h2").textContent = mode === "log"
    ? "Log a session."
    : mode === "edit-template" ? "Edit saved session." : "Save a session.";
  $("#session-submit").querySelector("span").textContent = mode === "log" ? "Log session" : "Save template";
  renderSessionTemplateOptions();
  $("#session-template-picker").value = "";
  if (mode === "log" && template) {
    $("#session-template-picker").value = template.id;
    draftExercises = copyTemplateExercises(template);
  } else if (mode === "edit-template") {
    draftExercises = copyTemplateExercises(template);
  }
  $("#session-error").textContent = "";
  renderDraftExercises();
  $("#draft-notice").hidden=true;
  if (mode==="log" && state.draft) {
    if (template && !window.confirm("Replace your unfinished workout with this routine?")) return;
    if (!template) {
      restoreDraft(state.draft);
      if ($("#session-date").value!==date && canLogDay(date) && canLogDay($("#session-date").value)) {
        $("#draft-status").textContent="Resumed a draft for "+formatDate($("#session-date").value)+". Check the session date before saving.";
      }
      if (!canLogDay($("#session-date").value)) {
        $("#session-date").value="";
        $("#draft-status").textContent="Older draft · choose a new date to continue.";
      }
      renderDraftExercises();
    }
  }
  updateSessionDate();
  exerciseShortcuts();
  $("#session-modal").showModal();
  if (mode==="log" && template) queueDraft(true);
  $("#session-modal").scrollTop = 0;
}

function renderSessionTemplateOptions() {
  const picker = $("#session-template-picker");
  picker.replaceChildren(new Option("Start with a blank session", ""));
  state.savedSessions.forEach((template) => {
    const option = new Option(template.name, template.id);
    picker.append(option);
  });
}

function renderDraftExercises() {
  const container = $("#session-exercises");
  const setCount = draftExercises.reduce((total, exercise) => total + exercise.sets.length, 0);
  $("#undo-remove").hidden=!removedDraft;
  if (removedDraft) $("#undo-remove").textContent="Undo removal · "+removedDraft.group.name;
  $("#exercise-count").textContent = setCount+" "+(setCount===1?"entry":"entries");
  if (!draftExercises.length) {
    container.innerHTML = `<p class="empty-exercises">Enter your set details and tap + to add them here.</p>`;
    return;
  }
  container.innerHTML = draftExercises.map((exercise, groupIndex) => {
    const isTimed = isTimedExercise(exercise.name);
    const isCardio = isCardioExercise(exercise.name);
    const hasDistance = isCardioDistanceExercise(exercise.name);
    return `<div class="draft-exercise">
    <div class="draft-exercise-heading">
      <span class="recent-icon">${EXERCISE_ICONS[exercise.name] || "↗"}</span>
      <strong>${escapeHtml(exercise.name)}</strong>
      <button class="remove-exercise" type="button" data-remove-group="${groupIndex}" aria-label="Remove ${escapeHtml(exercise.name)}">×</button>
    </div>
    ${isCardio ? "" : `<button type="button" class="repeat-set" data-repeat="${groupIndex}" ${exercise.sets.length>=30?"disabled":""}>＋ Repeat last set</button>`}
    ${exercise.sets.map((set, setIndex) => `<div class="draft-set${isTimed || isCardio ? " timed-draft-set" : ""}${isCardio ? ` cardio-draft-set${hasDistance ? "" : " cardio-duration-only-draft"}` : ""}">
      <span class="draft-set-number">${isCardio ? "LOG" : `SET ${setIndex + 1}`}</span>
      ${isCardio
        ? `${hasDistance ? `<label>KM<input type="number" min="0.01" max="1000" step="0.01" value="${set.distance ? escapeHtml(set.distance) : ""}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-distance /></label>` : ""}
      <label>MIN<input type="number" min="0.1" max="600" step="0.1" value="${set.duration ? escapeHtml(set.duration / 60) : ""}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-cardio-duration /></label>`
        : isTimed
        ? `<label>SEC<input type="number" min="1" max="36000" step="1" required value="${escapeHtml(set.duration)}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-duration /></label>`
        : `${exercise.bodyweightOnly ? `<span class="draft-bodyweight">Bodyweight</span>` : `<label>KG<input type="text" inputmode="decimal" required value="${escapeHtml(displayMass(set.weight))}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-weight /></label>`}
      <label>REPS<input type="number" min="1" max="1000" step="1" required value="${escapeHtml(set.reps)}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-reps /></label>`}
      <button class="remove-exercise remove-draft-set" type="button" data-remove-group="${groupIndex}" data-remove-set="${setIndex}" aria-label="Remove set ${setIndex + 1} of ${escapeHtml(exercise.name)}">×</button>
    </div>`).join("")}
  </div>`;
  }).join("");
}

function renderSavedSessions() {
  const container = $("#saved-sessions-list");
  if (!state.savedSessions.length) {
    container.innerHTML = `<div class="saved-sessions-empty"><strong>No saved sessions yet</strong><p>Create a reusable routine here, then pick it from the logger when you're ready to train.</p></div>`;
    return;
  }
  container.innerHTML = state.savedSessions.map((template, index) => {
    const sets = template.exercises.reduce((total, exercise) => total + exercise.sets.length, 0);
    const names = template.exercises.map((exercise) => escapeHtml(exercise.name)).join(" · ");
    return `<article class="saved-session-card">
      <div class="saved-session-copy"><p class="eyebrow">SAVED SESSION ${String(index + 1).padStart(2, "0")}</p><h3>${escapeHtml(template.name)}</h3><p>${sets} ${sets === 1 ? "set" : "sets"} · ${names}</p></div>
      <div class="saved-session-actions">
        <button class="button button-secondary" type="button" data-template-action="edit" data-template-index="${index}">Edit</button>
        <button class="button button-primary" type="button" data-template-action="log" data-template-index="${index}">Log</button>
        <button class="remove-exercise" type="button" data-template-action="delete" data-template-index="${index}" aria-label="Delete ${escapeHtml(template.name)}">×</button>
      </div>
    </article>`;
  }).join("");
}

// All seven images share a fixed crop. Keep the current image
// visible while a newly requested file loads on a slow first visit.
const backdrop = $(".wolf-backdrop");
const backgrounds = $$(".wolf-art");
const viewIds = $$(".nav-link").map(button => button.dataset.view);
let requestedBackdrop;
const tabColors = {
  "overview": "Red",
  "progress": "Sapphire",
  "level-up": "Gold",
  "saved-sessions": "Violet",
  "nutrition": "Emerald",
  "goals": "Cyan",
  "timer": "Gold",
  "profile": "Fuchsia"
};
function paintBackdrop(view) {
  const wall = isAuthenticated && ownedWall(state.profile,view);
  const src = wall ? "shop/"+wall.id+".webp" : "backgrounds/" + (tabColors[view] || "Red") + "-Clean.webp";
  const target = backgrounds.find(img => (img.dataset.src || img.getAttribute("src")) === src) || backgrounds[0];
  backdrop.dataset.view = view;
  requestedBackdrop = target;
  const reveal = () => {
    if (requestedBackdrop !== target || backdrop.dataset.view !== view) return;
    backgrounds.forEach(img => img.hidden = img !== target);
  };
  if (target.complete && target.naturalWidth) reveal();
  else {
    target.onload = reveal;
    target.onerror = () => {
      if (requestedBackdrop === target) backgrounds.forEach(img=>img.hidden=img!==backgrounds[0]);
    };
    if (target.dataset.src) target.src=target.dataset.src;
  }
}

// Keep each stop tied to a real control so the tour follows the user's theme and layout.
const TOUR_STEPS = [
  ["overview", "#home-calendar", "Pick a training day", "Choose a date to log a workout or check in with Bodyweight. The totals above count each training day once."],
  ["overview", ".stats-grid .stat-card", "Climb the ranks", "Training days and personal bests earn XP. The bar shows how far you are from your next rank."],
  ["progress", "#muscle-map .mm-map", "See what you’ve trained", "Select a muscle to see its level. Under Charts, tap a result or use the arrows to compare personal bests."],
  ["nutrition", "#n-wheel", "Track your meals", "Search offline or tap Search Open Food Facts to send a food name online. Tap Scan barcode and allow the camera when prompted. Check values against the label."],
  ["profile", "#data-settings", "Keep your history safe", "Use Data & privacy for backups. Save your recovery code privately. In My profile, open Bugs & improvements and tap Send to share feedback."],
  ["overview", "#log-selected-day", "Log a workout", "Choose an exercise, enter the set details and tap +. Edit individual sets or repeat the last one, then tap Log session."]
];

const tour = $("#app-tour");
let tourIndex = 0;
let tourTarget;
let tourReturn = "overview";

function showTourStep(index) {
  const [view, selector, title, copy] = TOUR_STEPS[index];
  tourIndex = index;
  tourTarget?.classList.remove("tour-focus");
  if ($(".view.active")?.id !== view + "-view") showView(view);
  tourTarget = $(selector) || $("#" + view + "-view");
  tourTarget.classList.add("tour-focus");
  const nav = $('.nav-link[data-view="' + view + '"]');
  $("#tour-icon").src = nav.querySelector("img").getAttribute("src");
  $("#tour-step").textContent = nav.textContent.trim() + " · " + (index+1) + " / " + TOUR_STEPS.length;
  $("#tour-title").textContent = title;
  $("#tour-copy").textContent = copy;
  $("#tour-log").hidden = index !== TOUR_STEPS.length-1;
  $("#tour-log").textContent = state.draft ? "Resume workout" : "Start a workout";
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("#tour-copy").animate([{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:180});
  }
  $("#tour-bar").style.width = (index+1)*100/TOUR_STEPS.length + "%";
  $("#tour-back").disabled = index === 0;
  $("#tour-next").textContent = index === TOUR_STEPS.length-1 ? "Finish" : "Next →";
  tour.scrollTop = 0;
  tourTarget.scrollIntoView({block:"start",behavior:"instant"});
}

function startTour(returnView) {
  tourReturn = returnView;
  selectTrainingDate(localDate(new Date()));
  document.body.classList.add("touring");
  tour.showModal();
  showTourStep(0);
  $("#tour-next").focus({preventScroll:true});
}

function finishTour() {
  tourTarget?.classList.remove("tour-focus");
  document.body.classList.remove("touring");
  tour.close();
  showView(tourReturn);
  const destination = tourReturn === "profile" ? $("#replay-tour") : $("#open-session");
  destination.focus({preventScroll:true});
  (tourReturn === "profile" ? destination : $(".app-shell")).scrollIntoView({block:tourReturn === "profile" ? "center" : "start"});
}

$("#replay-tour").addEventListener("click", () => startTour("profile"));
$("#tour-next").addEventListener("click", () => tourIndex+1 < TOUR_STEPS.length ? showTourStep(tourIndex+1) : finishTour());
$("#tour-log").addEventListener("click",()=>{
  tourReturn="overview";
  finishTour();
  openSession(localDate(new Date()));
});
$("#tour-back").addEventListener("click", () => { if (tourIndex) showTourStep(tourIndex-1); });
$("#tour-skip").addEventListener("click", finishTour);
tour.addEventListener("cancel", event => { event.preventDefault(); finishTour(); });

function showView(viewName) {
  $("#marker-back").hidden=true;
  paintBackdrop(viewName);
  const names = { overview: "Overview", progress: "Progress", "level-up": "Level Up", "saved-sessions": "Saved sessions", nutrition: "Nutrition", goals: "Goals", gems: "Shop", timer: "Timer", friends: "Friends", profile: "My profile" };
  $$(".view").forEach((view) => view.classList.toggle("active", view.id === `${viewName}-view`));
  $$(".nav-link").forEach(link => {
    const current = link.dataset.view === viewName;
    link.classList.toggle("active",current);
    link.setAttribute("aria-current",current ? "page" : "false");
  });
  $("#more-tabs").classList.toggle("active", !primaryTabs.includes(viewName));
  $("#page-title").textContent = names[viewName] || "Overview";
  if (viewName === "overview" && phoneScreen?.matches && $("#home-calendar").dataset.range === "week" && state.profile) {
    selectTrainingDate(selectedDate);
  }
  if (viewName === "timer") RoundTimer.open();
  if (viewName === "progress") renderProgress();
  if (viewName === "level-up") renderLevelUp();
  if (viewName === "saved-sessions") renderSavedSessions();
  if (viewName === "nutrition") {
    visibleMonth = dateFromKey(selectedDate);
    renderNutrition();
  }
  if (viewName === "goals") renderGoals();
  if (viewName === "profile") renderProfile();
  if (viewName === "gems") renderGems();
  if (viewName === "friends" && !tour.open) Friends.open();
  else Friends.close();
}

// Reuse the same navigation labels, icons and view handlers on phones.
const phoneScreen = window.matchMedia?.("(max-width: 740px)");
const moreMenu = $("#phone-menu");
const primaryTabs = ["overview", "progress", "nutrition"];
function navigateTo(view) {
  showView(view);
  if (phoneScreen?.matches) window.scrollTo({top:0, behavior:"instant"});
}
for (const link of $$(".nav-link")) {
  const view = link.dataset.view;
  link.addEventListener("click", () => navigateTo(view));
  if (primaryTabs.includes(view)) {
    link.dataset.phoneLabel = link.textContent.trim();
    continue;
  }
  const item = document.createElement("button");
  item.type = "button";
  item.dataset.destination = view;
  item.append(link.querySelector("img").cloneNode(true), link.textContent.trim());
  item.addEventListener("click", () => {
    moreMenu.close();
    navigateTo(view);
  });
  $("#phone-links").append(item);
}
$(".user-chip").addEventListener("click", () => navigateTo("profile"));
$("#phone-profile").addEventListener("click", () => navigateTo("profile"));
$("#more-tabs").addEventListener("click", () => {
  for (const item of $$("#phone-links button")) {
    item.setAttribute("aria-current",String(item.dataset.destination === backdrop.dataset.view));
  }
  moreMenu.showModal();
});
$("#close-more").addEventListener("click", () => moreMenu.close());
moreMenu.addEventListener("click", event => {
  if (event.target !== moreMenu) return;
  const box = moreMenu.getBoundingClientRect();
  if (event.clientY < box.top || event.clientX < box.left || event.clientX > box.right) moreMenu.close();
});
// Move the real log control so keyboard access and tour targets follow the layout.
function placePhoneActions() {
  if (moreMenu.open) moreMenu.close();
  const install = $("#install-app");
  const log = $("#open-session");
  if (phoneScreen?.matches) {
    moreMenu.append(install);
    $('.nav-link[data-view="nutrition"]').before(log);
    if (isAuthenticated && state.profile && $("#home-calendar").dataset.range === "week") {
      selectTrainingDate(selectedDate);
    }
  } else {
    $(".topbar-right").append(log);
    log.before(install);
  }
}
if (phoneScreen?.matches) placePhoneActions();
phoneScreen?.addEventListener?.("change", placePhoneActions);
$("#phone-shop").addEventListener("click", () => navigateTo("gems"));
$("#install-app").addEventListener("click", () => { if (moreMenu.open) moreMenu.close(); });
for (const button of $$("[data-jump]")) {
  const menu=button.closest(".section-menu");
  const section=$(button.dataset.jump);
  const home=section.closest(".view");
  const back=document.createElement("button");
  back.type="button"; back.className="tab-return";
  back.textContent=home.id==="nutrition-view" ? "← Nutrition" : "← Progress";
  back.addEventListener("click",()=>{ (menu?.querySelector("summary") || button).focus({preventScroll:true}); window.scrollTo({top:0}); });
  if(section.id==="muscle-map") section.before(back);
  else (section.closest(".panel") || section).prepend(back);
  button.addEventListener("click", () => {
    if(menu) menu.open=false;
    const target = section.id==="muscle-map" ? back : section.closest(".panel") || section;
    target.setAttribute("tabindex","-1");
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  });
}
$("#earn-info").addEventListener("click", event => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded",String(!open));
  button.textContent = open ? "How to earn" : "Hide details";
});
$("#session-tips").addEventListener("click", event => {
  const button = event.currentTarget;
  button.setAttribute("aria-expanded",String(button.getAttribute("aria-expanded") !== "true"));
});
$("#open-session").addEventListener("click", () => openSession());
$("#calendar-range").addEventListener("click", () => {
  const calendar = $("#home-calendar");
  const expanded = calendar.dataset.range === "week";
  calendar.dataset.range = expanded ? "month" : "week";
  $("#calendar-range").textContent = expanded ? "Week" : "Month";
  $("#calendar-range").setAttribute("aria-expanded",String(expanded));
  selectTrainingDate(selectedDate);
});
$("#jump-today").addEventListener("click", () => selectTrainingDate(localDate(new Date())));
for (const [id,delta] of [["#week-prev",-7],["#week-next",7]]) {
  $(id).addEventListener("click", () => {
    const date = dateFromKey(selectedDate);
    date.setDate(date.getDate()+delta);
    selectTrainingDate(localDate(date));
  });
}
$("#log-selected-day").addEventListener("click", () => {
  if (requireDay()) openSession(selectedDate);
});
$("#create-session-template").addEventListener("click", () => openSession(selectedDate, null, "new-template"));
$("#saved-sessions-list").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-template-action]");
  if (!button) return;
  const template = state.savedSessions[Number(button.dataset.templateIndex)];
  if (!template) return;
  if (button.dataset.templateAction === "edit") {
    openSession(selectedDate, template, "edit-template");
    return;
  }
  if (button.dataset.templateAction === "log") {
    openSession(selectedDate, template);
    return;
  }
  if (button.dataset.templateAction === "delete" && window.confirm(`Delete the saved session "${template.name}"?`)) {
    const previousTemplates = state.savedSessions;
    state.savedSessions = state.savedSessions.filter((saved) => saved.id !== template.id);
    try {
      await saveState();
      renderSavedSessions();
    } catch (error) {
      state.savedSessions = previousTemplates;
      console.error("Could not delete the saved session.", error);
      window.alert(error.message || "The saved session could not be deleted.");
    }
  }
});
$("#view-progress").addEventListener("click", () => showView("progress"));
$("#prev-month").addEventListener("click", () => {
  visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
  renderCalendar();
});
$("#next-month").addEventListener("click", () => {
  visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
  renderCalendar();
});
Nutrition.init();
$("#toggle-rest-day").addEventListener("click", async () => {
  if (!state.restDays.includes(selectedDate) && !canRest(selectedDate)) {
    $("#day-help").textContent="Rest is unavailable for this date.";
    return;
  }
  const previousRestDays = [...(state.restDays || [])];
  state.restDays = [...previousRestDays];
  const isRest = state.restDays.includes(selectedDate);
  state.restDays = isRest
    ? state.restDays.filter((date) => date !== selectedDate)
    : [...state.restDays, selectedDate];
  $("#toggle-rest-day").disabled = true;
  try {
    await saveState();
  } catch (error) {
    state.restDays = previousRestDays;
    window.alert(error.message || "The rest day could not be saved.");
  } finally {
    $("#toggle-rest-day").disabled = false;
  }
  renderOverview();
});
$("#goal-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const description = $("#goal-description").value.trim();
  const date = $("#goal-date").value;
  if (!description || !date) return;
  if (dateFromKey(date) < dateFromKey(localDate(new Date()))) {
    $("#goal-error").textContent = "Choose today or a future goal date.";
    return;
  }
  const goal = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, description, date, createdAt: new Date().toISOString() };
  const previousGoals = [...(state.goals || [])];
  state.goals = [...previousGoals, goal];
  $("#goal-form button[type=\"submit\"]").disabled = true;
  try {
    await saveState();
  } catch (error) {
    state.goals = previousGoals;
    $("#goal-error").textContent = error.message || "The goal could not be saved.";
    return;
  } finally {
    $("#goal-form button[type=\"submit\"]").disabled = false;
  }
  $("#goal-error").textContent = "";
  $("#goal-form").reset();
  finishDayEditor("#goal-form");
  renderGoalBanner();
  renderGoals();
});
$("#goals-list").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-remove-goal]");
  if (!button) return;
  const previousGoals = [...(state.goals || [])];
  state.goals = previousGoals.filter((goal) => goal.id !== button.dataset.removeGoal);
  try {
    await saveState();
  } catch (error) {
    state.goals = previousGoals;
    window.alert(error.message || "The goal could not be removed.");
  }
  renderGoalBanner();
  renderGoals();
});
$$(".close-modal").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
const setupPages = [
  ["About you", "Your name appears on your profile. Your date of birth stays private. We calculate your age automatically for nutrition estimates."],
  ["Your starting point", "Height, weight and activity help estimate nutrition needs. Skip the optional lifts and ASCND will learn from your workouts."],
  ["Baseline · Bodyweight", "Pick one exercise per group. Leave unknown rep counts blank. Enter 0 only if you know you cannot do one rep yet."],
  ["Baseline · Lifts", "Choose lifts or bodyweight alternatives. Enter kg for lifts or your best set in reps. You can leave these blank."],
  ["Personal bests · Optional", "Add any maxes you know or continue without them. Use estimated one-rep maxes in kg, added weight for weighted bodyweight moves and best single-set reps for bodyweight."],
  ["Choose your avatar", "Keep the selected avatar or pick a different one. You can change it later."],
  ["Terms & privacy", "Review both documents before continuing. Each opens in a new tab. These are test versions."],
  ["Secure your account", "Use an email you can access to sign in and recover your password."]
];
let setupPage = 1;
$("#optional-starts").innerHTML=OPTIONAL_GROUPS.map(group=>
  `<details class="fold"><summary>${group.label} · ${group.metric}</summary><div class="form-grid">${group.exercises.map(name=>
    `<label class="field">${name} · ${group.metric}<input name="start-${rankPresetForName(name).key}" type="number" min="${group.metric==="kg"?1:0}" max="1000" step="${group.metric==="kg"?"any":1}" placeholder="Optional"></label>`
  ).join("")}</div></details>`
).join("");
const profileModal = $("#profile-modal");
const profileForm = $("#profile-form");
function setBirthDateLimits() {
  const now=new Date(), field=profileForm.elements.birthDate;
  const anniversary=years=>new Date(now.getFullYear()-years,now.getMonth(),Math.min(now.getDate(),new Date(now.getFullYear()-years,now.getMonth()+1,0).getDate()));
  const min=anniversary(121);
  min.setDate(min.getDate()+1);
  field.min=localDate(min);
  field.max=localDate(anniversary(1));
}
setBirthDateLimits();
window.addEventListener("focus",setBirthDateLimits);
const profileIntro = $("#profile-form .modal-intro").textContent;

function loadBaselineFields(profile={}) {
  const values=new Map();
  const selected=selectedBaselines(profile);
  function syncOptional() {
    for (const p of OPTIONAL_PRESETS) {
      const input=profileForm.elements["start-"+p.key];
      input.disabled=selected.includes(p);
      input.closest("label").hidden=input.disabled;
    }
  }
  RANK_PRESETS.forEach((slot,i)=>{
    const picker=profileForm.elements["choice-"+slot.key];
    const input=profileForm.elements[slot.profileField];
    const choices=baselineChoices(slot);
    picker.innerHTML=choices.map(p=>`<option value="${p.key}">${p.name}</option>`).join("");
    picker.value=selected[i].key;
    function display() {
      const p=selected[i];
      const kg=p.metric==="kg";
      input.parentElement.firstChild.textContent=kg ? "Kg" : "Reps";
      input.min=kg ? "1" : "0";
      input.step=kg ? "any" : "1";
      const value=values.get(p.key) ?? markerStart(profile,p)?.value ?? "";
      input.value=kg && value!=="" ? displayMass(value) : value;
      input.setAttribute("aria-label",p.name+" starting "+p.unit);
    }
    picker.onchange=()=>{
      values.set(selected[i].key,input.value);
      selected[i]=choices.find(p=>p.key===picker.value) || slot;
      display();
      syncOptional();
    };
    display();
  });
  syncOptional();
}

function showSetupPage(page) {
  setupPage = page;
  const [title, intro] = setupPages[page - 1];
  $("#profile-modal-title").textContent = title;
  $("#profile-form .modal-intro").textContent = intro;
  const manual=$("#enter-maxes").checked;
  const count=manual ? setupPages.length : setupPages.length-3;
  const step=!manual && page>=6 ? page-3 : page;
  $("#setup-counter").textContent = `STEP ${step} OF ${count}`;
  $("#setup-progress").max = count;
  $("#setup-progress").value = step;
  profileForm.dataset.step = page;

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const element of profileForm.querySelectorAll("#profile-modal-title, .modal-intro, [data-setup='" + page + "']")) {
      element.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:200});
    }
  }
  $$("#profile-form [data-setup]").forEach(section => {
    section.hidden = Number(section.dataset.setup) !== page;
  });
  $("#profile-form > .form-grid").hidden = page > 4;
  $("#profile-submit-label").textContent = page === setupPages.length ? "Create my account" : "Continue";
  $("#profile-error").textContent = "";
  profileModal.scrollTop = 0;
  $("#profile-modal-title").focus({preventScroll:true});
}

$("#enter-maxes").addEventListener("change",()=>showSetupPage(2));

function endSetup() {
  profileModal.classList.remove("setup-screen");
  profileForm.noValidate = false;
  $("#profile-modal-title").removeAttribute("tabindex");
  $("#profile-form .modal-intro").textContent = profileIntro;
  $("#profile-form > .form-grid").hidden = false;
  $$("#profile-form [data-setup]").forEach(section => section.hidden = false);
  $("#manual-starts").hidden=true;
  $("#optional-starts").hidden=true;
  $("#setup-policies").hidden=true;
  $("#accept-risks").disabled=true;
  $("#accept-policies").disabled=true;
}

function advanceSetup() {
  // Keep earlier controls enabled so the final FormData contains the whole profile.
  for (let page = 1; page <= setupPage; page++) {
    if (page>=3 && page<=5 && !$("#enter-maxes").checked) continue;
    const fields = $$('#profile-form [data-setup="' + page + '"] :is(input,select)');
    const invalid = fields.find(field => !field.disabled && (field.checkValidity?.() === false ||
      (field.hasAttribute("required") && (field.type==="checkbox" ? !field.checked : !field.value.trim()))));
    if (invalid) {
      showSetupPage(page);
      const message = invalid.id==="accept-policies"
        ? "Tick the box to accept the terms and acknowledge the privacy policy before continuing."
        : invalid.id==="accept-risks" ? "Review and acknowledge the risks and liability limits to continue."
        : accountValidationMessage(invalid);
      if (!accountFieldError(invalid,message)) $("#profile-error").textContent = message;
      const group=invalid.closest("details");
      if (group) group.open=true;
      invalid.focus();
      return false;
    }
  }
  if (setupPage === setupPages.length) return true;
  showSetupPage(setupPage===2 && !$("#enter-maxes").checked ? 6 : setupPage+1);
  return false;
}

$("#setup-back").addEventListener("click", () => {
  if (setupPage === 1) welcomeScreen.showModal();
  else showSetupPage(setupPage===6 && !$("#enter-maxes").checked ? 2 : setupPage-1);
});
const welcomeScreen = $("#setup-welcome");
welcomeScreen.addEventListener("cancel", event => event.preventDefault());
$("#get-started").addEventListener("click", () => {
  welcomeScreen.close();
  if (profileModal.open) $("#profile-modal-title").focus();
  else $("#auth-create-account").click();
});
$("#welcome-login").addEventListener("click", () => {
  welcomeScreen.close();
  $("#open-login").click();
});
$("#setup-complete").addEventListener("cancel", event => event.preventDefault());
$("#setup-done").addEventListener("click", () => {
  $("#setup-code").textContent="";
  $("#setup-secret").hidden=true;
  $("#setup-complete").close();
  startTour("overview");
});

let googleSignup = null;
function clearGoogleSignup() {
  googleSignup = null;
  $("#google-setup").hidden = true;
  profileForm.elements.namedItem("email").readOnly = false;
}
$("#open-login").addEventListener("click", async () => {
  if (googleSignup) {
    const cloud = await clientPromise?.catch(() => null);
    if (cloud && cloud.auth.currentUser?.uid === googleSignup.uid) {
      await cloud.signOut(cloud.auth).catch(() => {});
    }
    clearGoogleSignup();
  }
  endSetup();
  $("#profile-error").textContent = "";
  $("#profile-modal").close();
  showAuthModal("login");
});
$("#auth-create-account").addEventListener("click", () => startSignup());
function startSignup(user = null) {
  clearGoogleSignup();
  recoverySession = null;
  $("#auth-modal").close();
  $("#auth-form").reset();
  hydrateState(emptyState());
  selectedAvatar = AVATARS[0].id;
  $("#profile-form").reset();
  loadBaselineFields();
  $("#profile-modal-title").textContent = "Start your story.";
  $("#profile-submit-label").textContent = "Create my account";
  $("#profile-error").textContent = "";
  $(".account-switch-prompt").hidden = false;
  $("#profile-modal .privacy-note").hidden = false;
  renderAvatarPicker();
  setPasswordSetupVisible(true);
  $("#profile-modal .close-modal").hidden = true;
  profileModal.classList.add("setup-screen");
  profileForm.noValidate = true;
  $("#profile-modal-title").tabIndex = -1;
  showSetupPage(1);
  if (!profileModal.open) profileModal.showModal();
  if (user) {
    googleSignup = user;
    const field = profileForm.elements.namedItem("email");
    field.value = user.email;
    field.readOnly = true;
    $("#google-setup").hidden = false;
  }
  $("#profile-modal-title").focus();
}
$("#auth-migrate-account").addEventListener("click", () => showAuthModal("migrate"));
$("#lock-account").addEventListener("click", async () => {
  if (writingVault) return window.alert("Please wait for the save to finish before locking.");
  if (draftTimer) await scheduleDraftClose();
  if (writingVault) return;
  const accountId = activeAccountId;
  if (!accountId) return;
  let lockError = null;
  try {
    await forgetRememberedLogin(accountId);
  } catch (error) {
    console.error("Could not remove the remembered ASCND login.", error);
    lockError = error;
  }
  try {
    if (clientPromise || navigator.onLine) {
      const cloud = await (clientPromise || cloudClient());
      await cloud.signOut(cloud.auth);
    }
  } catch (error) {
    console.error("Could not sign out of Firebase.", error);
    lockError = lockError || error;
  }
  clearTimeout(syncTimer);
  syncProblem = "";
  lastSynced = 0;
  isAuthenticated = false;
  stopAccess();
  activeAccountId = null;
  vaultRecord = null;
  sessionKey = null;
  cloudRevision = 0;
  hydrateState(emptyState());
  render();
  showView("overview");
  $("#profile-nutrition").textContent = "";
  if (lockError) window.alert(lockError.message || "ASCND could not fully clear the remembered login.");
});
$("#reset-account").addEventListener("click", async () => {
  if (!window.confirm("Reset your account? This permanently removes all sessions, nutrition entries, weight check-ins, strength records, rest days, goals, saved sessions, timers, gem purchases and friend connections.")) return;
  if (state.profile?.community && !(await Friends.disconnect())) return;
  const resetState = emptyState();
  const previousState = { ...state };
  Object.assign(state, resetState);
  RoundTimer.clear();
  Nutrition.clear();
  try {
    await saveState();
  } catch (error) {
    Object.assign(state, previousState);
    window.alert(error.message || "The account could not be reset.");
    return;
  }
  render();
});
$("#edit-profile").addEventListener("click", () => {
  const form = $("#profile-form");
  const profile = state.profile;
  selectedAvatar = equippedAvatar(profile).id;
  setPasswordSetupVisible(false);
  form.elements.name.value = profile.name;
  form.elements.height.value = profile.height;
  form.elements.gender.value = profile.gender || "";
  form.elements.birthDate.value = profile.birthDate || "";
  form.elements.activity.value = profile.activity ?? "";
  form.elements.weight.value = displayMass(profile.weight);
  loadBaselineFields(profile);
  $("#profile-modal-title").textContent = "Update your profile.";
  $("#profile-submit-label").textContent = "Save changes";
  $("#profile-error").textContent = "";
  renderAvatarPicker();
  $("#profile-modal .close-modal").hidden = false;
  $(".account-switch-prompt").hidden = true;
  $("#profile-modal .privacy-note").hidden = true;
  $("#profile-modal").showModal();
});
$("#change-avatar").addEventListener("click", () => $("#edit-profile").click());
$("#profile-modal").addEventListener("close", () => {
  if (state.profile) {
    selectedAvatar = equippedAvatar(state.profile).id;
    renderAvatarPicker();
    $("#profile-modal-title").textContent = "Start your story.";
    $("#profile-submit-label").textContent = "Create my account";
    setPasswordSetupVisible(false);
    $("#profile-form").reset();
    $(".account-switch-prompt").hidden = false;
    $("#profile-modal .privacy-note").hidden = false;
  }
});
$("#profile-modal").addEventListener("cancel", (event) => {
  if (!isAuthenticated || !state.profile) event.preventDefault();
});
$("#auth-modal").addEventListener("cancel", (event) => event.preventDefault());

let recoverySession = null;
function setupPasswordEyes() {
  for (const input of $$('input[type="password"]')) {
    const field = input.closest(".field");
    field.classList.add("password-field");
    const eye = document.createElement("button");
    eye.type = "button";
    eye.className = "password-eye";
    eye.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="eye-slash" d="M3 3L21 21"/></svg>';
    const toggle = visible => {
      input.type = visible ? "text" : "password";
      eye.setAttribute("aria-pressed",String(visible));
      eye.setAttribute("aria-label",visible ? "Hide password" : "Show password");
    };
    toggle(false);
    eye.addEventListener("click", () => toggle(input.type === "password"));
    input.closest("dialog").addEventListener("close", () => toggle(false));
    input.closest("form").addEventListener("reset", () => toggle(false));
    field.append(eye);
  }
}
setupPasswordEyes();
// Keep field feedback local. Never copy or persist password values.
function accountFieldError(input, message) {
  const field = input.closest(".field, .remember-device");
  if (!field) return false;
  let hint = field.querySelector(".account-error");
  if (!hint && message) {
    hint = document.createElement("span");
    hint.id = "account-error-" + document.querySelectorAll(".account-error").length;
    hint.className = "account-error";
    hint.setAttribute("role","alert");
    field.append(hint);
    input.setAttribute("aria-describedby", [input.getAttribute("aria-describedby"),hint.id].filter(Boolean).join(" "));
  }
  if (hint) hint.textContent = message;
  if (message) input.setAttribute("aria-invalid","true");
  else input.removeAttribute("aria-invalid");
  return true;
}

function accountValidationMessage(input) {
  if (input.validity.typeMismatch && input.type === "email") return "Enter an email address like alex@example.com.";
  if (input.validity.tooShort) return "Use at least " + input.minLength + " characters.";
  if (input.validity.valueMissing) return input.tagName === "SELECT" ? "Choose an option." : "Please fill in this field.";
  return input.validationMessage || "Please fill in this field.";
}

for (const form of $$("#auth-form, #profile-form, #reset-email-form, #reset-code-form, #reset-password-form")) {
  form.addEventListener("invalid", event => {
    if (form === profileForm) return; // Setup handles hidden steps in advanceSetup.
    const input = event.target;
    if (!accountFieldError(input, accountValidationMessage(input))) return;
    event.preventDefault();
    if (form.querySelector(":invalid") === input) input.focus();
  },true);
  form.addEventListener("input", event => {
    if (event.target.matches('[aria-invalid="true"]')) accountFieldError(event.target,"");
    if (form.id === "auth-form") $("#auth-error").textContent = "";
  },true);
  form.addEventListener("reset", () => {
    form.querySelectorAll('[aria-invalid="true"]').forEach(input => accountFieldError(input,""));
  });
}

function passwordFeedback(password, confirmation) {
  const note = document.createElement("span");
  note.className = "password-guide";
  note.id = password.id + "-guide";
  note.setAttribute("aria-live","polite");
  password.closest(".field").append(note);
  password.setAttribute("aria-describedby",note.id);
  function update() {
    const length = password.value.length;
    // Length guidance only, not a guarantee of password strength.
    const repeated = /^(.)\1+$/.test(password.value);
    note.dataset.level = !length ? 0 : length < 8 || repeated ? 1 : length < 15 ? 2 : 3;
    note.textContent = !length ? "At least 8 characters." : length < 8 ? "Too short · 8 characters minimum" :
      repeated ? "Weak · avoid repeated characters" : length < 15 ? "Try 15+ characters for more strength." : "Good length · use a unique password.";
    const mismatch = confirmation.value && confirmation.value !== password.value;
    if (mismatch || confirmation.hasAttribute("aria-invalid")) {
      accountFieldError(confirmation,mismatch ? "Passwords don’t match." : "");
    }
  }
  password.addEventListener("input",update);
  confirmation.addEventListener("input",update);
  password.form.addEventListener("reset",()=>queueMicrotask(update));
  update();
}
passwordFeedback($("#signup-password"),$("#signup-confirm"));
passwordFeedback($("#reset-new"),$("#reset-confirm"));


// Keep downloads local. Only accept a backup that authenticates to this account.
function downloadFile(name,content) {
  const link=document.createElement("a");
  const url=URL.createObjectURL(new Blob([content],{type:"application/octet-stream"}));
  link.href=url;
  link.download="ASCND-"+localDate(new Date())+"-"+name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function readableHistory(data) {
  const {backupId,...records}=data;
  return JSON.stringify(records,null,2);
}
async function readBackup(text,id,binding,password) {
  const file=JSON.parse(text);
  if (!binding || !["RISE-1","ASCND-1"].includes(file.format) || file.owner!==id) throw Error("Choose an ASCND backup from this account.");
  const {account}=await unlockVault(password,file.vault);
  if (account.backupId!==binding || !account.profile || !Array.isArray(account.sessions)) {
    throw Error("This backup belongs to a different account or predates a reset.");
  }
  return account;
}
function copyKeys(id) {
  const keys=[];
  for (let i=0;i<localStorage.length;i++) {
    const k=localStorage.key(i);
    if (k?.startsWith(pendingKey(id)+":conflict:")) keys.push(k);
  }
  return keys.sort().reverse();
}
function summaryOf(data) {
  return [data.sessions.length+" workouts",data.nutritionEntries.length+" food entries",data.weighIns.length+" weigh-ins"].join(" · ");
}
async function eraseRemote(c,user,id,password,revision) {
  if (!id || !user?.email || user.uid!==id) throw Error("Sign in to this account again.");
  await c.reauthenticateWithCredential(user,c.EmailAuthProvider.credential(user.email,password));
  if (c.auth.currentUser?.uid!==id || id!==activeAccountId || pendingFor(id)) throw Error("Account changed. Try again.");
  const ref=c.doc(c.db,"users",id);
  const snapshot=await c.getDocFromServer(ref);
  if (!snapshot.exists() || snapshot.data().revision!==revision) throw Error("Reopen ASCND to check your latest cloud data first.");
  if (!await Friends.disconnect()) throw Error("Could not remove shared data. Retry when online.");
  await c.runTransaction(c.db,async tx=>{
    const live=await tx.get(ref);
    if (!live.exists() || live.data().revision!==revision || id!==activeAccountId || pendingFor(id)) {
      throw Error("Another device changed this account. Sign in again to review.");
    }
    tx.delete(c.doc(c.db,"directory",id));
    tx.delete(ref);
  });
  try { await c.deleteUser(user); }
  catch {
    // Authentication and Firestore are separate services. Never overwrite a subsequent write.
    try {
      await c.runTransaction(c.db,async tx=>{
        if (!(await tx.get(ref)).exists()) tx.set(ref,snapshot.data());
      });
    } catch { throw Error("Deletion interrupted. Cloud history may be removed. Keep this device and export a backup before retrying."); }
    throw Error("Sign-in deletion failed. Private history restored. Friend connections may be removed. Retry when online.");
  }
}
function eraseLocal(id) {
  clearPending(id);
  for (const k of copyKeys(id)) localStorage.removeItem(k);
  accounts=accounts.filter(a=>a.id!==id);
  const saved=JSON.parse(localStorage.getItem(ACCOUNTS_STORAGE_KEY)||'{"accounts":[]}');
  saved.accounts=saved.accounts.filter(a=>a.id!==id);
  localStorage.setItem(ACCOUNTS_STORAGE_KEY,JSON.stringify(saved));
  if (localStorage.getItem(REMEMBERED_ACCOUNT_KEY)===id) localStorage.removeItem(REMEMBERED_ACCOUNT_KEY);
}

const privacyDialog=$("#privacy-modal");
const noteData=text=>$("#data-note").textContent=text;
async function dataAction(action) {
  if (managingData || !isAuthenticated || !activeAccountId || !privacyDialog.open) return;
  if (writingVault || uploading || draftTimer) return noteData("A save is in progress. Try again in a moment.");
  managingData=true;
  clearTimeout(syncTimer);
  const controls=privacyDialog.querySelectorAll("button,input");
  controls.forEach(e=>e.disabled=true);
  try { await action(activeAccountId); }
  catch(error) {
    noteData(error.code?.startsWith("auth/") ? firebaseErrorMessage(error) : error.message);
    $("#data-note").scrollIntoView({block:"nearest"});
  } finally {
    controls.forEach(e=>e.disabled=false);
    managingData=false;
    if (!syncProblem) scheduleSync();
  }
}
function dataButton(label,fn) {
  const button=document.createElement("button");
  button.className="button button-secondary full-button";
  button.textContent=label;
  button.onclick=()=>dataAction(fn);
  $("#review-area").append(button);
}
function displayCopies() {
  $("#review-area").replaceChildren();
  const id=activeAccountId;
  if (!id) return;
  noteData((vaultRecord.recovery ? "Recovery code set up." : "Create a recovery code in Password & recovery.")+
    (pendingFor(id) ? " This device has unsynced changes." : ""));
  if (pendingFor(id)) dataButton("Compare with cloud",async owner=>{
    const saved=await loadCloudVault(owner);
    const cloud=await decryptVaultWithKey(sessionKey,saved.vault).catch(()=>{throw Error("Password changed. Sign in again. Your offline copy will be kept here.");});
    const local=pendingFor(owner);
    if (!local || local.vault.iv!==vaultRecord.iv) throw Error("Reopen ASCND and try again.");
    if (saved.revision===local.revision) {syncProblem="";return noteData("Ready to sync. Close this window to continue.");}
    const area=$("#review-area");
    area.replaceChildren();
    noteData("Choose which version to use. The other stays encrypted on this device under Saved copies.");
    for (const [label,item,useCloud] of [["This device",state,false],["Cloud",cloud,true]]) {
      dataButton(label+" · "+summaryOf(item),async current=>{
        if (pendingFor(current)?.vault.iv!==local.vault.iv || current!==owner) throw Error("Reopen ASCND to review newer changes.");
        if (!confirm("Use "+label+" for your whole account? This also selects its settings and recovery code.")) return;
        archiveCopy(owner,useCloud ? local : saved);
        if (!useCloud) {
          const revision=await saveCloudVault(owner,local.vault,saved.revision);
          saved.revision=revision;
          saved.vault=local.vault;
        }
        if (pendingFor(owner)?.vault.iv!==local.vault.iv) throw Error("The account changed in another tab. Reopen ASCND.");
        if (!cacheSyncedAccount(accounts.find(a=>a.id===owner),saved.vault,saved.revision)) throw Error("Free some storage and retry.");
        clearPending(owner);
        cloudRevision=saved.revision;
        vaultRecord=saved.vault;
        syncProblem="";
        if (useCloud) hydrateState(cloud);
        render();
        displayCopies();
      });
    }
  });
  for (const k of copyKeys(id)) {
    const when=new Date(Number(k.split(":conflict:")[1].split("-")[0])).toLocaleString();
    dataButton("Saved copy · "+when,async owner=>{
      const item=JSON.parse(localStorage.getItem(k));
      if (item.accountId!==owner) throw Error("Wrong account.");
      let data;
      try { data=await decryptVaultWithKey(sessionKey,item.vault); }
      catch {
        noteData("This copy needs its original password. Enter it in Restore an encrypted backup below and tap Saved copy again.");
        if (!$("#file-password").value) return;
        const password=$("#file-password").value;
        $("#file-password").value="";
        data=(await unlockVault(password,item.vault)).account;
      }
      noteData("Saved copy · "+summaryOf(data));
      $("#review-area").replaceChildren();
      dataButton("Restore this copy",()=>replaceHistory(owner,data));
      dataButton("Export this copy",()=>exportReadable(data));
      dataButton("Remove this copy",()=>{
        if (confirm("Permanently remove this saved copy from this device?")) localStorage.removeItem(k);
        displayCopies();
      });
      dataButton("Back",displayCopies);
    });
  }
}
async function replaceHistory(id,data) {
  if (!data.profile || !id || activeAccountId!==id || pendingFor(id)) throw Error("Sync your account first.");
  if (!confirm("Restore "+summaryOf(data)+"? Your current version will stay in Saved copies on this device.")) return;
  archiveCopy(id,{vault:vaultRecord,revision:cloudRevision});
  const before=structuredClone(state);
  // Never re-enable optional social sharing from a backup.
  data.profile.community=state.profile.community || false;
  data.profile.avatarRank=Math.max(data.profile.avatarRank||0,state.profile.avatarRank||0);
  data.profile.rankCredit=state.profile.rankCredit ?? 0;
  data.backupId=state.backupId;
  try { hydrateState(data); await saveState(); }
  catch(error) { hydrateState(before); throw error; }
  privacyDialog.close();
  render();
}
function exportReadable(data) {
  if (confirm("This file contains private health and training data. Anyone with the file can read it. Download?"))
    downloadFile("data.json",readableHistory(data));
}
$("#renewed-modal").addEventListener("close",()=>$("#renewed-code").textContent="");
$("#new-code-file").onclick=()=>downloadFile("recovery.txt",$("#renewed-code").textContent);
$("#verification-backup").onclick=()=>$("#save-code").click();
$("#save-code").onclick=()=>downloadFile("recovery.txt",$("#setup-code").textContent);
const helpCentre=$("#help-centre");
$("#open-help").onclick=()=>{ helpCentre.showModal(); helpCentre.scrollTop=0; };
$("#help-close").onclick=()=>helpCentre.close();
helpCentre.addEventListener("close",()=>{
  helpCentre.querySelectorAll("details").forEach(section=>section.open=false);
});

// The receiving address lives only in the private delivery service.
const feedbackEndpoint = "https://script.google.com/macros/s/AKfycbycb04Aw04GogGlc_IHVraEsPwT_l-JkBBQUM6oZlfGn-x2yZI9IHfN_CVKyEsiRxBH/exec";
const feedbackDialog = $("#feedback-modal");
const feedbackForm = $("#bug-report");
const feedbackStatus = $("#bug-status");
const feedbackMessage = $("#bug-description");
const feedbackSend = $("#feedback-send");
let feedbackBusy = false;
let feedbackAttempt = null;
function feedbackType(idea) {
  $("#report-bug").setAttribute("aria-pressed",String(!idea));
  $("#suggest-change").setAttribute("aria-pressed",String(idea));
  $("#feedback-prompt").textContent=idea ? "What would you improve?" : "What went wrong?";
  feedbackMessage.placeholder=idea ? "Describe your idea and how it would help you." : "What did you try? What happened instead?";
  $("#diagnostic-choice").hidden=idea;
  $("#bug-technical").checked=false;
  feedbackStatus.textContent="";
}
$("#open-feedback").onclick=$("#help-feedback").onclick=()=>{
  if (helpCentre.open) helpCentre.close();
  feedbackDialog.showModal();
  feedbackDialog.scrollTop=0;
};
$("#feedback-close").onclick=()=>feedbackDialog.close();
feedbackDialog.addEventListener("cancel",e=>{if(feedbackBusy)e.preventDefault();});
feedbackDialog.addEventListener("close",()=>{
  feedbackAttempt=null;
  feedbackForm.reset();
  feedbackType(false);
});
$("#report-bug").onclick=()=>feedbackType(false);
$("#suggest-change").onclick=()=>feedbackType(true);
feedbackForm.oninput=()=>feedbackStatus.textContent="";
feedbackForm.onsubmit=async event=>{
  event.preventDefault();
  if (feedbackBusy) return;
  const message=feedbackMessage.value.trim();
  if (!message || message.length>1500) {
    feedbackStatus.textContent="Please describe the issue or idea in up to 1,500 characters.";
    feedbackMessage.focus();
    return;
  }
  const idea=$("#suggest-change").getAttribute("aria-pressed")==="true";
  const area=$("#bug-area").value;
  const include=!idea && $("#bug-technical").checked;
  const key=JSON.stringify([idea,area,message,include]);
  if (feedbackAttempt?.key!==key) {
    const report={id:crypto.randomUUID(),type:idea?"idea":"bug",area,message};
    if (include) report.diagnostics=globalThis.ascndDiagnostics?.report()||[];
    feedbackAttempt={key,report};
  }
  const {report}=feedbackAttempt;
  if (event.submitter?.id==="feedback-copy" || event.submitter?.id==="feedback-download") {
    const body=["ASCND · "+(idea?"Improvement idea":"Bug report")+" · "+area,message,
      include ? JSON.stringify(report.diagnostics,null,2) : ""].join("\n\n").trim();
    if (event.submitter.id==="feedback-download") {
      downloadFile(idea?"improvement.txt":"bug-report.txt",body);
      feedbackStatus.textContent="Saved a copy. Nothing was sent.";
    } else {
      try {
        await navigator.clipboard.writeText(body);
        feedbackStatus.textContent="Copied. Nothing was sent.";
      } catch { feedbackStatus.textContent="Copy unavailable. Try saving a text file."; }
    }
    return;
  }
  if (!feedbackEndpoint || !navigator.onLine) {
    feedbackStatus.textContent=feedbackEndpoint ? "You're offline. Reconnect and tap Send." : "Delivery isn’t connected yet. Save a copy for later.";
    return;
  }
  feedbackBusy=true;
  const controls=Array.from(feedbackForm.elements).filter(control=>!control.disabled);
  controls.forEach(control=>control.disabled=true);
  feedbackSend.textContent="Sending…";
  feedbackStatus.textContent="Sending your feedback…";
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),25000);
  try {
    const response=await fetch(feedbackEndpoint,{
      method:"POST",credentials:"omit",referrerPolicy:"no-referrer",signal:controller.signal,
      headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(report)
    });
    if (!response.ok) throw new Error();
    const receipt=await response.json();
    if (receipt.ok!==true || receipt.id!==report.id) throw new Error();
    if (feedbackAttempt?.report===report) {
      feedbackAttempt=null;
      feedbackForm.reset();
      feedbackType(false);
      feedbackStatus.textContent=idea ? "Idea sent. Thank you!" : "Bug report sent. Thank you!";
    }
  } catch {
    if (feedbackAttempt?.report===report)
      feedbackStatus.textContent="Couldn’t confirm delivery. Your message is still here. Try again or save a copy.";
  } finally {
    clearTimeout(timeout);
    feedbackBusy=false;
    controls.forEach(control=>control.disabled=false);
    feedbackSend.textContent="Send";
    if (feedbackDialog.open) feedbackStatus.scrollIntoView({block:"nearest"});
  }
};

function showDiagnostics(){
  const rows=window.ascndDiagnostics?.report();
  $("#diagnostic-count").textContent=rows ? rows.reduce((n,r)=>n+r.count,0)+" errors recorded on this device" : "Diagnostics unavailable";
  $("#diagnostic-export").disabled=$("#diagnostic-clear").disabled=!rows?.length;
}
$("#diagnostic-export").onclick=()=>downloadFile("diagnostics.json",JSON.stringify(window.ascndDiagnostics.report(),null,2));
$("#diagnostic-clear").onclick=()=>{ window.ascndDiagnostics.clear(); showDiagnostics(); };
$("#data-settings").onclick=()=>{
  showDiagnostics();
  displayCopies();
  privacyDialog.showModal();
};
$("#privacy-close").onclick=()=>privacyDialog.close();
privacyDialog.addEventListener("cancel",event=>{if(managingData) event.preventDefault();});
privacyDialog.addEventListener("close",()=>{
  $("#review-area").replaceChildren();
  for (const form of privacyDialog.querySelectorAll("form")) form.reset();
  for (const detail of privacyDialog.querySelectorAll("details")) detail.open=false;
  if (syncProblem && pendingFor(activeAccountId)) scheduleSync();
});
$("#download-data").onclick=()=>dataAction(()=>exportReadable(state));
$("#download-backup").onclick=()=>dataAction(async id=>{
  if (!state.backupId) await saveState();
  const {salt,iv,ciphertext,vaultVersion}=vaultRecord;
  downloadFile("backup.ascnd",JSON.stringify({format:"ASCND-1",owner:id,vault:{salt,iv,ciphertext,vaultVersion}}));
  noteData("Keep your backup and its original password separately.");
});
$("#restore-form").onsubmit=event=>{
  event.preventDefault();
  const file=$("#backup-file").files[0], password=$("#file-password").value;
  $("#restore-form").reset();
  dataAction(async id=>{
    if (!file || file.size>6000000) throw Error("Choose a valid ASCND backup under 6 MB.");
    let data;
    try { data=await readBackup(await file.text(),id,state.backupId,password); }
    catch { throw Error("Check the account, file and password used when the backup was created."); }
    await replaceHistory(id,data);
  });
};
$("#delete-form").onsubmit=event=>{
  event.preventDefault();
  const password=$("#delete-password").value;
  if ($("#delete-word").value!=="DELETE" || !password) return;
  $("#delete-form").reset();
  dataAction(async id=>{
    if (!navigator.onLine || pendingFor(id)) throw Error("Connect and sync your changes first.");
    const c=await cloudClient(),user=c.auth.currentUser;
    if (!user || user.uid!==id || !confirm("Permanently delete "+user.email+" and its private history? This cannot be undone.")) return;
    noteData("Deleting account…");
    await eraseRemote(c,user,id,password,cloudRevision);
    stopDraft();
    isAuthenticated=false;
    sessionKey=vaultRecord=activeAccountId=recoverySession=null;
    try { eraseLocal(id); await forgetRememberedLogin(id); }
    catch { window.alert("Account deleted. Clear site data on this device to remove leftover local files."); }
    location.reload();
  });
};

const recoveryDialog = $("#recovery-modal");
const recoveryStatus = $("#recovery-status");
// Switch only after both functions and the sending domain pass a staging test.
const SIX_DIGIT_RESET = false;
let useResetPin=SIX_DIGIT_RESET;
function configureReset(pin){
  useResetPin=pin && SIX_DIGIT_RESET;
  $("#reset-instructions").textContent = useResetPin ? "Enter your account email to receive a six-digit code." : "Enter your account email. Open the link in your email on a device where you used ASCND. Choose a new password, then return to ASCND to log in.";
  $("#reset-send").textContent=useResetPin ? "Send six-digit code" : "Send reset email";
  $("#reset-alternative").hidden=!SIX_DIGIT_RESET;
  $("#reset-alternative").textContent=useResetPin ? "Use an email link instead" : "Use a six-digit code instead";
  $("#have-reset-code").textContent=useResetPin ? "I already have a six-digit code" : "Use a link on this device";
  $("#reset-hint").textContent=useResetPin
    ? "Enter the latest six-digit code from your email. It expires in 10 minutes. Never share it."
    : "Open the latest email link and save your new password. Tap Continue or return here to log in. No email code is needed.";
  $("#reset-label").textContent=useResetPin ? "Six-digit code" : "Reset link";
  const field=$("#reset-code");
  $("#reset-manual").open=useResetPin;
  $("#reset-verify").textContent=useResetPin ? "Verify code" : "Open reset link";
  field.value="";
  field.inputMode=useResetPin ? "numeric" : "text";
  field.maxLength=useResetPin ? 6 : 4096;
  field.placeholder=useResetPin ? "000000" : "";
  if(useResetPin) field.setAttribute("pattern","[0-9]{6}");
  else field.removeAttribute("pattern");
}
$("#reset-alternative").addEventListener("click",()=>{
  configureReset(!useResetPin);
  recoveryStatus.textContent="";
  $("#reset-email").focus();
});

async function resetPinRequest(action,email,code){
  try {
    const response=await fetch("https://us-central1-rise-gym-tracker.cloudfunctions.net/ascndResetCode",{
      method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",cache:"no-store",
      redirect:"error",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(15000),
      body:JSON.stringify({action,email,code})
    });
    if(!response.ok) throw Error();
    const data=await response.json();
    if(action==="request" && data.accepted!==true) throw Error();
    return data.token;
  } catch {
    throw Error("Code service unavailable. Check your connection or use an email link instead.");
  }
}

function openRecovery() {
  configureReset(SIX_DIGIT_RESET);
  $("#reset-email").value = isAuthenticated ? "" : $("#auth-email").value;
  resetStage("email");
  $("#backup-code").textContent = "";
  recoveryStatus.textContent = "";
  recoveryDialog.showModal();
}
$("#forgot-password").addEventListener("click",openRecovery);
$("#manage-recovery").addEventListener("click",openRecovery);
$("#recovery-close").addEventListener("click", () => recoveryDialog.close());
recoveryDialog.addEventListener("close", () => {
  $("#backup-form").reset();
  $("#backup-code").textContent = "";
  $("#reset-email-form").reset();
  resetStage("email");
});
function recoveryBusy(busy) {
  recoveryDialog.dataset.busy = String(busy);
  for (const control of recoveryDialog.querySelectorAll("button,input")) control.disabled = busy;
}
recoveryDialog.addEventListener("cancel", event => {
  if ($("#recovery-close").disabled) event.preventDefault();
});

// Only Firebase can verify or consume the email action. Never open a pasted URL.
function resetActionCode(value) {
  const text = value.trim();
  if (/^[A-Za-z0-9_-]+$/.test(text)) return text;
  let url;
  try { url = new URL(text); } catch { return ""; }
  const params=url.searchParams.has("mode")?url.searchParams:new URLSearchParams(url.hash.slice(1));
  const code = params.get("oobCode");
  return url.protocol === "https:" && params.get("mode") === "resetPassword" &&
    code && /^[A-Za-z0-9_-]+$/.test(code) ? code : "";
}

let verifiedReset = null;
function resetStage(stage) {
  if (stage !== "password") {
    verifiedReset = null;
    $("#reset-password-form").reset();
  }
  $("#reset-code-form").reset();
  for (const name of ["email","code","password"]) {
    $("#reset-" + name + "-form").hidden = name !== stage;
  }
  $("#recovery-title").textContent = {email:"Reset password",code:"Check your email",password:"Set a new password"}[stage];
  $("#backup-form").hidden = !isAuthenticated || stage !== "email";
  $("#finish-reset").hidden = stage !== "code" || isAuthenticated;
  recoveryStatus.textContent = "";
}

$("#resend-reset").addEventListener("click", () => {
  resetStage("email");
  $("#reset-email").focus();
});
$("#have-reset-code").addEventListener("click", () => {
  if (!$("#reset-email").reportValidity()) return;
  resetStage("code");
  $("#reset-manual").open=true;
  $("#reset-code").focus();
});

$("#reset-email-form").addEventListener("submit",async event => {
  event.preventDefault();
  if ($("#recovery-close").disabled) return;
  const email = $("#reset-email").value.trim();
  recoveryBusy(true);
  recoveryStatus.textContent = "Requesting reset email…";
  try {
    if(useResetPin) await resetPinRequest("request",email);
    else {
      const cloud = await cloudClient();
      try {
        // Firebase hosts the password form. Return with no email, password or token in the URL.
        await cloud.sendPasswordResetEmail(cloud.auth,email,{
          url:"https://ascndgym.web.app/reset.html?return=1",handleCodeInApp:false
        });
      }
      catch (error) { if (error.code !== "auth/user-not-found") throw error; }
    }
    resetStage("code");
    $("#reset-manual").open=useResetPin;
    recoveryStatus.textContent = useResetPin
      ? "If registered, check your inbox and spam. Wait a minute before requesting another code."
      : "If this email has an account, check your inbox and spam folder.";
  } catch (error) {
    recoveryStatus.textContent = firebaseErrorMessage(error);
  } finally { recoveryBusy(false); }
  if (useResetPin && !$("#reset-code-form").hidden) $("#reset-code").focus();
});

$("#reset-code-form").addEventListener("submit",async event => {
  event.preventDefault();
  if ($("#recovery-close").disabled) return;
  const input=$("#reset-code").value.trim();
  let code = useResetPin ? (/^[0-9]{6}$/.test(input) ? input : "") : resetActionCode(input);
  if (!code) {
    recoveryStatus.textContent = useResetPin ? "Enter all six digits." : "Copy the full link from the latest password reset email.";
    return;
  }
  await checkResetLink(code,false);
});

async function checkResetLink(code,fromEmail) {
  recoveryBusy(true);
  recoveryStatus.textContent = "Checking your reset link…";
  try {
    const cloud = await cloudClient();
    if(useResetPin){
      const address=$("#reset-email").value.trim();
      if(isAuthenticated && cloud.auth.currentUser?.email?.toLowerCase()!==address.toLowerCase())
        throw Error("Use the email for your signed-in account.");
      code=await resetPinRequest("verify",address,code);
      $("#reset-code").value="";
      if(!code) throw Error("Invalid or expired code. Use the latest email or request a new code after a minute.");
    }
    if (!/^[A-Za-z0-9_-]{1,4096}$/.test(code)) throw {code:"auth/invalid-action-code"};
    const email = await cloud.verifyPasswordResetCode(cloud.auth,code);
    if (fromEmail) {
      $("#reset-email").value=email;
      const current=cloud.auth.currentUser;
      $("#remember-login").checked=!!current && current.email?.toLowerCase()===email.toLowerCase() &&
        localStorage.getItem(REMEMBERED_ACCOUNT_KEY)===current.uid;
    }
    if (email.toLowerCase() !== $("#reset-email").value.trim().toLowerCase()) {
      throw new Error("This link belongs to a different email. Check the address and try again.");
    }
    if (isAuthenticated && (cloud.auth.currentUser?.uid !== activeAccountId ||
        cloud.auth.currentUser?.email?.toLowerCase() !== email.toLowerCase())) {
      throw new Error("Use the email for your signed-in account.");
    }
    verifiedReset = {code,email,expires:useResetPin ? Date.now()+10*60*1000 : null};
    resetStage("password");
    $("#reset-proof-field").hidden=isAuthenticated || fromEmail;
    $("#reset-proof").value="";
    $("#reset-history-note").textContent = isAuthenticated
      ? "ASCND will reconnect your history on this device. Save a fresh backup code after the reset."
      : fromEmail ? "Resetting "+email+". ASCND will unlock your history if this browser has your saved key. Otherwise you may need your old password or saved recovery code."
      : "If this device has no saved key, enter your old password or ASCND recovery code to unlock your history.";
  } catch (error) {
    if (fromEmail) resetStage("email");
    recoveryStatus.textContent = firebaseErrorMessage(error);
  } finally { recoveryBusy(false); }
  if (verifiedReset) $("#reset-new").focus();
}

$("#reset-password-form").addEventListener("submit",async event => {
  event.preventDefault();
  if (!verifiedReset || $("#recovery-close").disabled) return;
  const {code,email,expires} = verifiedReset;
  if(expires && Date.now()>=expires){
    resetStage("email");
    recoveryStatus.textContent="Your reset session expired. Request a new code.";
    return;
  }
  const password = $("#reset-new").value;
  if (password.length < 8 || password !== $("#reset-confirm").value) {
    accountFieldError($("#reset-confirm"),"Passwords don’t match.");
    $("#reset-confirm").focus();
    return;
  }
  if (writingVault || uploading || (isAuthenticated && pendingFor(activeAccountId))) {
    recoveryStatus.textContent = "Wait for your changes to sync before resetting.";
    return;
  }
  recoveryBusy(true);
  recoveryStatus.textContent = "Saving your new password…";
  try {
    const cloud = await cloudClient();
    await cloud.confirmPasswordReset(cloud.auth,code,password);
  } catch (error) {
    if (["auth/expired-action-code","auth/invalid-action-code"].includes(error.code)) resetStage("email");
    recoveryStatus.textContent = firebaseErrorMessage(error);
    return;
  } finally { recoveryBusy(false); }
  const proof=$("#reset-proof").value;
  verifiedReset = null;
  $("#reset-password-form").reset();
  resumeLogin(email,password,proof);
});

$("#backup-form").addEventListener("submit",async event => {
  event.preventDefault();
  if (!isAuthenticated || $("#recovery-close").disabled) return;
  recoveryBusy(true);
  recoveryStatus.textContent = "Preparing recovery code…";
  try {
    const code = await createRecoveryCode($("#backup-password").value);
    $("#backup-form").reset();
    $("#backup-code").textContent = code;
    recoveryStatus.textContent = "Save this code in a password manager now. It disappears when you close this window. Wait for sync before using it elsewhere.";
  } catch (error) {
    recoveryStatus.textContent = firebaseErrorMessage(error);
  } finally { recoveryBusy(false); }
});

$("#finish-reset").addEventListener("click", () => {
  if (writingVault || uploading) return window.alert("Wait for your save to finish first.");
  resumeLogin($("#reset-email").value.trim());
});

let submittingReset = false;
function resumeLogin(email, password = "", proof = "") {
  const remember = isAuthenticated ? localStorage.getItem(REMEMBERED_ACCOUNT_KEY) === activeAccountId : $("#remember-login").checked;
  recoveryDialog.close();
  if (isAuthenticated) {
    // Retain only a short-lived, account-bound key while Firebase checks the new login.
    recoverySession = {id:activeAccountId,key:sessionKey};
    const attempt = recoverySession;
    setTimeout(() => { if (recoverySession === attempt) recoverySession = null; }, 5*60*1000);
    clearTimeout(syncTimer);
    isAuthenticated = false;
    stopAccess();
    activeAccountId = null;
    sessionKey = null;
    vaultRecord = null;
    cloudRevision = 0;
    hydrateState(emptyState());
    showView("overview");
  }
  showAuthModal("login");
  $("#auth-email").value = email;
  $("#auth-description").hidden = false;
  $("#auth-description").textContent = password ? "Password saved. Signing you in…" : "Log in with your new password.";
  $("#remember-login").checked = remember;
  if (password) {
    $("#auth-password").value = password;
    $("#unlock-secret").value=proof;
    submittingReset = true;
    try { $("#auth-form").requestSubmit(); } finally { submittingReset = false; }
  } else $("#auth-password").focus();
}

$("#auth-email").addEventListener("input", () => {
  $("#unlock-secret").value = "";
  $("#unlock-options").hidden = true;
  $("#unlock-options").open = false;
  $("#auth-error").textContent = "";
});

async function unlockGoogleHistory(user, vault) {
  const dialog = $("#google-unlock"), secret = $("#google-secret");
  $("#google-account").textContent = "Signed in with Google as " + user.email + ". Enter your ASCND password to decrypt your workouts.";
  $("#google-error").textContent = "";
  while (true) {
    dialog.returnValue = "";
    const closed = new Promise(resolve => dialog.addEventListener("close", resolve, {once:true}));
    dialog.showModal();
    secret.focus();
    await closed;
    const password = secret.value;
    secret.value = "";
    if (dialog.returnValue !== "unlock") throw new Error("Google sign-in cancelled.");
    try { return await unlockVault(password, vault); }
    catch (error) {
      if (error.code !== "history-locked") throw error;
      $("#google-error").textContent = "That password didn't unlock your history. Try again or go back to login for password recovery.";
    }
  }
}

$("#auth-form").addEventListener("submit", event => {
  event.preventDefault();
  submitLogin(false);
});
$("#google-login").addEventListener("click", () => submitLogin(true));
async function submitLogin(google) {
  if (google && authMode !== "login") return;
  const email = $("#auth-email").value.trim();
  const password = $("#auth-password").value;
  const afterReset = submittingReset;
  const proof=$("#unlock-secret").value;
  $("#unlock-secret").value="";
  const confirmation = $("#auth-password-confirm").value;
  const migrating = authMode === "migrate";
  const rememberDevice = $("#remember-login").checked;
  if (migrating && password !== confirmation) {
    accountFieldError($("#auth-password-confirm"),"Passwords don’t match.");
    $("#auth-password-confirm").focus();
    return;
  }
  const submitButton = $("#auth-submit");
  let rememberError = null;
  let signedInUser = null;
  let loginCompleted = false, replacementCode;
  if (submitButton.disabled) return;
  const otherActions = [$("#google-login"),$("#forgot-password"),$("#auth-create-account"),$("#auth-migrate-account")];
  otherActions.forEach(button => button.disabled = true);
  $("#auth-error").textContent = "";
  const idleLabel = $("#auth-submit-label").textContent;
  $("#auth-submit-label").textContent = migrating ? "Securing account…" : "Logging in…";
  submitButton.setAttribute("aria-busy","true");
  submitButton.disabled = true;
  try {
    const cloud = await cloudClient();
    await cloud.setPersistence(cloud.auth, !google && rememberDevice ? cloud.browserLocalPersistence : cloud.inMemoryPersistence);
    if (migrating) {
      if (!migrationData || !migrationData.profile) {
        throw new Error("The existing profile could not be found.");
      }
      hydrateState(migrationData);
      signedInUser = await registrationUser(cloud,email,password);
      state.profile.verifyEmail=true;
      await createVault(password, signedInUser.uid);
      await verifyRegistration(cloud,signedInUser,true);
      migrationData = null;
      migrationKey = null;
      persistAccounts();
    } else {
      const credential = google
        ? await cloud.signInWithPopup(cloud.auth, new cloud.GoogleAuthProvider())
        : await cloud.signInWithEmailAndPassword(cloud.auth, email, password);
      signedInUser = credential.user;
      if (google && (!signedInUser.email || !signedInUser.emailVerified)) throw new Error("Choose a Google account with a verified email.");
      let saved;
      try { saved = await loadForLogin(signedInUser.uid); }
      catch (error) {
        if (!google || error.code !== "missing-account" || pendingFor(signedInUser.uid) ||
            accounts.some(item => item.id === signedInUser.uid)) throw error;
        startSignup(signedInUser);
        return;
      }
      let unlocked;
      if (google) {
        unlocked = await unlockGoogleHistory(signedInUser, saved.vault);
        if (cloud.auth.currentUser?.uid !== signedInUser.uid) throw new Error("Sign in again to continue.");
        if (rememberDevice) await cloud.setPersistence(cloud.auth, cloud.browserLocalPersistence);
      } else {
        try {
          unlocked = await unlockVault(password, saved.vault);
        } catch (error) {
          if (error.code !== "history-locked") throw error;
          const id = signedInUser.uid;
          let deviceKey = recoverySession?.id === id ? recoverySession.key : null;
          if (!deviceKey && localStorage.getItem(REMEMBERED_ACCOUNT_KEY) === id) {
            deviceKey = await loadRememberedKey(id).catch(() => null);
          }
          try {
            unlocked = await recoverHistory(id,saved,password,proof,deviceKey,afterReset,true);
            replacementCode=unlocked.code;
          } catch (failure) {
            $("#unlock-label").textContent = saved.vault.recovery
              ? "SAVED ASCND BACKUP CODE OR PREVIOUS PASSWORD"
              : "ONLY IF YOU CHANGED YOUR PASSWORD · PREVIOUS PASSWORD";
            $("#unlock-options").hidden = false;
            $("#unlock-options").open = Boolean(afterReset || saved.vault.recovery || proof);
            throw failure;
          }
        }
      }
      if(unlocked.account.profile?.verifyEmail) await verifyRegistration(cloud,signedInUser);
      activeAccountId = signedInUser.uid;
      vaultRecord = saved.vault;
      cloudRevision = saved.revision;
      hydrateState(unlocked.account);
      sessionKey = unlocked.key;
      const cachedAccount = accounts.find((account) => account.id === signedInUser.uid);
      if (cachedAccount && pendingFor(signedInUser.uid)) { /* Keep the last common ancestor. */ } else if (cachedAccount) {
        cachedAccount.vault = saved.vault;
        cachedAccount.revision = saved.revision;
        cachedAccount.label = state.profile?.name || "Finish profile";
      } else {
        accounts.push({ id: signedInUser.uid, label: state.profile?.name || "Finish profile", vault: saved.vault, revision: saved.revision });
      }
      persistAccounts();
      recoverySession = null;
      loginCompleted = true;
    }
    try {
      const savedAccountId = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
      if (rememberDevice) await rememberLogin(activeAccountId, sessionKey);
      else if (savedAccountId) await forgetRememberedLogin(savedAccountId);
    } catch (error) {
      rememberError = error;
      console.error("Could not save the remembered ASCND login preference.", error);
    }
    isAuthenticated = true;
    watchAccess();
    $("#auth-modal").close();
    $("#auth-form").reset();
    render();
    syncPendingVault();
    if (replacementCode) {
      $("#renewed-code").textContent=replacementCode;
      $("#renewed-modal").showModal();
    }
    if (rememberError) window.alert(`You are logged in, but this browser could not save your remembered login. ${rememberError.message}`);
  } catch (error) {
    console.warn("ASCND account unlock or migration did not complete.", error);
    if (signedInUser && !migrating && !loginCompleted) {
      try {
        const cloud = await cloudClient();
        await cloud.signOut(cloud.auth);
      } catch (signOutError) {
        console.error("Could not clear the incomplete Firebase login.", signOutError);
      }
    }
    if (afterReset) $("#auth-description").textContent = "Your password was saved. Use the new password to log in.";
    $("#auth-error").textContent = firebaseErrorMessage(error);
  } finally {
    $("#auth-submit-label").textContent = idleLabel;
    submitButton.removeAttribute("aria-busy");
    otherActions.forEach(button => button.disabled = false);
    submitButton.disabled = false;
  }
}

$("#profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if ($("#profile-form .modal-submit").disabled) return;
  if (!isAuthenticated && !advanceSetup()) return;
  const formData = new FormData(form);
  const creatingAccount = !isAuthenticated;
  const numericKeys = ["height","weight"];
  const manual=!creatingAccount || $("#enter-maxes").checked;
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const passwordConfirm = String(formData.get("passwordConfirm") || "");
  const rememberDevice = formData.get("rememberNewDevice") === "on";
  const oldProfile = state.profile;
  const oldHistory = {...state.nutrition.history};
  const oldWeights = state.weighIns.slice();
  const nextProfile = {
    ...oldProfile,
    ...(creatingAccount ? {verifyEmail:true,policyAcceptance:{
      termsVersion:"2026-12-28-test",risksAcknowledged:true,privacyVersion:"2026-12-29-verification-test",acceptedAt:new Date().toISOString()
    }} : {}),
    birthDate: formData.get("birthDate"),
    age: ageOn(formData.get("birthDate")),
    gender: formData.get("gender"),
    activity: Number(formData.get("activity")),
    name: String(formData.get("name")).trim(),
    height: Number(formData.get("height")),
    weight: roundedMass(formData.get("weight")),
    rankCredit: oldProfile?.rankCredit ?? 0,
    avatarRank: creatingAccount ? 0 : earnedAvatarRank(),
    avatar: selectedAvatar,
    createdAt: state.profile?.createdAt || localDate(new Date())
  };
  nextProfile.previousBaselines=[...new Set([...(oldProfile?.previousBaselines || []),
    ...selectedBaselines(oldProfile).filter(p=>p.optional).map(p=>p.key)])];
  nextProfile.baselineChoices={};
  nextProfile.maxStarts={...oldProfile?.maxStarts};
  for (const slot of RANK_PRESETS) {
    const preset=manual && baselineChoices(slot).find(p=>p.key===formData.get("choice-"+slot.key)) || slot;
    nextProfile.baselineChoices[slot.key]=preset.key;
    const raw=manual ? formData.get(slot.profileField) : null;
    if (raw==null || raw==="") {
      if (preset.optional) delete nextProfile.maxStarts[preset.exercise];
      else delete nextProfile[slot.profileField];
      continue;
    }
    const value=preset.metric==="kg" ? roundedMass(raw) : Number(raw);
    if (preset.optional) {
      const prior=nextProfile.maxStarts[preset.exercise];
      nextProfile.maxStarts[preset.exercise]={date:nextProfile.createdAt,...prior,value};
    } else nextProfile[slot.profileField]=value;
    if (!validStartingValue(nextProfile,preset) || value>1000) {
      $("#profile-error").textContent="Check your starting value for "+preset.name+" or leave it blank.";
      return;
    }
  }
  if (!oldProfile && manual) {
    for (const preset of OPTIONAL_PRESETS) {
      if (selectedBaselines(nextProfile).includes(preset)) continue;
      const raw=formData.get("start-"+preset.key);
      if (raw!=null && raw!=="") nextProfile.maxStarts[preset.exercise]={value:preset.metric==="kg" ? roundedMass(raw) : Number(raw),date:nextProfile.createdAt};
    }
  }
  if (!nextProfile.name || numericKeys.some((key) => !Number.isFinite(nextProfile[key]) || nextProfile[key] < 0)) {
    $("#profile-error").textContent = "Enter a name and valid numbers for every field.";
    return;
  }
  if (nextProfile.height < 80 || nextProfile.height > 250 || nextProfile.weight < 1 || nextProfile.weight > 500) {
    $("#profile-error").textContent = "Check your height and weight values, then try again.";
    return;
  }
  if (["benchPressMax", "deadliftMax", "squatMax"].some((key) => nextProfile[key] < 1 || nextProfile[key] > 1000)) {
    $("#profile-error").textContent = "Leave unknown lifts blank or use 1 to 1000 kg.";
    return;
  }
  if (creatingAccount && password.length < 8) {
    $("#profile-error").textContent = "Your password must be at least 8 characters.";
    return;
  }
  if (creatingAccount && !email) {
    $("#profile-error").textContent = "Enter an email address to use on your other devices.";
    return;
  }
  if (creatingAccount && password !== passwordConfirm) {
    accountFieldError($("#signup-confirm"),"Passwords don’t match.");
    $("#signup-confirm").focus();
    return;
  }
  if (!Number.isInteger(nextProfile.age) || nextProfile.age < 1 || nextProfile.age > 120 ||
      !["Male","Female"].includes(nextProfile.gender) || !formData.get("activity") ||
      !NutritionModel.activities[nextProfile.activity]) {
    $("#profile-error").textContent = "Check your date of birth, gender and activity level. Age must be 1–120 years.";
    return;
  }
  if (nextProfile.age < 18) {
    for (const key of ["goal","surplus","customKcal","customProtein","customFat"]) delete nextProfile[key];
  } else if (!NutritionModel.targets(nextProfile) && (nextProfile.customKcal || nextProfile.customProtein || nextProfile.customFat)) {
    if (!confirm("Your custom targets no longer fit this profile. Switch to automatic estimates?")) return;
    for (const key of ["customKcal","customProtein","customFat"]) delete nextProfile[key];
  }
  if (!canEquip(getAvatar(selectedAvatar), nextProfile)) {
    $("#profile-error").textContent = "Choose an unlocked avatar.";
    return;
  }
  // Keep a previously equipped, now gated portrait on file until the user picks a replacement.
  if (oldProfile && selectedAvatar === equippedAvatar(oldProfile).id &&
      !canEquip(getAvatar(oldProfile.avatar), nextProfile) && !avatarChanged) {
    nextProfile.avatar = oldProfile.avatar;
  }
  state.profile = nextProfile;
  state.nutrition.history[localDate(new Date())] = NutritionModel.snapshot(nextProfile);
  if (!oldProfile && !state.weighIns.length) state.weighIns.push({ date: nextProfile.createdAt, weight: nextProfile.weight });
  const submitButton = $("#profile-form button[type=\"submit\"]");
  let rememberError = null;
  submitButton.disabled = true;
  $("#setup-back").disabled = $("#open-login").disabled = true;
  if (creatingAccount) {
    submitButton.setAttribute("aria-busy","true");
    $("#profile-submit-label").textContent = "Creating account…";
  }
  try {
    if (creatingAccount) {
      const cloud = await cloudClient();
      await cloud.setPersistence(cloud.auth, rememberDevice ? cloud.browserLocalPersistence : cloud.inMemoryPersistence);
      let user;
      if (googleSignup) {
        user = cloud.auth.currentUser;
        if (user?.uid !== googleSignup.uid || user.email !== email) throw new Error("Go back to login and continue with Google again.");
        if (user.providerData.some(provider => provider.providerId === "password")) {
          user = (await cloud.signInWithEmailAndPassword(cloud.auth,email,password)).user;
        } else {
          user = (await cloud.linkWithCredential(user, cloud.EmailAuthProvider.credential(email,password))).user;
        }
        if (user.uid !== googleSignup.uid) throw new Error("The Google account changed. Sign in again.");
      } else user = await registrationUser(cloud,email,password);
      const code=await createVault(password, user.uid,true);
      $("#setup-code").textContent=code;
      $("#setup-secret").hidden=false;
      await verifyRegistration(cloud,user,true);
      const savedAccountId = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
      if (rememberDevice) {
        try {
          await rememberLogin(activeAccountId, sessionKey);
        } catch (error) {
          rememberError = error;
          console.error("Could not save the remembered ASCND login preference.", error);
        }
      } else if (savedAccountId) {
        try {
          await forgetRememberedLogin(savedAccountId);
        } catch (error) {
          rememberError = error;
          console.error("Could not clear the previous remembered ASCND login.", error);
        }
      }
    } else await saveState();
    isAuthenticated = true;
    watchAccess();
    if (creatingAccount) { clearGoogleSignup(); endSetup(); profileForm.reset(); }
    $("#profile-modal .close-modal").hidden = false;
    $("#profile-modal").close();
    render();
    if (rememberError) window.alert(`Your account was created, but this browser could not save your remembered login. ${rememberError.message}`);
  } catch (error) {
    state.profile = oldProfile;
    state.weighIns = oldWeights;
    state.nutrition.history = oldHistory;
    console.error("Could not save the ASCND account.", error);
    const field = creatingAccount && (error.code === "auth/email-already-in-use" || error.code === "auth/invalid-email"
      ? $('#password-setup-fields input[name="email"]') : error.code === "auth/weak-password" ? $("#signup-password") : null);
    if (field) { accountFieldError(field,firebaseErrorMessage(error)); field.focus(); }
    else $("#profile-error").textContent = firebaseErrorMessage(error);
    return;
  } finally {
    submitButton.disabled = false;
    $("#setup-back").disabled = $("#open-login").disabled = false;
    if (creatingAccount) {
      submitButton.removeAttribute("aria-busy");
      $("#profile-submit-label").textContent = "Create my account";
    }
  }
  if (creatingAccount) $("#setup-complete").showModal();
  else if (!oldProfile) startTour("overview");
});

// Number inputs can discard a decimal comma before the add button is clicked.
// Store input masses as numbers. Preserve full precision for derived estimates.
function roundedMass(value) {
  const n=Number(value);
  return Number.isFinite(n) && n>=0 && n<=10000 ? Math.round((n+Number.EPSILON)*10)/10 : n;
}
function displayMass(value) {
  return value==="" || value==null || !Number.isFinite(Number(value)) ? "" : roundedMass(value).toFixed(1);
}
document.addEventListener("change",event=>{
  const field=event.target;
  if(!(field instanceof HTMLInputElement) || !field.matches('input[name="weight"],[data-draft-weight],#n-amount,#n-serving,#n-size,#n-ingredients input[type=number],#max-value,[name$="Max"],[name^="start-"]')) return;
  if(field.step==="1" || !field.value.trim()) return;
  const value=field.value.trim().replace(",",".");
  if(/^([0-9]+(\.[0-9]*)?|\.[0-9]+)$/.test(value) && Number(value)<=10000) field.value=displayMass(value);
},true);
function parseExerciseWeight(value) {
  const raw = value.trim().replace(",", ".");
  return /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) ? roundedMass(raw) : NaN;
}

function exerciseError(selector, message) {
  $("#session-error").textContent = message;
  $(selector).focus();
}

$("#add-exercise").addEventListener("click", () => {
  const name = $("#exercise-name").value;
  const isBodyweight = BODYWEIGHT_EXERCISES.includes(name);
  const isTimed = isTimedExercise(name);
  const isCardio = isCardioExercise(name);
  const bodyweightOnly = !isCardio && (isTimed || (isBodyweight && $("#exercise-load-mode").value === "bodyweight"));
  const weight = bodyweightOnly || isCardio ? 0 : parseExerciseWeight($("#exercise-weight").value);
  const reps = Number($("#exercise-reps").value);
  const durationValue = $("#exercise-duration").value;
  const distanceValue = $("#exercise-distance").value;
  const durationMinutes = durationValue === "" ? 0 : Number(durationValue);
  const duration = isCardio
    ? (durationValue === "" ? 0 : Math.round(durationMinutes * 60))
    : Number(durationValue);
  const distance = distanceValue === "" ? 0 : Number(distanceValue);
  const setCount = isCardio ? 1 : Number($("#exercise-sets").value);
  const cardioInputsValid = !isCardio || (
    (durationValue === "" || (Number.isFinite(durationMinutes) && durationMinutes >= 0.1 && durationMinutes <= 600))
    && (distanceValue === "" || (Number.isFinite(distance) && distance >= 0.01 && distance <= 1000))
    && isValidCardioEntry(name, duration, distance)
  );
  if (!EXERCISES.includes(name))
    return exerciseError("#exercise-search", "No exercise matched. Clear the search and select an exercise from the list.");
  if (!cardioInputsValid) {
    const badDistance = distanceValue !== "" && !(distance >= 0.01 && distance <= 1000);
    return exerciseError(badDistance ? "#exercise-distance" : "#exercise-duration",
      badDistance ? "Enter a distance from 0.01 to 1000 km." :
      isCardioDistanceExercise(name) ? "Enter a distance, a duration between 0.1 and 600 minutes, or both." :
      "Enter a duration between 0.1 and 600 minutes.");
  }
  if (isTimed && (!Number.isInteger(duration) || duration < 1 || duration > 36000))
    return exerciseError("#exercise-duration", "Enter 1 to 36000 whole seconds.");
  if (!Number.isFinite(weight) || weight < 0 || weight > 1000)
    return exerciseError("#exercise-weight", "Enter a weight from 0 to 1000 kg, for example 12.5 or 12,5.");
  if (!isTimed && !isCardio && (!Number.isInteger(reps) || reps < 1 || reps > 1000))
    return exerciseError("#exercise-reps", "Enter a whole number of reps from 1 to 1000.");
  if (!Number.isInteger(setCount) || setCount < 1 || setCount > 30)
    return exerciseError("#exercise-sets", "Enter a whole number of sets from 1 to 30.");
  removedDraft=null;
  draftExercises.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    isBodyweight,
    bodyweightOnly,
    sets: isCardio
      ? [{ weight: 0, duration, distance }]
      : Array.from({ length: setCount }, () => isTimed ? { weight: 0, duration } : { weight, reps })
  });
  $("#exercise-weight").value = "";
  $("#exercise-reps").value = "";
  $("#exercise-duration").value = "";
  $("#exercise-distance").value = "";
  $("#session-error").textContent = "";
  renderDraftExercises();
  queueDraft(true);
  revealDraft(draftExercises.length-1);
});

$("#session-exercises").addEventListener("input", (event) => {
  const input = event.target;
  const group = draftExercises[Number(input.dataset.groupIndex)];
  const set = group?.sets[Number(input.dataset.setIndex)];
  if (!set) return;
  removedDraft=null;
  $("#undo-remove").hidden=true;
  if (input.hasAttribute("data-draft-weight")) set.weight = parseExerciseWeight(input.value);
  if (input.hasAttribute("data-draft-reps")) set.reps = input.value === "" ? "" : Number(input.value);
  if (input.hasAttribute("data-draft-duration")) set.duration = input.value === "" ? "" : Number(input.value);
  if (input.hasAttribute("data-draft-cardio-duration")) set.duration = input.value === "" ? 0 : Math.round(Number(input.value) * 60);
  if (input.hasAttribute("data-draft-distance")) set.distance = input.value === "" ? 0 : Number(input.value);
});
$("#session-exercises").addEventListener("click", (event) => {
  const repeat=event.target.closest("[data-repeat]");
  if (repeat) {
    const index=Number(repeat.dataset.repeat);
    const group=draftExercises[index];
    if (!group || group.sets.length>=30) return;
    removedDraft=null;
    group.sets.push({...group.sets.at(-1)});
    renderDraftExercises();
    queueDraft(true);
    revealDraft(index);
    return;
  }
  const button = event.target.closest("[data-remove-group]");
  if (!button) return;
  const groupIndex = Number(button.dataset.removeGroup);
  const setIndex = button.dataset.removeSet;
  const group=draftExercises[groupIndex];
  removedDraft={index:groupIndex,group:structuredClone(group),replaced:setIndex!==undefined && group.sets.length>1};
  if (setIndex === undefined) {
    draftExercises.splice(groupIndex, 1);
  } else {
    draftExercises[groupIndex].sets.splice(Number(setIndex), 1);
    if (!draftExercises[groupIndex].sets.length) draftExercises.splice(groupIndex, 1);
  }
  renderDraftExercises();
  queueDraft(true);
  $("#undo-remove").focus({preventScroll:true});
  $("#undo-remove").scrollIntoView({block:"nearest"});
});

$("#exercise-sets").addEventListener("input", event => event.target.classList.add("edited"));
$("#exercise-search").addEventListener("keydown",event=>{
  if (event.key!=="Enter" || event.isComposing) return;
  event.preventDefault();
  $("#exercise-shortcuts button")?.click();
});
$("#exercise-search").addEventListener("input", () => {
  renderExerciseOptions($("#exercise-name"), $("#exercise-search").value);
  exerciseShortcuts();
  updateExerciseLoadControls(true);
});
$("#exercise-name").addEventListener("change", () => updateExerciseLoadControls(true));
$("#exercise-load-mode").addEventListener("change", () => updateExerciseLoadControls());
$("#session-template-picker").addEventListener("change", () => {
  const template = state.savedSessions.find((saved) => saved.id === $("#session-template-picker").value);
  removedDraft=null;
  draftExercises = template ? copyTemplateExercises(template) : [];
  $("#session-error").textContent = "";
  renderDraftExercises();
  queueDraft(true);
});
$("#max-exercise").addEventListener("change", updateMaxFields);
$("#max-exercise-search").addEventListener("input", () => {
  renderExerciseOptions($("#max-exercise"), $("#max-exercise-search").value);
  updateMaxFields();
});

$("#session-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!draftExercises.length) {
    $("#session-error").textContent = "Add at least one exercise before saving your session.";
    return;
  }
  const exercises = [];
  for (const group of draftExercises) {
    // Preserve cable loads in previously saved templates as a separate exercise.
    const legacyCable = group.name === "Cable crossovers";
    if ((!EXERCISES.includes(group.name) && !legacyCable) || !group.sets.length) {
      $("#session-error").textContent = "Add valid exercises and sets before saving.";
      return;
    }
    for (const set of group.sets) {
      if (isCardioExercise(group.name)) {
        if (!isValidCardioEntry(group.name, set.duration, set.distance)) {
          $("#session-error").textContent = isCardioDistanceExercise(group.name)
            ? "Enter a distance, a duration, or both for distance activities."
            : "Each cardio activity needs a duration.";
          return;
        }
        exercises.push({
          name: group.name,
          ...(Number(set.duration) > 0 ? { duration: Number(set.duration) } : {}),
          ...(Number(set.distance) > 0 ? { distance: Number(set.distance) } : {})
        });
        continue;
      }
      if (isTimedExercise(group.name)) {
        const duration = Number(set.duration);
        if (!Number.isInteger(duration) || duration < 1 || duration > 36000) {
          $("#session-error").textContent = "Each timed set needs a duration between 1 and 36000 seconds.";
          return;
        }
        exercises.push({ name: group.name, weight: 0, duration, isBodyweight: true });
        continue;
      }
      const weight = group.bodyweightOnly ? 0 : parseExerciseWeight(String(set.weight));
      const reps = Number(set.reps);
      if (!Number.isFinite(weight) || weight < 0 || weight > 1000 || !Number.isInteger(reps) || reps < 1 || reps > 1000) {
        $("#session-error").textContent = "Each set needs a valid weight and rep count.";
        return;
      }
      exercises.push({ name: group.name, weight, reps, isBodyweight: group.isBodyweight });
    }
  }
  if (sessionMode !== "log") {
    const name = $("#session-template-name").value.trim();
    if (!name) {
      $("#session-error").textContent = "Give this saved session a name.";
      return;
    }
    const previousTemplates = state.savedSessions;
    const template = {
      id: editingTemplateId || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      exercises: draftExercises.map((group) => {
        const isCardio = isCardioExercise(group.name);
        return {
          name: group.name,
          isBodyweight: group.isBodyweight,
          bodyweightOnly: group.bodyweightOnly,
          sets: group.sets.map((set) => {
            if (isCardio) {
              return {
                ...(Number(set.duration) > 0 ? { duration: Number(set.duration) } : {}),
                ...(Number(set.distance) > 0 ? { distance: Number(set.distance) } : {})
              };
            }
            return {
              weight: group.bodyweightOnly ? 0 : roundedMass(set.weight),
              ...(isTimedExercise(group.name) ? { duration: Number(set.duration) } : { reps: Number(set.reps) })
            };
          })
        };
      })
    };
    state.savedSessions = [...state.savedSessions.filter((saved) => saved.id !== template.id), template];
    try {
      await saveState();
    } catch (error) {
      state.savedSessions = previousTemplates;
      console.error("Could not save the session template.", error);
      $("#session-error").textContent = error.message || "The saved session could not be saved.";
      return;
    }
    $("#session-modal").close();
    showView("saved-sessions");
    return;
  }
  const date = $("#session-date").value;
  if (!date) {
    $("#session-error").textContent = "Choose a date for your session.";
    return;
  }
  if (!canLogDay(date) || state.restDays.includes(date)) {
    $("#session-error").textContent="Log a past workout or plan up to 10 days ahead. Cancel planned rest before adding exercise.";
    return;
  }
  const session = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date,
    createdAt: new Date().toISOString(),
    exercises
  };
  if ($("#session-submit").disabled) return;
  $("#session-submit").disabled=true;
  try {
    if (draftWrite) await draftWrite;
    if (!$("#session-modal").open) return;
    if (writingVault) {
      $("#session-error").textContent="A save is in progress. Please try again in a moment.";
      return;
    }
    stopDraft();
    const oldDraft=state.draft;
    state.draft=null;
    const today=localDate(new Date());
    const planning=date>today;
    const previousXP=planning ? 0 : getProgress().score;
    const reward=planning ? 0 : workoutReward(session,today);
    if (reward) prepareRewardAudio();
    const collection=planning ? state.plans : state.sessions;
    collection.push(session);
    try {
      await saveState();
    } catch (error) {
      state.draft=oldDraft;
      collection.pop();
      $("#session-error").textContent = error.message || "The session could not be saved.";
      return;
    }
    selectedDate = date;
    const parsedDate = dateFromKey(date);
    visibleMonth = new Date(parsedDate.getFullYear(), parsedDate.getMonth(), 1);
    $("#session-modal").close();
    render();
    showView("overview");
    if (reward) showGemReward(reward);
    if (!planning) showWorkoutSummary(session,previousXP,reward);
  } finally {
    $("#session-submit").disabled=false;
  }
});

$("#checkin-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const weight = roundedMass($("#checkin-weight").value);
  if (!Number.isFinite(weight) || weight < 1 || weight > 500) {
    window.alert("Enter a body weight between 1 and 500 kg.");
    return;
  }
  const date=editorDate("#checkin-form");
  if(!canLogDay(date) || date>dayWindow().today) return window.alert("Weight check-ins must be today or earlier.");
  const checkin = { id:crypto.randomUUID(), date, weight };
  state.weighIns.push(checkin);
  try {
    await saveState();
  } catch (error) {
    state.weighIns.pop();
    console.error("Could not save the weight check-in.", error);
    window.alert(error.message || "The weight check-in could not be saved.");
    return;
  }
  render();
  finishDayEditor("#checkin-form");
});

function openMarker(name) {
  $("#max-exercise-search").value="";
  renderExerciseOptions($("#max-exercise"));
  $("#max-exercise").value=name || OPTIONAL_PRESETS.find(p=>!validStartingValue(state.profile,p))?.exercise || "Bench press";
  showView("level-up");
  $("#marker-back").hidden=false;
  $(name ? "#max-value" : "#max-exercise-search").focus();
}
$("#add-marker").addEventListener("click",()=>openMarker());
$("#marker-list").addEventListener("click",event=>{
  const name=event.target.closest("[data-pick-max]")?.dataset.pickMax;
  if (name) openMarker(name);
});
$("#max-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const exerciseName = $("#max-exercise").value;
  const preset = rankPresetForName(exerciseName);
  if (!preset) {
    $("#max-error").textContent = "Choose a rank-relevant exercise.";
    return;
  }
  const isBodyweight = preset.metric === "reps";
  const lift = PROFILE_MAX_LIFTS.find((item) => item.exercise === exerciseName || (item.legacyExercises || []).includes(exerciseName));
  const currentBest=getPrBest(preset.key);
  const first=preset.optional && currentBest===null;
  const value = isBodyweight ? Number($("#max-value").value) : roundedMass($("#max-value").value);
  if ($("#max-value").value === "" || !Number.isFinite(value) || value < (first && isBodyweight ? 0 : 1) || value > 1000 || (isBodyweight && !Number.isInteger(value))) {
    $("#max-error").textContent = isBodyweight
      ? "Choose a bodyweight exercise and enter a whole-number rep max between 1 and 1000."
      : "Choose a weighted exercise and enter a one-rep max between 1 and 1000 kg.";
    return;
  }
  if (currentBest!==null && value <= currentBest) {
    $("#max-error").textContent = `Not a new personal record. Your current best is ${currentBest.toFixed(preset.metric === "kg" ? 1 : 0)} ${preset.unit}.`;
    return;
  }
  const entry = {
    id:crypto.randomUUID(), exerciseName: preset.exercise,
    metric: preset.metric,
    ...(lift ? { liftKey: lift.key } : {}),
    value,
    date: editorDate("#max-form"),
    createdAt: new Date().toISOString()
  };
  if (!canLogDay(entry.date) || entry.date>dayWindow().today || state.restDays.includes(entry.date)) {
    $("#max-error").textContent="Record a PR on a training day, today or earlier.";
    return;
  }
  const submitButton = $("#max-form button[type=\"submit\"]");
  submitButton.disabled = true;
  const previousStarts=state.profile.maxStarts;
  if (first) state.profile.maxStarts={...previousStarts,[preset.exercise]:{value,date:entry.date,createdAt:entry.createdAt}};
  else state.maxEntries.push(entry);
  // A PR is one performed set. Optional starting values remain profile data.
  const workout={id:crypto.randomUUID(),date:entry.date,createdAt:entry.createdAt,maxId:entry.id,
    exercises:[{name:preset.exercise,weight:isBodyweight?0:value,reps:isBodyweight?value:1,isBodyweight}]};
  const reward=first ? 0 : workoutReward(workout,dayWindow().today);
  if(reward) prepareRewardAudio();
  if(!first) state.sessions.push(workout);
  try {
    await saveState();
  } catch (error) {
    if (first) state.profile.maxStarts=previousStarts;
    else { state.maxEntries.pop(); state.sessions.pop(); }
    console.error("Could not save the strength max.", error);
    $("#max-error").textContent = error.message || "The new max could not be saved.";
    return;
  } finally {
    submitButton.disabled = false;
  }
  $("#max-error").textContent = "";
  $("#max-value").value = "";
  render();
  finishDayEditor("#max-form");
  if(reward) showGemReward(reward);
});

renderExerciseOptions($("#exercise-name"));
renderExerciseOptions($("#max-exercise"));
updateExerciseLoadControls(true);
updateMaxFields();
// Pull on return to the dashboard. Never change a form under an active edit.
let checkingRemote=false;
async function refreshDashboard() {
  const id=activeAccountId, key=sessionKey, prior=vaultRecord;
  const idle=()=>isAuthenticated && id && key && id===activeAccountId && key===sessionKey &&
    prior===vaultRecord && !pendingFor(id) && !uploading && !writingVault && !managingData &&
    !draftTimer && document.querySelector?.("#overview-view.active") && !document.querySelector("dialog[open]");
  if (checkingRemote || !idle()) return;
  checkingRemote=true;
  try {
    const cloud=await cloudClient();
    if ((await getCurrentFirebaseUser(cloud))?.uid!==id || !idle()) return;
    const remote=await loadCloudVault(id);
    if (!idle() || remote.revision<=cloudRevision) return;
    const data=await decryptVaultWithKey(key,remote.vault);
    if (!idle()) return;
    if (!cacheSyncedAccount(accounts.find(a=>a.id===id),remote.vault,remote.revision)) return;
    vaultRecord=remote.vault;
    cloudRevision=remote.revision;
    syncProblem="";
    hydrateState(data);
    render();
  } catch(error) {
    if (idle() && ["history-locked","permission-denied","missing-account","unauthenticated"].includes(error.code)) {
      syncProblem="Cloud access changed. Sign in again before editing.";
      updateSyncStatus();
    }
  } finally { checkingRemote=false; }
}
function retryConnection() {
  if (!navigator.onLine) return;
  updateSyncStatus();
  scheduleSync();
  refreshDashboard();
}
window.addEventListener("online", retryConnection);
window.addEventListener("pageshow", retryConnection);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") retryConnection();
});
window.addEventListener("offline", updateSyncStatus);
updateSyncStatus();
$("#today-label").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }).toUpperCase();
configureInstallButton();
registerServiceWorker();
const firstVisit = !accounts.length && !migrationData && !localStorage.getItem(REMEMBERED_ACCOUNT_KEY) && navigator.onLine !== false;
const openingReset=typeof ascndResetLink==="string";
const returningFromReset=typeof ascndResetReturn!=="undefined" && ascndResetReturn;
if (returningFromReset) {
  // A return URL is navigation only. Firebase must still authenticate the user.
  showAuthModal("login");
  $("#auth-description").hidden=false;
  $("#auth-description").textContent="Log in with your email and new password. If your history is locked, use a device where you stayed signed in.";
  $("#auth-email").focus();
} else if (openingReset) {
  showAuthModal("login");
  openRecovery();
  checkResetLink(ascndResetLink,true);
  ascndResetLink=null;
} else if (firstVisit) welcomeScreen.showModal();
else showAuthModal("login");
const accessNotice = sessionStorage.getItem("ascnd-access-notice");
sessionStorage.removeItem("ascnd-access-notice");
if (accessNotice) $("#auth-error").textContent = accessNotice;
else if (!returningFromReset && !openingReset && !firstVisit) restoreRememberedLogin().catch((error) => {
  console.error("Could not initialize the ASCND cloud account.", error);
  if (!isAuthenticated && !$("#profile-modal").open && !$("#auth-submit").disabled) {
    render();
    $("#auth-error").textContent = firebaseErrorMessage(error);
  }
});
