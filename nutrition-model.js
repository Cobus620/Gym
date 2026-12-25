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

  // NASEM Dietary Reference Intakes for Energy (2023), Table 5-15.
  // The two highest RISE activity levels share the highest published category.
  const growthCoefficients = {
    Male: [[-447.51,13.01,13.15],[19.12,8.62,20.28],[-388.19,12.66,20.46],[-671.75,15.38,23.25]],
    Female: [[55.59,8.43,17.07],[-297.54,12.77,14.73],[-189.55,11.74,18.34],[-709.59,18.22,14.25]]
  };
  function growthEnergy(p) {
    if (!p || !Number.isInteger(p.age) || p.age < 1 || p.age >= 18 ||
        !["Male","Female"].includes(p.gender) || !Number.isInteger(p.activity) || !activities[p.activity] ||
        !(p.height >= 80 && p.height <= 250 && p.weight > 0 && p.weight <= 500)) return null;
    const {age,height,weight} = p;
    const male = p.gender === "Male";
    let energy;
    if (age < 3) {
      energy = male ? -716.45-age+17.82*height+15.06*weight+20
                    : -69.15+80*age+2.65*height+54.15*weight+15;
    } else {
      const [constant,h,w] = growthCoefficients[p.gender][Math.min(3,p.activity)];
      const growth = age >= 14 ? 20 : age >= 9 ? (male ? 25 : 30) : age === 3 && male ? 20 : 15;
      energy = constant + (male ? 3.68 : -22.25)*age + h*height + w*weight + growth;
    }
    return energy > 0 ? Math.round(energy/50)*50 : null;
  }

  // One value denotes an energy-only growth estimate. Four denote an adult macro plan.
  function snapshot(p) {
    const energy = growthEnergy(p);
    return energy ? [energy] : targets(p);
  }
  function datedPlan(state,date) {
    const history = state.nutrition.history;
    const key = Object.keys(history).filter(k => k <= date).sort().pop();
    return key ? history[key] : snapshot(state.profile);
  }
  function planFor(state,date) {
    const plan = datedPlan(state,date);
    return plan?.length === 4 && estimate(state.profile) ? plan : null;
  }
  function energyFor(state,date) {
    const plan = datedPlan(state,date);
    if (plan?.length === 1) return plan[0];
    if (plan && state.profile?.age < 18) return growthEnergy(state.profile);
    return planFor(state,date)?.[0] ?? null;
  }
  function recordPlan(state, date) {
    if (!Object.keys(state.nutrition.history).some(k => k <= date)) {
      state.nutrition.history[date] = snapshot(state.profile);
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
  // Display only. Energy-only snapshots use an illustrative split within
  // Health Canada DRI macronutrient ranges (ages 1–3 and 4–18).
  // Never store these as prescribed targets or score them in the calendar.
  function wheelProgress(state,date,entries) {
    const total = totals(entries);
    const plan = planFor(state,date);
    const energy = energyFor(state,date);
    let goals = plan || [];
    if (!plan && energy > 0) {
      const fatShare = state.profile?.age < 4 ? 35 : 30;
      goals = [energy,energy*15/400,energy*(85-fatShare)/400,energy*fatShare/900];
    }
    const ratios = total.map((value,i) => goals[i] > 0 ? value/goals[i] : null);
    return {total, goals, ratios, plan, energy};
  }
  function status(entries, plan, energy = null) {
    if (!entries.length) return "";
    if (!plan) return energy && totals(entries)[0] >= energy ? "complete" : "logged";
    const [k,p,c,f] = totals(entries).map((x,i) => x / plan[i]);
    return k >= .9 && k <= 1.1 && p >= 1 && c >= .8 && c <= 1.2 && f >= .8 && f <= 1.2
      ? "complete" : "partial";
  }
  function dayStatus(state,date,entries) {
    const plan = planFor(state,date);
    return status(entries,plan,plan ? null : energyFor(state,date));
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
  return { activities, meals, settings, estimate, targets, growthEnergy, snapshot, datedPlan, energyFor, dayStatus, planFor, recordPlan, values, totals, wheelProgress, status, upsert };
})();
