// Keep full precision until presentation. Energy reported by labels can include fibre.
const NutritionModel = (() => {
  const activities = [
    ["Sedentary", "Exercise less than once a week", 1.2],
    ["Lightly active", "Exercise 1–2 days per week", 1.375],
    ["Moderately active", "Exercise 3–5 days per week", 1.55],
    ["Very active", "Exercise 6–7 days per week", 1.725],
    ["Extremely active", "Exercise more than once a day on most days, or exercise alongside a physical job", 1.9]
  ];
  const meals = ["Breakfast", "Lunch", "Dinner", "Snacks"];
  const settings = (data = {}) => ({
    foods: data.foods || [], favourites: data.favourites || [],
    meals: data.meals || [], history: data.history || {}
  });

  // DRI reference values (Health Canada tables, healthy nonpregnant population).
  // Fibre & potassium use adequate intakes. Vitamins A and D use µg RAE and µg.
  const nutrients = [
    ["Fibre","g"],["Calcium","mg"],["Iron","mg"],["Magnesium","mg"],
    ["Potassium","mg"],["Vitamin A","µg RAE"],["Vitamin C","mg"],["Vitamin D","µg"],["Vitamin B12","µg"]
  ];
  function references(p) {
    if (!p || !Number.isInteger(p.age) || p.age<1 || !["Male","Female"].includes(p.gender)) return [];
    const a=p.age, m=p.gender==="Male";
    if (a<=3) return [19,700,7,80,2000,300,15,15,.9];
    if (a<=8) return [25,1000,10,130,2300,400,25,15,1.2];
    if (a<=13) return [m?31:26,1300,8,240,m?2500:2300,600,45,15,1.8];
    if (a<=18) return m?[38,1300,11,410,3000,900,75,15,2.4]:[26,1300,15,360,2300,700,65,15,2.4];
    return [a<=50?(m?38:25):(m?30:21),a>70||(!m&&a>50)?1200:1000,
      !m&&a<=50?18:8,a<=30?(m?400:310):(m?420:320),m?3400:2600,
      m?900:700,m?90:75,a>70?20:15,2.4];
  }
  function extras(entries, catalog) {
    const foods=entries.filter(e=>e.type==="food");
    return nutrients.map((_,index)=>{
      let sum=0, known=0;
      for (const e of foods) {
        // Historical USDA logs can use the stable catalogue ID. User labels are snapshotted.
        const value=(e.extra ?? catalog.get(e.food)?.extra)?.[index];
        if (!Number.isFinite(value) || value<0) continue;
        sum+=value*e.amount*e.qty/100;
        known++;
      }
      return {sum,known,count:foods.length};
    });
  }
  // Rough weekly averages, not measured energy expenditure. Intensity includes rest between sets.
  const sports = {
    general:["General fitness", [2.5,4,6],1.4],
    strength:["Strength training",[3,3.5,6],1.8],
    endurance:["Endurance",[3,5,8],1.6],
    mixed:["Mixed sports",[3,4.5,7],1.6]
  };
  function routine(p) {
    const r=p?.routine;
    if (!r || !Object.hasOwn(sports,r.sport) || ![0,1,2,3].includes(r.daily) ||
      ![0,1,2].includes(r.intensity) || !Number.isInteger(r.days) || r.days<0 || r.days>7 ||
      !Number.isInteger(r.minutes) || r.minutes<1 || r.minutes>300) return null;
    return r;
  }
  function proteinFor(p) {
    const r=routine(p);
    return Math.round(p.weight*(r ? (r.days?sports[r.sport][2]:1.0) : 1.8));
  }
  function expenditure(p,bmr) {
    const r=routine(p);
    if (!r) return bmr*activities[p.activity][2];
    const met=sports[r.sport][1][r.intensity];
    return bmr*activities[r.daily][2]+(met-1)*p.weight*r.minutes*r.days/420;
  }
  function growthBand(p) {
    const r=routine(p);
    if (!r || p.age<6) return Math.min(3,p.activity);
    // Only choose a broad activity category for young users. Never add adult exercise calories.
    const minutes=r.days*r.minutes*[.5,1,2][r.intensity];
    return Math.min(3,r.daily+(minutes>=420?2:minutes>=150?1:0));
  }
  // Compare neighbouring activity assumptions, not a statistical confidence interval.
  function range(p) {
    if (!p) return null;
    const variants=[-1,0,1].map(d=>{
      let v={...p};
      if (p.age<18) {
        v.routine=null;
        v.activity=Math.min(3,Math.max(0,growthBand(p)+d));
        return growthEnergy(v);
      }
      const r=routine(p);
      if (r) v.routine={...r,daily:Math.min(3,Math.max(0,r.daily+d))};
      else v.activity=Math.min(4,Math.max(0,p.activity+d));
      return estimate(v)?.tdee;
    });
    if (!variants.every(n=>Number.isFinite(n)&&n>0)) return null;
    return [Math.min(...variants),Math.max(...variants)].map(n=>Math.round(n/50)*50);
  }

  function estimate(p) {
    if (!p || !Number.isInteger(p.age) || p.age < 18 || p.age > 120 ||
        !["Male", "Female"].includes(p.gender) || !activities[p.activity] ||
        !(p.height >= 80 && p.height <= 250 && p.weight > 0 && p.weight <= 500)) return null;
    const bmr = 10*p.weight + 6.25*p.height - 5*p.age + (p.gender === "Male" ? 5 : -161);
    const tdee = expenditure(p,bmr);
    if (bmr <= 0) return null;
    const gain = [200,300,500].includes(p.surplus) ? p.surplus : 200;
    const adjustment = p.goal === "gain" ? gain : p.goal === "lose" ? -Math.min(300, tdee*.1) : 0;
    return { bmr, tdee, suggested: Math.round(tdee + adjustment) };
  }

  function targets(p) {
    const e = estimate(p);
    if (!e) return null;
    const kcal = p.customKcal ?? e.suggested;
    const protein = p.customProtein ?? proteinFor(p);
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
      const [constant,h,w] = growthCoefficients[p.gender][growthBand(p)];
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
  return { nutrients, references, extras, sports, routine, proteinFor, range, activities, meals, settings, estimate, targets, growthEnergy, snapshot, datedPlan, energyFor, dayStatus, planFor, recordPlan, values, totals, wheelProgress, status, upsert };
})();
