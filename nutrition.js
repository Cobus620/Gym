// Uses RISE's selectedDate, local calendar helpers and authenticated saveState.
const Nutrition = (() => {
  const M = NutritionModel;
  const names = ["Calories","Protein","Carbohydrates","Fat"];
  const colours = ["var(--lime)","var(--fed)","var(--rest)","var(--fat)"];
  const tips = [
    "Food labels give energy in kcal or kJ. To convert kJ to kcal, divide by 4.184.",
    "Protein supports muscle repair and growth. One gram provides 4 kcal.",
    "Carbohydrates supply energy for training and everyday activity. One gram provides 4 kcal.",
    "Fat helps the body absorb vitamins A, D, E and K. One gram provides 9 kcal."
  ];
  const el = id => document.getElementById("n-" + id);
  const today = () => localDate(new Date());
  const data = () => state.nutrition;
  const localFoods=RiseFoods.concat(RiseBarcode.localFoods());
  const all = () => localFoods.concat(data().foods);
  const entries = date => state.nutritionEntries.filter(e => e.date === date);
  const format = x => (+x.toFixed(2)).toLocaleString("en-ZA",{maximumFractionDigits:2});
  const unit = i => i ? "g" : "kcal";
  const line = v => v.map((x,i) => format(x)+" "+["kcal","g protein","g carbs","g fat"][i]).join(" · ");
  const option = (value,label) => '<option value="'+escapeHtml(value)+'">'+escapeHtml(label)+'</option>';
  const action = (name,label,id="") => '<button type="button" class="n-link" data-n="'+name+'" data-id="'+escapeHtml(id)+'">'+escapeHtml(label)+'</button>';
  const uid = () => crypto.randomUUID();
  let selected = 0, food, editing, pending = false, lastAdd = "", lastTime = 0;

  const catalogue = new Map(localFoods.map(f=>[f.id,f]));
  function drawBars(day) {
    const refs=M.references(state.profile);
    const stats=M.extras(day,catalogue);
    const count=stats[0].count;
    const missing=stats.some(s=>s.known<count);
    el("coverage").textContent=!count ? "Log a food to see its contribution to each daily reference." :
      missing ? "Some foods lack label values. Counts show how many entries contribute to each total." :
      "All logged foods have values for these nutrients.";
    el("bars").innerHTML=stats.map(({sum,known,count},i)=>{
      const [name,unit]=M.nutrients[i], ref=refs[i];
      const partial=known<count;
      const amount=known ? (sum>0 && sum<.01 ? "&lt;0.01" : format(sum)) : "—";
      const fraction=ref&&known ? Math.min(100,100*sum/ref) : 0;
      const status=!count ? "No entries" : !known ? "No data" : partial ? "Partial · "+known+" of "+count+" entries" : "All entries";
      return '<div class="n-bar'+(partial?' partial':'')+'"><div><strong>'+name+'</strong><span>'+amount+
        (ref?' / '+format(ref):'')+' '+unit+'</span></div><div class="n-track" aria-hidden="true"><i style="width:'+fraction+'%"></i></div>'+
        '<small>'+status+(ref&&known?' · '+Math.round(sum*100/ref)+'% of reference':'')+'</small></div>';
    }).join("");
  }
  function extraFields(prefix) {
    el(prefix+"-extras").innerHTML='<summary>Fibre, vitamins &amp; minerals (optional)</summary><p>Use the same 100 g or 100 ml basis. Leave unknown values blank.</p><div class="n-grid">'+
      M.nutrients.map(([name,unit],i)=>'<label class="field">'+name+' · '+unit+'<input id="n-'+prefix+'-extra-'+i+'" type="number" min="0" max="'+(i===0?100:1000000)+'" step="any" placeholder="Unknown"></label>').join("")+'</div>';
  }
  const readExtras=prefix=>M.nutrients.map((_,i)=>{
    const value=el(prefix+"-extra-"+i).value;
    return value==="" ? null : Number(value);
  });
  function routineDraft() {
    const routine=el("use-routine").checked ? {
      sport:el("sport").value,daily:+el("daily").value,days:+el("training-days").value,
      minutes:+el("training-days").value===0 ? 1 : +el("duration").value,intensity:+el("effort").value
    } : null;
    return {...state.profile,routine};
  }
  function previewRoutine() {
    const p=routineDraft(), r=M.routine(p);
    el("routine-fields").hidden=!p.routine;
    for (const input of el("routine-fields").querySelectorAll("input,select"))
      input.disabled=!p.routine || (p.routine.days===0 && ["n-effort","n-duration"].includes(input.id));
    const ok=(!p.routine || r) && M.snapshot(p);
    el("save-routine").disabled=!ok;
    const range=ok && M.range(p);
    const tipsBySport={
      strength:"Include rests between sets in your effort rating.",
      endurance:"Long sessions can vary a lot. A weekly average can miss the needs of a long training day.",
      mixed:"Average your different sessions across a normal week.",
      general:"Count your workouts separately from walking and everyday tasks."
    };
    el("routine-preview").textContent=!ok ? "Check the training days, minutes, profile and any custom targets." :
      (r ? (r.days ? r.days*r.minutes+" min/week · "+M.sports[r.sport][0] : "No weekly workouts") : "Using profile activity")+
      (p.age<18 ? ". Training volume helps select a broad activity band for growth. The rings show examples." :
        ". Daily movement and average workout effort inform maintenance. Custom targets take precedence.")+
      (r?.days ? " "+tipsBySport[r.sport] : "")+" Changes apply from today.";
    el("range").textContent=range ? (p.age<18?"Daily energy":"Maintenance energy")+" across nearby activity levels · "+
      (range[0]===range[1]?format(range[0]):range.map(format).join("–"))+" kcal/day. This comparison is a guide, not a limit." : "";
  }
  function resetRoutine() {
    const p=state.profile,r=M.routine(p);
    el("routine").hidden=!p || p.age<6;
    el("use-routine").checked=!!r;
    el("daily").value=r?.daily??0;
    el("sport").value=r?.sport??"general";
    el("training-days").value=r?.days??3;
    el("duration").value=r?.minutes??45;
    el("effort").value=r?.intensity??1;
    if (p) previewRoutine();
  }
  function initDetails() {
    for (const prefix of ["custom","scan"]) extraFields(prefix);
    el("sport").innerHTML=Object.entries(M.sports).map(([key,[name]])=>option(key,name)).join("");
    el("routine-form").addEventListener("input",previewRoutine);
    el("routine-form").addEventListener("submit",event=>{
      event.preventDefault();
      const p=routineDraft(), plan=M.snapshot(p);
      if (!plan || (p.routine && !M.routine(p))) return;
      commit(()=>{
        state.profile=p;
        data().history[today()]=plan;
      },()=>{ el("routine").open=false; renderProfile();go(today()); });
    });
  }
  function wheel() {
    const day = entries(selectedDate);
    drawBars(day);
    const {total,goals,ratios,plan:target,energy} = M.wheelProgress(state,selectedDate,day);
    const percent = r => format(r < 1 ? Math.min(99.99,r*100) : r*100)+"%";
    const previous = el("wheel").querySelectorAll(".n-arc");
    const rings = ratios.map((r,i) => {
      const start = previous[i]?.getAttribute("stroke-dasharray") || "0 100";
      const end = Math.min(100,r*100)+" 100";
      const motion = start === end ? "" : ' style="--arc-start:'+start+'"';
      const base = 'cx="150" cy="150" r="'+(136-i*18)+'" fill="none" stroke-width="12"';
      const style = 'style="--tone:'+colours[i]+'"';
      return '<g opacity="'+(i===selected?1:.72)+'" '+style+' data-n="ring" data-id="'+i+'"><circle '+base+' stroke="currentColor" opacity=".14"/>'+
        '<circle '+base+' class="n-arc" stroke="currentColor" pathLength="100" stroke-linecap="round" stroke-dasharray="'+
        end+'" opacity="'+(r ? 1 : 0)+'"'+motion+'/></g>';
    }).join("");
    el("wheel").innerHTML = '<svg viewBox="0 0 300 300" aria-hidden="true">'+rings+'</svg>'+
      '<div style="--tone:'+colours[selected]+'"><span>'+names[selected]+'</span><b>'+format(total[selected])+'</b>'+
      '<small>'+unit(selected)+(goals[selected] ? ' · '+percent(ratios[selected]) : ' logged')+'</small></div>';
    el("summary").innerHTML = names.map((name,i) => {
      const delta = goals[i]-total[i];
      const progress = ratios[i] == null ? "" : percent(ratios[i]) +
        (!target ? " of estimate" : delta <= 0 ? " · Goal reached" : " · "+format(delta)+" "+unit(i)+" left");
      return '<button data-n="metric" data-id="'+i+'" aria-pressed="'+(selected===i)+'" style="--tone:'+colours[i]+'">'+
        '<span><i></i>'+name+'</span><strong>'+format(total[i])+(goals[i]?' / '+format(goals[i]):'')+' '+unit(i)+'</strong>'+
        (progress ? '<small>'+progress+'</small>' : '')+'</button>';
    }).join("");
    el("detail").textContent = tips[selected];
    if (!target) {
      el("detail").innerHTML += '<div class="n-breakdown">'+M.meals.map((m,i) => {
        const amount = M.totals(day.filter(e => e.meal===m))[selected];
        return '<button class="n-link" data-n="meal-info" data-id="'+i+'" style="--tone:'+colours[i]+'"><i></i>'+m+' '+format(amount)+' '+unit(selected)+'</button>';
      }).join("")+'</div>';
    }
    const adult = !!M.estimate(state.profile);
    const complete = M.dayStatus(state,selectedDate,day) === "complete";
    el("settings").textContent = adult ? "Target settings" : "Edit profile";
    el("plan").hidden = !adult;
    el("energy-guide").hidden = !energy;
    el("energy-guide").classList.toggle("reached",complete);
    el("energy-guide").textContent = energy
      ? (target ? "Daily goal · " : "Estimated daily needs · about ") + format(energy) + " kcal" +
        (complete ? (target ? "  ✓ Goals met" : "  ✓ Estimate reached") : "")
      : "";
    el("note").textContent = target
      ? "These are estimates. Compare activity levels in Training & daily activity."
      : energy ? "Macro rings illustrate one possible split during growth. Tap a ring for meal totals. Needs vary from day to day."
      : adult || M.growthEnergy(state.profile) ? "This date has no recorded estimate. Select a nutrient for amounts by meal."
      : "Complete your height, starting weight, date of birth, gender and activity in Edit profile for a daily estimate.";
    if (selectedDate===today() && energy) {
      const range=M.range(state.profile);
      if (range && range[0]!==range[1]) {
        el("note").textContent+=" "+(target?"Maintenance":"Energy")+" across nearby activity levels · "+range.map(format).join("–")+" kcal/day.";
      }
    }
    el("legend").textContent = target
      ? "The ring fills when you reach your protein goal and get close to your calorie, carb and fat targets."
      : energy ? "The ring stays full once you reach your daily energy estimate."
      : "A dashed ring marks a food log. A complete profile enables daily estimates.";
  }

  function planDraft() {
    const p = {...state.profile,goal:el("goal").value,surplus:+el("surplus").value};
    for (const key of ["Kcal","Protein","Fat"]) {
      p["custom"+key] = +el(key.toLowerCase()).value || null;
    }
    return p;
  }
  function preview(changed) {
    el("gain").hidden = el("goal").value !== "gain";
    if (changed === "goal" || changed === "surplus") el("kcal").value = "";
    let p = planDraft();
    const e = M.estimate(p);
    if (!e) return;
    const energy = p.customKcal || e.suggested;
    const protein = p.customProtein || M.proteinFor(p);
    const fat = p.customFat || Math.round(energy*.28/9);
    if (changed === "carbs" && el("carbs").value) {
      el("protein").value = protein;
      el("fat").value = fat;
      el("kcal").value = 4*(protein + Number(el("carbs").value)) + 9*fat;
      p = planDraft();
    } else if (changed !== "carbs") el("carbs").value = "";
    el("estimate").textContent = "Estimated daily target for your goal · "+format(e.suggested)+" kcal";
    const plan = M.targets(p);
    el("kcal").placeholder = e.suggested;
    el("protein").placeholder = M.proteinFor(p);
    el("fat").placeholder = Math.round(energy*.28/9);
    el("carbs").placeholder = plan ? plan[2] : "";
    el("preview").textContent = plan ? line(plan) :
      "Check your calorie and fat targets. Leave room for carbs, or clear the fields to use estimates.";
    el("apply").disabled = !plan;
  }
  function resetPlan(auto=false) {
    const p = state.profile;
    if (!M.estimate(p)) return;
    el("goal").value = p.goal || "maintain";
    el("surplus").value = p.surplus || 200;
    for (const key of ["Kcal","Protein","Fat"]) el(key.toLowerCase()).value = auto ? "" : p["custom"+key] || "";
    preview();
  }

  let foodFilter="all";
  function resetPicker() {
    foodFilter="all";
    food = editing = null;
    el("item").hidden = true;
    el("picker-title").textContent = "Log food";
    el("search").value = "";
    el("group").value = "";
    el("amount").disabled = true;
    el("qty").value = 1;
    results();
  }
  // Alternative names point to the same food and saved favourites.
  const foodAliases={
    "18158":"cookies biscuits koekies choc chip biscuits",
    "20322":"mieliemeel mielie meal","extra-french-fries":"slap chips hot chips",
    "pap":"mieliepap mielie meal maize porridge","extra-samp-cooked":"stampmielies",
    "meal-umngqusho":"samp beans umngqusho isitambu","za-maas":"amasi maas sour milk",
    "meal-braaibroodjie":"braai broodjie toasted cheese","wors":"braai sausage",
    "extra-vetkoek-plain":"magwinya amagwinya fat cake","meal-vetkoek-mince":"magwinya fat cake",
    "01129":"boiled eggs eiers","09037":"avo avocado","16098":"peanut butter grondboontjiebotter",
    "14066":"whey shake","14148":"coke cooldrink soda","14210":"espresso coffee",
    "21091":"cheese burger","21102":"chicken sandwich","21118":"hotdog"
  };
  let onlineRequest, nextSearch=0;
  function clearOnline() {
    onlineRequest?.abort();
    onlineRequest=null;
    el("online").hidden=true;
    el("online-search").disabled=false;
    el("online-status").textContent="";
    el("online-results").replaceChildren();
  }
  async function searchOnline() {
    const query=el("search").value.trim(), owner=activeAccountId;
    if(query.length<2 || onlineRequest) return;
    const status=el("online-status");
    if(!navigator.onLine) { status.textContent="Offline. Use the foods on this device."; return; }
    if(Date.now()<nextSearch) { status.textContent="Wait a few seconds before searching again."; return; }
    nextSearch=Date.now()+6100;
    const controller=onlineRequest=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    el("online-search").disabled=true;
    el("online-results").replaceChildren();
    status.textContent="Searching Open Food Facts…";
    try {
      const items=await RiseBarcode.search(query,controller.signal);
      if(onlineRequest!==controller || owner!==activeAccountId) return;
      const score=rankSearch(query);
      const rank=p=>Math.min(score(p.name),score(p.brand+" "+p.name));
      items.sort((a,b)=>rank(a)-rank(b));
      status.textContent=items.length ? "Choose your product and check its label before saving." : "No products found. Try a shorter name or enter the label.";
      el("online-results").innerHTML=items.map(p=>action("lookup-code",[p.brand,p.name,p.code].filter(Boolean).join(" · "),p.code)).join("");
    } catch {
      if(onlineRequest===controller && owner===activeAccountId) status.textContent="Online search unavailable. Try a barcode or add a custom food.";
    } finally {
      clearTimeout(timeout);
      if(onlineRequest===controller) { onlineRequest=null; el("online-search").disabled=false; }
    }
  }
  function results(limit=36) {
    if (typeof limit!=="number") limit=36;
    for (const button of el("log").querySelectorAll('[data-n="filter"]')) {
      button.setAttribute("aria-pressed",String(button.dataset.id===foodFilter));
    }
    const normal = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[-’']/g,"");
    const q = normal(el("search").value.trim()).replace(/\byogurt/g,"yoghurt")
      .replace(/\bsoy milk/g,"soya milk").replace(/\bdonut/g,"doughnut")
      .replace(/\bground beef/g,"beef mince").replace(/\bground chicken/g,"chicken mince")
      .replace(/\bmielies\b/g,"sweetcorn").replace(/\bhoender\b/g,"chicken")
      .replace(/\brys\b/g,"rice").replace(/\bmelk\b/g,"milk").replace(/\bbrood\b/g,"bread")
      .replace(/\baartappels?\b/g,"potato").replace(/\bkaas\b/g,"cheese");
    clearOnline();
    const barcode=RiseBarcode.normalize(el("search").value);
    el("online").hidden=!!barcode || q.length<2;
    if(barcode) {
      const saved=data().foods.find(f=>f.barcode && RiseBarcode.key(f.barcode)===RiseBarcode.key(barcode));
      el("results").innerHTML=saved ? action("pick",saved.name,saved.id) :
        action("lookup-code","Look up "+barcode,barcode);
      el("results").hidden=false;
      el("item").hidden=true;
      return;
    }
    const score=rankSearch(q);
    const scores=new Map();
    const group = el("group").value;
    const recent = new Map();
    if (foodFilter==="recent") {
      const now=today();
      for (const item of state.nutritionEntries) {
        if (item.type==="food" && item.date<=now && item.date>=(recent.get(item.food)||"")) {
          recent.delete(item.food);
          recent.set(item.food,item.date);
        }
      }
    }
    const matches = all().filter(f => {
      if (foodFilter==="recent" && !recent.has(f.id)) return false;
      if (foodFilter==="favourites" && !data().favourites.includes(f.id)) return false;
      const inGroup = !group || f.group === group ||
        (group==="Breakfast" && ["09040","09003"].includes(f.id)) ||
        (group==="Other" && f.id==="16098") ||
        (group==="Legumes" && ["extra-chickpeas-cooked","extra-lentils-cooked","16335"].includes(f.id)) ||
        (group==="Nuts & seeds" && ["12061","extra-cashews","extra-peanuts-dry-roasted","extra-mixed-nuts"].includes(f.id)) ||
        (group==="Drinks" && ["milk","extra-low-fat-milk-2","14209"].includes(f.id));
      if (!inGroup) return false;
      if (!q || f.barcode?.includes(q)) return true;
      const value=score(f.name,(foodAliases[f.id] || "")+(/biscuits/i.test(f.name)?" cookies koekies":""));
      scores.set(f,value);
      return Number.isFinite(value);
    });
    if (foodFilter==="recent") {
      const order=new Map([...recent.keys()].map((id,index)=>[id,index]));
      matches.sort((a,b)=>recent.get(b.id).localeCompare(recent.get(a.id)) || order.get(b.id)-order.get(a.id));
    }
    if (q) {
      matches.sort((a,b)=>(scores.get(a)??0)-(scores.get(b)??0));
    }
    const list=el("results");
    const previousTop=limit>36 ? list.scrollTop : 0;
    const empty=foodFilter==="recent" && !recent.size ? "Your logged foods will appear here." :
      foodFilter==="favourites" && !data().favourites.length ? "Choose a food and tap Favourite to save it here." :
      "No matches. Try All or change the search or category.";
    list.innerHTML=matches.slice(0,limit).map(f=>action("pick",f.name,f.id)).join("") || "<p>"+empty+"</p>";
    if(matches.length>limit) list.insertAdjacentHTML("beforeend",action("more-foods","Show more · "+(matches.length-limit)+" left",String(limit)));
    list.scrollTop=previousTop;
    if(limit>36) list.children[limit-36]?.focus({preventScroll:true});
    el("results").hidden = false;
    el("item").hidden = true;
  }
  function star() {
    el("star").textContent = data().favourites.includes(food.id) ? "★ Favourite" : "☆ Favourite";
  }
  function pick(f,old=null) {
    if (!f) return;
    clearOnline();
    food = f;
    if (old) editing = old;
    el("item").hidden = false;
    el("results").hidden = true;
    el("food").textContent = f.name;
    el("source").textContent = f.source+" · per 100 "+f.unit+" · "+line(f.base)+". Portion weights are approximate.";
    el("portion").innerHTML = f.portions.map(([label,a],i) => option(i,(label===a+" "+f.unit?"":label+" · ")+displayMass(a)+" "+f.unit)).join("")+option("custom","Custom "+f.unit);
    const match = old ? f.portions.findIndex(([label,a]) => a===old.amount && label===old.portion) : 0;
    el("portion").value = match < 0 ? "custom" : String(match);
    el("manual").querySelector("span").textContent = "AMOUNT · "+f.unit.toUpperCase();
    el("amount").value = displayMass(old?.amount || 100);
    el("qty").value = old?.qty || 1;
    if (old) el("meal").value = old.meal;
    el("picker-title").textContent = editing ? "Edit food" : "Log food";
    el("submit").textContent = (editing ? "Update" : "Add")+" · "+formatDate(selectedDate,{day:"numeric",month:"short"});
    star();
    calculate();
  }
  function calculate() {
    if (!food) return;
    const portion = food.portions[el("portion").value];
    el("manual").hidden = el("amount").disabled = !!portion;
    el("amount").required = !portion;
    const amount = portion ? portion[1] : roundedMass(el("amount").value);
    const qty = +el("qty").value;
    const valid = amount>=.01 && amount<=10000 && qty>=.01 && qty<=100;
    for(const button of el("item").querySelectorAll('[data-n="quantity"]')) button.setAttribute("aria-pressed",String(+button.dataset.id===qty));
    el("submit").disabled = !valid;
    el("calc").textContent = valid ? displayMass(amount*qty)+" "+food.unit+"  ·  "+line(M.values(food.base,amount,qty)) : "Check the portion and quantity.";
    if (valid) return {type:"food",food:food.id,extra:food.extra??null,base:food.base,portion:portion?.[0]||"Custom",amount,qty,meal:el("meal").value,date:selectedDate};
  }
  function label(item) {
    const f = all().find(f => f.id===item.food);
    return (item.recipeName ? item.recipeName+" · " : "")+(f?.name || "Food")+" · "+format(item.qty)+" × "+item.portion+" ("+displayMass(item.amount*item.qty)+" "+(f?.unit || "g")+")";
  }
  function mealEntries(date,meal) {
    return entries(date).filter(e => e.type==="food" && e.meal===meal);
  }
  function meals() {
    const day = entries(selectedDate);
    el("meals-title").textContent = selectedDate===today() ? "Today’s meals" : "Meals · "+formatDate(selectedDate);
    $("#nutrition-list").innerHTML = [...M.meals,"Earlier entries"].map(meal => {
      const legacy = meal==="Earlier entries";
      const items = legacy ? day.filter(e => e.type!=="food") : mealEntries(selectedDate,meal);
      if (legacy && !items.length) return "";
      return '<div class="n-meal"><div class="n-head"><strong>'+meal+'</strong><div class="n-line">'+
        (legacy ? "" : (items.length ? action("save","Save meal",meal) : "")+action("add","＋ Add",meal))+'</div></div>'+
        (legacy ? '<p>Original entries had no food values and are excluded from totals.</p>' : "")+
        items.map(e => '<div class="n-row"><div>'+escapeHtml(legacy ? nutritionEntryLabel(e) : label(e))+
          (legacy ? "" : '<p>'+line(M.values(e.base,e.amount,e.qty))+'</p>')+'</div><div class="n-line">'+
          (legacy ? "" : action("edit","Edit",e.id))+action("delete","Remove",e.id)+'</div></div>').join("")+'</div>';
    }).join("");
  }
  // Recipes share the saved-meal storage and the same offline save transaction.
  function closeRecipe() {
    el("recipe").hidden = true;
    el("recipe").reset();
    delete el("recipe").dataset.id;
    el("ingredients").replaceChildren();
    el("recipe-total").textContent = "";
  }
  function ingredient(item) {
    const row = document.createElement("div");
    row.className = "n-grid";
    const foods = all().sort((a,b)=>a.name.localeCompare(b.name));
    row.innerHTML = '<label class="field">FOOD<select required>'+option("","Choose food")+
      foods.map(f=>option(f.id,f.name)).join("")+'</select></label>'+
      '<label class="field"><span>AMOUNT</span><input type="number" required min="0.01" max="10000" step="any"></label>'+
      action("remove-ingredient","Remove");
    const select = row.querySelector("select");
    const amount = row.querySelector("input");
    function update() {
      const f = all().find(f=>f.id===select.value);
      row.querySelector("span").textContent = f ? "AMOUNT · "+f.unit.toUpperCase() : "AMOUNT";
      amount.disabled = !f;
      amount.value = f ? displayMass(f.portions[0][1]) : "";
    }
    select.onchange = () => { update(); previewRecipe(); };
    if (item) select.value = item.food;
    update();
    if (item) amount.value = displayMass(item.amount*item.qty);
    el("ingredients").append(row);
  }
  function previewRecipe() {
    const items = [];
    for (const row of el("ingredients").children) {
      const f = all().find(f=>f.id===row.querySelector("select").value);
      const amount = roundedMass(row.querySelector("input").valueAsNumber);
      if (f && amount>=0.01 && amount<=10000) {
        items.push({type:"food",food:f.id,amount,qty:1,extra:f.extra??null,base:f.base,portion:"Custom",meal:el("recipe-meal").value});
      }
      row.querySelector("button").disabled = el("ingredients").childElementCount<=2;
    }
    el("recipe-total").textContent = items.length ? "Recipe total · "+line(M.totals(items)) : "Choose at least two foods.";
    return items;
  }
  function openRecipe(saved) {
    if (!el("recipe").hidden && !confirm("Discard unsaved recipe changes?")) return;
    closeRecipe();
    el("recipe").hidden = false;
    if (saved) {
      el("recipe").dataset.id = saved.id;
      el("recipe-name").value = saved.name;
      el("recipe-meal").value = saved.meal;
      saved.items.forEach(ingredient);
    } else {
      ingredient();
      ingredient();
    }
    previewRecipe();
    scroll("recipes");
    el("recipe-name").focus();
  }
  function saveRecipe(event) {
    event.preventDefault();
    const id = el("recipe").dataset.id || uid();
    const name = el("recipe-name").value.trim();
    const items = previewRecipe();
    if (!name || data().meals.some(m=>m.id!==id && m.name.toLowerCase()===name.toLowerCase()))
      return alert("Choose a unique recipe name.");
    if (items.length<2 || items.length!==el("ingredients").childElementCount)
      return alert("Check each ingredient and amount.");
    el("recipe-search").value="";
    const recipe = {id,name,recipe:true,meal:el("recipe-meal").value,items};
    return commit(()=> {
      data().meals = [...data().meals.filter(m=>m.id!==id),recipe];
    },closeRecipe);
  }
  function recipeList() {
    const recipes=data().meals.filter(m=>m.recipe);
    const foods=new Map(all().map(f=>[f.id,f]));
    el("recipe-filter").hidden=!recipes.length;
    const query=el("recipe-search").value.trim().toLowerCase();
    const score=rankSearch(query);
    const matching=recipes.map(m=>({m,score:score(m.name,m.items.map(i=>foods.get(i.food)?.name||"").join(" "))}))
      .filter(x=>Number.isFinite(x.score)).sort((a,b)=>a.score-b.score).map(x=>x.m);
    el("recipe-list").innerHTML = matching.map(m=>
      '<div class="n-row"><div><strong>'+escapeHtml(m.name)+'</strong><p>'+
      escapeHtml(m.items.map(i=>{
        const f = foods.get(i.food);
        return displayMass(i.amount*i.qty)+" "+(f?.unit||"g")+" "+(f?.name||"Food");
      }).join(" • "))+'</p><p>'+line(M.totals(m.items))+'</p></div>'+
      '<div class="n-line"><label class="field">MEAL<select>'+
      M.meals.map(x=>'<option'+(x===m.meal?" selected":"")+'>'+x+'</option>').join("")+
      '</select></label>'+action("log-recipe","Log recipe",m.id)+action("edit-recipe","Edit",m.id)+
      action("delete-recipe","Delete",m.id)+'</div></div>').join("") ||
      (recipes.length ? "<p>No matching recipes. Try a different name or ingredient.</p>" : "<p>Combine foods and save them under a name to log together later.</p>");
  }

  function library() {
    recipeList();
    const favs = all().filter(f => data().favourites.includes(f.id) || f.group==="Custom");
    el("library").innerHTML = '<h3>My Foods</h3>'+
      (favs.map(f => action("pick",(data().favourites.includes(f.id)?"★ ":"")+f.name,f.id)).join("") || '<p>Scanned products, custom foods and favourites appear here.</p>')+
      '<h3>Saved meals</h3>'+(data().meals.filter(m=>!m.recipe).map(m => '<div class="n-row"><div>'+escapeHtml(m.name)+'<p>'+m.meal+' · '+line(M.totals(m.items))+'</p></div><div class="n-line">'+action("reuse","Log meal",m.id)+action("forget","Remove",m.id)+'</div></div>').join("") || '<p>Use Save meal beside any meal you’ve logged.</p>');
  }

  function draw() {
    $("#nutrition-date").value = selectedDate;
    $('[data-n="today"]').textContent=selectedDate===today() ? "Today" : "Go to today";
    $("#nutrition-date-title").textContent = (selectedDate===today()?"Today · ":"")+formatDate(selectedDate);
    wheel();
    meals();
    library();
    renderCalendar();
    renderSelectedDay();
  }
  function render() {
    resetPicker();
    resetPlan();
    resetRoutine();
    el("copy").hidden = true;
    el("plan").open = el("custom").open = el("routine").open = false;
    draw();
  }
  function clear() {
    clearOnline();
    endScan();
    if (el("day-dialog").open) el("day-dialog").close();
    returnPicker();
    closeRecipe();
    el("recipe-search").value="";
    el("recipe-list").replaceChildren();
    selected = 0;
    lastAdd = "";
    food = editing = null;
    for (const id of ["log","routine-form","target-form","custom-form","copy"]) el(id).reset();
    for (const id of ["bars","coverage","range","routine-preview","wheel","summary","energy-guide","detail","library","results","source","food","calc","estimate","preview","copy-list","days","note","portion"]) el(id).replaceChildren();
    for (const id of ["kcal","protein","carbs","fat"]) el(id).placeholder="";
    $("#nutrition-list").replaceChildren();
    $("#nutrition-date").value = "";
    $("#nutrition-date-title").textContent = "";
    el("meals-title").textContent = "";
    el("plan").hidden = el("copy").hidden = true;
    $("#selected-day-content").replaceChildren();
    $("#calendar-days").replaceChildren();
    el("item").hidden = true;
    selectedDate = today();
    visibleMonth = new Date();
  }
  // Keep a single picker and one save path for Overview and Nutrition.
  function returnPicker() {
    if (el("picker").parentElement !== el("day-dialog")) return;
    el("picker-home").after(el("picker"));
  }
  function openDayFood() {
    if (!requireDay()) return;
    if (pending || !isAuthenticated || !state.profile) return;
    resetPicker();
    el("custom").open = false;
    el("day-heading").textContent = "Food · " + formatDate(selectedDate);
    el("day-dialog").appendChild(el("picker"));
    el("day-dialog").showModal();
    el("day-dialog").scrollTop = 0;
    el("search").focus({preventScroll:true});
  }
  function scroll(id) {
    el(id).scrollIntoView({block:"start"});
  }
  function go(date) {
    if (!date || !isAuthenticated || !state.profile) return;
    selectedDate = date;
    visibleMonth = dateFromKey(date);
    render();
    scroll("top");
  }

  // Optimistically update only the active vault. Restore it if the transaction fails.
  async function commit(change,after) {
    if (pending || !isAuthenticated || !activeAccountId) return;
    if (writingVault) { lastAdd = ""; return alert("A save is in progress. Try again in a moment."); }
    const owner = activeAccountId;
    const before = {nutrition:structuredClone(data()),nutritionEntries:state.nutritionEntries,profile:state.profile};
    pending = true;
    $("#nutrition-view").inert = true;
    try {
      change();
      draw();
      await saveState();
    } catch (err) {
      if (owner===activeAccountId) {
        Object.assign(state,before);
        lastAdd = "";
        draw();
        if (food) star();
        window.alert(err.message || "Could not save nutrition changes.");
      }
      return;
    } finally {
      pending = false;
      $("#nutrition-view").inert = false;
    }
    if (owner===activeAccountId) after?.();
  }
  function log(items) {
    if (!canLogFood(selectedDate)) return window.alert("Choose yesterday, today or tomorrow to log food.");
    if (!items.length) return;
    const signature = JSON.stringify([selectedDate,items]);
    if (signature===lastAdd && Date.now()-lastTime<1800) return;
    lastAdd = signature;
    lastTime = Date.now();
    const batch = items.map(e => ({...e,date:selectedDate,id:e.id || uid()}));
    return commit(() => {
      M.recordPlan(state,selectedDate);
      state.nutritionEntries = M.upsert(state.nutritionEntries,batch);
    },() => {
      resetPicker();
      el("copy").hidden = true;
      if (el("day-dialog").open) el("day-dialog").close();
      else scroll("top");
    });
  }
  function template(items) {
    return items.map(({id,date,...rest}) => rest);
  }
  function copyPreview() {
    const items = mealEntries(el("from").value,el("from-meal").value);
    el("copy-list").textContent = items.length ? items.map(label).join(" • ") : "No foods in this meal.";
    el("copy").querySelector("button").disabled = !items.length || el("from").value>=selectedDate;
    return items;
  }
  function click(event) {
    const button = event.target.closest("[data-n]");
    if (!button || pending || !isAuthenticated) return;
    const {n,id} = button.dataset;
    const findFood = key => all().find(f => f.id===key);
    const old = entries(selectedDate).find(e => e.id===id);
    const saved = data().meals.find(m => m.id===id);
    switch(n) {
      case "filter": foodFilter=id; results(); break;
      case "quantity": el("qty").value=id; calculate(); break;
      case "more-foods": results(Number(id)+36); break;
      case "lookup-code": openScan(false,id); break;
      case "scan-food": openScan(false); break;
      case "scan-recipe": openScan(true); break;
      case "new-recipe": openRecipe(); break;
      case "edit-recipe": openRecipe(saved); break;
      case "cancel-recipe": closeRecipe(); break;
      case "ingredient": ingredient(); previewRecipe(); break;
      case "remove-ingredient": button.closest(".n-grid").remove(); previewRecipe(); break;
      case "log-recipe": {
        const meal = button.closest(".n-row").querySelector("select").value;
        if (saved && confirm("Log "+saved.name+" for "+meal+" on "+formatDate(selectedDate)+"?"))
          return log(saved.items.map(item=>({...item,meal,recipeName:saved.name})));
        break;
      }
      case "delete-recipe":
        if (saved && confirm("Delete "+saved.name+"? Logged foods will stay.")) return commit(()=>{
          data().meals = data().meals.filter(m=>m!==saved);
        },()=>{ if (el("recipe").dataset.id===id) closeRecipe(); });
        break;
      case "today": go(today()); break;
      case "ring":
      case "metric":
        selected=+id;
        wheel();
        el("summary").children[selected].focus({preventScroll:true});
        break;
      case "meal-info":
        el("detail").firstChild.textContent = M.meals[id]+" · "+line(M.totals(mealEntries(selectedDate,M.meals[id])));
        break;
      case "settings":
        if (el("plan").hidden) $("#edit-profile").click();
        else { el("plan").open = true; scroll("plan"); }
        break;
      case "auto": resetPlan(true); break;
      case "pick":
        if (button.closest("#n-library")) resetPicker();
        pick(findFood(id)); scroll("picker"); break;
      case "cancel": resetPicker(); break;
      case "add": resetPicker(); el("meal").value=id; scroll("picker"); el("search").focus(); break;
      case "star":
        if (food) return commit(() => {
          const list = data().favourites;
          data().favourites = list.includes(food.id) ? list.filter(x=>x!==food.id) : [...list,food.id];
          star();
        });
        break;
      case "custom": el("custom").open=true; scroll("custom"); el("name").focus(); break;
      case "edit":
        if (old) { pick(findFood(old.food),old); scroll("picker"); }
        break;
      case "delete":
        if (old && confirm("Remove this entry from "+formatDate(selectedDate)+"?")) return commit(() => {
          state.nutritionEntries = state.nutritionEntries.filter(e => e!==old);
          lastAdd = "";
        },resetPicker);
        break;
      case "save": {
        const items = template(mealEntries(selectedDate,id));
        const name = prompt("Name this "+id.toLowerCase())?.trim().slice(0,64);
        if (!name || !items.length) break;
        if (data().meals.some(m => m.name.toLowerCase()===name.toLowerCase())) return alert("That meal name is already saved.");
        return commit(() => data().meals.push({id:uid(),name,meal:id,items}));
      }
      case "reuse":
        if (saved && confirm("Add "+saved.name+" to "+saved.meal+" on "+formatDate(selectedDate)+"?")) return log(saved.items);
        break;
      case "forget":
        if (saved && confirm("Remove this saved meal? Logged foods will stay.")) return commit(() => {
          data().meals = data().meals.filter(m => m!==saved);
        });
        break;
      case "copy": {
        el("copy").hidden = !el("copy").hidden;
        const date = dateFromKey(selectedDate);
        date.setDate(date.getDate()-1);
        el("from").max = localDate(date);
        const latest = state.nutritionEntries.filter(e=>e.type==="food" && e.date < selectedDate).sort((a,b)=>b.date.localeCompare(a.date))[0];
        el("from").value = latest?.date || localDate(date);
        el("from-meal").value = latest?.meal || M.meals[0];
        copyPreview();
        break;
      }
      case "prev": case "next":
        visibleMonth = new Date(visibleMonth.getFullYear(),visibleMonth.getMonth()+(n==="prev"?-1:1),1);
        renderCalendar();
        break;
    }
  }
  let typingTimer, camera, request, scanOwner, recipeMode, reviewed, scanGeneration=0;
  const nutrients=["scan-kcal","scan-protein","scan-carbs","scan-fat"];
  function stopCamera() {
    camera?.abort();
    camera=null;
    el("camera").hidden=true;
    el("resume-preview").hidden=true;
    el("resume-preview").onclick=null;
    el("camera-help").hidden=false;
    el("camera-help").open=false;
    el("capture").hidden=true;
    el("zoom").hidden=true;
    el("zoom").onclick=null;
    el("camera-toggle").textContent="Allow camera & scan";
  }
  function resetScan() {
    clearTimeout(typingTimer);
    scanGeneration++;
    request?.abort();
    request=null;
    reviewed=null;
    el("review").hidden=true;
    el("find-name").hidden=true;
    el("scan-status").textContent="";
  }
  function endScan() {
    stopCamera();
    resetScan();
    scanOwner=null;
    el("code").value="";
    el("review").reset();
    if (el("scan").open) el("scan").close();
  }
  function cameraProblem(message,blocked=false){
    stopCamera();
    el("scan-status").textContent=message+" You can also take a photo or enter the digits.";
    el("camera-help").hidden=false;
    el("camera-help").open=blocked;
    el("camera-toggle").textContent="Retry camera";
    el("scan-status").scrollIntoView({block:"nearest"});
  }
  async function startCamera() {
    el("camera-help").hidden=true;
    el("camera-help").open=false;
    resetScan();
    el("code").value="";
    camera=new AbortController();
    const signal=camera.signal;
    el("scan").scrollTop=0;
    el("camera-toggle").textContent="Cancel";
    el("scan-status").textContent="Allow camera access when prompted…";
    const timeout=setTimeout(()=>{
      if (signal.aborted) return;
      cameraProblem("Camera timed out. Check site permissions, then retry.",true);
    },45000);
    signal.addEventListener("abort",()=>clearTimeout(timeout),{once:true});
    try {
      if(window.isSecureContext===false) return cameraProblem("Open ASCND over HTTPS to use the camera.");
      if(!navigator.mediaDevices?.getUserMedia) return cameraProblem("Live camera unavailable in this browser. Open ASCND in Safari or Chrome.",true);
      el("camera").hidden=false;
      await RiseBarcode.camera(el("video"),signal,code=>{
        if(signal.aborted) return;
        el("code").value=code;
        lookupCode();
      },message=>{
        if (!signal.aborted) el("scan-status").textContent=message;
      },()=>new Promise((resolve,reject)=>{
        const button=el("resume-preview");
        el("scan-status").textContent="Access granted. Tap Show camera preview to start scanning.";
        button.hidden=false;
        button.onclick=async()=>{
          try { await el("video").play(); }
          catch { reject(Error("Preview unavailable")); return; }
          if(signal.aborted) return;
          button.hidden=true;
          button.onclick=null;
          resolve();
        };
        signal.addEventListener("abort",resolve,{once:true});
      }));
      if (signal.aborted) return;
      if (document.hidden) {
        cameraProblem("Camera paused while the app was hidden. Retry with ASCND open.");
        return;
      }
      el("camera-toggle").textContent="Stop camera";
      el("capture").hidden=false;
      el("capture").disabled=false;
      el("scan-status").textContent="Scanning… Line up the bars across the centre line. Leave white space at both ends.";
      const track=el("video").srcObject?.getVideoTracks?.()[0];
      track?.addEventListener?.("ended",()=>{
        if (signal.aborted) return;
        stopCamera();
        el("scan-status").textContent="Camera disconnected. Tap Allow camera & scan to retry.";
      },{once:true});
      let zoom;
      try { zoom=track?.getCapabilities?.().zoom; } catch { return; }
      if (zoom?.max>1 && zoom.min<=1) {
        const button=el("zoom");
        button.hidden=false;
        button.textContent="Zoom in";
        let enlarged=false;
        button.onclick=async()=>{
          const target=enlarged ? 1 : Math.min(zoom.max,2);
          try {
            await track.applyConstraints({advanced:[{zoom:target}]});
            if (signal.aborted) return;
            enlarged=!enlarged;
            button.textContent=enlarged?"Reset zoom":"Zoom in";
          } catch { if (!signal.aborted) button.hidden=true; }
        };
      }
    } catch (error) {
      if (signal.aborted) return;
      const blocked=["NotAllowedError","SecurityError","PermissionDeniedError"].includes(error.name);
      const reason=blocked ? "Camera access is blocked. Follow the steps below, then tap Retry camera." :
        error.name==="NotReadableError" ? "Close other apps using the camera and retry." :
        error.name==="NotFoundError" ? "No camera detected." :
        error.name==="NotSupportedError" ? "This browser does not support live camera access. Open the site in Safari or Chrome." :
        "Camera couldn’t start. Check the browser’s camera permission.";
      cameraProblem(reason,blocked);
    } finally { clearTimeout(timeout); }
  }
  function openScan(recipe,code="") {
    scanOwner=activeAccountId;
    recipeMode=recipe;
    el("scan").showModal();
    el("scan").scrollTop=0;
    el("scan-close").focus();
    if(code) {
      el("code").value=code;
      lookupCode();
    } else startCamera();
  }
  function codeHint() {
    const digits=el("code").value.trim().replace(/[\s-]/g,"");
    if(!digits) return "Enter the digits printed below the bars.";
    if(!/^\d+$/.test(digits)) return "Use only the numbers printed below the bars.";
    if([8,12,13,14].includes(digits.length)) return "Check all "+digits.length+" digits, including the first and last. The check digit doesn’t match.";
    return digits.length+" digits entered. Include the small digits on both ends. Use 8, 12, 13 or 14 digits.";
  }
  async function lookupCode() {
    stopCamera();
    resetScan();
    const code=RiseBarcode.normalize(el("code").value);
    const status=el("scan-status");
    if(!code) {
      status.textContent=codeHint();
      return;
    }
    el("code").value=code;
    el("code").blur?.();
    const saved=data().foods.find(f=>f.barcode && RiseBarcode.key(f.barcode)===RiseBarcode.key(code));
    let info=RiseBarcode.localProduct(code),source=saved?.source || "Your label";
    if(saved) {
      info={...saved,name:saved.product || saved.name,serving:saved.portions[0][1]};
      status.textContent="From My Foods. Changes apply to future entries.";
    } else if(info) {
      source=info.source;
      status.textContent=source+". Check your label and serving size before saving.";
    } else if(navigator.onLine===false) {
      status.textContent="Offline. Enter the values on the packaging to save this food.";
    } else {
      status.textContent="Looking up "+code+"…";
      const controller=request=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),8500);
      try {
        info=await RiseBarcode.lookup(code,controller.signal);
        if(request!==controller || scanOwner!==activeAccountId) return;
        if(info) source="Open Food Facts · ODbL";
        if(!info) status.textContent="Barcode read, but this product isn’t in Open Food Facts. Search by name or enter the label once to remember this barcode.";
        else if(info.base.every(v=>v===null)) status.textContent="Product found, but nutrition values are missing. Enter them from the label once to save them.";
        else if(info.base.includes(null)) status.textContent="Some nutrition values are missing. Fill in the blanks from the label.";
        else status.textContent="Check the values and serving size against your label before saving.";
      } catch {
        if(request!==controller || scanOwner!==activeAccountId) return;
        globalThis.ascndDiagnostics?.record("barcode",null,"nutrition.js");
        status.textContent="Lookup unavailable. Retry or enter the values from the label.";
      } finally { clearTimeout(timeout); }
    }
    if(!saved && (!info || info.base.includes(null))) {
      el("find-name").hidden=recipeMode;
      el("find-name").onclick=()=>{
        const name=el("product").value;
        endScan();
        resetPicker();
        el("search").value=name;
        results();
        el("search").focus();
      };
      const note=document.createElement("span");
      note.textContent=" A barcode identifies the product. Nutrition values come from a separate listing.";
      status.append(note);
    }
    reviewed={code,source,saved};
    el("product").value=info?.name || "";
    el("brand").value=info?.brand || "";
    el("size").value=displayMass(info?.serving || 100);
    el("basis").value=info?.unit || "";
    el("basis").disabled=!!saved;
    nutrients.forEach((id,i)=>el(id).value=info?.base[i] ?? "");
    M.nutrients.forEach((_,i)=>el("scan-extra-"+i).value=info?.extra?.[i] ?? "");
    el("scan-extras").open=!!info?.extra?.some(Number.isFinite);
    el("use-product").textContent=recipeMode ? "Save & add to recipe" : "Save & select food";
    el("review").hidden=false;
    status.scrollIntoView({block:"start"});
  }
  async function useProduct(event) {
    event.preventDefault();
    if(!reviewed || scanOwner!==activeAccountId || pending) return;
    const {code,source,saved}=reviewed;
    const product=el("product").value.trim(), brand=el("brand").value.trim();
    if(!product) return el("product").focus();
    const name=brand && !product.toLowerCase().includes(brand.toLowerCase()) ? brand+" · "+product : product;
    const f={extra:readExtras("scan"),id:saved?.id || uid(),name,product,brand,barcode:saved?.barcode || code,source,group:"Custom",
      unit:el("basis").value,portions:[["1 serving",roundedMass(el("size").value)]],base:nutrients.map(id=>+el(id).value)};
    const dialog=el("scan");
    dialog.inert=true;
    const current=reviewed;
    try {
      await commit(()=>{
        data().foods=[...data().foods.filter(x=>x.id!==f.id),f];
      },()=>{
        if(current!==reviewed) return;
        endScan();
        // Refresh the ingredient options without losing amounts already entered.
        for(const select of el("ingredients").querySelectorAll("select")) {
          let opt=[...select.options].find(o=>o.value===f.id);
          if(!opt) { opt=document.createElement("option"); opt.value=f.id; select.append(opt); }
          opt.textContent=f.name;
        }
        if(recipeMode) {
          if(el("recipe").hidden) openRecipe();
          const free=[...el("ingredients").querySelectorAll("select")].find(s=>!s.value);
          if(free) { free.value=f.id; free.onchange(); }
          else ingredient({food:f.id,amount:f.portions[0][1],qty:1});
          previewRecipe();
          scroll("recipes");
        } else {
          if(!el("recipe").hidden) previewRecipe();
          el("search").value="";
          el("group").value="";
          pick(f);
          scroll("picker");
        }
      });
    } finally { dialog.inert=false; }
  }
  function initScanner() {
    el("scan-close").onclick=endScan;
    el("capture").onclick=async()=>{
      if(!camera || el("capture").disabled) return;
      const {signal}=camera;
      el("capture").disabled=true;
      el("scan-status").textContent="Reading a still frame on this device…";
      const code=await RiseBarcode.capture(el("video"),signal).catch(()=>"");
      if(signal.aborted) return;
      el("capture").disabled=false;
      if(code) {
        el("code").value=code;
        lookupCode();
      } else el("scan-status").textContent="Couldn’t read the frame. Live scan is still running. Try better light or a photo.";
    };
    el("photo-pick").onclick=()=>{
      resetScan();
      stopCamera();
      el("scan-status").textContent="Choose a clear photo or tap Allow camera & scan to scan live.";
      el("photo").click();
    };
    el("take-photo").onclick=()=>{
      stopCamera();
      resetScan();
      el("snap").click();
    };
    el("snap").onchange=el("photo").onchange=async event=>{
      const file=event.target.files?.[0];
      if(!file) return;
      event.target.value="";
      stopCamera();
      resetScan();
      const current=scanGeneration;
      el("scan-status").textContent="Reading photo on this device…";
      const code=await RiseBarcode.photo(file).catch(()=>"");
      if(current!==scanGeneration || !scanOwner || scanOwner!==activeAccountId) return;
      if (!code) {
        el("scan-status").textContent="Couldn’t read this photo. Crop around the whole barcode or type the digits.";
        return;
      }
      el("code").value=code;
      lookupCode();
    };
    el("scan").addEventListener("close",()=>{ if(!el("scan").open) endScan(); });
    el("camera-toggle").onclick=()=>{
      if(camera) { stopCamera(); el("scan-status").textContent="Enter the barcode number."; }
      else startCamera();
    };
    el("code").addEventListener("input",()=>{
      stopCamera();
      resetScan();
      const code=RiseBarcode.normalize(el("code").value);
      el("scan-status").textContent=code ? "Valid barcode. Looking up shortly…" : codeHint();
      // Allow a longer code to be completed before submitting a valid prefix.
      if(code) typingTimer=setTimeout(lookupCode,code.length<13 ? 1400 : 700);
    });
    el("lookup").addEventListener("submit",event=>{event.preventDefault();lookupCode();});
    el("review").addEventListener("submit",useProduct);
    window.addEventListener("pagehide",endScan);
    document.addEventListener("visibilitychange",()=>{ if(document.hidden && camera && el("video").srcObject) {
      stopCamera();
      el("scan-status").textContent="Camera paused. Tap Allow camera & scan to resume.";
    } });
  }
  function init() {
    initDetails();
    initScanner();
    el("recipe-search").addEventListener("input",recipeList);
    el("type-code").onclick=()=>{
      stopCamera();
      el("code").focus();
      el("code").scrollIntoView({block:"center"});
      el("scan-status").textContent=codeHint();
    };
    el("recipe-meal").innerHTML = M.meals.map(m=>option(m,m)).join("");
    el("recipe").addEventListener("submit",saveRecipe);
    el("recipe").addEventListener("input",previewRecipe);
    el("group").innerHTML = option("","All foods")+[...new Set(localFoods.map(f=>f.group)),"Custom"].map(g=>option(g,g)).join("");
    el("meal").innerHTML = el("from-meal").innerHTML = M.meals.map(m => option(m,m)).join("");
    const activity = $("#profile-activity");
    activity.innerHTML = option("","Select activity level")+M.activities.map(([name,description],i)=>option(i,name+" · "+description)).join("");
    $("#activity-guide").innerHTML = M.activities.map(([name,desc])=>'<div><b>'+name+'</b> · '+desc+'</div>').join("");
    $("#nutrition-view").addEventListener("click",click);
    $("#log-day-food").addEventListener("click",openDayFood);
    el("day-dialog").addEventListener("click",click);
    el("day-close").addEventListener("click",()=>el("day-dialog").close());
    el("day-dialog").addEventListener("close",()=>{
      if (!el("day-dialog").open) returnPicker();
    });
    $("#nutrition-date").addEventListener("change",e=>go(e.target.value));
    el("online-search").onclick=searchOnline;
    el("search").addEventListener("input",results);
    el("search").addEventListener("keydown",event=>{
      if(event.key!=="Enter" || event.isComposing || el("results").hidden) return;
      event.preventDefault();
      if(el("search").value.trim()) el("results").querySelector("button")?.click();
    });
    el("search").addEventListener("focus",results);
    el("group").addEventListener("change",results);
    el("log").addEventListener("input",e=>{
      if (["n-portion","n-amount","n-qty"].includes(e.target.id)) calculate();
    });
    el("portion").addEventListener("change",calculate);
    el("log").addEventListener("submit",e=>{
      e.preventDefault();
      if (!el("results").hidden) return;
      const item = calculate();
      if (item) log([{...item,id:editing?.id}]);
    });
    el("copy").addEventListener("input",copyPreview);
    el("copy").addEventListener("submit",e=>{
      e.preventDefault();
      if (el("from").value < selectedDate) log(template(copyPreview()));
    });
    el("custom-form").addEventListener("submit",e=>{
      e.preventDefault();
      const name = el("name").value.trim();
      if (!name || all().some(f=>f.name.toLowerCase()===name.toLowerCase())) return alert("Enter a unique food name.");
      const f = {name,id:uid(),extra:readExtras("custom"),unit:el("unit").value,base:["energy","p","c","f"].map(k=>+el(k).value),
        group:"Custom",source:"Your label",portions:[["1 serving",roundedMass(el("serving").value)]]};
      commit(()=>data().foods.push(f),()=>{
        el("custom-form").reset();
        el("custom").open=false;
        pick(f);
        scroll("picker");
      });
    });
    el("target-form").addEventListener("input",e=>preview(e.target.id.slice(2)));
    el("target-form").addEventListener("submit",e=>{
      e.preventDefault();
      const p = planDraft();
      if (!M.targets(p)) return;
      commit(()=>{
        state.profile = p;
        data().history[today()] = M.targets(p);
      },()=>{ renderProfile(); go(today()); });
    });
  }
  return { init, render, clear, go, label };
})();
