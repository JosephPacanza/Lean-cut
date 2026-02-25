// ---------- UTIL ----------
const $ = (q) => document.querySelector(q);
const pad = (n) => String(n).padStart(2, "0");

function fmtClock(sec){
  const m = Math.floor(sec/60);
  const s = sec%60;
  return `${pad(m)}:${pad(s)}`;
}

function todayISO(){
  const d = new Date();
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60000);
  return local.toISOString().slice(0,10);
}

const WEEK_ORDER = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

function getTodayLabel(){
  const map = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return map[new Date().getDay()];
}

function startOfWeekMonday(date = new Date()){
  const d = new Date(date);
  d.setHours(0,0,0,0);
  const day = d.getDay(); // 0 Sun
  const mondayOffset = (day === 0) ? -6 : (1 - day);
  d.setDate(d.getDate() + mondayOffset);
  return d;
}

function addDays(date, days){
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function isoFromDate(d){
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off*60000);
  return local.toISOString().slice(0,10);
}

function dayIndex(dayName){
  return WEEK_ORDER.indexOf(dayName);
}

function weekKeyFor(date = new Date()){
  const mon = startOfWeekMonday(date);
  return isoFromDate(mon);
}

// ---------- PLANS ----------
const WORKOUT_DAYS = [
  {
    day: "Wednesday",
    focus: "Upper (Push) — Chest/Shoulders/Triceps",
    est: "55–65 min",
    exercises: [
      { name:"Dumbbell Floor Press", sets:"4", reps:"6–10", rest:90 },
      { name:"Dumbbell Shoulder Press", sets:"3", reps:"8–12", rest:90 },
      { name:"Incline Push-ups (feet up optional)", sets:"3", reps:"8–15", rest:60 },
      { name:"Dumbbell Lateral Raise", sets:"3", reps:"12–20", rest:45 },
      { name:"Overhead Tricep Extension", sets:"3", reps:"10–15", rest:60 },
      { name:"Finisher: 6-min brisk march / jump rope", sets:"1", reps:"6 min", rest:0 },
    ]
  },
  {
    day: "Thursday",
    focus: "Lower — Quads/Glutes/Hamstrings",
    est: "55–65 min",
    exercises: [
      { name:"Goblet Squat", sets:"4", reps:"6–10", rest:120 },
      { name:"Dumbbell Romanian Deadlift", sets:"4", reps:"8–12", rest:120 },
      { name:"Bulgarian Split Squat", sets:"3", reps:"8–12/leg", rest:120 },
      { name:"Glute Bridge (DB on hips)", sets:"3", reps:"12–20", rest:75 },
      { name:"Calf Raises (DB)", sets:"4", reps:"12–20", rest:45 },
      { name:"Finisher: 8-min brisk walk", sets:"1", reps:"8 min", rest:0 },
    ]
  },
  {
    day: "Friday",
    focus: "Upper (Pull) — Back/Biceps/Rear Delts",
    est: "55–65 min",
    exercises: [
      { name:"One-Arm Dumbbell Row", sets:"4", reps:"8–12/side", rest:90 },
      { name:"Dumbbell Pull-over", sets:"3", reps:"10–12", rest:90 },
      { name:"Rear Delt Fly", sets:"3", reps:"12–20", rest:45 },
      { name:"Dumbbell Bicep Curl", sets:"3", reps:"10–15", rest:60 },
      { name:"Hammer Curl", sets:"2", reps:"10–15", rest:60 },
      { name:"Finisher: 6-min fast walk / shadow boxing", sets:"1", reps:"6 min", rest:0 },
    ]
  },
  {
    day: "Saturday",
    focus: "Optional — Conditioning + Core (Shred)",
    est: "35–55 min",
    exercises: [
      { name:"Circuit x 4: Jumping Jacks", sets:"4", reps:"40s", rest:20 },
      { name:"Circuit: Mountain Climbers", sets:"4", reps:"30s", rest:30 },
      { name:"Circuit: Bodyweight Squats", sets:"4", reps:"15–20", rest:30 },
      { name:"Plank", sets:"3", reps:"45–60s", rest:45 },
      { name:"Dead Bug", sets:"3", reps:"10–12/side", rest:45 },
      { name:"Stretch (Full body)", sets:"1", reps:"8–12 min", rest:0 },
    ]
  }
];

function restDayMessage(day){
  return `Rest/Recovery day (${day}). Do: 8–12k steps + 8–12 min stretching.`;
}

// ✅ Lean cut meal plan using ONLY eggs/chicken/tuna/tokwa (+ rice/veggies)
const MEAL_WEEK = {
  Monday: {
    Breakfast: "3 eggs + 100g tokwa + gulay (NO rice)",
    Lunch: "150g chicken + ½ cup rice + gulay",
    Dinner: "1 can tuna + 150g tokwa + gulay (NO rice)",
    Snack: "1 boiled egg",
    Notes: "REST (low carb)."
  },
  Tuesday: {
    Breakfast: "2 eggs + 150g tokwa scramble + gulay (NO rice)",
    Lunch: "150g chicken + ½ cup rice + gulay",
    Dinner: "1 can tuna + 2 eggs + salad",
    Snack: "1 boiled egg",
    Notes: "REST (low carb)."
  },
  Wednesday: {
    Breakfast: "3 eggs + 1 cup rice",
    Lunch: "180g chicken + 1 cup rice + gulay",
    Dinner: "1 can tuna + 150g tokwa + ½ cup rice",
    Snack: "1 boiled egg",
    Notes: "WORKOUT (higher carbs)."
  },
  Thursday: {
    Breakfast: "3 eggs + 1 cup rice",
    Lunch: "180g chicken + 1 cup rice + gulay",
    Dinner: "150g tokwa + 2 eggs + ½ cup rice",
    Snack: "1 boiled egg",
    Notes: "WORKOUT (higher carbs)."
  },
  Friday: {
    Breakfast: "3 eggs + 1 cup rice",
    Lunch: "180g chicken + 1 cup rice + gulay",
    Dinner: "1 can tuna + 150g tokwa + ½ cup rice",
    Snack: "1 boiled egg",
    Notes: "WORKOUT (higher carbs)."
  },
  Saturday: {
    Breakfast: "3 eggs + ½–1 cup rice",
    Lunch: "150g chicken + 1 cup rice + gulay",
    Dinner: "1 can tuna + 150g tokwa + gulay (NO rice)",
    Snack: "1 boiled egg",
    Notes: "OPTIONAL workout (moderate carbs)."
  },
  Sunday: {
    Breakfast: "3 eggs + 150g tokwa + gulay (NO rice)",
    Lunch: "150g chicken + ½ cup rice + gulay",
    Dinner: "1 can tuna + gulay (NO rice)",
    Snack: "1 boiled egg",
    Notes: "REST (low carb)."
  }
};

// ---------- STORAGE ----------
const STORE_KEY = "lean_shredded_responsive_estimator_v1";
function loadStore(){
  try{
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {
      targets: { calories:2000, protein:140, carbs:200, fats:55, steps:10000, water:2.75 },
      done: { workoutsByDate:{}, mealLoggedByDate:{}, weightByDate:{} },
      stats: { streak:0, lastDay:null, lastWeekKey:null, lastSummaryShown:null }
    };
  }catch{
    return {
      targets: { calories:2000, protein:140, carbs:200, fats:55, steps:10000, water:2.75 },
      done: { workoutsByDate:{}, mealLoggedByDate:{}, weightByDate:{} },
      stats: { streak:0, lastDay:null, lastWeekKey:null, lastSummaryShown:null }
    };
  }
}
function saveStore(s){ localStorage.setItem(STORE_KEY, JSON.stringify(s)); }
let store = loadStore();

// ---------- STREAK ----------
function updateStreakOnAction(){
  const t = todayISO();
  const last = store.stats.lastDay;

  if(!last) store.stats.streak = 1;
  else{
    const diffDays = Math.round((new Date(t) - new Date(last)) / (1000*60*60*24));
    if(diffDays === 0) {}
    else if(diffDays === 1) store.stats.streak += 1;
    else store.stats.streak = 1;
  }
  store.stats.lastDay = t;
}

// ---------- WEEK MAP / MEAL LOCK ----------
function weekMap(){
  const monday = startOfWeekMonday(new Date());
  const map = {};
  WEEK_ORDER.forEach((day, idx) => { map[day] = isoFromDate(addDays(monday, idx)); });
  return map;
}
function allowedMealDays(){
  const today = getTodayLabel();
  const limit = Math.max(0, dayIndex(today)); // Mon..today
  return WEEK_ORDER.slice(0, limit + 1);
}
function mealDateKeyFor(day){ return weekMap()[day]; }

// ---------- WEEK TOTALS ----------
function weekTotals(){
  const wm = weekMap();
  const dates = WEEK_ORDER.map(d => wm[d]);

  const meals = dates.reduce((acc, iso) => acc + (store.done.mealLoggedByDate[iso] ? 1 : 0), 0);
  const workouts = dates.reduce((acc, iso) => {
    const obj = store.done.workoutsByDate[iso];
    return acc + (obj ? Object.values(obj).filter(Boolean).length : 0);
  }, 0);

  return { meals, workouts, dates };
}

// ---------- KPI ----------
function renderKPIs(){
  const { meals, workouts } = weekTotals();
  $("#kpiWorkouts").textContent = workouts;
  $("#kpiMeals").textContent = meals;
  $("#kpiStreak").textContent = store.stats.streak;
}

// ---------- TARGETS ----------
function renderTargets(){
  const t = store.targets;
  $("#caloriesInput").value = t.calories;
  $("#proteinInput").value = t.protein;
  $("#carbsInput").value = t.carbs;
  $("#fatsInput").value = t.fats;
  $("#stepsInput").value = t.steps;
  $("#waterInput").value = t.water;
  $("#targetsHint").textContent = `Saved: ${t.calories} kcal • P ${t.protein}g • C ${t.carbs}g • F ${t.fats}g`;
}

function saveTargets(){
  store.targets = {
    calories: Number($("#caloriesInput").value || 2000),
    protein: Number($("#proteinInput").value || 140),
    carbs: Number($("#carbsInput").value || 200),
    fats: Number($("#fatsInput").value || 55),
    steps: Number($("#stepsInput").value || 10000),
    water: Number($("#waterInput").value || 2.75),
  };
  saveStore(store);
  renderTargets();
  alert("Targets saved ✅");
}

// ---------- CALORIE ESTIMATOR ----------
let lastCalc = null;

function mifflinBMR({sex, age, heightCm, weightKg}){
  // Mifflin-St Jeor
  const base = 10*weightKg + 6.25*heightCm - 5*age;
  return sex === "male" ? (base + 5) : (base - 161);
}

function calcEstimator(){
  const sex = $("#sexInput").value;
  const age = Number($("#ageInput").value);
  const heightCm = Number($("#heightInput").value);
  const weightKg = Number($("#weightNowInput").value);
  const activity = Number($("#activityInput").value);
  const cutPct = Number($("#cutInput").value);

  if(!Number.isFinite(age) || !Number.isFinite(heightCm) || !Number.isFinite(weightKg)){
    alert("Please enter valid age/height/weight.");
    return;
  }

  const bmr = mifflinBMR({sex, age, heightCm, weightKg});
  const tdee = bmr * activity;
  const cutCalories = Math.round(tdee * (1 - cutPct));

  // macros:
  // protein ~2.2g/kg (lean cut)
  const proteinG = Math.round(weightKg * 2.2);
  // fats ~0.8g/kg
  const fatsG = Math.round(weightKg * 0.8);
  const proteinCals = proteinG * 4;
  const fatCals = fatsG * 9;
  const carbsCals = Math.max(0, cutCalories - proteinCals - fatCals);
  const carbsG = Math.round(carbsCals / 4);

  lastCalc = { bmr: Math.round(bmr), tdee: Math.round(tdee), cutCalories, proteinG, carbsG, fatsG };

  $("#calcResult").innerHTML =
    `<b>Results</b><br/>
     BMR: <b>${lastCalc.bmr}</b> kcal/day<br/>
     TDEE: <b>${lastCalc.tdee}</b> kcal/day<br/>
     Lean Cut Calories: <b>${lastCalc.cutCalories}</b> kcal/day<br/>
     Macros: <b>P ${lastCalc.proteinG}g</b> • <b>C ${lastCalc.carbsG}g</b> • <b>F ${lastCalc.fatsG}g</b>`;
}

function applyCalcToTargets(){
  if(!lastCalc){
    calcEstimator();
    if(!lastCalc) return;
  }
  $("#caloriesInput").value = lastCalc.cutCalories;
  $("#proteinInput").value = lastCalc.proteinG;
  $("#carbsInput").value = lastCalc.carbsG;
  $("#fatsInput").value = lastCalc.fatsG;

  // steps/water sensible defaults
  if(!$("#stepsInput").value) $("#stepsInput").value = 10000;
  if(!$("#waterInput").value) $("#waterInput").value = 2.75;

  saveTargets(); // auto save
}

// ---------- WORKOUT DONE TOGGLE ----------
function isWorkoutDoneToday(dayLabel){
  const k = todayISO();
  return !!(store.done.workoutsByDate[k] && store.done.workoutsByDate[k][dayLabel]);
}
function toggleWorkoutDone(dayLabel){
  const k = todayISO();
  store.done.workoutsByDate[k] = store.done.workoutsByDate[k] || {};
  const isDone = !!store.done.workoutsByDate[k][dayLabel];

  if(isDone) delete store.done.workoutsByDate[k][dayLabel];
  else{
    store.done.workoutsByDate[k][dayLabel] = true;
    updateStreakOnAction();
  }

  saveStore(store);
  renderKPIs();
  renderDayPanel();
  renderToday();
  drawAllCharts();
  renderGrocery();
}

// ---------- REST TIMER ----------
let restTotal = 60, restLeft = 60, restRunning=false, restInt=null;
function beep(freq=880, dur=0.12){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    o.connect(g);
    g.connect(ctx.destination);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.start();
    o.stop(ctx.currentTime + dur + 0.02);
  }catch{}
}
function restUI(){
  $("#timeText").textContent = fmtClock(restLeft);
  $("#timerHint").textContent = `Default rest: ${restTotal}s`;
  $("#timerToggle").textContent = restRunning ? "Pause" : "Start";
  const pct = restTotal ? ((restTotal - restLeft)/restTotal)*100 : 0;
  $("#timerBar").style.width = `${Math.min(100, Math.max(0, pct))}%`;
}
function restStart(){
  if(restRunning) return;
  restRunning = true;
  restInt = setInterval(() => {
    restLeft = Math.max(0, restLeft-1);
    restUI();
    if(restLeft===0){
      restStop();
      beep(880, 0.18);
    }
  }, 1000);
  restUI();
}
function restStop(){
  restRunning=false;
  if(restInt) clearInterval(restInt);
  restInt=null;
  restUI();
}
function restReset(sec){
  restTotal = Math.max(10, sec|0);
  restLeft = restTotal;
  restUI();
}

// ---------- SESSION TIMER ----------
let sesTotal=3600, sesLeft=3600, sesRun=false, sesInt=null;
function sesUI(){
  const elapsed = sesTotal - sesLeft;
  $("#sessionTimeText").textContent = fmtClock(elapsed);
  const pct = (elapsed/sesTotal)*100;
  $("#sessionBar").style.width = `${Math.min(100, Math.max(0, pct))}%`;
  $("#sessionToggleBtn").textContent = sesRun ? "Pause" : "Start";
}
function sesStart(){
  if(sesRun) return;
  sesRun=true;
  sesInt=setInterval(() => {
    sesLeft = Math.max(0, sesLeft-1);
    sesUI();
    if(sesLeft===0){
      sesPause();
      alert("✅ 1 hour session completed!");
    }
  }, 1000);
  sesUI();
}
function sesPause(){
  sesRun=false;
  if(sesInt) clearInterval(sesInt);
  sesInt=null;
  sesUI();
}
function sesReset(){
  sesTotal=3600; sesLeft=3600;
  sesPause();
  sesUI();
}

// ---------- TOP CHIP ----------
function setTodayChip(){
  const d = new Date();
  $("#todayText").textContent = d.toLocaleDateString(undefined, {
    weekday:"long", year:"numeric", month:"short", day:"numeric"
  });
}

// ---------- WORKOUT TABS ----------
let activeWorkoutDay = "Wednesday";

function nextWorkoutDayLabel(){
  const today = getTodayLabel();
  const todayIdx = dayIndex(today);
  for(let i=0;i<7;i++){
    const day = WEEK_ORDER[(todayIdx + i) % 7];
    if(WORKOUT_DAYS.some(d => d.day === day)) return day;
  }
  return WORKOUT_DAYS[0].day;
}

function renderDayTabs(){
  const wrap = $("#dayTabs");
  wrap.innerHTML = "";
  WORKOUT_DAYS.forEach(d => {
    const btn = document.createElement("button");
    btn.type="button";
    btn.className = "dtab" + (d.day === activeWorkoutDay ? " active" : "");
    btn.textContent = d.day.slice(0,3);
    btn.addEventListener("click", () => {
      activeWorkoutDay = d.day;
      renderDayTabs();
      renderDayPanel();
    });
    wrap.appendChild(btn);
  });
}

function renderDayPanel(){
  const panel = $("#dayPanel");
  const dayObj = WORKOUT_DAYS.find(d => d.day === activeWorkoutDay);
  if(!dayObj){ panel.innerHTML = `<div class="note">No plan for this day.</div>`; return; }

  const done = isWorkoutDoneToday(dayObj.day);

  panel.innerHTML = `
    <div class="row spread">
      <div>
        <div class="dayTitle">${dayObj.day} • ${dayObj.focus}</div>
        <div class="dayMeta">${dayObj.est} • Tap Set Done to start rest timer</div>
      </div>
      <div class="row">
        <span class="pill ${done ? "good" : ""}">${done ? "Done today ✅" : "Not done"}</span>
        <button class="mini-btn primary" id="toggleDayBtn" type="button">
          ${done ? "Undo" : "Mark Done"}
        </button>
      </div>
    </div>

    <div class="exList">
      ${dayObj.exercises.map(ex => `
        <div class="exRow">
          <div>
            <b>${ex.name}</b><br/>
            <span>${ex.sets} sets • ${ex.reps} • rest ${ex.rest}s</span>
          </div>
          <button class="mini-btn" data-act="setDone" data-rest="${ex.rest}" type="button">Set Done</button>
        </div>
      `).join("")}
    </div>
  `;

  $("#toggleDayBtn").addEventListener("click", () => toggleWorkoutDone(dayObj.day));
}

// ---------- TODAY CARD ----------
function renderToday(){
  const today = getTodayLabel();
  $("#todayDayPill").textContent = today;

  const todayIsWorkout = WORKOUT_DAYS.some(d => d.day === today);
  const nextDay = nextWorkoutDayLabel();
  const nextObj = WORKOUT_DAYS.find(d => d.day === nextDay);

  if(todayIsWorkout){
    const obj = WORKOUT_DAYS.find(d => d.day === today);
    $("#todayFocus").textContent = `Workout Day: ${obj.focus}`;
    $("#todayEst").textContent = obj.est;
    $("#todayNote").innerHTML = `Today is workout day. Tap <b>Open Next</b> to open today’s workout tab.`;
    $("#openNextBtn").textContent = "Open Today";
  }else{
    $("#todayFocus").textContent = restDayMessage(today);
    $("#todayEst").textContent = "Recovery day";
    $("#todayNote").innerHTML = `Next workout: <b>${nextObj.day}</b> • ${nextObj.focus}. Tap <b>Open Next</b>.`;
    $("#openNextBtn").textContent = "Open Next";
  }
}

function openNextWorkoutTab(){
  const today = getTodayLabel();
  const todayIsWorkout = WORKOUT_DAYS.some(d => d.day === today);
  activeWorkoutDay = todayIsWorkout ? today : nextWorkoutDayLabel();
  renderDayTabs();
  renderDayPanel();
  $("#dayTabs")?.scrollIntoView({ behavior:"smooth", block:"start" });
}

// ---------- MEALS (LOCKED) ----------
let activeMealDay = "Monday";

function renderMealTabs(){
  const tabs = $("#mealTabs");
  tabs.innerHTML = "";

  const allowed = allowedMealDays();
  if(!allowed.includes(activeMealDay)) activeMealDay = allowed[allowed.length - 1];

  allowed.forEach(day => {
    const btn = document.createElement("button");
    btn.type="button";
    btn.className = "tab" + (day === activeMealDay ? " active" : "");
    btn.textContent = day.slice(0,3);
    btn.addEventListener("click", () => {
      activeMealDay = day;
      renderMealTabs();
      renderMealCard();
      updateMealLogButton();
    });
    tabs.appendChild(btn);
  });
}

function renderMealCard(){
  const m = MEAL_WEEK[activeMealDay];
  const dateKey = mealDateKeyFor(activeMealDay);
  const logged = !!store.done.mealLoggedByDate[dateKey];

  $("#mealCard").innerHTML = `
    <div class="row spread">
      <div>
        <div style="font-weight:900;">${activeMealDay} Meal Plan</div>
        <div class="sub">Date: ${dateKey} • ${m.Notes || ""}</div>
      </div>
      <span class="pill ${logged ? "good" : ""}">${logged ? "Logged ✅" : "Not logged"}</span>
    </div>

    ${["Breakfast","Lunch","Dinner","Snack"].map(k => `
      <div class="mealRow">
        <b>${k}</b>
        <span>${m[k]}</span>
      </div>
    `).join("")}
  `;
}

function updateMealLogButton(){
  const today = getTodayLabel();
  const btn = $("#markMealsBtn");
  const canLog = (activeMealDay === today);
  btn.disabled = !canLog;
  btn.textContent = canLog ? "Log (Today)" : "Locked";
}

function logMealsToday(){
  const today = getTodayLabel();
  if(activeMealDay !== today) return;

  const key = todayISO();
  if(!store.done.mealLoggedByDate[key]){
    store.done.mealLoggedByDate[key] = true;
    updateStreakOnAction();
    saveStore(store);
    renderKPIs();
    renderMealCard();
    updateMealLogButton();
    drawAllCharts();
    renderGrocery();
  }
}

// ---------- GROCERY LIST (WEEK) ----------
function renderGrocery(){
  // approximate weekly totals based on MEAL_WEEK text pattern
  // (simple + practical grocery list for your plan)
  const weeklyEggs = 3 + 2 + 3 + 3 + 3 + 3 + 3  // breakfasts
                  + 0 + 0 + 0 + 2 + 0 + 0 + 0  // dinners with eggs
                  + 1 + 1 + 1 + 1 + 1 + 1 + 1; // snacks
  // chicken portions:
  const chickenMeals = 1 + 1 + 1 + 1 + 1 + 1 + 1; // lunch daily
  const chickenGrams = (150+150+180+180+180+150+150); // lunch grams
  // tuna dinners:
  const tunaCans = 1 + 1 + 1 + 0 + 1 + 1 + 1; // dinner tuna count
  // tokwa:
  const tokwaGrams = (100+150+150+150+150+150+150) + (150+0+150+0+150+150+0); // breakfast+ dinner tokwa

  const riceCups = {
    Monday: 0.5, Tuesday: 0.5, Wednesday: 1 + 1 + 0.5, Thursday: 1 + 1 + 0.5, Friday: 1 + 1 + 0.5, Saturday: 0.75 + 1, Sunday: 0.5
  };
  const totalRiceCups = Object.values(riceCups).reduce((a,b)=>a+b,0);

  $("#groceryBox").innerHTML = `
    <b>Main</b><br/>
    • Eggs: <b>~${weeklyEggs}</b> pcs (buy 30 para sure)<br/>
    • Chicken: <b>~${chickenGrams}g</b> total (buy ~<b>${Math.ceil(chickenGrams/1000)}kg</b>)<br/>
    • Canned tuna: <b>~${tunaCans}</b> cans<br/>
    • Tokwa: <b>~${tokwaGrams}g</b> total (buy ~<b>${Math.ceil(tokwaGrams/1000)}kg</b>)<br/>
    <div class="spacer"></div>
    <b>Sides</b><br/>
    • Rice: ~<b>${totalRiceCups.toFixed(1)}</b> cups cooked plan (buy ~2–3kg uncooked depending sa household)<br/>
    • Veggies: gulay daily (kangkong/pechay/repolyo/pipino/kamatis)<br/>
    • Basics: bawang, sibuyas, toyo, calamansi, asin/paminta<br/>
    <div class="spacer"></div>
    <span class="sub">Tip: if you want faster cut, reduce rice by ~½ cup on rest days.</span>
  `;
}

function printGrocery(){
  // make sure updated yung grocery content
  renderGrocery();

  // create a print-only container
  const old = document.querySelector(".printSheet");
  if(old) old.remove();

  const sheet = document.createElement("div");
  sheet.className = "printSheet";
  sheet.style.display = "none"; // only for print media
  sheet.innerHTML = `
    <h1>Weekly Grocery List</h1>
    <div class="muted">Generated: ${new Date().toLocaleString()}</div>
    <div class="box">${$("#groceryBox").innerHTML}</div>
  `;
  document.body.appendChild(sheet);

  window.print();
}

// ---------- WEIGHT ----------
function loadTodayWeightUI(){
  const k = todayISO();
  const w = store.done.weightByDate[k];
  $("#weightInput").value = (typeof w === "number") ? w : "";
  $("#weightHint").textContent = (typeof w === "number") ? `Saved for today (${k}).` : `Not saved yet for today (${k}).`;
}
function saveWeightToday(){
  const val = Number($("#weightInput").value);
  if(!Number.isFinite(val) || val <= 0){
    alert("Enter a valid weight (kg).");
    return;
  }
  const k = todayISO();
  store.done.weightByDate[k] = Math.round(val * 10) / 10;
  updateStreakOnAction();
  saveStore(store);
  loadTodayWeightUI();
  drawAllCharts();
}

// ---------- CHARTS (Canvas) ----------
function drawLineChart(canvas, labels, values, opts={}){
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);

  const padding = 28;
  const cleaned = values.map(v => (v === null || v === undefined) ? null : Number(v));
  const nums = cleaned.filter(v => typeof v === "number" && Number.isFinite(v));

  const minV = (opts.min ?? (nums.length ? Math.min(...nums) : 0));
  const maxV = (opts.max ?? (nums.length ? Math.max(...nums) : 1));
  const range = (maxV - minV) || 1;

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  for(let i=0;i<=4;i++){
    const y = padding + (h - padding*2) * (i/4);
    ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(w - padding, y); ctx.stroke();
  }

  ctx.fillStyle = "rgba(238,241,247,0.70)";
  ctx.font = "11px ui-sans-serif, system-ui";
  ctx.fillText(String(maxV), 6, padding + 4);
  ctx.fillText(String(minV), 6, h - padding + 12);

  const n = labels.length;
  const xStep = (w - padding*2) / Math.max(1, n-1);

  const points = cleaned.map((v, i) => {
    const x = padding + xStep * i;
    if(v === null || !Number.isFinite(v)) return { x, y:null };
    const y = padding + (h - padding*2) * (1 - ((v - minV)/range));
    return { x, y };
  });

  ctx.strokeStyle = "rgba(168,85,247,0.95)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  let started = false;
  for(const p of points){
    if(p.y === null){ started = false; continue; }
    if(!started){ ctx.moveTo(p.x, p.y); started = true; }
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();

  ctx.fillStyle = "rgba(124,58,237,0.95)";
  for(const p of points){
    if(p.y === null) continue;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI*2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(238,241,247,0.55)";
  for(let i=0;i<n;i++){
    const x = padding + xStep * i;
    ctx.fillText(labels[i], x - 10, h - 8);
  }
}

function getWeekSeries(){
  const wm = weekMap();
  const labels = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const dates = WEEK_ORDER.map(d => wm[d]);

  const weightVals = dates.map(iso => {
    const v = store.done.weightByDate[iso];
    return (typeof v === "number") ? v : null;
  });

  const mealVals = dates.map(iso => store.done.mealLoggedByDate[iso] ? 1 : 0);

  const workoutVals = dates.map(iso => {
    const obj = store.done.workoutsByDate[iso];
    if(!obj) return 0;
    return Object.values(obj).filter(Boolean).length;
  });

  return { labels, dates, weightVals, mealVals, workoutVals };
}

function drawAllCharts(){
  const { labels, weightVals, mealVals, workoutVals } = getWeekSeries();

  const weights = weightVals.filter(v => typeof v === "number");
  const wMin = weights.length ? Math.floor((Math.min(...weights)-1)*10)/10 : 0;
  const wMax = weights.length ? Math.ceil((Math.max(...weights)+1)*10)/10 : 1;

  drawLineChart($("#weightChart"), labels, weightVals, { min:wMin, max:wMax });
  drawLineChart($("#mealsChart"), labels, mealVals, { min:0, max:1 });
  drawLineChart($("#workoutsChart"), labels, workoutVals, { min:0, max:4 });
}

// ---------- WEEKLY RESET KEY ----------
function weeklyAutoResetIfNeeded(){
  const wk = weekKeyFor(new Date());
  if(store.stats.lastWeekKey !== wk){
    store.stats.lastWeekKey = wk;
    store.stats.lastSummaryShown = null;
    saveStore(store);
  }
}

// ---------- SUNDAY SUMMARY MODAL ----------
function showWeeklySummaryModal(){
  $("#weeklyModal").classList.add("show");
  $("#weeklyModal").setAttribute("aria-hidden", "false");
}
function hideWeeklySummaryModal(){
  $("#weeklyModal").classList.remove("show");
  $("#weeklyModal").setAttribute("aria-hidden", "true");
}
function buildWeeklySummaryHTML(){
  const { meals, workouts, dates } = weekTotals();
  const wStart = typeof store.done.weightByDate[dates[0]] === "number" ? store.done.weightByDate[dates[0]] : null;
  const wEnd = typeof store.done.weightByDate[dates[6]] === "number" ? store.done.weightByDate[dates[6]] : null;

  let deltaText = "Not enough weight entries yet.";
  if(wStart !== null && wEnd !== null){
    const delta = Math.round((wEnd - wStart) * 10) / 10;
    deltaText = `Weight change (Mon→Sun): <b>${delta > 0 ? "+" : ""}${delta} kg</b>`;
  }

  return `
    <div class="note">
      <b>This week totals</b><br/>
      Workouts done: <b>${workouts}</b> / 4 (Sat optional)<br/>
      Meal days logged: <b>${meals}</b> / 7<br/>
      ${deltaText}
    </div>
  `;
}
function maybeShowSundaySummary(){
  const now = new Date();
  const day = now.getDay(); // 0 Sun
  const hh = now.getHours();
  const mm = now.getMinutes();
  if(day !== 0) return;
  if(hh === 21 && mm <= 5){
    const todayKey = todayISO();
    if(store.stats.lastSummaryShown === todayKey) return;
    store.stats.lastSummaryShown = todayKey;
    saveStore(store);
    $("#weeklyModalSub").textContent = `Week of ${weekKeyFor(now)} (Mon start)`;
    $("#weeklyModalBody").innerHTML = buildWeeklySummaryHTML();
    showWeeklySummaryModal();
  }
}

// ---------- MIDNIGHT AUTO SWITCH ----------
let cachedDate = todayISO();
function refreshForNewDay(){
  setTodayChip();

  activeWorkoutDay = nextWorkoutDayLabel();
  renderDayTabs();
  renderDayPanel();
  renderToday();

  const allowed = allowedMealDays();
  activeMealDay = allowed[allowed.length - 1];
  renderMealTabs();
  renderMealCard();
  updateMealLogButton();

  loadTodayWeightUI();
  weeklyAutoResetIfNeeded();
  renderKPIs();
  drawAllCharts();
  renderGrocery();
}
function checkDayChange(){
  const now = todayISO();
  if(now !== cachedDate){
    cachedDate = now;
    beep(660, 0.14); // midnight sound
    refreshForNewDay();
  }
}

// ---------- EVENTS ----------
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if(!btn) return;

  if(btn.dataset.act === "setDone"){
    const rest = Number(btn.dataset.rest || 60);
    if(rest > 0){
      restReset(rest);
      restStart();
    }
  }
});

// ---------- WIRES ----------
function wireButtons(){
  // Rest timer
  $("#timerToggle").addEventListener("click", () => restRunning ? restStop() : restStart());
  $("#add10").addEventListener("click", () => restReset(restLeft + 10));
  $("#sub10").addEventListener("click", () => restReset(Math.max(10, restLeft - 10)));

  // Session timer
  $("#sessionToggleBtn").addEventListener("click", () => sesRun ? sesPause() : sesStart());
  $("#sessionResetBtn").addEventListener("click", sesReset);

  // Today open
  $("#openNextBtn").addEventListener("click", openNextWorkoutTab);

  // Meals
  $("#markMealsBtn").addEventListener("click", logMealsToday);

  // Targets
  $("#saveTargetsBtn").addEventListener("click", saveTargets);

  // Estimator
  $("#calcBtn").addEventListener("click", calcEstimator);
  $("#applyCalcBtn").addEventListener("click", applyCalcToTargets);

  // Reset progress (keeps targets)
  $("#resetBtn").addEventListener("click", () => {
    const ok = confirm("Reset progress? (targets stay)");
    if(!ok) return;
    store.done = { workoutsByDate:{}, mealLoggedByDate:{}, weightByDate:{} };
    store.stats.streak = 0;
    store.stats.lastDay = null;
    store.stats.lastSummaryShown = null;
    saveStore(store);
    refreshForNewDay();
  });

  // Weight + Graphs
  $("#saveWeightBtn").addEventListener("click", saveWeightToday);
  $("#refreshGraphsBtn").addEventListener("click", drawAllCharts);

  // Grocery
  $("#refreshGroceryBtn").addEventListener("click", renderGrocery);
  $("#printGroceryBtn").addEventListener("click", printGrocery);

  // Modal
  $("#closeWeeklyBtn").addEventListener("click", hideWeeklySummaryModal);
  $("#weeklyModal").addEventListener("click", (ev) => {
    if(ev.target && ev.target.id === "weeklyModal") hideWeeklySummaryModal();
  });
}

// ---------- INIT ----------
function init(){
  weeklyAutoResetIfNeeded();

  setTodayChip();

  // default workout tab = next workout
  activeWorkoutDay = nextWorkoutDayLabel();
  renderDayTabs();
  renderDayPanel();
  renderToday();

  // meals locked
  const allowed = allowedMealDays();
  activeMealDay = allowed[allowed.length - 1];
  renderMealTabs();
  renderMealCard();
  updateMealLogButton();

  // timers
  restReset(60);
  sesReset();

  // targets
  renderTargets();

  // weight + charts + grocery
  loadTodayWeightUI();
  renderKPIs();
  drawAllCharts();
  renderGrocery();

  // wires
  wireButtons();

  // background checks
  setInterval(checkDayChange, 30000);        // midnight auto-switch
  setInterval(maybeShowSundaySummary, 60000);// weekly summary
}

window.addEventListener("DOMContentLoaded", init);