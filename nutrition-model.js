// Keep full precision until presentation. Energy reported by labels can include fibre.
const NutritionModel = (() => {
  const activities = [
    ["Sedentary", "Little or no exercise", 1.2],
    ["Lightly active", "Light exercise 1–3 days per week", 1.375],
    ["Moderately active", "Moderate exercise 3–5 days per week", 1.55],
    ["Very active", "Hard exercise 6–7 days per week", 1.725],
    ["Extremely active", "Very intense activity or physically demanding work", 1.9]
  ];
  const meals = ["Breakfast", "Lunch", "Dinner", "Snacks"];
  const settings = (data = {}) => ({
    foods: data.foods || [], favourites: data.favourites || [],
    meals: data.meals || [], history: data.history || {}
  });

  function estimate(p) {
    if (!p || !Number.isInteger(p.age) || p.age < 18 || p.age > 120 ||
        !["Male", "Female"].includes(p.gender) || !activities[p.activity] ||
        !(p.height >= 80 && p.height <= 250 && p.weight > 0 && p.weight <= 500)) return null;
    const bmr = 10*p.weight + 6.25*p.height - 5*p.age + (p.gender === "Male" ? 5 : -161);
    const tdee = bmr * activities[p.activity][2];
    if (bmr <= 0) return null;
    const gain = [200,300,500].includes(p.surplus) ? p.surplus : 200;
    const adjustment = p.goal === "gain" ? gain : p.goal === "lose" ? -Math.min(300, tdee*.1) : 0;
    return { bmr, tdee, suggested: Math.round(tdee + adjustment) };
  }

  function targets(p) {
    const e = estimate(p);
    if (!e) return null;
    const kcal = p.customKcal ?? e.suggested;
    const protein = p.customProtein ?? Math.round(p.weight * 1.8);
    const fat = p.customFat ?? Math.round(kcal * .28 / 9);
    const carbs = (kcal - 4*protein - 9*fat)/4;
    if (![kcal,protein,carbs,fat].every(x => Number.isFinite(x) && x > 0) ||
        kcal < e.tdee*.85 || kcal > Math.round(e.tdee + Math.max(500,e.tdee*.25)) ||
        fat*9 < .2*kcal || fat*9 > .35*kcal) return null;
    return [kcal, protein, carbs, fat];
  }

  // A dated change applies until the next change. First-time backfills get their own snapshot.
  function planFor(state, date) {
    if (!estimate(state.profile)) return null;
    const history = state.nutrition.history;
    const key = Object.keys(history).filter(k => k <= date).sort().pop();
    return key ? history[key] : targets(state.profile);
  }
  function recordPlan(state, date) {
    const current = targets(state.profile);
    if (!Object.keys(state.nutrition.history).some(k => k <= date)) {
      state.nutrition.history[date] = current;
    }
  }
  function values(base, amount, quantity) {
    return base.map(n => n * (amount * quantity / 100));
  }
  function totals(entries) {
    const sum = [0,0,0,0];
    for (const item of entries) {
      if (item.type !== "food") continue;
      values(item.base,item.amount,item.qty).forEach((n,i) => sum[i] += n);
    }
    return sum.map(x => +x.toFixed(8));
  }
  function status(entries, plan) {
    if (!entries.length) return "";
    if (!plan) return "logged";
    const [k,p,c,f] = totals(entries).map((x,i) => x / plan[i]);
    return k >= .9 && k <= 1.1 && p >= 1 && c >= .8 && c <= 1.2 && f >= .8 && f <= 1.2
      ? "complete" : "partial";
  }
  function upsert(entries, items) {
    const result = entries.slice();
    for (const item of items) {
      const idx = result.findIndex(x => x.id === item.id);
      if (idx < 0) result.push(item);
      else result[idx] = item;
    }
    return result;
  }
  return { activities, meals, settings, estimate, targets, planFor, recordPlan, values, totals, status, upsert };
})();
