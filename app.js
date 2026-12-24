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
  "Cable crossovers",
  "Skull crushers",
  "Barbell squats",
  "Deadlift"
];
const BODYWEIGHT_EXERCISES = [
  "Push-ups",
  "Incline push-ups",
  "Decline push-ups",
  "Archer push-ups",
  "Diamond push-ups",
  "One-arm push-ups",
  "Pull-ups",
  "Archer pull-ups",
  "Chin-ups",
  "Sit-ups",
  "Hanging leg raises",
  "Lying leg raises",
  "Flutter kicks",
  "Plank",
  "Dead hangs",
  "Dips",
  "Squats",
  "Bulgarian split squats",
  "Inverted rows"
];
const CARDIO_DISTANCE_EXERCISES = ["Running", "Sprinting"];
const CARDIO_DURATION_EXERCISES = [
  "Heavy bag work",
  "Heavy bag sprints",
  "Sparring",
  "General kickboxing",
  "General boxing"
];
const CARDIO_EXERCISES = [...CARDIO_DISTANCE_EXERCISES, ...CARDIO_DURATION_EXERCISES];
const EXERCISE_GROUPS = [
  { label: "WEIGHTED", exercises: WEIGHTED_EXERCISES },
  { label: "BODYWEIGHT", exercises: BODYWEIGHT_EXERCISES },
  { label: "CARDIO", exercises: CARDIO_EXERCISES }
];
const MAX_EXERCISE_GROUPS = EXERCISE_GROUPS.slice(0, 2);
const EXERCISES = EXERCISE_GROUPS.flatMap((group) => group.exercises);
const MAX_EXERCISES = MAX_EXERCISE_GROUPS.flatMap((group) => group.exercises);
const TIMED_EXERCISES = ["Flutter kicks", "Plank", "Dead hangs"];
const RECENT_EXERCISE_DAYS = 30;
const LEGACY_EXERCISE_NAMES = { "Leg raises": "Lying leg raises" };
const PROFILE_MAX_LIFTS = [
  { key: "benchPress", profileField: "benchPressMax", name: "Bench Press", exercise: "Bench press", legacyExercises: [] },
  { key: "bicepCurl", profileField: "bicepCurlMax", name: "Bicep Curl", exercise: "Bicep curls", legacyExercises: ["Dumbbell curls"] },
  { key: "squat", profileField: "squatMax", name: "Squat", exercise: "Barbell squats", legacyExercises: ["Squats"] }
];
const RANK_PRESETS = [
  { key: "pullups", name: "Pull-ups", exercise: "Pull-ups", metric: "reps", profileField: "pullups", unit: "reps", kind: "reps" },
  { key: "pushups", name: "Push-ups", exercise: "Push-ups", metric: "reps", profileField: "pushups", unit: "reps", kind: "reps" },
  { key: "dips", name: "Dips", exercise: "Dips", metric: "reps", profileField: "dips", unit: "reps", kind: "reps" },
  { key: "benchPress", name: "Bench Press", exercise: "Bench press", metric: "kg", profileField: "benchPressMax", unit: "kg", kind: "e1rm" },
  { key: "bicepCurl", name: "Bicep Curl", exercise: "Bicep curls", legacyExercises: ["Dumbbell curls"], metric: "kg", profileField: "bicepCurlMax", unit: "kg", kind: "e1rm" },
  { key: "squat", name: "Squat", exercise: "Barbell squats", legacyExercises: ["Squats"], metric: "kg", profileField: "squatMax", unit: "kg", kind: "e1rm" }
];
const RANK_EXERCISES = RANK_PRESETS.map((preset) => preset.exercise);
const RANK_EXERCISE_GROUPS = [
  { label: "BODYWEIGHT", exercises: RANK_PRESETS.filter((preset) => preset.metric === "reps").map((preset) => preset.exercise) },
  { label: "WEIGHTED", exercises: RANK_PRESETS.filter((preset) => preset.metric === "kg").map((preset) => preset.exercise) }
];
const RANK_RELEVANT_NAMES = new Set();
RANK_PRESETS.forEach((preset) => {
  RANK_RELEVANT_NAMES.add(preset.exercise);
  (preset.legacyExercises || []).forEach((name) => RANK_RELEVANT_NAMES.add(name));
});
const RANKS = [
  { id: "sleeper", name: "Novice", threshold: 0, symbol: "◌", kicker: "RANK 01 · THE BEGINNING", motto: "Every journey begins with a first step." },
  { id: "awakened", name: "Contender", threshold: 10, symbol: "✦", kicker: "RANK 02 · FIRST SPARK", motto: "You have entered the climb." },
  { id: "ascended", name: "Challenger", threshold: 25, symbol: "⚡", kicker: "RANK 03 · BREAK THE SKY", motto: "You are rising beyond the old limits." },
  { id: "transcended", name: "Expert", threshold: 45, symbol: "✧", kicker: "RANK 04 · BEYOND FORM", motto: "Discipline is becoming transformation." },
  { id: "supreme", name: "Master", threshold: 70, symbol: "✹", kicker: "RANK 05 · FORCE OF NATURE", motto: "Your strength changes the atmosphere." },
  { id: "sacred", name: "Grandmaster", threshold: 100, symbol: "❖", kicker: "RANK 06 · THE UNTOUCHED", motto: "Mastery, earned one impossible rep at a time." },
  { id: "divine", name: "Champion", threshold: 140, symbol: "☼", kicker: "RANK 07 · ASCENDANT", motto: "You have become the standard." },
  { id: "legend", name: "Legend", threshold: 180, symbol: "★", kicker: "RANK 08 · LEGENDARY", motto: "Your work inspires the next generation." },
  { id: "mythic", name: "Mythic", threshold: 230, symbol: "✷", kicker: "RANK 09 · MYTH MADE REAL", motto: "You have pushed beyond the extraordinary." },
  { id: "overlord", name: "Overlord", threshold: 300, symbol: "♛", kicker: "RANK 10 · THE PINNACLE", motto: "You stand above every limit." }
];
const ACTIVITY_LEVELS = [
  { id: "sedentary", label: "Sedentary", description: "Little or no exercise. Desk job or mostly sitting." },
  { id: "lightly", label: "Lightly active", description: "Light exercise 1-3 days per week." },
  { id: "moderate", label: "Moderately active", description: "Moderate exercise 3-5 days per week." },
  { id: "very", label: "Very active", description: "Hard exercise 6-7 days per week." },
  { id: "extreme", label: "Extremely active", description: "Very intense physical activity or physically demanding work." }
];
const ACTIVITY_MULTIPLIERS = { sedentary: 1.2, lightly: 1.375, moderate: 1.55, very: 1.725, extreme: 1.9 };
const WEIGHT_GOALS = [
  { id: "maintain", label: "Maintain weight", description: "Keep your current weight and build strength." },
  { id: "gain", label: "Gain weight", description: "Gradually increase your weight and muscle mass." },
  { id: "lose", label: "Lose weight", description: "Slowly reduce your weight while preserving muscle." }
];
const GAIN_SURPLUSES = { slow: 200, moderate: 300, fast: 500 };
const CALORIE_TARGETS = { maintain: null, gain: null, lose: null };
const FOOD_CATEGORIES = [
  { id: "breakfast", label: "Breakfast" },
  { id: "protein", label: "Meat and protein" },
  { id: "starch", label: "Carbohydrates and starches" },
  { id: "vegetables", label: "Vegetables" },
  { id: "fruit", label: "Fruit" },
  { id: "other", label: "Other" }
];
const SA_FOOD_DATABASE = [
  { id: "egg", name: "Egg", category: "breakfast", per100g: { calories: 155, protein: 12.6, carbs: 0.7, fat: 10.6 }, unit: "g", servingSizes: [ { id: "one", label: "1 egg", grams: 50 }, { id: "two", label: "2 eggs", grams: 100 }, { id: "three", label: "3 eggs", grams: 150 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "white-bread", name: "White bread", category: "breakfast", per100g: { calories: 265, protein: 9, carbs: 49, fat: 3.2 }, unit: "g", servingSizes: [ { id: "one", label: "1 slice", grams: 30 }, { id: "two", label: "2 slices", grams: 60 }, { id: "roll", label: "1 roll", grams: 50 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "brown-bread", name: "Brown bread", category: "breakfast", per100g: { calories: 247, protein: 9, carbs: 45, fat: 4.2 }, unit: "g", servingSizes: [ { id: "one", label: "1 slice", grams: 30 }, { id: "two", label: "2 slices", grams: 60 }, { id: "roll", label: "1 roll", grams: 50 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "oats", name: "Oats", category: "breakfast", per100g: { calories: 389, protein: 16.9, carbs: 66.3, fat: 6.9 }, unit: "g", servingSizes: [ { id: "half", label: "Half a cup", grams: 40 }, { id: "cup", label: "1 cup", grams: 80 }, { id: "bowl", label: "1 bowl", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "cornflakes", name: "Cornflakes", category: "breakfast", per100g: { calories: 378, protein: 7, carbs: 84, fat: 1 }, unit: "g", servingSizes: [ { id: "one", label: "1 bowl", grams: 40 }, { id: "two", label: "2 bowls", grams: 80 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "weetbix", name: "Weet-Bix", category: "breakfast", per100g: { calories: 350, protein: 11, carbs: 74, fat: 2 }, unit: "g", servingSizes: [ { id: "one", label: "1 biscuit", grams: 30 }, { id: "two", label: "2 biscuits", grams: 60 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "peanut-butter", name: "Peanut butter", category: "breakfast", per100g: { calories: 598, protein: 22, carbs: 22, fat: 50 }, unit: "g", servingSizes: [ { id: "teaspoon", label: "1 teaspoon", grams: 10 }, { id: "tbsp", label: "1 tablespoon", grams: 20 }, { id: "two-tbsp", label: "2 tablespoons", grams: 40 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "butter", name: "Butter", category: "breakfast", per100g: { calories: 717, protein: 0.8, carbs: 0.1, fat: 81 }, unit: "g", servingSizes: [ { id: "teaspoon", label: "1 teaspoon", grams: 5 }, { id: "tbsp", label: "1 tablespoon", grams: 15 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "cheese", name: "Cheese", category: "breakfast", per100g: { calories: 402, protein: 25, carbs: 1.3, fat: 33 }, unit: "g", servingSizes: [ { id: "one", label: "1 slice", grams: 25 }, { id: "two", label: "2 slices", grams: 50 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "milk", name: "Milk", category: "breakfast", per100g: { calories: 42, protein: 3.4, carbs: 5, fat: 1 }, unit: "ml", servingSizes: [ { id: "glass", label: "1 glass (250 ml)", ml: 250 }, { id: "half", label: "Half a glass (125 ml)", ml: 125 }, { id: "cup", label: "1 cup (250 ml)", ml: 250 }, { id: "litre", label: "1 litre", ml: 1000 }, { id: "custom", label: "Custom (ml)", ml: 0 } ] },
  { id: "yoghurt", name: "Yoghurt", category: "breakfast", per100g: { calories: 59, protein: 3.5, carbs: 5, fat: 2.5 }, unit: "g", servingSizes: [ { id: "small", label: "1 small pot", grams: 150 }, { id: "large", label: "1 large pot", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "banana", name: "Banana", category: "fruit", per100g: { calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3 }, unit: "g", servingSizes: [ { id: "one", label: "1 banana", grams: 120 }, { id: "two", label: "2 bananas", grams: 240 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "apple", name: "Apple", category: "fruit", per100g: { calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2 }, unit: "g", servingSizes: [ { id: "one", label: "1 apple", grams: 180 }, { id: "half", label: "Half an apple", grams: 90 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "chicken-breast", name: "Chicken breast", category: "protein", per100g: { calories: 165, protein: 31, carbs: 0, fat: 3.6 }, unit: "g", servingSizes: [ { id: "100", label: "100 g", grams: 100 }, { id: "150", label: "150 g", grams: 150 }, { id: "200", label: "200 g", grams: 200 }, { id: "serving", label: "1 serving", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "chicken-thighs", name: "Chicken thighs", category: "protein", per100g: { calories: 209, protein: 26, carbs: 0, fat: 10.9 }, unit: "g", servingSizes: [ { id: "100", label: "100 g", grams: 100 }, { id: "150", label: "150 g", grams: 150 }, { id: "200", label: "200 g", grams: 200 }, { id: "serving", label: "1 serving", grams: 250 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "beef-mince", name: "Beef mince", category: "protein", per100g: { calories: 250, protein: 26, carbs: 0, fat: 15 }, unit: "g", servingSizes: [ { id: "100", label: "100 g", grams: 100 }, { id: "150", label: "150 g", grams: 150 }, { id: "200", label: "200 g", grams: 200 }, { id: "serving", label: "1 serving", grams: 250 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "beef-steak", name: "Beef steak", category: "protein", per100g: { calories: 271, protein: 26, carbs: 0, fat: 19 }, unit: "g", servingSizes: [ { id: "100", label: "100 g", grams: 100 }, { id: "150", label: "150 g", grams: 150 }, { id: "200", label: "200 g", grams: 200 }, { id: "serving", label: "1 serving", grams: 250 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "bacon", name: "Bacon", category: "protein", per100g: { calories: 541, protein: 37, carbs: 1.4, fat: 42 }, unit: "g", servingSizes: [ { id: "one", label: "1 strip", grams: 25 }, { id: "two", label: "2 strips", grams: 50 }, { id: "three", label: "3 strips", grams: 75 }, { id: "tbsp", label: "1 tablespoon", grams: 20 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "boerewors", name: "Boerewors", category: "protein", per100g: { calories: 315, protein: 14, carbs: 2, fat: 28 }, unit: "g", servingSizes: [ { id: "one", label: "1 link", grams: 50 }, { id: "two", label: "2 links", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "sausage", name: "Sausage", category: "protein", per100g: { calories: 301, protein: 12, carbs: 2, fat: 26 }, unit: "g", servingSizes: [ { id: "one", label: "1 sausage", grams: 50 }, { id: "two", label: "2 sausages", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "pork-chops", name: "Pork chops", category: "protein", per100g: { calories: 231, protein: 26, carbs: 0, fat: 14 }, unit: "g", servingSizes: [ { id: "100", label: "100 g", grams: 100 }, { id: "150", label: "150 g", grams: 150 }, { id: "200", label: "200 g", grams: 200 }, { id: "serving", label: "1 serving", grams: 250 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "tuna", name: "Tuna", category: "protein", per100g: { calories: 132, protein: 28, carbs: 0, fat: 1 }, unit: "g", servingSizes: [ { id: "can", label: "1 can (drained)", grams: 120 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "pilchards", name: "Pilchards", category: "protein", per100g: { calories: 200, protein: 24, carbs: 0, fat: 12 }, unit: "g", servingSizes: [ { id: "can", label: "1 can", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "sardines", name: "Sardines", category: "protein", per100g: { calories: 208, protein: 25, carbs: 0, fat: 11.5 }, unit: "g", servingSizes: [ { id: "can", label: "1 can", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "canned-beans", name: "Canned beans", category: "protein", per100g: { calories: 127, protein: 6, carbs: 22, fat: 0.5 }, unit: "g", servingSizes: [ { id: "half", label: "Half a can", grams: 125 }, { id: "full", label: "1 full can", grams: 250 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "white-rice", name: "White rice", category: "starch", per100g: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 }, unit: "g", servingSizes: [ { id: "half", label: "Half a cup cooked", grams: 75 }, { id: "cup", label: "1 cup cooked", grams: 150 }, { id: "serving", label: "1 serving", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "brown-rice", name: "Brown rice", category: "starch", per100g: { calories: 123, protein: 2.6, carbs: 25.6, fat: 0.9 }, unit: "g", servingSizes: [ { id: "half", label: "Half a cup cooked", grams: 75 }, { id: "cup", label: "1 cup cooked", grams: 150 }, { id: "serving", label: "1 serving", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "potatoes", name: "Potatoes", category: "starch", per100g: { calories: 77, protein: 2, carbs: 17, fat: 0.1 }, unit: "g", servingSizes: [ { id: "one", label: "1 medium potato", grams: 150 }, { id: "two", label: "2 potatoes", grams: 300 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "sweet-potatoes", name: "Sweet potatoes", category: "starch", per100g: { calories: 86, protein: 1.6, carbs: 20, fat: 0.1 }, unit: "g", servingSizes: [ { id: "one", label: "1 medium", grams: 150 }, { id: "two", label: "2 medium", grams: 300 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "pasta", name: "Pasta", category: "starch", per100g: { calories: 158, protein: 5.8, carbs: 31, fat: 0.9 }, unit: "g", servingSizes: [ { id: "half", label: "Half a cup cooked", grams: 75 }, { id: "cup", label: "1 cup cooked", grams: 150 }, { id: "serving", label: "1 serving", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "pap", name: "Pap", category: "starch", per100g: { calories: 92, protein: 2, carbs: 20, fat: 0.5 }, unit: "g", servingSizes: [ { id: "one", label: "1 serving", grams: 200 }, { id: "two", label: "2 servings", grams: 400 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "maize-meal", name: "Maize meal", category: "starch", per100g: { calories: 361, protein: 7, carbs: 77, fat: 1 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 120 }, { id: "two-cups", label: "2 cups", grams: 240 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "bread-rolls", name: "Bread rolls", category: "starch", per100g: { calories: 270, protein: 9, carbs: 49, fat: 4 }, unit: "g", servingSizes: [ { id: "one", label: "1 roll", grams: 50 }, { id: "two", label: "2 rolls", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "toast", name: "Toast", category: "starch", per100g: { calories: 289, protein: 10, carbs: 51, fat: 3 }, unit: "g", servingSizes: [ { id: "one", label: "1 slice", grams: 30 }, { id: "two", label: "2 slices", grams: 60 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "sweetcorn", name: "Sweetcorn", category: "starch", per100g: { calories: 96, protein: 3.4, carbs: 21, fat: 1.2 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 100 }, { id: "two-cups", label: "2 cups", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "tomatoes", name: "Tomatoes", category: "vegetables", per100g: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2 }, unit: "g", servingSizes: [ { id: "one", label: "1 medium", grams: 120 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "carrots", name: "Carrots", category: "vegetables", per100g: { calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2 }, unit: "g", servingSizes: [ { id: "one", label: "1 medium", grams: 80 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "spinach", name: "Spinach", category: "vegetables", per100g: { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 30 }, { id: "bowl", label: "1 bowl", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "cabbage", name: "Cabbage", category: "vegetables", per100g: { calories: 25, protein: 1.3, carbs: 5.8, fat: 0.1 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 100 }, { id: "bowl", label: "1 bowl", grams: 150 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "lettuce", name: "Lettuce", category: "vegetables", per100g: { calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 50 }, { id: "bowl", label: "1 bowl", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "onions", name: "Onions", category: "vegetables", per100g: { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1 }, unit: "g", servingSizes: [ { id: "one", label: "1 medium", grams: 100 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "broccoli", name: "Broccoli", category: "vegetables", per100g: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 100 }, { id: "bowl", label: "1 bowl", grams: 150 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "peas", name: "Peas", category: "vegetables", per100g: { calories: 81, protein: 5.4, carbs: 14, fat: 0.4 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 100 }, { id: "bowl", label: "1 bowl", grams: 150 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "oranges", name: "Oranges", category: "fruit", per100g: { calories: 47, protein: 0.9, carbs: 11.8, fat: 0.1 }, unit: "g", servingSizes: [ { id: "one", label: "1 orange", grams: 140 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "grapes", name: "Grapes", category: "fruit", per100g: { calories: 69, protein: 0.7, carbs: 18, fat: 0.2 }, unit: "g", servingSizes: [ { id: "cup", label: "1 cup", grams: 100 }, { id: "bowl", label: "1 bowl", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "avocados", name: "Avocados", category: "fruit", per100g: { calories: 160, protein: 2, carbs: 9, fat: 14.7 }, unit: "g", servingSizes: [ { id: "one", label: "1 half", grams: 100 }, { id: "whole", label: "1 whole", grams: 200 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "cooking-oil", name: "Cooking oil", category: "other", per100g: { calories: 884, protein: 0, carbs: 0, fat: 100 }, unit: "ml", servingSizes: [ { id: "tsp", label: "1 teaspoon", ml: 5 }, { id: "tbsp", label: "1 tablespoon", ml: 15 }, { id: "custom", label: "Custom (ml)", ml: 0 } ] },
  { id: "olive-oil", name: "Olive oil", category: "other", per100g: { calories: 884, protein: 0, carbs: 0, fat: 100 }, unit: "ml", servingSizes: [ { id: "tsp", label: "1 teaspoon", ml: 5 }, { id: "tbsp", label: "1 tablespoon", ml: 15 }, { id: "custom", label: "Custom (ml)", ml: 0 } ] },
  { id: "mayonnaise", name: "Mayonnaise", category: "other", per100g: { calories: 680, protein: 1, carbs: 0.6, fat: 74 }, unit: "g", servingSizes: [ { id: "tsp", label: "1 teaspoon", grams: 5 }, { id: "tbsp", label: "1 tablespoon", grams: 15 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "sugar", name: "Sugar", category: "other", per100g: { calories: 387, protein: 0, carbs: 100, fat: 0 }, unit: "g", servingSizes: [ { id: "tsp", label: "1 teaspoon", grams: 4 }, { id: "tbsp", label: "1 tablespoon", grams: 12 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "honey", name: "Honey", category: "other", per100g: { calories: 304, protein: 0.3, carbs: 82, fat: 0 }, unit: "g", servingSizes: [ { id: "tsp", label: "1 teaspoon", grams: 21 }, { id: "tbsp", label: "1 tablespoon", grams: 30 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "nuts", name: "Nuts", category: "other", per100g: { calories: 567, protein: 20, carbs: 16, fat: 49 }, unit: "g", servingSizes: [ { id: "handful", label: "1 handful", grams: 30 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "protein-powder", name: "Protein powder", category: "other", per100g: { calories: 388, protein: 78, carbs: 6, fat: 5 }, unit: "g", servingSizes: [ { id: "scoop", label: "1 scoop", grams: 30 }, { id: "two-scoops", label: "2 scoops", grams: 60 }, { id: "custom", label: "Custom (g)", grams: 0 } ] },
  { id: "coffee", name: "Coffee", category: "other", per100g: { calories: 2, protein: 0.3, carbs: 0, fat: 0 }, unit: "ml", servingSizes: [ { id: "cup", label: "1 cup", ml: 240 }, { id: "mug", label: "1 mug", ml: 300 }, { id: "custom", label: "Custom (ml)", ml: 0 } ] },
  { id: "tea", name: "Tea", category: "other", per100g: { calories: 1, protein: 0, carbs: 0.3, fat: 0 }, unit: "ml", servingSizes: [ { id: "cup", label: "1 cup", ml: 240 }, { id: "mug", label: "1 mug", ml: 300 }, { id: "custom", label: "Custom (ml)", ml: 0 } ] }
];
function nutritionFoodOptions(query = "") {
  const normalized = query.trim().toLocaleLowerCase();
  return [...SA_FOOD_DATABASE, ...(state.customFoods || [])].filter((food) => food.name.toLocaleLowerCase().includes(normalized));
}
function nutritionServingsForFood(food, portionId) {
  if (portionId === "custom") return null;
  const size = (food.servingSizes || []).find((size) => size.id === portionId);
  return size || (food.servingSizes || [])[0] || null;
}
function nutritionBaseAmount(food, serving) {
  if (food.unit === "ml") return serving?.ml || 0;
  return serving?.grams || 0;
}
function nutritionAmountForFood(food, portionId, quantity, customAmount) {
  if (portionId === "custom") {
    const base = Number(customAmount) || 0;
    if (!base) return { amount: 0, serving: null };
    return { amount: base * (Math.max(1, Math.floor(Number(quantity) || 1))), serving: { id: "custom", label: `${base}${food.unit === "ml" ? "ml" : "g"}`, grams: food.unit === "ml" ? 0 : base, ml: food.unit === "ml" ? base : 0 } };
  }
  const serving = nutritionServingsForFood(food, portionId);
  if (!serving) return { amount: 0, serving: null };
  const base = nutritionBaseAmount(food, serving);
  if (!base) return { amount: 0, serving };
  return { amount: base * (Math.max(1, Math.floor(Number(quantity) || 1))), serving };
}
function nutritionValuesForFood(food, amount) {
  const per100 = food.per100g;
  const factor = amount / 100;
  return {
    calories: Math.round(per100.calories * factor),
    protein: Math.round(per100.protein * factor * 10) / 10,
    carbs: Math.round(per100.carbs * factor * 10) / 10,
    fat: Math.round(per100.fat * factor * 10) / 10
  };
}
function buildNutritionEntry(food, portionId, quantity, date, meal, customAmount) {
  const { amount, serving } = nutritionAmountForFood(food, portionId, quantity, customAmount);
  const values = nutritionValuesForFood(food, amount);
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date,
    meal,
    foodId: food.id,
    foodName: food.name,
    portionId,
    quantity: Math.max(1, Math.floor(Number(quantity) || 1)),
    amount,
    servingLabel: serving?.label || `${amount}${food.unit === "ml" ? "ml" : "g"}`,
    category: food.category,
    calories: values.calories,
    protein: values.protein,
    carbs: values.carbs,
    fat: values.fat,
    createdAt: new Date().toISOString()
  };
}
function nutritionTotals(entries) {
  return entries.reduce((totals, entry) => {
    totals.calories += Number(entry.calories) || 0;
    totals.protein += Number(entry.protein) || 0;
    totals.carbs += Number(entry.carbs) || 0;
    totals.fat += Number(entry.fat) || 0;
    return totals;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
}
function nutritionPercentOf(value, target) {
  if (!target || !Number.isFinite(target) || target <= 0) return 0;
  return Math.min(100, Math.max(0, (Number(value) / target) * 100));
}
function formatNutritionNumber(value, decimals = 1) {
  const number = Number(value) || 0;
  return number.toFixed(decimals);
}
function formatNutritionInteger(value) {
  const number = Math.round(Number(value) || 0);
  return number.toLocaleString(undefined);
}
function calculateNutritionTargets(profile) {
  if (!profile) return null;
  const age = Number(profile.age) || 0;
  if (age < 18) {
    return { under18: true, age };
  }
  const height = Number(profile.height) || 0;
  const weight = Number(profile.weight) || 0;
  const gender = profile.gender === "Female" ? "female" : "male";
  const activity = profile.activityLevel || "sedentary";
  const multiplier = ACTIVITY_MULTIPLIERS[activity] || 1.2;
  const bmr = gender === "male"
    ? (10 * weight) + (6.25 * height) - (5 * age) + 5
    : (10 * weight) + (6.25 * height) - (5 * age) - 161;
  const tdee = bmr * multiplier;
  const goal = profile.weightGoal || "maintain";
  let surplus = 0;
  if (goal === "gain") surplus = Number(profile.calorieSurplus) || 0;
  if (goal === "lose") surplus = -Number(profile.calorieDeficit) || 0;
  const estimatedTarget = Math.round(tdee + surplus);
  const calorieTarget = profile.calorieTarget ? Number(profile.calorieTarget) : estimatedTarget;
  const proteinGrams = Math.round(weight * 1.8);
  const fatPercent = 0.25;
  const fatCalories = calorieTarget * fatPercent;
  const fatGrams = Math.round(fatCalories / 9);
  const proteinCalories = proteinGrams * 4;
  const carbsGrams = Math.max(0, Math.round((calorieTarget - proteinCalories - fatCalories) / 4));
  return {
    age,
    height,
    weight,
    gender,
    activity,
    multiplier,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    goal,
    surplus,
    calorieTarget: Math.max(100, calorieTarget),
    proteinGrams,
    proteinCalories,
    fatGrams,
    fatCalories,
    carbsGrams,
    carbsCalories: carbsGrams * 4,
    totalCalories: proteinCalories + fatCalories + carbsGrams * 4
  };
}
const EMPTY_NUTRITION_TOTALS = { calories: 0, protein: 0, carbs: 0, fat: 0 };
const AVATARS = [
  { id: "dragon", name: "Dragon", symbol: "🐉" },
  { id: "phoenix", name: "Phoenix", symbol: "🔥" },
  { id: "griffin", name: "Griffin", symbol: "🦅" },
  { id: "cerberus", name: "Cerberus", symbol: "🐺" },
  { id: "valkyrie", name: "Valkyrie", symbol: "⚔️" },
  { id: "titan", name: "Titan", symbol: "⚡" },
  { id: "kitsune", name: "Kitsune", symbol: "🦊" },
  { id: "minotaur", name: "Minotaur", symbol: "🐂" }
];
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
  "Cable crossovers": "↔",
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
  ? new URL("./firebase-client.js", appScriptUrl).href
  : new URL("./firebase-client.js", document.baseURI).href;
const cloudClientPromise = import(firebaseClientUrl).catch((error) => {
  if (location.protocol === "file:") {
    throw new Error("RISE must be opened over HTTPS or localhost. Your browser blocks Firebase modules when the app is opened directly from a file.");
  }
  throw error;
});
let selectedDate = localDate(new Date());
let visibleMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let draftExercises = [];
let sessionMode = "log";
let editingTemplateId = null;
let selectedAvatar = getAvatar(state.profile?.avatar).id;
let selectedProgressionExercise = null;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function emptyState() {
  return { profile: null, sessions: [], weighIns: [], nutritionEntries: [], maxEntries: [], prHistory: [], savedSessions: [], restDays: [], goals: [], customFoods: [], savedMeals: [] };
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
    console.error("Could not read RISE data from this browser.", error);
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
    throw new Error("Secure password storage is unavailable. Open RISE in a modern browser over HTTPS or localhost.");
  }
}

async function deriveVaultKey(password, salt) {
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
    false,
    ["encrypt", "decrypt"]
  );
}

async function saveState() {
  if (!sessionKey || !vaultRecord || !vaultRecord.salt || !activeAccountId) {
    throw new Error("Unlock your RISE account before saving changes.");
  }
  const account = accounts.find((item) => item.id === activeAccountId);
  if (!account) throw new Error("The active RISE account could not be found.");
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await window.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    sessionKey,
    new TextEncoder().encode(JSON.stringify(state))
  );
  const nextVault = {
    vaultVersion: VAULT_VERSION,
    salt: vaultRecord.salt,
    iv: encodeBytes(iv),
    ciphertext: encodeBytes(new Uint8Array(ciphertext))
  };
  vaultRecord = nextVault;
  account.vault = nextVault;
  account.label = state.profile?.name || "Athlete";
  persistAccounts();
  try {
    if (!navigator.onLine) throw new Error("Offline");
    cloudRevision = await saveCloudVault(activeAccountId, nextVault, cloudRevision);
    localStorage.removeItem(PENDING_SYNC_KEY);
  } catch (error) {
    if (!navigator.onLine || error?.message === "Offline" || ["unavailable", "network-request-failed"].includes(error?.code)) {
      localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify({ accountId: activeAccountId, vault: nextVault }));
      updateSyncStatus();
      return false;
    }
    throw error;
  }
  updateSyncStatus();
  return true;
}

async function syncPendingVault() {
  if (!activeAccountId || !isAuthenticated) return;
  let pending;
  try {
    pending = JSON.parse(localStorage.getItem(PENDING_SYNC_KEY) || "null");
  } catch (error) {
    localStorage.removeItem(PENDING_SYNC_KEY);
    return;
  }
  if (!pending?.vault || pending.accountId !== activeAccountId) return;
  try {
    const latest = await loadCloudVault(activeAccountId);
    cloudRevision = await saveCloudVault(activeAccountId, pending.vault, latest.revision);
    vaultRecord = pending.vault;
    const account = accounts.find((item) => item.id === activeAccountId);
    if (account) account.vault = pending.vault;
    persistAccounts();
    localStorage.removeItem(PENDING_SYNC_KEY);
  } catch (error) {
    console.error("Could not sync the pending RISE changes.", error);
  }
  updateSyncStatus();
}

async function saveCloudVault(userId, vault, expectedRevision) {
  const cloud = await cloudClientPromise;
  const reference = cloud.doc(cloud.db, "users", userId);
  let nextRevision = expectedRevision;
  await cloud.runTransaction(cloud.db, async (transaction) => {
    const snapshot = await transaction.get(reference);
    const currentRevision = snapshot.exists() ? Number(snapshot.data().revision) : 0;
    if (currentRevision !== expectedRevision) {
      throw new Error("This account changed on another device. Sign out and log in again before saving; this change was not synced.");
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

async function loadCloudVault(userId) {
  const cloud = await cloudClientPromise;
  const snapshot = await cloud.getDoc(cloud.doc(cloud.db, "users", userId));
  if (!snapshot.exists()) throw new Error("No RISE data was found for this account.");
  const data = snapshot.data();
  if (!data.vault || !Number.isInteger(Number(data.revision))) {
    throw new Error("The saved RISE account data is incomplete.");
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
  const messages = {
    "auth/email-already-in-use": "That email already has a RISE account. Log in instead.",
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/network-request-failed": "Could not connect to Firebase. Check your internet connection and try again.",
    "auth/too-many-requests": "Too many attempts. Wait a little while, then try again.",
    "auth/unauthorized-domain": "This website is not authorized in Firebase Authentication. Add cobus620.github.io to the authorized domains.",
    "auth/weak-password": "Choose a stronger password with at least 8 characters.",
    "permission-denied": "Firebase denied access to the account data. Check the Firestore security rules and authorized domain.",
    "unavailable": "The cloud database is temporarily unavailable. Check your connection and try again."
  };
  return messages[error?.code] || error?.message || "The cloud account request failed. Try again.";
}

function persistAccounts() {
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify({ accounts }));
  if (!migrationData) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } else {
    const obsoleteKey = migrationKey === STORAGE_KEY ? LEGACY_STORAGE_KEY : STORAGE_KEY;
    localStorage.removeItem(obsoleteKey);
  }
}

async function createVault(password, userId) {
  requireSecureCrypto();
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  sessionKey = await deriveVaultKey(password, salt);
  const encodedSalt = encodeBytes(salt);
  vaultRecord = { vaultVersion: VAULT_VERSION, salt: encodedSalt };
  activeAccountId = userId;
  cloudRevision = 0;
  accounts.push({ id: activeAccountId, label: state.profile.name, vault: vaultRecord });
  try {
    await saveState();
  } catch (error) {
    accounts = accounts.filter((account) => account.id !== userId);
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
  const plaintext = await window.crypto.subtle.decrypt(
    { name: "AES-GCM", iv: decodeBytes(accountVault.iv) },
    key,
    decodeBytes(accountVault.ciphertext)
  );
  const account = JSON.parse(new TextDecoder().decode(plaintext));
  if (!account.profile) throw new Error("The encrypted account has no profile.");
  return account;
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
  const accountId = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
  const cloud = await cloudClientPromise;
  const user = await getCurrentFirebaseUser(cloud);
  if (!accountId) {
    if (user) await cloud.signOut(cloud.auth);
    render();
    return;
  }
  try {
    if (!user || user.uid !== accountId) throw new Error("The remembered cloud account is no longer signed in.");
    const key = await loadRememberedKey(accountId);
    if (!key) throw new Error("The remembered encryption key is unavailable.");
    const saved = await loadCloudVault(accountId);
    const decryptedAccount = await decryptVaultWithKey(key, saved.vault);
    cloudRevision = saved.revision;
    activeAccountId = user.uid;
    vaultRecord = saved.vault;
    sessionKey = key;
    const cachedAccount = accounts.find((item) => item.id === accountId);
    if (cachedAccount) {
      cachedAccount.vault = saved.vault;
      cachedAccount.label = decryptedAccount.profile.name;
    } else {
      accounts.push({ id: accountId, label: decryptedAccount.profile.name, vault: saved.vault });
    }
    persistAccounts();
    hydrateState(decryptedAccount);
    isAuthenticated = true;
    render();
  } catch (error) {
    console.error("Could not restore the remembered RISE login.", error);
    try {
      await forgetRememberedLogin(accountId);
    } catch (cleanupError) {
      console.error("Could not remove the invalid remembered login.", cleanupError);
    }
    try {
      if (user) await cloud.signOut(cloud.auth);
    } catch (signOutError) {
      console.error("Could not sign out the invalid remembered Firebase user.", signOutError);
    }
    render();
    $("#auth-error").textContent = "The saved login could not be restored. Log in with your email and password.";
  }
}

function showInstallInstructions() {
  const userAgent = navigator.userAgent;
  const isAppleMobile = /iPhone|iPad|iPod/i.test(userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  $("#install-instructions-copy").textContent = isAppleMobile
    ? "In Safari, tap Share, then choose Add to Home Screen."
    : /Android/i.test(userAgent)
      ? "Open your browser menu and choose Install app or Add to Home screen."
      : "Use the install icon in your browser's address bar, or open the browser menu and choose Install RISE.";
  if (!$("#install-modal").open) $("#install-modal").showModal();
}

function configureInstallButton() {
  const button = $("#install-app");
  let installPrompt = null;
  const isStandalone = window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;
  let wasInstalled = false;
  try {
    wasInstalled = localStorage.getItem(INSTALLED_APP_KEY) === "true";
  } catch (error) {
    console.error("Could not read the RISE installation state.", error);
  }
  button.hidden = isStandalone || wasInstalled;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    localStorage.removeItem(INSTALLED_APP_KEY);
    button.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    localStorage.setItem(INSTALLED_APP_KEY, "true");
    button.hidden = true;
  });
  button.addEventListener("click", async () => {
    if (!installPrompt) {
      showInstallInstructions();
      return;
    }
    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") {
        localStorage.setItem(INSTALLED_APP_KEY, "true");
        button.hidden = true;
      }
    } catch (error) {
      console.error("Could not start the RISE installation prompt.", error);
      showInstallInstructions();
    }
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("Could not register the RISE offline app shell.", error);
  });
}

function hydrateState(account) {
  state.profile = account.profile || null;
  state.sessions = Array.isArray(account.sessions) ? account.sessions : [];
  state.weighIns = Array.isArray(account.weighIns) ? account.weighIns : [];
  state.nutritionEntries = Array.isArray(account.nutritionEntries) ? account.nutritionEntries : [];
  state.maxEntries = Array.isArray(account.maxEntries) ? account.maxEntries : [];
  state.prHistory = Array.isArray(account.prHistory) ? account.prHistory : [];
  state.savedSessions = Array.isArray(account.savedSessions) ? account.savedSessions : [];
  state.restDays = Array.isArray(account.restDays) ? account.restDays : [];
  state.goals = Array.isArray(account.goals) ? account.goals : [];
  state.customFoods = Array.isArray(account.customFoods) ? account.customFoods : [];
  state.savedMeals = Array.isArray(account.savedMeals) ? account.savedMeals : [];
}

function updateSyncStatus() {
  const status = $("#sync-status");
  if (!status) return;
  const pending = Boolean(localStorage.getItem(PENDING_SYNC_KEY));
  status.hidden = navigator.onLine && !pending;
  status.className = `sync-status ${pending ? "sync-pending" : "sync-online"}`;
  status.textContent = pending ? "Offline changes waiting to sync" : navigator.onLine ? "Synced" : "Offline";
}

function showAuthModal(mode) {
  authMode = mode;
  const migrating = mode === "migrate";
  $("#auth-form").reset();
  $("#auth-email").required = true;
  $("#auth-title").textContent = migrating ? "Secure your account." : "Welcome back.";
  $("#auth-description").textContent = migrating
    ? "Add an email and password to encrypt and sync your existing RISE data."
    : "Use the same email and password on your computer and phone.";
  $("#auth-submit-label").textContent = migrating ? "Secure and continue" : "Log in";
  $("#auth-confirm-field").hidden = !migrating;
  $("#auth-password-confirm").required = migrating;
  $("#auth-password").disabled = false;
  $("#auth-password").required = true;
  $("#auth-submit").disabled = false;
  $("#auth-create-account").hidden = migrating;
  $("#auth-migrate-account").hidden = migrating || !migrationData;
  $("#remember-login-field").hidden = false;
  $("#auth-note").textContent = "RISE encrypts your training data before syncing. If you forget your password, the encrypted data cannot be recovered.";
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
  return Number(weight) * (1 + Number(reps) / 30);
}

function maxEntryExercise(entry) {
  if (entry.exerciseName) return entry.exerciseName;
  return PROFILE_MAX_LIFTS.find((lift) => lift.key === entry.liftKey)?.exercise || "";
}

function maxEntryMetric(entry) {
  return entry.metric || "kg";
}

function prTimestamp(entry) {
  if (entry.createdAt) return new Date(entry.createdAt).getTime();
  if (entry.date) return dateFromKey(entry.date).getTime();
  return 0;
}

function rankPresetForName(name) {
  if (!name) return null;
  for (const preset of RANK_PRESETS) {
    if (preset.exercise === name) return preset;
    if ((preset.legacyExercises || []).includes(name)) return preset;
  }
  return null;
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
    const reps = Number(set.reps) || 0;
    return reps > 0 ? reps : null;
  }
  const weight = Number(set.weight) || 0;
  const reps = Number(set.reps) || 0;
  if (weight <= 0 || reps <= 0) return null;
  return oneRepMax(weight, reps);
}

function prMetricForMaxEntry(entry, preset) {
  const exerciseName = entry.exerciseName || "";
  if (exerciseName !== preset.exercise && !(preset.legacyExercises || []).includes(exerciseName)) return null;
  const metric = maxEntryMetric(entry);
  const value = Number(entry.value);
  if (!Number.isFinite(value) || value <= 0) return null;
  if (preset.metric === "reps") return metric === "reps" ? value : null;
  return metric === "kg" ? value : null;
}

function collectPrCandidates() {
  const out = [];
  for (const session of state.sessions) {
    const byExercise = new Map();
    for (const exercise of session.exercises) {
      const preset = rankPresetForName(exercise.name);
      if (!preset) continue;
      const metric = prMetricForSet(exercise, preset);
      if (metric === null) continue;
      const existing = byExercise.get(preset.key);
      if (!existing || metric > existing.metric) byExercise.set(preset.key, { exercise, metric, date: session.date, createdAt: session.createdAt });
    }
    for (const [key, candidate] of byExercise) {
      const preset = RANK_PRESETS.find((item) => item.key === key);
      out.push({
        exercise: key,
        exerciseName: preset ? preset.name : key,
        metric: candidate.metric,
        value: candidate.metric,
        weight: preset.metric === "kg" ? candidate.metric : 0,
        reps: preset.metric === "reps" ? candidate.metric : 0,
        date: candidate.date,
        createdAt: candidate.createdAt,
        source: "workout"
      });
    }
  }
  for (const entry of state.maxEntries) {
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
      reps: preset.metric === "reps" ? metric : 0,
      date: entry.date || localDate(new Date()),
      createdAt: entry.createdAt || entry.date || "",
      source: "max"
    });
  }
  return out;
}

function buildPrHistory() {
  if (!state.profile) return [];
  const byKey = new Map();
  const created = state.profile.createdAt || localDate(new Date());
  for (const preset of RANK_PRESETS) {
    const baseline = Number(state.profile[preset.profileField]);
    if (!Number.isFinite(baseline) || baseline <= 0) continue;
    byKey.set(preset.key, [{
      id: `baseline-${preset.key}`,
      exercise: preset.key,
      exerciseName: preset.name,
      metric: preset.metric,
      value: baseline,
      weight: preset.metric === "kg" ? baseline : 0,
      reps: preset.metric === "reps" ? baseline : 0,
      date: created,
      createdAt: `${created}T12:00:00.000`,
      source: "profile",
      baseline: true
    }]);
  }
  const candidates = collectPrCandidates().sort((a, b) => prTimestamp(a) - prTimestamp(b) || (a.date || "").localeCompare(b.date || "") || (a.source || "").localeCompare(b.source || ""));
  for (const candidate of candidates) {
    const list = byKey.get(candidate.exercise);
    if (!list) continue;
    const baselineTime = new Date(list[0].createdAt || list[0].date).getTime();
    if (prTimestamp(candidate) < baselineTime) continue;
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

function strengthMarkers() {
  if (!state.profile) return [];
  const history = syncPrHistory();
  const markers = [];
  for (const preset of RANK_PRESETS) {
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
      baselineSource: "profile",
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
  const markers = strengthMarkers();
  const gains = markers.map(markerGain).filter((value) => value !== null);
  const score = gains.length ? gains.reduce((sum, gain) => sum + gain, 0) / gains.length : 0;
  let rankIndex = 0;
  RANKS.forEach((rank, index) => {
    if (score >= rank.threshold) rankIndex = index;
  });
  const current = RANKS[rankIndex];
  const next = RANKS[rankIndex + 1] || null;
  const progressToNext = next
    ? Math.max(0, Math.min(100, ((score - current.threshold) / (next.threshold - current.threshold)) * 100))
    : 100;
  return { markers, score, rankIndex, current, next, progressToNext };
}

function currentWeight() {
  const checkins = [...state.weighIns].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  return checkins.length ? Number(checkins[checkins.length - 1].weight) : Number(state.profile?.weight);
}

function render() {
  if (!isAuthenticated) {
    $("#profile-modal").close();
    showAuthModal("login");
    return;
  }
  $("#auth-modal").close();
  if (!state.profile) {
    selectedAvatar = "dragon";
    renderAvatarPicker();
    $("#profile-modal").showModal();
    $(".close-modal").hidden = true;
    return;
  }
  $("#profile-modal").close();
  renderProfileBits();
  renderOverview();
  renderCalendar();
  renderProgress();
  renderProfile();
  renderLevelUp();
  renderNutrition();
  renderGoals();
}

function setPasswordSetupVisible(visible) {
  const fields = $("#password-setup-fields");
  fields.hidden = !visible;
  fields.querySelectorAll("input").forEach((input) => {
    input.required = visible;
    if (!visible) input.value = "";
  });
}

function renderProfileBits() {
  const name = state.profile.name || "Athlete";
  const progress = getProgress();
  document.documentElement.dataset.rank = progress.current.id;
  $("#welcome-title").textContent = `Show up, ${name.split(/\s+/)[0]}.`;
  $("#sidebar-name").textContent = name;
  $("#sidebar-avatar").textContent = getAvatar(state.profile.avatar).symbol;
  $("#sidebar-rank").textContent = progress.current.name;
  $("#today-label").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }).toUpperCase();
}

function getAvatar(id) {
  const resolvedId = LEGACY_AVATARS[id] || id;
  return AVATARS.find((avatar) => avatar.id === resolvedId) || AVATARS[0];
}

function renderAvatarPicker() {
  const picker = $("#avatar-picker");
  if (!picker) return;
  picker.innerHTML = AVATARS.map((avatar) => `<button class="avatar-option" type="button" data-avatar="${avatar.id}" aria-pressed="${selectedAvatar === avatar.id}" aria-label="${avatar.name} avatar"><span class="avatar-glyph" aria-hidden="true">${avatar.symbol}</span><span class="avatar-name">${avatar.name}</span></button>`).join("");
  picker.querySelectorAll("[data-avatar]").forEach((button) => button.addEventListener("click", () => {
    selectedAvatar = button.dataset.avatar;
    renderAvatarPicker();
  }));
}

function renderOverview() {
  const progress = getProgress();
  const sessions = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || "").localeCompare(a.createdAt || ""));
  const now = new Date();
  const thisMonth = sessions.filter((session) => {
    const date = dateFromKey(session.date);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }).length;
  const weight = currentWeight();
  const weightDelta = weight - Number(state.profile.weight);
  $("#stat-rank").textContent = progress.current.name;
  $("#rank-mini-fill").style.width = `${progress.progressToNext}%`;
  $("#rank-next-label").textContent = progress.next
    ? `${Math.max(0, Math.ceil(progress.next.threshold - progress.score))}% to ${progress.next.name}`
    : "Top rank reached";
  $("#stat-sessions").textContent = String(sessions.length);
  $("#sessions-this-month").textContent = `${thisMonth} this month`;
  $("#stat-weight").textContent = Number.isFinite(weight) ? weight.toFixed(weight % 1 ? 1 : 0) : "—";
  $("#weight-change").textContent = `${weightDelta > 0 ? "+" : ""}${weightDelta.toFixed(1)} kg from start`;
  $("#weight-change").classList.toggle("accent-text", weightDelta >= 0);
  $("#streak-value").textContent = String(calculateStreak());
  renderGoalBanner();
  renderCalendar();
  renderSelectedDay();
  renderRecent(sessions.slice(0, 3));
}

function calculateStreak() {
  const workoutDays = new Set(state.sessions.map((session) => session.date));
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

function nutritionTargetStatus(date) {
  const profile = state.profile;
  const targets = calculateNutritionTargets(profile);
  if (!targets) return { complete: false, pct: 0, missing: ["No profile"] };
  if (targets.under18) return { complete: false, pct: 0, missing: ["Under 18"], under18: true };
  const totals = nutritionTotals(state.nutritionEntries.filter((entry) => entry.date === date));
  const calorieOk = totals.calories >= targets.calorieTarget * 0.9 && totals.calories <= targets.calorieTarget * 1.1;
  const proteinOk = totals.protein >= targets.proteinGrams;
  const carbsOk = totals.carbs >= targets.carbsGrams * 0.8 && totals.carbs <= targets.carbsGrams * 1.2;
  const fatOk = totals.fat >= targets.fatGrams * 0.8 && totals.fat <= targets.fatGrams * 1.2;
  const missing = [];
  if (!calorieOk) missing.push("Calories");
  if (!proteinOk) missing.push("Protein");
  if (!carbsOk) missing.push("Carbs");
  if (!fatOk) missing.push("Fat");
  return {
    complete: missing.length === 0,
    pct: Math.min(100, Math.round((totals.calories / targets.calorieTarget) * 100)),
    missing
  };
}
function nutritionDayMark(date) {
  const { complete, pct, missing } = nutritionTargetStatus(date);
  if (complete) return "nutritious-complete";
  if (missing.length && missing[0] !== "No profile") return "nutrition-partial";
  return "";
}
function renderCalendarMonth(container, monthHeaderId) {
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  if (monthHeaderId) $(`#${monthHeaderId}`).textContent = visibleMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);
  const workoutDays = new Set(state.sessions.map((session) => session.date));
  const restDays = new Set(state.restDays || []);
  const today = localDate(new Date());
  container.innerHTML = "";
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = localDate(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.id = `calendar-day-${key.replace(/-/g, "")}`;
    if (date.getMonth() !== month) button.classList.add("outside");
    if (key === today) button.classList.add("today");
    if (key === selectedDate) button.classList.add("selected");
    if (workoutDays.has(key)) button.classList.add("has-session");
    const nutritionClass = nutritionDayMark(key);
    if (nutritionClass) button.classList.add(nutritionClass);
    if (restDays.has(key)) button.classList.add("has-rest");
    button.textContent = String(date.getDate());
    const nutrition = nutritionTargetStatus(key);
    const labels = [
      workoutDays.has(key) ? "training logged" : "",
      nutrition.complete ? "nutrition target met" : nutrition.missing.length && nutrition.missing[0] !== "No profile" ? "nutrition in progress" : "",
      restDays.has(key) ? "rest day" : ""
    ].filter(Boolean);
    button.setAttribute("aria-label", `${formatDate(key)}${labels.length ? `, ${labels.join(", ")}` : ""}`);
    button.setAttribute("aria-pressed", String(key === selectedDate));
    button.addEventListener("click", () => {
      selectedDate = key;
      if (date.getMonth() !== visibleMonth.getMonth() || date.getFullYear() !== visibleMonth.getFullYear()) {
        visibleMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      }
      renderCalendar();
      renderSelectedDay();
      renderNutrition();
    });
    container.appendChild(button);
  }
  const count = state.sessions.filter((session) => {
    const date = dateFromKey(session.date);
    return date.getMonth() === month && date.getFullYear() === year;
  }).length;
  const calendarCount = $(`#calendar-count${monthHeaderId ? "-nutrition" : ""}`);
  if (calendarCount) calendarCount.textContent = `${count} ${count === 1 ? "session" : "sessions"}`;
}
function renderCalendar() {
  renderCalendarMonth($("#calendar-days"), "calendar-month");
  const nutritionCalendar = $("#nutrition-calendar-days");
  if (nutritionCalendar) {
    renderCalendarMonth(nutritionCalendar, "calendar-month-nutrition");
    $("#prev-month-nutrition").onclick = () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
      renderCalendar();
    };
    $("#next-month-nutrition").onclick = () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
      renderCalendar();
    };
    const uniqueDates = new Set(state.nutritionEntries.map((entry) => entry.date));
    const nutritionCount = [...uniqueDates].filter((date) => nutritionTargetStatus(date).complete).length;
    const legend = $("#calendar-legend");
    if (legend) legend.innerHTML = `<span><span class="calendar-workout-key" aria-hidden="true"></span> Logged activity</span><span><b>${nutritionCount}</b> ${nutritionCount === 1 ? "day" : "days"} meeting nutrition targets</span>`;
    const legend2 = $("#calendar-legend-nutrition");
    if (legend2) legend2.innerHTML = `<span><b>${nutritionCount}</b> ${nutritionCount === 1 ? "day" : "days"} meeting nutrition targets</span>`;
  }
}

function nutritionEntryLabel(entry) {
  const mealLabel = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snacks: "Snacks" }[entry.meal] || "Food";
  return `${mealLabel} · ${escapeHtml(entry.foodName || "Food")}`;
}
function renderSelectedDay() {
  const sessions = getSessionsOn(selectedDate);
  const weighIns = state.weighIns.filter((checkin) => checkin.date === selectedDate);
  const nutritionEntries = state.nutritionEntries.filter((entry) => entry.date === selectedDate);
  const isRestDay = (state.restDays || []).includes(selectedDate);
  const isToday = selectedDate === localDate(new Date());
  $("#selected-date-title").textContent = isToday ? "Today" : formatDate(selectedDate, { weekday: "long", month: "short", day: "numeric" });
  $("#selected-date-badge").textContent = formatDate(selectedDate, { month: "short", day: "numeric" }).toUpperCase();
  const restButton = $("#toggle-rest-day");
  if (restButton) {
    const today = dateFromKey(localDate(new Date()));
    const selected = dateFromKey(selectedDate);
    const maxRestDate = new Date(today);
    maxRestDate.setDate(maxRestDate.getDate() + 3);
    const canPlan = selected > today && selected <= maxRestDate;
    restButton.disabled = !canPlan;
    restButton.classList.toggle("is-rest", isRestDay);
    $("#toggle-rest-label").textContent = isRestDay ? "Remove rest day" : "Plan rest day";
    restButton.title = canPlan ? "" : "Rest days can only be planned from tomorrow up to 3 days ahead";
  }
  const content = $("#selected-day-content");
  if (!sessions.length && !weighIns.length && !nutritionEntries.length && !isRestDay) {
    content.innerHTML = `<div class="day-empty"><span class="empty-calendar-icon">＋</span><strong>No activity logged</strong><p>A little movement today can become a big win tomorrow.</p></div>`;
    return;
  }
  const weightMarkup = weighIns.map((checkin) => `<article class="day-session"><div class="day-session-head"><strong>Weight check-in</strong><span>${Number(checkin.weight).toFixed(Number(checkin.weight) % 1 ? 1 : 0)} kg</span></div></article>`).join("");
  const restMarkup = isRestDay
    ? `<article class="day-session rest-day-detail"><div class="day-session-head"><strong>Rest day planned</strong><span>Recovery</span></div></article>`
    : "";
  const sessionMarkup = sessions.map((session) => {
    const summary = `${session.exercises.length} ${session.exercises.length === 1 ? "set" : "sets"}`;
    return `<article class="day-session"><div class="day-session-head"><strong>Training session</strong><span>${summary}</span></div>${session.exercises.map((exercise) => `<div class="day-exercise"><span>${escapeHtml(exercise.name)}</span><span>${escapeHtml(formatExerciseResult(exercise))}</span></div>`).join("")}</article>`;
  }).join("");
  const nutritionTotalsForDay = nutritionTotals(nutritionEntries);
  const targets = calculateNutritionTargets(state.profile);
  const nutritionHeadline = targets && !targets.under18
    ? `<article class="day-session"><div class="day-session-head"><strong>Nutrition</strong><span>${nutritionEntries.length} ${nutritionEntries.length === 1 ? "entry" : "entries"}</span></div><div class="day-nutrition-summary"><span>Calories</span><strong>${nutritionTotalsForDay.calories} / ${targets.calorieTarget} kcal</strong></div><div class="day-nutrition-summary"><span>Protein</span><strong>${nutritionTotalsForDay.protein} / ${targets.proteinGrams} g</strong></div><div class="day-nutrition-summary"><span>Carbs</span><strong>${nutritionTotalsForDay.carbs} / ${targets.carbsGrams} g</strong></div><div class="day-nutrition-summary"><span>Fat</span><strong>${nutritionTotalsForDay.fat} / ${targets.fatGrams} g</strong></div></article>`
    : `<article class="day-session"><div class="day-session-head"><strong>Nutrition</strong><span>${nutritionEntries.length} ${nutritionEntries.length === 1 ? "entry" : "entries"}</span></div>${targets && targets.under18 ? `<div class="day-nutrition-summary"><span>Calorie targets</span><strong>Under 18</strong><small>Consult a healthcare professional before setting targets.</small></div>` : ""}</article>`;
  const nutritionMarkup = nutritionEntries.map((entry) => `<div class="day-exercise nutrition-day-entry"><span>${escapeHtml(nutritionEntryLabel(entry))}</span><span>${escapeHtml(entry.servingLabel)} × ${entry.quantity} · ${entry.calories} kcal</span></div>`).join("");
  const nutritionSection = nutritionMarkup
    ? `<article class="day-session"><div class="day-session-head"><strong>Foods logged</strong><span>${nutritionEntries.length}</span></div>${nutritionMarkup}</article>`
    : "";
  content.innerHTML = `${restMarkup}${weightMarkup}${sessionMarkup}${nutritionHeadline}${nutritionSection}`;
}

let selectedFoodId = null;
let selectedPortionId = null;

function renderNutritionWheel() {
  const totals = nutritionTotals(state.nutritionEntries.filter((entry) => entry.date === selectedDate));
  const targets = calculateNutritionTargets(state.profile);
  const wheel = $("#nutrition-wheel");
  if (!wheel) return;
  if (!targets) {
    wheel.innerHTML = `<div class="wheel-segment"><div class="wheel-center"><strong>—</strong><span>kcal</span></div></div><div class="wheel-segment"><div class="wheel-center"><strong>—</strong><span>g</span></div></div><div class="wheel-segment"><div class="wheel-center"><strong>—</strong><span>g</span></div></div><div class="wheel-segment"><div class="wheel-center"><strong>—</strong><span>g</span></div></div>`;
    return;
  }
  if (targets.under18) {
    wheel.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:#8d9187;font-size:10px">Calorie targets are estimates for under-18 users — consult a healthcare professional before setting targets.</div>`;
    return;
  }
  const nutrients = [
    { id: "calories", label: "Calories", unit: "kcal", consumed: totals.calories, target: targets?.calorieTarget || 0, color: "var(--lime)" },
    { id: "protein", label: "Protein", unit: "g", consumed: Math.round(totals.protein), target: targets?.proteinGrams || 0, color: "var(--orange)" },
    { id: "carbs", label: "Carbohydrates", unit: "g", consumed: Math.round(totals.carbs), target: targets?.carbsGrams || 0, color: "#7fb7ff" },
    { id: "fat", label: "Fat", unit: "g", consumed: Math.round(totals.fat), target: targets?.fatGrams || 0, color: "#e4a36a" }
  ];
  if (!wheel) return;
  wheel.innerHTML = nutrients.map((nutrient) => {
    const pct = nutritionPercentOf(nutrient.consumed, nutrient.target);
    const remaining = Math.max(0, nutrient.target - nutrient.consumed);
    return `<div class="wheel-segment" data-nutrient="${nutrient.id}" style="--segment-color:${nutrient.color}">
      <div class="wheel-ring" style="--pct:${pct}%">
        <div class="wheel-center"><strong>${formatNutritionInteger(nutrient.consumed)}</strong><span>${nutrient.unit}</span></div>
      </div>
      <div class="wheel-copy"><strong>${nutrient.label}</strong><span>${formatNutritionInteger(nutrient.consumed)} / ${formatNutritionInteger(nutrient.target)} ${nutrient.unit}</span><small>${pct.toFixed(0)}% complete</small><small>${formatNutritionInteger(remaining)} ${nutrient.unit} left</small></div>
    </div>`;
  }).join("");
  wheel.querySelectorAll(".wheel-segment").forEach((segment) => segment.addEventListener("click", () => {
    const nutrientId = segment.dataset.nutrient;
    const nutrient = nutrients.find((item) => item.id === nutrientId);
    const detail = $("#nutrient-detail");
    if (!detail) return;
    detail.hidden = false;
    detail.innerHTML = `<strong>${nutrient.label} target</strong><span>${formatNutritionInteger(nutrient.consumed)} / ${formatNutritionInteger(nutrient.target)} ${nutrient.unit} · ${nutritionPercentOf(nutrient.consumed, nutrient.target).toFixed(0)}% complete</span><em>${formatNutritionInteger(Math.max(0, nutrient.target - nutrient.consumed))} ${nutrient.unit} remaining to target.</em>`;
  }));
}

function renderNutrition() {
  const dateInput = $("#nutrition-date");
  if (!dateInput) return;
  dateInput.value = selectedDate;
  const isToday = selectedDate === localDate(new Date());
  $("#nutrition-date-title").textContent = isToday ? "Today" : formatDate(selectedDate, { weekday: "long", month: "short", day: "numeric" });
  renderNutritionWheel();
  const totals = nutritionTotals(state.nutritionEntries.filter((entry) => entry.date === selectedDate));
  const targets = calculateNutritionTargets(state.profile);
  const summary = $("#nutrition-summary");
  if (summary) {
    if (!targets) {
      summary.innerHTML = `<div class="nutrition-summary-stat"><span>Calories</span><strong>—</strong><small>Set your profile to see targets</small></div>`;
    } else if (targets.under18) {
      summary.innerHTML = `<div class="nutrition-summary-stat" style="grid-column:1/-1"><span>Age note</span><strong>Under 18</strong><small>Calorie targets are estimates — consult a professional.</small></div>`;
    } else {
      summary.innerHTML = `
        <div class="nutrition-summary-stat"><span>Calories</span><strong>${totals.calories} / ${targets.calorieTarget}</strong><small>kcal · ${nutritionPercentOf(totals.calories, targets.calorieTarget).toFixed(0)}%</small></div>
        <div class="nutrition-summary-stat"><span>Protein</span><strong>${totals.protein} / ${targets.proteinGrams}</strong><small>g · ${nutritionPercentOf(totals.protein, targets.proteinGrams).toFixed(0)}%</small></div>
        <div class="nutrition-summary-stat"><span>Carbohydrates</span><strong>${totals.carbs} / ${targets.carbsGrams}</strong><small>g · ${nutritionPercentOf(totals.carbs, targets.carbsGrams).toFixed(0)}%</small></div>
        <div class="nutrition-summary-stat"><span>Fat</span><strong>${totals.fat} / ${targets.fatGrams}</strong><small>g · ${nutritionPercentOf(totals.fat, targets.fatGrams).toFixed(0)}%</small></div>
      `;
    }
  }
  const entries = state.nutritionEntries.filter((entry) => entry.date === selectedDate);
  $("#nutrition-list").innerHTML = entries.length
    ? entries.map((entry) => {
      const icon = entry.category === "fruit" ? "🍎" : entry.category === "vegetables" ? "🥦" : entry.category === "protein" ? "🍗" : "🍽️";
      return `<div class="nutrition-entry"><span class="nutrition-entry-icon">${icon}</span><span class="nutrition-entry-copy"><strong>${escapeHtml(entry.foodName)}</strong><small>${escapeHtml(entry.servingLabel)} × ${entry.quantity} · ${escapeHtml(entry.meal || "snacks")}</small></span><span class="nutrition-entry-value">${entry.calories} kcal</span><button class="nutrition-undo" type="button" data-undo-nutrition="${escapeHtml(entry.id)}" aria-label="Remove ${escapeHtml(entry.foodName)}">Remove</button></div>`;
    }).join("")
    : `<div class="nutrition-empty">No foods logged for this day yet. Search for a food and add it below.</div>`;
  renderMealSections(entries);
  renderFoodLogging();
  renderSavedMeals();
  renderCalendar();
}

function renderMealSections(entries) {
  const sections = $("#nutrition-meal-sections");
  if (!sections) return;
  const meals = [
    { id: "breakfast", label: "Breakfast", icon: "🌅" },
    { id: "lunch", label: "Lunch", icon: "☀️" },
    { id: "dinner", label: "Dinner", icon: "🌙" },
    { id: "snacks", label: "Snacks", icon: "🍎" }
  ];
  sections.innerHTML = meals.map((meal) => {
    const mealEntries = entries.filter((entry) => (entry.meal || "snacks") === meal.id);
    if (!mealEntries.length) return "";
    return `<div class="meal-section"><div class="meal-section-head"><span>${meal.icon} ${meal.label}</span><strong>${mealEntries.length}</strong></div>${mealEntries.map((entry) => `<div class="meal-entry"><span>${escapeHtml(entry.foodName)}</span><small>${escapeHtml(entry.servingLabel)} × ${entry.quantity}</small><strong>${entry.calories} kcal</strong></div>`).join("")}</div>`;
  }).join("") || `<div class="meal-section-empty">Nothing logged in this meal yet.</div>`;
}

function renderFoodLogging() {
  const query = ($("#food-search")?.value || "").trim();
  const results = nutritionFoodOptions(query).slice(0, 30);
  const resultsContainer = $("#food-results");
  if (!resultsContainer) return;
  resultsContainer.innerHTML = results.length
    ? results.map((food) => `<button class="food-result" type="button" data-food-id="${escapeHtml(food.id)}"><span class="food-result-name">${escapeHtml(food.name)}</span><span class="food-result-cat">${escapeHtml((FOOD_CATEGORIES.find((c) => c.id === food.category) || {}).label || food.category)}</span></button>`).join("")
    : `<div class="food-empty">No foods found. Try a different search or add a custom food.</div>`;
  resultsContainer.querySelectorAll("[data-food-id]").forEach((button) => button.addEventListener("click", () => {
    selectedFoodId = button.dataset.foodId;
    renderFoodLogging();
    renderFoodPortionPicker();
  }));
  renderFoodPortionPicker();
}

function renderFoodPortionPicker() {
  const picker = $("#food-portion-picker");
  if (!picker) return;
  const food = SA_FOOD_DATABASE.find((item) => item.id === selectedFoodId) || (state.customFoods || []).find((item) => item.id === selectedFoodId);
  if (!food) {
    picker.innerHTML = "";
    $("#food-amount-preview").innerHTML = "";
    return;
  }
  const portions = food.servingSizes || [];
  picker.innerHTML = portions.map((portion) => `<button type="button" class="portion-chip${portion.id === selectedPortionId ? " active" : ""}" data-portion-id="${escapeHtml(portion.id)}">${escapeHtml(portion.label)}</button>`).join("");
  picker.querySelectorAll("[data-portion-id]").forEach((button) => button.addEventListener("click", () => {
    selectedPortionId = button.dataset.portionId;
    renderFoodPortionPicker();
    updateFoodPreview();
  }));
  updateFoodPreview();
}

function updateFoodPreview() {
  const preview = $("#food-amount-preview");
  if (!preview) return;
  const food = SA_FOOD_DATABASE.find((item) => item.id === selectedFoodId) || (state.customFoods || []).find((item) => item.id === selectedFoodId);
  if (!food) { preview.innerHTML = ""; return; }
  const quantity = Math.max(1, Math.floor(Number($("#food-quantity")?.value) || 1));
  const { amount, serving } = nutritionAmountForFood(food, selectedPortionId, quantity);
  const values = nutritionValuesForFood(food, amount);
  preview.innerHTML = `<strong>${values.calories} kcal</strong><span>Protein ${values.protein} g · Carbs ${values.carbs} g · Fat ${values.fat} g</span><small>${amount}${food.unit === "ml" ? "ml" : "g"} · ${quantity} × ${escapeHtml(serving?.label || "custom")}</small>`;
}

function addSelectedFood() {
  const food = SA_FOOD_DATABASE.find((item) => item.id === selectedFoodId) || (state.customFoods || []).find((item) => item.id === selectedFoodId);
  if (!food) { $("#food-error").textContent = "Choose a food first."; return; }
  const quantity = Math.max(1, Math.floor(Number($("#food-quantity")?.value) || 1));
  const portionId = selectedPortionId || (food.servingSizes || [])[0]?.id || "custom";
  if (portionId === "custom" && !$("#food-custom-amount")?.value) { $("#food-error").textContent = "Enter a custom amount."; return; }
  if (portionId === "custom") {
    const customAmount = Number($("#food-custom-amount").value);
    if (!Number.isFinite(customAmount) || customAmount <= 0) { $("#food-error").textContent = "Enter a valid custom amount."; return; }
  }
  const entry = buildNutritionEntry(food, portionId, quantity, selectedDate, $("#food-meal")?.value || "snacks", portionId === "custom" ? Number($("#food-custom-amount")?.value) : null);
  if (!entry.amount) { $("#food-error").textContent = "Enter a valid portion amount."; return; }
  state.nutritionEntries.push(entry);
  $("#food-error").textContent = "";
  $("#food-quantity").value = "1";
  renderNutrition();
}

function renderSavedMeals() {
  const container = $("#saved-meals-list");
  if (!container) return;
  const allFoods = [...SA_FOOD_DATABASE, ...(state.customFoods || [])];
  container.innerHTML = (state.savedMeals || []).length
    ? state.savedMeals.map((meal) => {
      const foods = meal.foods.map((foodId) => allFoods.find((food) => food.id === foodId)).filter(Boolean);
      const totals = nutritionTotals(foods.map((food) => buildNutritionEntry(food, "one", 1, selectedDate, "snacks")));
      return `<div class="saved-meal-card"><div class="saved-meal-copy"><strong>${escapeHtml(meal.name)}</strong><small>${foods.length} ${foods.length === 1 ? "food" : "foods"} · ${totals.calories} kcal</small></div><div class="saved-meal-actions"><button class="button button-secondary" type="button" data-use-meal="${escapeHtml(meal.id)}">Use</button><button class="remove-exercise" type="button" data-delete-meal="${escapeHtml(meal.id)}" aria-label="Delete ${escapeHtml(meal.name)}">×</button></div></div>`;
    }).join("")
    : `<div class="nutrition-empty">No saved meals yet. Add foods to a meal and save it here.</div>`;
  container.querySelectorAll("[data-use-meal]").forEach((button) => button.addEventListener("click", () => {
    const meal = (state.savedMeals || []).find((item) => item.id === button.dataset.useMeal);
    if (!meal) return;
    const allFoods = [...SA_FOOD_DATABASE, ...(state.customFoods || [])];
    meal.foods.forEach((foodId) => {
      const food = allFoods.find((item) => item.id === foodId);
      if (food) state.nutritionEntries.push(buildNutritionEntry(food, "one", 1, selectedDate, "snacks"));
    });
    renderNutrition();
  }));
  container.querySelectorAll("[data-delete-meal]").forEach((button) => button.addEventListener("click", () => {
    state.savedMeals = (state.savedMeals || []).filter((meal) => meal.id !== button.dataset.deleteMeal);
    renderNutrition();
  }));
}

function renderRecent(sessions) {
  const list = $("#recent-list");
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

function renderProgress() {
  const progress = getProgress();
  const score = Math.round(progress.score);
  const rank = progress.current;
  document.documentElement.dataset.rank = rank.id;
  $("#rank-panel").dataset.rank = rank.id;
  $("#rank-panel").dataset.symbol = rank.symbol;
  $("#progress-rank-symbol").textContent = rank.symbol;
  $("#stat-rank-icon").textContent = rank.symbol;
  $("#progress-rank-kicker").textContent = rank.kicker;
  $("#progress-rank").textContent = progress.current.name;
  $("#progress-summary").textContent = rank.motto;
  $("#progress-score").textContent = `${score}%`;
  $("#progress-fill").style.width = `${progress.progressToNext}%`;
  $("#progress-current-label").textContent = progress.current.name;
  $("#progress-next-label").textContent = progress.next
    ? `${progress.next.name} at ${progress.next.threshold}%`
    : "Highest level";
  $("#rank-ladder").innerHTML = RANKS.map((rank, index) => {
    const active = index <= progress.rankIndex;
    const current = index === progress.rankIndex;
    return `<div class="ladder-level${active ? " active" : ""}${current ? " current" : ""}" data-rank="${rank.id}"${current ? ' aria-current="true"' : ""}><strong><span class="ladder-sigil" aria-hidden="true">${rank.symbol}</span>${rank.name}</strong><span>${rank.threshold}% ${current ? "· YOU" : "gain"}</span></div>`;
  }).join("");
  $("#strength-markers").innerHTML = progress.markers.map((marker) => {
    const gain = markerGain(marker);
    const current = marker.current === null || marker.current === undefined
      ? "—"
      : marker.kind === "e1rm" ? `${marker.current.toFixed(1)}` : String(marker.current);
    const base = marker.kind === "e1rm" ? `${marker.baseline.toFixed(1)} kg` : `${marker.baseline} reps`;
    const prs = marker.prs || [];
    const latest = prs[prs.length - 1] || null;
    const note = prs.length
      ? `Baseline: ${base} · ${prs.length} new PR${prs.length > 1 ? "s" : ""} · latest ${latest ? formatDate(latest.date) : ""}`
      : `Baseline: ${base} · no new PRs`;
    const badge = prs.length ? `+${Math.round(gain)}% · ${prs.length} PR${prs.length > 1 ? "s" : ""}` : "BASELINE";
    return `<div class="marker-card"><div class="marker-title"><span>${escapeHtml(marker.name)}</span><span>${badge}</span></div><div class="marker-values"><strong>${current}</strong><span>${escapeHtml(marker.unit)}</span></div><div class="marker-note">${note}</div></div>`;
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
  if (graph) graph.innerHTML = "";
  const presets = RANK_PRESETS.filter((preset) => state.prHistory.some((entry) => entry.exercise === preset.key && entry.baseline));
  if (!presets.length) {
    exercises.innerHTML = "";
    summary.innerHTML = "";
    container.innerHTML = `<div class="progression-empty"><span>▱</span><strong>No strength progression yet</strong><p>Set your starting maxes in your profile or record a Level Up PR to begin charting progress.</p></div>`;
    return;
  }
  if (!selectedProgressionExercise || !presets.some((preset) => preset.key === selectedProgressionExercise)) selectedProgressionExercise = presets[0].key;
  exercises.innerHTML = presets.map((preset) => `<button type="button" class="progression-pill${preset.key === selectedProgressionExercise ? " active" : ""}" data-progression-exercise="${preset.key}">${escapeHtml(preset.name)}</button>`).join("");
  exercises.querySelectorAll("[data-progression-exercise]").forEach((button) => button.addEventListener("click", () => {
    selectedProgressionExercise = button.dataset.progressionExercise;
    renderStrengthProgression();
  }));
  const preset = RANK_PRESETS.find((p) => p.key === selectedProgressionExercise);
  const entries = state.prHistory.filter((entry) => entry.exercise === preset.key).sort((a, b) => prTimestamp(a) - prTimestamp(b) || (a.baseline ? -1 : 0) - (b.baseline ? -1 : 0) || (a.date || "").localeCompare(b.date || ""));
  const baseline = entries.find((entry) => entry.baseline);
  const prs = entries.filter((entry) => !entry.baseline);
  const current = prs.length ? Math.max(...prs.map((entry) => entry.value)) : baseline.value;
  const delta = current - baseline.value;
  const pct = baseline.value > 0 ? (delta / baseline.value) * 100 : 0;
  summary.innerHTML = `<div class="progression-summary-row"><span>BASELINE</span><strong>${baseline.value.toFixed(preset.metric === "kg" ? 1 : 0)}</span><span>${preset.unit}</span></div><div class="progression-summary-row"><span>CURRENT BEST</span><strong>${current.toFixed(preset.metric === "kg" ? 1 : 0)}</span><span>${preset.unit}</span></div><div class="progression-summary-row progression-summary-gain"><span>IMPROVEMENT</span><strong>${delta >= 0 ? "+" : ""}${delta.toFixed(preset.metric === "kg" ? 1 : 0)}</span><span>${preset.unit}${baseline.value > 0 ? ` · ${pct >= 0 ? "+" : ""}${pct.toFixed(0)}%` : ""}</span></div>`;
  container.innerHTML = entries.map((entry) => {
    const detail = preset.metric === "kg" ? `${entry.weight.toFixed(entry.weight % 1 ? 1 : 0)} kg × ${entry.reps} reps ≈ ${entry.value.toFixed(1)} kg e1RM` : `${entry.reps} reps`;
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
  const width = Math.max(wrap.clientWidth || 700, 300);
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
  const right = 20;
  const top = 30;
  const bottom = 56;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const n = entries.length;
  const points = entries.map((entry, i) => ({
    x: n === 1 ? left + plotW / 2 : left + (i / (n - 1)) * plotW,
    y: bottom - ((entry.value - min) / fullRange) * plotH,
    entry
  }));
  const baselineY = bottom - ((baseline.value - min) / fullRange) * plotH;
  const baselineLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
  baselineLine.setAttribute("d", `M ${left} ${baselineY} L ${left + plotW} ${baselineY}`);
  baselineLine.setAttribute("stroke", "#777d73");
  baselineLine.setAttribute("stroke-width", "1");
  baselineLine.setAttribute("stroke-dasharray", "4,3");
  svg.appendChild(baselineLine);
  const baselineLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
  baselineLabel.setAttribute("x", left + 6);
  baselineLabel.setAttribute("y", baselineY - 6);
  baselineLabel.setAttribute("fill", "#92978d");
  baselineLabel.setAttribute("font-size", "8");
  baselineLabel.setAttribute("font-family", "var(--mono)");
  baselineLabel.textContent = "Baseline";
  svg.appendChild(baselineLabel);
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
  const xLabels = n === 1 ? [0] : [0, Math.floor((n - 1) / 2), n - 1].filter((value, index, array) => array.indexOf(value) === index);
  xLabels.forEach((i) => {
    const anchor = i === 0 ? "start" : i === n - 1 ? "end" : "middle";
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", points[i].x);
    text.setAttribute("y", height - 12);
    text.setAttribute("fill", "#777d73");
    text.setAttribute("font-size", "8");
    text.setAttribute("font-family", "var(--mono)");
    text.setAttribute("text-anchor", anchor);
    text.textContent = formatDate(entries[i].date);
    svg.appendChild(text);
  })
  points.forEach((point) => {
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
    circle.addEventListener("pointerenter", () => showProgressionTooltip(circle, point.x, point.y, svg, preset, entry));
    circle.addEventListener("pointerleave", hideProgressionTooltip);
    circle.addEventListener("focus", () => showProgressionTooltip(circle, point.x, point.y, svg, preset, entry));
    circle.addEventListener("blur", hideProgressionTooltip);
    svg.appendChild(circle);
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", point.x);
    label.setAttribute("y", point.y - (isBaseline ? 14 : 10));
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("fill", isBaseline ? "#92978d" : "var(--lime)");
    label.setAttribute("font-size", "8");
    label.setAttribute("font-family", "var(--mono)");
    label.textContent = isBaseline ? "BASELINE" : `${entry.value.toFixed(preset.metric === "kg" ? 1 : 0)}`;
    svg.appendChild(label);
  });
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
  const detail = entry.metric === "kg" ? `${entry.weight.toFixed(entry.weight % 1 ? 1 : 0)} kg × ${entry.reps} reps ≈ ${entry.value.toFixed(1)} kg e1RM` : `${entry.reps} reps`;
  tooltip.innerHTML = `<strong>${escapeHtml(preset.name)}</strong><div style="margin-top:2px">${entry.baseline ? "Original baseline" : "New PR"} · <span style="color:var(--lime)">${entry.value.toFixed(preset.metric === "kg" ? 1 : 0)} ${preset.unit}</span></div><div style="margin-top:2px;font-size:8px;color:#92978d">${formatDate(entry.date)} · ${entry.baseline ? "" : detail}</div>`;
  const ctm = svg.getScreenCTM();
  const pt = svg.createSVGPoint();
  pt.x = x;
  pt.y = y;
  const screen = pt.matrixTransform(ctm);
  tooltip.style.visibility = "visible";
  let left = screen.x + window.scrollX - tooltip.offsetWidth / 2;
  let top = screen.y + window.scrollY - tooltip.offsetHeight - 14;
  const rect = tooltip.getBoundingClientRect();
  if (left < 10) left = 10;
  if (left + rect.width > window.innerWidth - 10) left = window.innerWidth - rect.width - 10;
  if (top < 10) top = screen.y + window.scrollY + 14;
  tooltip.style.left = `${Math.max(0, left)}px`;
  tooltip.style.top = `${Math.max(0, top)}px`;
}

function hideProgressionTooltip() {
  const tooltip = $("#progression-tooltip");
  if (tooltip) tooltip.style.visibility = "hidden";
}

function renderProfile() {
  const profile = state.profile;
  const name = profile.name || "Athlete";
  const rank = getProgress();
  document.documentElement.dataset.rank = rank.current.id;
  $("#profile-avatar").textContent = getAvatar(profile.avatar).symbol;
  $("#profile-avatar").setAttribute("aria-label", `${getAvatar(profile.avatar).name} avatar`);
  $("#profile-name-display").textContent = name;
  $("#profile-rank-symbol").textContent = rank.current.symbol;
  $("#profile-rank-name").textContent = rank.current.name;
  $("#member-since").textContent = formatDate(profile.createdAt || localDate(new Date()), { month: "short", year: "numeric" });
  $("#profile-height").textContent = String(profile.height);
  $("#profile-start-weight").textContent = Number(profile.weight).toFixed(Number(profile.weight) % 1 ? 1 : 0);
  $("#profile-rank").textContent = rank.current.name;
  $("#profile-progress").textContent = `${Math.round(rank.score)}% progress`;
  $("#baseline-markers").innerHTML = [
    ["Pull-ups", profile.pullups],
    ["Push-ups", profile.pushups],
    ["Dips", profile.dips]
  ].map(([nameValue, value]) => `<div class="marker-card"><div class="marker-title"><span>${nameValue}</span><span>START</span></div><div class="marker-values"><strong>${escapeHtml(value)}</strong><span>reps</span></div><div class="marker-note">Your original benchmark</div></div>`).join("") + PROFILE_MAX_LIFTS.map((lift) => {
    const value = Number(profile[lift.profileField]);
    const hasBaseline = Number.isFinite(value) && value > 0;
    return `<div class="marker-card"><div class="marker-title"><span>${escapeHtml(lift.name)}</span><span>START</span></div><div class="marker-values"><strong>${hasBaseline ? value.toFixed(value % 1 ? 1 : 0) : "—"}</strong><span>kg e1RM</span></div><div class="marker-note">${hasBaseline ? "Your original benchmark" : "Add a starting max in Edit profile"}</div></div>`;
  }).join("");
  const history = [...state.weighIns].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  $("#checkin-history").innerHTML = history.map((entry) => `<div class="checkin-row"><span>${escapeHtml(formatDate(entry.date, { month: "short", day: "numeric", year: "numeric" }))}</span><strong>${Number(entry.weight).toFixed(Number(entry.weight) % 1 ? 1 : 0)} kg</strong></div>`).join("");
  $("#checkin-weight").value = "";
}

function renderLevelUp() {
  const maxHistory = [...state.maxEntries]
    .filter((entry) => RANK_RELEVANT_NAMES.has(maxEntryExercise(entry)))
    .sort((a, b) => (b.createdAt || b.date || "").localeCompare(a.createdAt || a.date || ""))
    .slice(0, 8);
  $("#max-history").innerHTML = maxHistory.map((entry) => {
    const preset = rankPresetForEntry(entry);
    const date = entry.date || localDate(new Date());
    const value = Number(entry.value);
    const metric = maxEntryMetric(entry);
    const formattedValue = metric === "reps" ? `${value} reps` : `${value.toFixed(value % 1 ? 1 : 0)} kg`;
    return `<div class="checkin-row"><span>${escapeHtml(preset ? preset.name : maxEntryExercise(entry) || "Strength max")} · ${escapeHtml(formatDate(date, { month: "short", day: "numeric" }))}</span><strong>${formattedValue}</strong></div>`;
  }).join("");
  $("#max-value").value = "";
  updateMaxFields();
}

function renderExerciseOptions(select, search = "") {
  const previousValue = select.value;
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const groups = select.id === "max-exercise" ? RANK_EXERCISE_GROUPS : EXERCISE_GROUPS;
  const recentExercises = select.id === "exercise-name" ? getRecentExerciseNames() : new Set();
  select.replaceChildren();
  let firstValue = "";
  let matchCount = 0;
  groups.forEach((group) => {
    const matches = group.exercises.filter((name) => name.toLocaleLowerCase().includes(normalizedSearch));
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
  select.value = [ ...select.options ].some((option) => option.value === previousValue) ? previousValue : firstValue;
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
  if (exercise.isBodyweight) return weight > 0 ? `Bodyweight + ${weight} kg` : "Bodyweight";
  return `${weight} kg`;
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

function updateExerciseLoadControls(reset = false) {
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
    $("#exercise-weight").value = "0";
    $("#exercise-duration").value = "";
    $("#exercise-distance").value = "";
  }
  $("#exercise-load-mode-field").hidden = !isBodyweight || isTimed || isCardio;
  $("#exercise-duration-field").hidden = !isTimed && !isCardio;
  $("#exercise-duration-unit").textContent = isCardio ? "MINUTES" : "SECONDS";
  $("#exercise-duration").min = isCardio ? "0.1" : "1";
  $("#exercise-duration").max = isCardio ? "600" : "36000";
  $("#exercise-duration").step = isCardio ? "0.1" : "1";
  $("#exercise-duration").placeholder = isCardio ? "e.g. 30" : "e.g. 60";
  $("#exercise-distance-field").hidden = !hasDistance;
  $("#exercise-reps-field").hidden = isTimed || isCardio;
  $("#exercise-sets-field").hidden = isCardio;
  const bodyweightOnly = isTimed || (isBodyweight && mode.value === "bodyweight");
  $("#exercise-weight-field").hidden = bodyweightOnly || isCardio;
  $("#exercise-weight").required = !bodyweightOnly && !isCardio;
  if (bodyweightOnly || isCardio) $("#exercise-weight").value = "0";
}

function updateMaxFields() {
  const isBodyweight = BODYWEIGHT_EXERCISES.includes($("#max-exercise").value);
  $("#max-value-label").textContent = isBodyweight ? "NEW REP MAX" : "NEW ONE-REP MAX";
  $("#max-unit").textContent = isBodyweight ? "REPS" : "KG";
  $("#max-value").step = isBodyweight ? "1" : "0.1";
  $("#max-value").placeholder = isBodyweight ? "e.g. 25" : "e.g. 80";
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

function openSession(date = selectedDate, template = null, mode = "log") {
  if (!state.profile) {
    $("#profile-modal").showModal();
    return;
  }
  sessionMode = mode;
  editingTemplateId = mode === "edit-template" && template ? template.id : null;
  draftExercises = [];
  $("#session-form").reset();
  $("#exercise-search").value = "";
  renderExerciseOptions($("#exercise-name"));
  updateExerciseLoadControls(true);
  $("#session-date").value = date;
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
  $("#session-modal").showModal();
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
  $("#exercise-count").textContent = String(setCount);
  if (!draftExercises.length) {
    container.innerHTML = `<p class="empty-exercises">Your exercises will show up here.</p>`;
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
    ${exercise.sets.map((set, setIndex) => `<div class="draft-set${isTimed || isCardio ? " timed-draft-set" : ""}${isCardio ? ` cardio-draft-set${hasDistance ? "" : " cardio-duration-only-draft"}` : ""}">
      <span class="draft-set-number">${isCardio ? "ACTIVITY" : `SET ${setIndex + 1}`}</span>
      ${isCardio
        ? `${hasDistance ? `<label>KM<input type="number" min="0.01" max="1000" step="0.01" value="${set.distance ? escapeHtml(set.distance) : ""}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-distance /></label>` : ""}
      <label>MIN<input type="number" min="0.1" max="600" step="0.1" value="${set.duration ? escapeHtml(set.duration / 60) : ""}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-cardio-duration /></label>`
        : isTimed
        ? `<label>SEC<input type="number" min="1" max="36000" step="1" required value="${escapeHtml(set.duration)}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-duration /></label>`
        : `${exercise.bodyweightOnly ? `<span class="draft-bodyweight">Bodyweight</span>` : `<label>KG<input type="number" min="0" max="1000" step="0.5" required value="${escapeHtml(set.weight)}" data-group-index="${groupIndex}" data-set-index="${setIndex}" data-draft-weight /></label>`}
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

function showView(viewName) {
  const names = { overview: "Overview", progress: "Progress", "level-up": "Level Up", "saved-sessions": "Saved sessions", nutrition: "Nutrition", goals: "Goals", profile: "My profile" };
  $$(".view").forEach((view) => view.classList.toggle("active", view.id === `${viewName}-view`));
  $$(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.view === viewName));
  $("#page-title").textContent = names[viewName] || "Overview";
  if (viewName === "progress") renderProgress();
  if (viewName === "level-up") renderLevelUp();
  if (viewName === "saved-sessions") renderSavedSessions();
  if (viewName === "nutrition") renderNutrition();
  if (viewName === "goals") renderGoals();
  if (viewName === "profile") renderProfile();
}

$$(".nav-link, .user-chip").forEach((button) => button.addEventListener("click", () => showView(button.dataset.view)));
$("#open-session").addEventListener("click", () => openSession());
$("#log-selected-day").addEventListener("click", () => openSession(selectedDate));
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
$("#nutrition-date").addEventListener("change", () => {
  if (!$("#nutrition-date").value) return;
  selectedDate = $("#nutrition-date").value;
  const parsedDate = dateFromKey(selectedDate);
  visibleMonth = new Date(parsedDate.getFullYear(), parsedDate.getMonth(), 1);
  renderCalendar();
  renderSelectedDay();
  renderNutrition();
});
$("#nutrition-view").addEventListener("click", async (event) => {
  const undoButton = event.target.closest("[data-undo-nutrition]");
  if (undoButton) {
    const entryId = undoButton.dataset.undoNutrition;
    const previousEntries = state.nutritionEntries;
    state.nutritionEntries = state.nutritionEntries.filter((entry) => entry.id !== entryId);
    if (state.nutritionEntries.length === previousEntries.length) return;
    $$("#nutrition-view [data-nutrition-type], #nutrition-view [data-undo-nutrition]").forEach((action) => { action.disabled = true; });
    try {
      await saveState();
    } catch (error) {
      state.nutritionEntries = previousEntries;
      console.error("Could not undo the nutrition entry.", error);
      window.alert(error.message || "The nutrition entry could not be undone.");
      return;
    } finally {
      $$("#nutrition-view [data-nutrition-type], #nutrition-view [data-undo-nutrition]").forEach((action) => { action.disabled = false; });
    }
    renderNutrition();
    renderCalendar();
    renderSelectedDay();
    return;
  }
  const button = event.target.closest("[data-nutrition-type]");
  if (!button) return;
  const type = button.dataset.nutritionType;
  const size = button.dataset.mealSize;
  const date = $("#nutrition-date").value;
  if (!["meal", "snack"].includes(type) || !date) return;
  if (type === "meal" && !["small", "medium", "large"].includes(size)) return;
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date,
    type,
    size,
    meal: type === "meal" ? (size === "small" ? "breakfast" : size === "medium" ? "lunch" : "dinner") : "snacks",
    foodName: "General meal",
    servingLabel: size || "snack",
    quantity: 1,
    amount: 0,
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    category: "other",
    createdAt: new Date().toISOString()
  };
  state.nutritionEntries.push(entry);
  $$("#nutrition-view [data-nutrition-type], #nutrition-view [data-undo-nutrition]").forEach((action) => { action.disabled = true; });
  try {
    await saveState();
  } catch (error) {
    state.nutritionEntries = state.nutritionEntries.filter((savedEntry) => savedEntry.id !== entry.id);
    console.error("Could not save the nutrition entry.", error);
    window.alert(error.message || "The nutrition entry could not be saved.");
    return;
  } finally {
    $$("#nutrition-view [data-nutrition-type], #nutrition-view [data-undo-nutrition]").forEach((action) => { action.disabled = false; });
  }
  renderNutrition();
  renderCalendar();
  renderSelectedDay();
});
$("#food-search").addEventListener("input", () => renderFoodLogging());
$("#food-quantity").addEventListener("input", updateFoodPreview);
$("#food-meal").addEventListener("change", () => { /* no-op */ });
$("#food-add").addEventListener("click", addSelectedFood);
$("#food-custom-name").addEventListener("input", () => {
  const name = $("#food-custom-name").value.trim();
  const calories = Number($("#food-custom-calories").value);
  const protein = Number($("#food-custom-protein").value);
  const carbs = Number($("#food-custom-carbs").value);
  const fat = Number($("#food-custom-fat").value);
  if (name && [calories, protein, carbs, fat].every((value) => Number.isFinite(value))) {
    $("#food-custom-preview").textContent = `${Math.round(calories)} kcal per 100 g · ${protein} g protein · ${carbs} g carbs · ${fat} g fat`;
  } else {
    $("#food-custom-preview").textContent = "Enter all nutritional values per 100 g.";
  }
});
$("#food-create-custom").addEventListener("click", async () => {
  const name = $("#food-custom-name").value.trim();
  const calories = Number($("#food-custom-calories").value);
  const protein = Number($("#food-custom-protein").value);
  const carbs = Number($("#food-custom-carbs").value);
  const fat = Number($("#food-custom-fat").value);
  if (!name || ![calories, protein, carbs, fat].every((value) => Number.isFinite(value) && value >= 0)) {
    $("#food-error").textContent = "Enter a food name and valid per-100g nutrition values.";
    return;
  }
  const id = `custom-${Date.now()}`;
  const previousCustomFoods = [...state.customFoods];
  state.customFoods.push({ id, name, category: "other", per100g: { calories, protein, carbs, fat }, unit: "g", servingSizes: [ { id: "custom", label: "Custom (g)", grams: 0 } ] });
  try {
    await saveState();
  } catch (error) {
    state.customFoods = previousCustomFoods;
    $("#food-error").textContent = error.message || "The custom food could not be saved.";
    return;
  }
  selectedFoodId = id;
  selectedPortionId = "custom";
  $("#food-error").textContent = "";
  $("#food-custom-name").value = "";
  $("#food-custom-calories").value = "";
  $("#food-custom-protein").value = "";
  $("#food-custom-carbs").value = "";
  $("#food-custom-fat").value = "";
  renderFoodLogging();
  renderFoodPortionPicker();
});
$("#toggle-rest-day").addEventListener("click", async () => {
  const today = dateFromKey(localDate(new Date()));
  const selected = dateFromKey(selectedDate);
  const latest = new Date(today);
  latest.setDate(latest.getDate() + 3);
  if (selected <= today || selected > latest) {
    window.alert("Rest days can only be planned from tomorrow up to 3 days ahead.");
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
  renderCalendar();
  renderSelectedDay();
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
$("#open-login").addEventListener("click", () => {
  $("#profile-error").textContent = "";
  $("#profile-modal").close();
  showAuthModal("login");
});
$("#auth-create-account").addEventListener("click", () => {
  $("#auth-modal").close();
  $("#auth-form").reset();
  hydrateState(emptyState());
  selectedAvatar = "dragon";
  $("#profile-form").reset();
  $("#profile-modal-title").textContent = "Start your story.";
  $("#profile-submit-label").textContent = "Create my account";
  $("#profile-error").textContent = "";
  $(".account-switch-prompt").hidden = false;
  $(".privacy-note").hidden = false;
  renderAvatarPicker();
  setPasswordSetupVisible(true);
  $(".close-modal").hidden = true;
  if (!$("#profile-modal").open) $("#profile-modal").showModal();
});
$("#auth-migrate-account").addEventListener("click", () => showAuthModal("migrate"));
$("#lock-account").addEventListener("click", async () => {
  const accountId = activeAccountId;
  if (!accountId) return;
  let lockError = null;
  try {
    await forgetRememberedLogin(accountId);
  } catch (error) {
    console.error("Could not remove the remembered RISE login.", error);
    lockError = error;
  }
  try {
    const cloud = await cloudClientPromise;
    await cloud.signOut(cloud.auth);
  } catch (error) {
    console.error("Could not sign out of Firebase.", error);
    lockError = lockError || error;
  }
  isAuthenticated = false;
  activeAccountId = null;
  vaultRecord = null;
  sessionKey = null;
  cloudRevision = 0;
  hydrateState(emptyState());
  render();
  if (lockError) window.alert(lockError.message || "RISE could not fully clear the remembered login.");
});
$("#reset-account").addEventListener("click", async () => {
  if (!window.confirm("Reset your account? This permanently removes all sessions, nutrition entries, weight check-ins, strength records, rest days, goals, and saved sessions.")) return;
  const resetState = emptyState();
  const previousState = { ...state };
  Object.assign(state, resetState);
  try {
    await saveState();
  } catch (error) {
    Object.assign(state, previousState);
    window.alert(error.message || "The account could not be reset.");
    return;
  }
  render();
  $("#profile-form").reset();
  selectedAvatar = "dragon";
  setPasswordSetupVisible(false);
  $("#profile-modal-title").textContent = "Reset your starting profile.";
  $("#profile-submit-label").textContent = "Save reset profile";
  $("#profile-error").textContent = "";
  renderAvatarPicker();
  $(".close-modal").hidden = false;
  $(".account-switch-prompt").hidden = true;
  $(".privacy-note").hidden = true;
  $("#profile-modal").showModal();
});
$("#edit-profile").addEventListener("click", () => {
  const form = $("#profile-form");
  const profile = state.profile;
  selectedAvatar = getAvatar(profile.avatar).id;
  setPasswordSetupVisible(false);
  form.elements.name.value = profile.name;
  form.elements.height.value = profile.height;
  form.elements.weight.value = profile.weight;
  form.elements.pullups.value = profile.pullups;
  form.elements.pushups.value = profile.pushups;
  form.elements.dips.value = profile.dips;
  form.elements.benchPressMax.value = profile.benchPressMax || "";
  form.elements.bicepCurlMax.value = profile.bicepCurlMax || "";
  form.elements.squatMax.value = profile.squatMax || "";
  form.elements.gender.value = profile.gender || "Male";
  form.elements.age.value = profile.age || "";
  form.elements.activityLevel.value = profile.activityLevel || "sedentary";
  form.elements.weightGoal.value = profile.weightGoal || "maintain";
  form.elements.gainSurplus.value = profile.calorieSurplus ?? 300;
  form.elements.lossDeficit.value = profile.calorieDeficit ?? 400;
  form.elements.calorieTarget.value = profile.calorieTarget || "";
  $("#profile-modal-title").textContent = "Update your profile.";
  $("#profile-submit-label").textContent = "Save changes";
  $("#profile-error").textContent = "";
  renderAvatarPicker();
  $(".close-modal").hidden = false;
  $(".account-switch-prompt").hidden = true;
  $(".privacy-note").hidden = true;
  $("#profile-modal").showModal();
});
$("#change-avatar").addEventListener("click", () => $("#edit-profile").click());
$("#profile-modal").addEventListener("close", () => {
  if (state.profile) {
    selectedAvatar = getAvatar(state.profile.avatar).id;
    renderAvatarPicker();
    $("#profile-modal-title").textContent = "Start your story.";
    $("#profile-submit-label").textContent = "Create my account";
    setPasswordSetupVisible(false);
    $("#profile-form").reset();
    $(".account-switch-prompt").hidden = false;
    $(".privacy-note").hidden = false;
  }
});
$("#profile-modal").addEventListener("cancel", (event) => {
  if (!isAuthenticated) event.preventDefault();
});
$("#auth-modal").addEventListener("cancel", (event) => event.preventDefault());

$("#auth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = $("#auth-email").value.trim();
  const password = $("#auth-password").value;
  const confirmation = $("#auth-password-confirm").value;
  const migrating = authMode === "migrate";
  const rememberDevice = $("#remember-login").checked;
  if (migrating && password !== confirmation) {
    $("#auth-error").textContent = "Your passwords do not match.";
    return;
  }
  const submitButton = $("#auth-submit");
  let rememberError = null;
  let signedInUser = null;
  let loginCompleted = false;
  submitButton.disabled = true;
  try {
    const cloud = await cloudClientPromise;
    await cloud.setPersistence(cloud.auth, rememberDevice ? cloud.browserLocalPersistence : cloud.inMemoryPersistence);
    if (migrating) {
      if (!migrationData || !migrationData.profile) {
        throw new Error("The existing profile could not be found.");
      }
      hydrateState(migrationData);
      signedInUser = cloud.auth.currentUser;
      if (!signedInUser || signedInUser.email?.toLowerCase() !== email.toLowerCase()) {
        const credential = await cloud.createUserWithEmailAndPassword(cloud.auth, email, password);
        signedInUser = credential.user;
      }
      await createVault(password, signedInUser.uid);
      migrationData = null;
      migrationKey = null;
      persistAccounts();
    } else {
      const credential = await cloud.signInWithEmailAndPassword(cloud.auth, email, password);
      signedInUser = credential.user;
      const saved = await loadCloudVault(signedInUser.uid);
      let unlocked;
      try {
        unlocked = await unlockVault(password, saved.vault);
      } catch (error) {
        throw new Error("Your Firebase sign-in worked, but this password cannot decrypt the RISE data. If you reset your Firebase password, the original password is still needed for the encrypted training data.");
      }
      activeAccountId = signedInUser.uid;
      vaultRecord = saved.vault;
      cloudRevision = saved.revision;
      hydrateState(unlocked.account);
      sessionKey = unlocked.key;
      const cachedAccount = accounts.find((account) => account.id === signedInUser.uid);
      if (cachedAccount) {
        cachedAccount.vault = saved.vault;
        cachedAccount.label = state.profile.name;
      } else {
        accounts.push({ id: signedInUser.uid, label: state.profile.name, vault: saved.vault });
      }
      persistAccounts();
      loginCompleted = true;
    }
    try {
      const savedAccountId = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
      if (rememberDevice) await rememberLogin(activeAccountId, sessionKey);
      else if (savedAccountId) await forgetRememberedLogin(savedAccountId);
    } catch (error) {
      rememberError = error;
      console.error("Could not save the remembered RISE login preference.", error);
    }
    isAuthenticated = true;
    $("#auth-modal").close();
    $("#auth-form").reset();
    render();
    if (rememberError) window.alert(`You are logged in, but this browser could not save your remembered login. ${rememberError.message}`);
  } catch (error) {
    console.warn("RISE account unlock or migration did not complete.", error);
    if (signedInUser && !migrating && !loginCompleted) {
      try {
        const cloud = await cloudClientPromise;
        await cloud.signOut(cloud.auth);
      } catch (signOutError) {
        console.error("Could not clear the incomplete Firebase login.", signOutError);
      }
    }
    $("#auth-error").textContent = firebaseErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});

$("#profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const creatingAccount = !isAuthenticated;
  const numericKeys = ["height", "weight", "pullups", "pushups", "dips", "benchPressMax", "bicepCurlMax", "squatMax", "age", "gainSurplus", "lossDeficit"];
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const passwordConfirm = String(formData.get("passwordConfirm") || "");
  const rememberDevice = formData.get("rememberNewDevice") === "on";
  const nextProfile = {
    name: String(formData.get("name")).trim(),
    height: Number(formData.get("height")),
    weight: Number(formData.get("weight")),
    pullups: Number(formData.get("pullups")),
    pushups: Number(formData.get("pushups")),
    dips: Number(formData.get("dips")),
    benchPressMax: Number(formData.get("benchPressMax")),
    bicepCurlMax: Number(formData.get("bicepCurlMax")),
    squatMax: Number(formData.get("squatMax")),
    gender: String(formData.get("gender") || ""),
    age: Number(formData.get("age") || 0),
    activityLevel: String(formData.get("activityLevel") || "sedentary"),
    weightGoal: String(formData.get("weightGoal") || "maintain"),
    calorieSurplus: Number(formData.get("gainSurplus") || 0),
    calorieDeficit: Number(formData.get("lossDeficit") || 0),
    calorieTarget: Number(formData.get("calorieTarget") || 0),
    avatar: selectedAvatar,
    createdAt: state.profile?.createdAt || localDate(new Date())
  };
  if (!nextProfile.name || numericKeys.some((key) => !Number.isFinite(nextProfile[key]) || nextProfile[key] < 0)) {
    $("#profile-error").textContent = "Enter a name and valid numbers for every field.";
    return;
  }
  if (nextProfile.height < 80 || nextProfile.height > 250 || nextProfile.weight < 1 || nextProfile.weight > 500) {
    $("#profile-error").textContent = "Check your height and weight values, then try again.";
    return;
  }
  if (nextProfile.age < 10 || nextProfile.age > 120) {
    $("#profile-error").textContent = "Enter an age between 10 and 120 years.";
    return;
  }
  if (!nextProfile.gender || !ACTIVITY_LEVELS.some((level) => level.id === nextProfile.activityLevel)) {
    $("#profile-error").textContent = "Choose a gender and an activity level.";
    return;
  }
  if (!["maintain", "gain", "lose"].includes(nextProfile.weightGoal)) {
    $("#profile-error").textContent = "Choose a weight goal.";
    return;
  }
  if (nextProfile.calorieTarget > 0 && (nextProfile.calorieTarget < 100 || nextProfile.calorieTarget > 10000)) {
    $("#profile-error").textContent = "Custom calorie target must be between 100 and 10000 kcal.";
    return;
  }
  if (["benchPressMax", "bicepCurlMax", "squatMax"].some((key) => nextProfile[key] < 1 || nextProfile[key] > 1000)) {
    $("#profile-error").textContent = "Enter a starting one-rep max between 1 and 1000 kg for each lift.";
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
    $("#profile-error").textContent = "Your passwords do not match.";
    return;
  }
  state.profile = nextProfile;
  if (!state.weighIns.length) state.weighIns.push({ date: nextProfile.createdAt, weight: nextProfile.weight });
  const submitButton = $("#profile-form button[type=\"submit\"]");
  let rememberError = null;
  submitButton.disabled = true;
  try {
    if (creatingAccount) {
      const cloud = await cloudClientPromise;
      await cloud.setPersistence(cloud.auth, rememberDevice ? cloud.browserLocalPersistence : cloud.inMemoryPersistence);
      let user = cloud.auth.currentUser;
      if (!user || user.email?.toLowerCase() !== email.toLowerCase()) {
        const credential = await cloud.createUserWithEmailAndPassword(cloud.auth, email, password);
        user = credential.user;
      }
      await createVault(password, user.uid);
      const savedAccountId = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
      if (rememberDevice) {
        try {
          await rememberLogin(activeAccountId, sessionKey);
        } catch (error) {
          rememberError = error;
          console.error("Could not save the remembered RISE login preference.", error);
        }
      } else if (savedAccountId) {
        try {
          await forgetRememberedLogin(savedAccountId);
        } catch (error) {
          rememberError = error;
          console.error("Could not clear the previous remembered RISE login.", error);
        }
      }
    } else await saveState();
    isAuthenticated = true;
    $(".close-modal").hidden = false;
    $("#profile-modal").close();
    render();
    if (rememberError) window.alert(`Your account was created, but this browser could not save your remembered login. ${rememberError.message}`);
  } catch (error) {
    console.error("Could not save the RISE account.", error);
    $("#profile-error").textContent = firebaseErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});

$("#add-exercise").addEventListener("click", () => {
  const name = $("#exercise-name").value;
  const isBodyweight = BODYWEIGHT_EXERCISES.includes(name);
  const isTimed = isTimedExercise(name);
  const isCardio = isCardioExercise(name);
  const bodyweightOnly = !isCardio && (isTimed || (isBodyweight && $("#exercise-load-mode").value === "bodyweight"));
  const weight = bodyweightOnly ? 0 : Number($("#exercise-weight").value);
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
  if (!EXERCISES.includes(name) || !cardioInputsValid || (!isCardio && !isTimed && !bodyweightOnly && $("#exercise-weight").value === "")
    || (isTimed && ($("#exercise-duration").value === "" || !Number.isInteger(duration) || duration < 1 || duration > 36000))
    || (!isTimed && !isCardio && ($("#exercise-reps").value === "" || !Number.isInteger(reps) || reps < 1 || reps > 1000))
    || !Number.isFinite(weight) || weight < 0 || weight > 1000 || (!isCardio && (!Number.isInteger(setCount) || setCount < 1 || setCount > 30))) {
    $("#session-error").textContent = isCardio
      ? isCardioDistanceExercise(name)
        ? "Enter a distance, a duration between 0.1 and 600 minutes, or both."
        : "Enter a duration between 0.1 and 600 minutes."
      : isTimed
        ? "Enter a duration between 1 and 36000 seconds and a set count between 1 and 30."
        : "Choose an exercise and enter valid weight, reps, and set count.";
    return;
  }
  draftExercises.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    isBodyweight,
    bodyweightOnly,
    sets: isCardio
      ? [{ weight: 0, duration, distance }]
      : Array.from({ length: setCount }, () => isTimed ? { weight: 0, duration } : { weight, reps })
  });
  $("#exercise-reps").value = "";
  $("#exercise-duration").value = "";
  $("#exercise-distance").value = "";
  $("#session-error").textContent = "";
  renderDraftExercises();
});

$("#session-exercises").addEventListener("input", (event) => {
  const input = event.target;
  const group = draftExercises[Number(input.dataset.groupIndex)];
  const set = group?.sets[Number(input.dataset.setIndex)];
  if (!set) return;
  if (input.hasAttribute("data-draft-weight")) set.weight = input.value === "" ? "" : Number(input.value);
  if (input.hasAttribute("data-draft-reps")) set.reps = input.value === "" ? "" : Number(input.value);
  if (input.hasAttribute("data-draft-duration")) set.duration = input.value === "" ? "" : Number(input.value);
  if (input.hasAttribute("data-draft-cardio-duration")) set.duration = input.value === "" ? 0 : Math.round(Number(input.value) * 60);
  if (input.hasAttribute("data-draft-distance")) set.distance = input.value === "" ? 0 : Number(input.value);
});
$("#session-exercises").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-group]");
  if (!button) return;
  const groupIndex = Number(button.dataset.removeGroup);
  const setIndex = button.dataset.removeSet;
  if (setIndex === undefined) {
    draftExercises.splice(groupIndex, 1);
  } else {
    draftExercises[groupIndex].sets.splice(Number(setIndex), 1);
    if (!draftExercises[groupIndex].sets.length) draftExercises.splice(groupIndex, 1);
  }
  renderDraftExercises();
});

$("#exercise-search").addEventListener("input", () => {
  renderExerciseOptions($("#exercise-name"), $("#exercise-search").value);
  updateExerciseLoadControls(true);
});
$("#exercise-name").addEventListener("change", () => updateExerciseLoadControls(true));
$("#exercise-load-mode").addEventListener("change", () => updateExerciseLoadControls());
$("#session-template-picker").addEventListener("change", () => {
  const template = state.savedSessions.find((saved) => saved.id === $("#session-template-picker").value);
  draftExercises = template ? copyTemplateExercises(template) : [];
  $("#session-error").textContent = "";
  renderDraftExercises();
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
    if (!EXERCISES.includes(group.name) || !group.sets.length) {
      $("#session-error").textContent = "Add valid exercises and sets before saving.";
      return;
    }
    for (const set of group.sets) {
      if (isCardioExercise(group.name)) {
        if (!isValidCardioEntry(group.name, set.duration, set.distance)) {
          $("#session-error").textContent = isCardioDistanceExercise(group.name)
            ? "Enter a distance, a duration, or both for running and sprinting."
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
      const weight = group.bodyweightOnly ? 0 : Number(set.weight);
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
              weight: group.bodyweightOnly ? 0 : Number(set.weight),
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
  const session = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date,
    createdAt: new Date().toISOString(),
    exercises
  };
  state.sessions.push(session);
  try {
    await saveState();
  } catch (error) {
    state.sessions.pop();
    console.error("Could not save the training session.", error);
    $("#session-error").textContent = error.message || "The session could not be saved.";
    return;
  }
  selectedDate = date;
  const parsedDate = dateFromKey(date);
  visibleMonth = new Date(parsedDate.getFullYear(), parsedDate.getMonth(), 1);
  $("#session-modal").close();
  render();
  showView("overview");
});

$("#checkin-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const weight = Number($("#checkin-weight").value);
  if (!Number.isFinite(weight) || weight < 1 || weight > 500) {
    window.alert("Enter a body weight between 1 and 500 kg.");
    return;
  }
  const checkin = { date: localDate(new Date()), weight };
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
  showView("profile");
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
  const value = Number($("#max-value").value);
  if ($("#max-value").value === "" || !Number.isFinite(value) || value < 1 || value > 1000 || (isBodyweight && !Number.isInteger(value))) {
    $("#max-error").textContent = isBodyweight
      ? "Choose a bodyweight exercise and enter a whole-number rep max between 1 and 1000."
      : "Choose a weighted exercise and enter a one-rep max between 1 and 1000 kg.";
    return;
  }
  const baselineValue = Number(state.profile[preset.profileField]);
  if (!Number.isFinite(baselineValue) || baselineValue <= 0) {
    $("#max-error").textContent = `Set a starting baseline for ${preset.name} in your profile first.`;
    return;
  }
  const currentBest = getPrBest(preset.key);
  if (value <= currentBest) {
    $("#max-error").textContent = `Not a new personal record. Your current best is ${currentBest.toFixed(preset.metric === "kg" ? 1 : 0)} ${preset.unit}.`;
    return;
  }
  const entry = {
    exerciseName: preset.name,
    metric: preset.metric,
    ...(lift ? { liftKey: lift.key } : {}),
    value,
    date: localDate(new Date()),
    createdAt: new Date().toISOString()
  };
  const submitButton = $("#max-form button[type=\"submit\"]");
  submitButton.disabled = true;
  state.maxEntries.push(entry);
  try {
    await saveState();
  } catch (error) {
    state.maxEntries.pop();
    console.error("Could not save the strength max.", error);
    $("#max-error").textContent = error.message || "The new max could not be saved.";
    return;
  } finally {
    submitButton.disabled = false;
  }
  $("#max-error").textContent = "";
  $("#max-value").value = "";
  render();
  showView("level-up");
});

renderExerciseOptions($("#exercise-name"));
renderExerciseOptions($("#max-exercise"));
updateExerciseLoadControls(true);
updateMaxFields();
window.addEventListener("online", () => {
  updateSyncStatus();
  syncPendingVault();
});
window.addEventListener("offline", updateSyncStatus);
updateSyncStatus();
$("#today-label").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }).toUpperCase();
configureInstallButton();
registerServiceWorker();
showAuthModal("login");
restoreRememberedLogin().catch((error) => {
  console.error("Could not initialize the RISE cloud account.", error);
  render();
  $("#auth-error").textContent = firebaseErrorMessage(error);
});
