const STORAGE_KEY = "questhabit_v1";

const RANKS = [
  { minLevel: 1, name: "Novato" },
  { minLevel: 3, name: "Aprendiz" },
  { minLevel: 5, name: "Explorador" },
  { minLevel: 8, name: "Guerrero" },
  { minLevel: 12, name: "Maestro" },
  { minLevel: 17, name: "Leyenda" }
];

const DIFFICULTY_LABELS = {
  10: "Fácil",
  20: "Normal",
  35: "Difícil",
  50: "Épico"
};

const CATEGORY_ICONS = {
  Salud: "💚",
  Mente: "🧠",
  Trabajo: "⚡",
  Disciplina: "🛡️"
};

const WORKOUT_XP = 45;

const ACHIEVEMENTS_DEF = [
  { id: "first_quest", icon: "🗡️", title: "Primer Paso", desc: "Completá tu primera misión." },
  { id: "streak_3", icon: "🔥", title: "En Llamas", desc: "Alcanzá una racha global de 3 días." },
  { id: "streak_7", icon: "⚔️", title: "Semana de Hierro", desc: "Alcanzá una racha global de 7 días." },
  { id: "streak_21", icon: "👑", title: "Hábito Forjado", desc: "Alcanzá una racha global de 21 días." },
  { id: "streak_30", icon: "🌋", title: "Imparable", desc: "Alcanzá una racha global de 30 días." },
  { id: "perfect_day", icon: "✨", title: "Día Perfecto", desc: "Completá el 100% de tus misiones en un día." },
  { id: "perfect_7", icon: "🌟", title: "Maestro del Día", desc: "Lográ 7 días perfectos (100%)." },
  { id: "level_5", icon: "🎖️", title: "Rango Explorador", desc: "Llegá al Nivel 5." },
  { id: "level_10", icon: "🏆", title: "Rango Guerrero", desc: "Llegá al Nivel 10." },
  { id: "xp_1000", icon: "⚡", title: "Mil Puntos", desc: "Acumulá 1.000 XP en total." },
  { id: "total_50", icon: "💎", title: "Veterano", desc: "Completá 50 misiones en total." },
  { id: "total_150", icon: "🐉", title: "Leyenda Constante", desc: "Completá 150 misiones en total." },
  { id: "workout_1", icon: "🏋️", title: "Primer Entreno", desc: "Completá tu primera rutina de ejercicios." },
  { id: "workout_10", icon: "💪", title: "Cuerpo de Acero", desc: "Completá 10 sesiones de entrenamiento." }
];

// ---------- DATE HELPERS ----------
function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function addDays(date, delta) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + delta);
  return copy;
}

function monthKeyFromDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonthLabel(ym) {
  const [y, m] = ym.split("-").map(Number);
  const date = new Date(y, m - 1, 1);
  return date.toLocaleDateString("es-AR", { month: "long", year: "numeric" });
}

function getPrevMonthKey(ym) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(y, m - 2, 1);
  return monthKeyFromDate(d);
}

function getDaysInMonth(ym) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m, 0).getDate();
}

function createDefaultWorkouts() {
  return [
    {
      id: "w1",
      name: "Empuje (Pecho, Hombro, Tríceps)",
      day: "Lunes · Fuerza",
      exercises: [
        { name: "Press de Banca", sets: "4x8-10", note: "60 kg", done: false },
        { name: "Press Militar Mancuernas", sets: "3x10", note: "16 kg", done: false },
        { name: "Fondos en Paralelas", sets: "3x12", note: "Corporal", done: false },
        { name: "Elevaciones Laterales", sets: "4x15", note: "8 kg", done: false }
      ],
      sessionsDone: 0,
      lastDone: null
    },
    {
      id: "w2",
      name: "Tirón (Espalda, Bíceps)",
      day: "Miércoles · Hipertrofia",
      exercises: [
        { name: "Dominadas / Jalón al pecho", sets: "4x8-10", note: "55 kg", done: false },
        { name: "Remo con Barra", sets: "4x10", note: "50 kg", done: false },
        { name: "Face Pulls", sets: "3x15", note: "Polea", done: false },
        { name: "Curl Bíceps Mancuernas", sets: "3x12", note: "12 kg", done: false }
      ],
      sessionsDone: 0,
      lastDone: null
    },
    {
      id: "w3",
      name: "Piernas & Core",
      day: "Viernes · Potencia",
      exercises: [
        { name: "Sentadilla Libre", sets: "4x8", note: "70 kg", done: false },
        { name: "Peso Muerto Rumano", sets: "3x10", note: "60 kg", done: false },
        { name: "Prensa 45°", sets: "3x12", note: "110 kg", done: false },
        { name: "Plancha Abdominal", sets: "3x45s", note: "Core", done: false }
      ],
      sessionsDone: 0,
      lastDone: null
    }
  ];
}

const GOAL_XP = 100;
const STUDY_XP = 25;

// ---------- STATE ----------
function createInitialState() {
  return {
    profile: { username: "Aventurero", avatar: "⚔️" },
    habits: [
      { id: "h1", name: "Entrenar 30 minutos", category: "Salud", xp: 35, createdAt: toDateKey(new Date()) },
      { id: "h2", name: "Leer 15 páginas", category: "Mente", xp: 20, createdAt: toDateKey(new Date()) },
      { id: "h3", name: "Tomar 2L de agua", category: "Salud", xp: 10, createdAt: toDateKey(new Date()) },
      { id: "h4", name: "Bloque de foco sin celular (1h)", category: "Trabajo", xp: 35, createdAt: toDateKey(new Date()) }
    ],
    dailyTasks: {}, // { "YYYY-MM-DD": [{ id, name, category, xp, done }] }
    logs: {}, // { "YYYY-MM-DD": ["h1", "h2"] }
    moods: {}, // { "YYYY-MM-DD": { mood: "genial", note: "" } }
    calendarEvents: {}, // { "YYYY-MM-DD": [{ id, title, time, source }] }
    googleClientId: "",
    goals: [],
    studyTopics: [],
    studySessions: 0,
    workouts: createDefaultWorkouts(),
    workoutSessions: 0,
    healthProfile: { heightCm: null, age: null, targetWeightKg: null },
    weightLogs: [],
    transactions: [],
    notes: [
      {
        id: "n1",
        title: "Ideas de la semana",
        content: "Estudiar inglés 30 min, ordenar el escritorio y preparar la rutina del gimnasio.",
        pinned: true,
        updatedAt: toDateKey(new Date())
      }
    ],
    soundEnabled: true
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (!parsed.habits || !parsed.logs) return createInitialState();
    if (!parsed.profile) parsed.profile = { username: "Aventurero", avatar: "⚔️" };
    if (!parsed.dailyTasks) parsed.dailyTasks = {};
    if (!parsed.moods) parsed.moods = {};
    if (!parsed.calendarEvents) parsed.calendarEvents = {};
    if (typeof parsed.googleClientId !== "string") parsed.googleClientId = "";
    if (!Array.isArray(parsed.goals)) parsed.goals = [];
    if (!Array.isArray(parsed.studyTopics)) parsed.studyTopics = [];
    if (typeof parsed.studySessions !== "number") parsed.studySessions = 0;
    if (!parsed.workouts) parsed.workouts = createDefaultWorkouts();
    if (typeof parsed.workoutSessions !== "number") parsed.workoutSessions = 0;
    if (!parsed.healthProfile) parsed.healthProfile = { heightCm: null, age: null, targetWeightKg: null };
    if (!Array.isArray(parsed.weightLogs)) parsed.weightLogs = [];
    if (!Array.isArray(parsed.transactions)) parsed.transactions = [];
    if (!Array.isArray(parsed.notes)) parsed.notes = [];
    return parsed;
  } catch {
    return createInitialState();
  }
}

function saveState(skipCloud = false) {
  state._updatedAt = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (!skipCloud && typeof scheduleCloudSync === "function") {
    scheduleCloudSync();
  }
}

let state = loadState();
let selectedDate = new Date();
let audioCtx = null;

// ---------- AUDIO (Web Audio API) ----------
function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "check") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (type === "perfect") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      osc.frequency.setValueAtTime(1046.5, now + 0.24);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    }
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

// ---------- RPG & STREAK CALCULATIONS ----------
function xpForLevel(lvl) {
  return 100 + (lvl - 1) * 50;
}

function computeTotalXP() {
  const habitMap = new Map(state.habits.map((h) => [h.id, h.xp]));
  let total = (state.workoutSessions || 0) * WORKOUT_XP + (state.studySessions || 0) * STUDY_XP;

  for (const ids of Object.values(state.logs)) {
    for (const id of ids) {
      total += habitMap.get(id) || 20;
    }
  }

  for (const list of Object.values(state.dailyTasks || {})) {
    for (const t of list) {
      if (t.done) total += t.xp || 20;
    }
  }

  for (const g of state.goals || []) {
    if (g.current >= g.target) total += GOAL_XP;
  }

  return total;
}

function computeLevelInfo(totalXP) {
  let level = 1;
  let remaining = totalXP;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  const needed = xpForLevel(level);
  let rank = RANKS[0].name;
  for (const r of RANKS) {
    if (level >= r.minLevel) rank = r.name;
  }
  return { level, currentXP: remaining, neededXP: needed, rank };
}

function isDayQualified(dateKey) {
  if (state.habits.length === 0) return false;
  const done = (state.logs[dateKey] || []).filter((id) => state.habits.some((h) => h.id === id));
  return done.length / state.habits.length >= 0.5;
}

function isDayPerfect(dateKey) {
  if (state.habits.length === 0) return false;
  const done = (state.logs[dateKey] || []).filter((id) => state.habits.some((h) => h.id === id));
  return done.length >= state.habits.length;
}

function computeGlobalStreakAndBest() {
  const today = new Date();
  const todayKey = toDateKey(today);

  // Current streak (allows today to still be in progress; checks yesterday backwards if today isn't qualified yet)
  let current = 0;
  let cursor = isDayQualified(todayKey) ? today : addDays(today, -1);
  let shieldsUsed = 0;
  const maxInitialShields = 1;

  // Walk backwards up to 365 days
  for (let i = 0; i < 365; i++) {
    const key = toDateKey(cursor);
    if (isDayQualified(key)) {
      current++;
      cursor = addDays(cursor, -1);
    } else if (shieldsUsed < maxInitialShields && current > 0 && i > 0) {
      // One grace shield protects a single missed day in active streak
      shieldsUsed++;
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }

  // Best historical streak across all logged dates
  const allKeys = Object.keys(state.logs).sort();
  let best = current;
  if (allKeys.length > 0) {
    const start = parseDateKey(allKeys[0]);
    const end = today;
    let run = 0;
    for (let d = new Date(start); d <= end; d = addDays(d, 1)) {
      if (isDayQualified(toDateKey(d))) {
        run++;
        if (run > best) best = run;
      } else {
        run = 0;
      }
    }
  }

  const earnedShields = Math.max(0, 1 + Math.floor(current / 7) - shieldsUsed);
  return { current, best, shields: earnedShields };
}

function computeHabitStreak(habitId) {
  const today = new Date();
  const todayKey = toDateKey(today);
  const doneToday = (state.logs[todayKey] || []).includes(habitId);
  let cursor = doneToday ? today : addDays(today, -1);
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const key = toDateKey(cursor);
    if ((state.logs[key] || []).includes(habitId)) {
      streak++;
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }
  return streak;
}

function computeStatsSummary() {
  let totalCompleted = 0;
  let perfectDays = 0;
  for (const [key, ids] of Object.entries(state.logs)) {
    totalCompleted += ids.length;
    if (isDayPerfect(key)) perfectDays++;
  }
  const totalXP = computeTotalXP();
  const levelInfo = computeLevelInfo(totalXP);
  const streakInfo = computeGlobalStreakAndBest();
  return { totalCompleted, perfectDays, totalXP, levelInfo, streakInfo };
}

// ---------- UI HELPERS ----------
function showToast(message, variant = "gold") {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `toast ${variant}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#f59e0b", "#10b981", "#8b5cf6", "#3b82f6", "#fbbf24"];
  const pieces = Array.from({ length: 75 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 6 + Math.random() * 6,
    h: 6 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 4,
    vy: 3 + Math.random() * 4,
    rot: Math.random() * Math.PI,
    vrot: (Math.random() - 0.5) * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    frame++;
    if (frame < 95) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}

function getUnlockedAchievementsMap() {
  const { totalCompleted, perfectDays, totalXP, levelInfo, streakInfo } = computeStatsSummary();
  const sessions = state.workoutSessions || 0;
  return {
    first_quest: totalCompleted >= 1,
    streak_3: streakInfo.best >= 3,
    streak_7: streakInfo.best >= 7,
    streak_21: streakInfo.best >= 21,
    streak_30: streakInfo.best >= 30,
    perfect_day: perfectDays >= 1,
    perfect_7: perfectDays >= 7,
    level_5: levelInfo.level >= 5,
    level_10: levelInfo.level >= 10,
    xp_1000: totalXP >= 1000,
    total_50: totalCompleted >= 50,
    total_150: totalCompleted >= 150,
    workout_1: sessions >= 1,
    workout_10: sessions >= 10
  };
}

// ---------- RENDER HERO ----------
function renderHero() {
  const { levelInfo, streakInfo } = computeStatsSummary();
  const profile = state.profile || { username: "Aventurero", avatar: "⚔️" };

  document.getElementById("hero-avatar").textContent = profile.avatar;
  document.getElementById("hero-username").textContent = profile.username;
  document.getElementById("hero-level").textContent = levelInfo.level;
  document.getElementById("hero-rank").textContent = levelInfo.rank;
  const pct = Math.min(100, Math.round((levelInfo.currentXP / levelInfo.neededXP) * 100));
  document.getElementById("xp-bar-fill").style.width = `${pct}%`;
  document.getElementById("xp-text").textContent = `${levelInfo.currentXP} / ${levelInfo.neededXP} XP`;

  document.getElementById("global-streak").textContent = streakInfo.current;
  document.getElementById("streak-shields").textContent = streakInfo.shields;

  const todayKey = toDateKey(new Date());
  const todayDone = (state.logs[todayKey] || []).filter((id) =>
    state.habits.some((h) => h.id === id)
  ).length;
  document.getElementById("today-progress-text").textContent = `${todayDone}/${state.habits.length}`;

  document.getElementById("sound-toggle").textContent = state.soundEnabled ? "🔊" : "🔇";
}

function renderHomeOverview() {
  const todayKey = toDateKey(new Date());
  const habitMap = new Map(state.habits.map((h) => [h.id, h.xp]));
  const habitXP = (state.logs[todayKey] || []).reduce((sum, id) => sum + (habitMap.get(id) || 0), 0);
  const taskXP = ((state.dailyTasks && state.dailyTasks[todayKey]) || []).reduce(
    (sum, t) => sum + (t.done ? t.xp || 20 : 0),
    0
  );
  document.getElementById("home-xp-today").textContent = `+${habitXP + taskXP} XP`;

  const currYm = monthKeyFromDate(new Date());
  const prevYm = getPrevMonthKey(currYm);
  const currMonth = getMonthMetrics(currYm);
  const prevMonth = getMonthMetrics(prevYm);
  const diff = currMonth.rate - prevMonth.rate;
  const diffStr = diff > 0 ? ` (+${diff}%)` : diff < 0 ? ` (${diff}%)` : "";
  document.getElementById("home-month-rate").textContent = `${currMonth.rate}%${diffStr}`;

  const { streakInfo } = computeStatsSummary();
  document.getElementById("home-best-streak").textContent = `${streakInfo.best} días`;

  const unlocked = getUnlockedAchievementsMap();
  const nextAch = ACHIEVEMENTS_DEF.find((a) => !unlocked[a.id]);
  document.getElementById("home-next-ach").textContent = nextAch
    ? `${nextAch.icon} ${nextAch.title}`
    : "🏆 ¡Todos desbloqueados!";
}

function renderDailyTasks(key) {
  const listEl = document.getElementById("daily-tasks-list");
  const emptyEl = document.getElementById("empty-daily-tasks");
  const countEl = document.getElementById("daily-tasks-count");
  const tasks = (state.dailyTasks && state.dailyTasks[key]) || [];

  listEl.innerHTML = "";
  const pending = tasks.filter((t) => !t.done).length;
  countEl.textContent = `${pending} pendientes`;

  if (tasks.length === 0) {
    emptyEl.style.display = "block";
    return;
  }
  emptyEl.style.display = "none";

  for (const task of tasks) {
    const card = document.createElement("div");
    card.className = `habit-card ${task.done ? "completed" : ""}`;
    card.innerHTML = `
      <div class="habit-left">
        <button class="check-btn" aria-label="Completar tarea">${task.done ? "✓" : ""}</button>
        <div class="habit-meta">
          <div class="habit-title">${escapeHtml(task.name)}</div>
          <div class="habit-tags">
            <span class="tag">${CATEGORY_ICONS[task.category] || "📌"} ${escapeHtml(task.category)}</span>
            <span class="tag tag-xp">+${task.xp} XP · Tarea del día</span>
          </div>
        </div>
      </div>
      <div class="habit-actions">
        <button class="icon-btn delete-task-btn" title="Eliminar tarea">🗑️</button>
      </div>
    `;
    card.querySelector(".check-btn").addEventListener("click", () => toggleDailyTask(key, task.id));
    card.querySelector(".delete-task-btn").addEventListener("click", () => deleteDailyTask(key, task.id));
    listEl.appendChild(card);
  }
}

function toggleDailyTask(key, taskId) {
  const tasks = (state.dailyTasks && state.dailyTasks[key]) || [];
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;

  const prevLevel = computeStatsSummary().levelInfo.level;
  task.done = !task.done;
  if (task.done) {
    playTone("check");
    showToast(`+${task.xp} XP · ${task.name}`);
  }
  saveState();

  const newLevel = computeStatsSummary().levelInfo.level;
  if (newLevel > prevLevel) {
    showToast(`🎉 ¡Subiste a Nivel ${newLevel}!`, "emerald");
    launchConfetti();
  }
  renderAll();
}

function deleteDailyTask(key, taskId) {
  if (!state.dailyTasks || !state.dailyTasks[key]) return;
  state.dailyTasks[key] = state.dailyTasks[key].filter((t) => t.id !== taskId);
  if (state.dailyTasks[key].length === 0) delete state.dailyTasks[key];
  saveState();
  renderAll();
}

const MOOD_META = {
  genial: "😄 Genial",
  bien: "🙂 Bien",
  normal: "😐 Normal",
  bajo: "😔 Bajo",
  agotado: "😫 Agotado"
};

function renderMoodWidget(key) {
  const entry = (state.moods && state.moods[key]) || null;
  document.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.classList.toggle("selected", Boolean(entry && entry.mood === btn.dataset.mood));
  });
  document.getElementById("mood-note-input").value = entry ? entry.note || "" : "";
  document.getElementById("mood-saved-label").textContent = entry
    ? `Registrado: ${MOOD_META[entry.mood] || entry.mood}`
    : "Sin registro";
}

// ---------- RENDER QUESTS (DAILY VIEW) ----------
function renderQuests() {
  const key = toDateKey(selectedDate);
  const todayKey = toDateKey(new Date());
  const isToday = key === todayKey;
  const isYesterday = key === toDateKey(addDays(new Date(), -1));

  const labelEl = document.getElementById("selected-date-label");
  labelEl.textContent = isToday ? "Hoy" : isYesterday ? "Ayer" : selectedDate.toLocaleDateString("es-AR", { weekday: "long" });
  document.getElementById("selected-date-sub").textContent = selectedDate.toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  document.getElementById("next-day-btn").disabled = isToday;
  document.getElementById("today-btn").style.display = isToday ? "none" : "inline-block";

  renderMoodWidget(key);
  renderDailyTasks(key);
  document.getElementById("habits-count").textContent = `${state.habits.length} hábitos`;

  const listEl = document.getElementById("habit-list");
  const emptyEl = document.getElementById("empty-habits");
  listEl.innerHTML = "";

  if (state.habits.length === 0) {
    emptyEl.style.display = "block";
  } else {
    emptyEl.style.display = "none";
  }

  const completedIds = new Set(state.logs[key] || []);
  let doneCount = 0;

  for (const habit of state.habits) {
    const isDone = completedIds.has(habit.id);
    if (isDone) doneCount++;
    const hStreak = computeHabitStreak(habit.id);

    const card = document.createElement("div");
    card.className = `habit-card ${isDone ? "completed" : ""}`;

    card.innerHTML = `
      <div class="habit-left">
        <button class="check-btn" aria-label="Completar hábito">${isDone ? "✓" : ""}</button>
        <div class="habit-meta">
          <div class="habit-title">${escapeHtml(habit.name)}</div>
          <div class="habit-tags">
            <span class="tag">${CATEGORY_ICONS[habit.category] || "📌"} ${escapeHtml(habit.category)}</span>
            <span class="tag tag-xp">+${habit.xp} XP · ${DIFFICULTY_LABELS[habit.xp] || "Normal"}</span>
            ${hStreak > 0 ? `<span class="tag tag-streak">🔥 ${hStreak}d</span>` : ""}
          </div>
        </div>
      </div>
      <div class="habit-actions">
        <button class="icon-btn edit-btn" title="Editar">✏️</button>
        <button class="icon-btn delete-btn" title="Eliminar">🗑️</button>
      </div>
    `;

    card.querySelector(".check-btn").addEventListener("click", () => toggleHabit(habit.id));
    card.querySelector(".edit-btn").addEventListener("click", () => openHabitModal(habit));
    card.querySelector(".delete-btn").addEventListener("click", () => deleteHabit(habit.id));

    listEl.appendChild(card);
  }

  // Daily progress banner
  const total = state.habits.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const banner = document.getElementById("daily-banner");
  banner.classList.toggle("perfect", total > 0 && doneCount === total);
  document.getElementById("daily-banner-pct").textContent = `${pct}%`;
  document.getElementById("daily-progress-fill").style.width = `${pct}%`;

  const hint = document.getElementById("daily-banner-hint");
  if (total === 0) {
    hint.textContent = "Agregá misiones para empezar a sumar XP.";
  } else if (doneCount === total) {
    hint.textContent = "✨ ¡Día perfecto! Completaste el 100% de tus misiones.";
  } else if (pct >= 50) {
    hint.textContent = "🔥 Racha diaria asegurada. ¡Seguí por el 100%!";
  } else {
    hint.textContent = "Completá al menos el 50% de tus misiones para mantener tu racha diaria.";
  }
}

function toggleHabit(habitId) {
  const key = toDateKey(selectedDate);
  const current = new Set(state.logs[key] || []);
  const habit = state.habits.find((h) => h.id === habitId);
  if (!habit) return;

  const prevLevel = computeStatsSummary().levelInfo.level;

  if (current.has(habitId)) {
    current.delete(habitId);
  } else {
    current.add(habitId);
    playTone("check");
    showToast(`+${habit.xp} XP · ${habit.name}`);
  }

  if (current.size === 0) {
    delete state.logs[key];
  } else {
    state.logs[key] = Array.from(current);
  }

  saveState();
  const newLevel = computeStatsSummary().levelInfo.level;
  if (newLevel > prevLevel) {
    showToast(`🎉 ¡Subiste a Nivel ${newLevel}!`, "emerald");
    launchConfetti();
  } else if (isDayPerfect(key) && current.has(habitId)) {
    playTone("perfect");
    launchConfetti();
    showToast("✨ ¡Día Perfecto! 100% completado", "emerald");
  }

  renderAll();
}

function deleteHabit(habitId) {
  if (!confirm("¿Eliminar esta misión? Se mantendrá el XP ya ganado en el historial si no borrás los logs, pero dejará de aparecer.")) return;
  state.habits = state.habits.filter((h) => h.id !== habitId);
  saveState();
  renderAll();
}

// ---------- ANALYTICS ----------
function getMonthMetrics(ym) {
  const daysCount = getDaysInMonth(ym);
  const today = new Date();
  const currentYm = monthKeyFromDate(today);
  const maxDay = ym === currentYm ? today.getDate() : daysCount;

  const totalHabits = state.habits.length;
  let totalCompleted = 0;
  let possible = maxDay * totalHabits;
  let perfectDays = 0;

  const weekdayDone = [0, 0, 0, 0, 0, 0, 0]; // 0=Dom..6=Sab
  const weekdayPossible = [0, 0, 0, 0, 0, 0, 0];
  const perHabitCount = {};
  state.habits.forEach((h) => (perHabitCount[h.id] = 0));

  for (let d = 1; d <= maxDay; d++) {
    const key = `${ym}-${String(d).padStart(2, "0")}`;
    const dateObj = parseDateKey(key);
    const wd = dateObj.getDay();
    const doneIds = (state.logs[key] || []).filter((id) => state.habits.some((h) => h.id === id));

    totalCompleted += doneIds.length;
    if (totalHabits > 0 && doneIds.length >= totalHabits) perfectDays++;

    weekdayDone[wd] += doneIds.length;
    weekdayPossible[wd] += totalHabits;

    for (const id of doneIds) {
      perHabitCount[id] = (perHabitCount[id] || 0) + 1;
    }
  }

  const rate = possible > 0 ? Math.round((totalCompleted / possible) * 100) : 0;
  return { rate, totalCompleted, perfectDays, maxDay, weekdayDone, weekdayPossible, perHabitCount };
}

function populateMonthSelector() {
  const select = document.getElementById("analytics-month-select");
  const months = new Set();
  const today = new Date();
  for (let i = 0; i < 6; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    months.add(monthKeyFromDate(d));
  }
  for (const key of Object.keys(state.logs)) {
    months.add(key.slice(0, 7));
  }

  const sorted = Array.from(months).sort().reverse();
  const prevValue = select.value;
  select.innerHTML = "";
  for (const ym of sorted) {
    const opt = document.createElement("option");
    opt.value = ym;
    opt.textContent = formatMonthLabel(ym);
    select.appendChild(opt);
  }
  if (prevValue && sorted.includes(prevValue)) {
    select.value = prevValue;
  }
}

function renderDelta(el, current, previous, suffix = "") {
  const diff = current - previous;
  if (diff > 0) {
    el.textContent = `▲ +${diff}${suffix} vs mes anterior`;
    el.className = "kpi-delta delta-up";
  } else if (diff < 0) {
    el.textContent = `▼ ${diff}${suffix} vs mes anterior`;
    el.className = "kpi-delta delta-down";
  } else {
    el.textContent = `= Igual que el mes anterior`;
    el.className = "kpi-delta delta-flat";
  }
}

function renderMonthlyBarChart(selectedYm) {
  const wrap = document.getElementById("monthly-chart");
  const [y, m] = selectedYm.split("-").map(Number);
  const bars = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(y, m - 1 - i, 1);
    const ym = monthKeyFromDate(d);
    const metrics = getMonthMetrics(ym);
    const shortLabel = d.toLocaleDateString("es-AR", { month: "short" });
    bars.push({ ym, label: shortLabel, rate: metrics.rate });
  }

  const width = 420;
  const height = 185;
  const padBottom = 28;
  const padTop = 22;
  const chartH = height - padBottom - padTop;
  const barW = 36;
  const gap = (width - bars.length * barW) / (bars.length + 1);

  let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}">`;
  bars.forEach((b, idx) => {
    const x = gap + idx * (barW + gap);
    const h = Math.max(4, (b.rate / 100) * chartH);
    const yPos = padTop + (chartH - h);
    const isSelected = b.ym === selectedYm;
    const fill = isSelected ? "#f59e0b" : "#10b981";
    const opacity = isSelected ? "1" : "0.65";

    svg += `
      <rect x="${x}" y="${yPos}" width="${barW}" height="${h}" rx="6" fill="${fill}" opacity="${opacity}" />
      <text x="${x + barW / 2}" y="${yPos - 6}" text-anchor="middle" fill="#eef1f6" font-size="11" font-family="monospace">${b.rate}%</text>
      <text x="${x + barW / 2}" y="${height - 8}" text-anchor="middle" fill="#8b94a8" font-size="11">${b.label}</text>
    `;
  });
  svg += `</svg>`;
  wrap.innerHTML = svg;
}

function renderWeekdayChart(metrics) {
  const wrap = document.getElementById("weekday-chart");
  // Order Mon..Sun (1,2,3,4,5,6,0)
  const order = [1, 2, 3, 4, 5, 6, 0];
  const names = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  let weakest = { name: "—", rate: 101 };
  const bars = order.map((wd) => {
    const poss = metrics.weekdayPossible[wd];
    const rate = poss > 0 ? Math.round((metrics.weekdayDone[wd] / poss) * 100) : 0;
    if (poss > 0 && rate < weakest.rate) {
      weakest = { name: names[wd], rate };
    }
    return { label: names[wd], rate };
  });

  document.getElementById("kpi-weak-day").textContent =
    weakest.rate <= 100 ? `Día más flojo: ${weakest.name} (${weakest.rate}%)` : "Día más flojo: —";

  const width = 420;
  const height = 185;
  const padBottom = 28;
  const padTop = 22;
  const chartH = height - padBottom - padTop;
  const barW = 32;
  const gap = (width - bars.length * barW) / (bars.length + 1);

  let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}">`;
  bars.forEach((b, idx) => {
    const x = gap + idx * (barW + gap);
    const h = Math.max(4, (b.rate / 100) * chartH);
    const yPos = padTop + (chartH - h);
    const fill = b.label === weakest.name ? "#ef4444" : "#8b5cf6";

    svg += `
      <rect x="${x}" y="${yPos}" width="${barW}" height="${h}" rx="6" fill="${fill}" opacity="0.85" />
      <text x="${x + barW / 2}" y="${yPos - 6}" text-anchor="middle" fill="#eef1f6" font-size="11" font-family="monospace">${b.rate}%</text>
      <text x="${x + barW / 2}" y="${height - 8}" text-anchor="middle" fill="#8b94a8" font-size="11">${b.label}</text>
    `;
  });
  svg += `</svg>`;
  wrap.innerHTML = svg;
}

function renderHeatmap() {
  const container = document.getElementById("heatmap-container");
  const today = new Date();
  const totalDays = 16 * 7; // 16 weeks
  const start = addDays(today, -(totalDays - 1));
  const totalHabits = state.habits.length;

  const grid = document.createElement("div");
  grid.className = "heatmap-grid";

  for (let i = 0; i < totalDays; i++) {
    const d = addDays(start, i);
    const key = toDateKey(d);
    const done = (state.logs[key] || []).filter((id) => state.habits.some((h) => h.id === id)).length;
    const ratio = totalHabits > 0 ? done / totalHabits : 0;

    let lvl = 0;
    if (ratio > 0 && ratio < 0.35) lvl = 1;
    else if (ratio >= 0.35 && ratio < 0.65) lvl = 2;
    else if (ratio >= 0.65 && ratio < 1) lvl = 3;
    else if (ratio >= 1) lvl = 4;

    const cell = document.createElement("span");
    cell.className = `heat-cell lvl-${lvl}`;
    cell.title = `${key}: ${done}/${totalHabits} misiones (${Math.round(ratio * 100)}%)`;
    grid.appendChild(cell);
  }

  container.innerHTML = "";
  container.appendChild(grid);
}

function renderHabitBreakdown(currMetrics, prevMetrics) {
  const list = document.getElementById("habit-breakdown-list");
  list.innerHTML = "";

  if (state.habits.length === 0) {
    list.innerHTML = `<p class="muted">No hay hábitos creados todavía.</p>`;
    return;
  }

  for (const h of state.habits) {
    const currCount = currMetrics.perHabitCount[h.id] || 0;
    const prevCount = prevMetrics.perHabitCount[h.id] || 0;
    const currRate = currMetrics.maxDay > 0 ? Math.round((currCount / currMetrics.maxDay) * 100) : 0;
    const prevRate = prevMetrics.maxDay > 0 ? Math.round((prevCount / prevMetrics.maxDay) * 100) : 0;
    const diff = currRate - prevRate;
    const diffText = diff > 0 ? `+${diff}%` : `${diff}%`;
    const diffClass = diff > 0 ? "delta-up" : diff < 0 ? "delta-down" : "delta-flat";

    const row = document.createElement("div");
    row.className = "breakdown-row";
    row.innerHTML = `
      <div class="breakdown-top">
        <span>${CATEGORY_ICONS[h.category] || "📌"} ${escapeHtml(h.name)}</span>
        <span class="breakdown-stats">
          <span>${currCount}/${currMetrics.maxDay} días (${currRate}%)</span>
          <span class="${diffClass}">${diffText}</span>
        </span>
      </div>
      <div class="breakdown-track">
        <div class="breakdown-fill" style="width: ${currRate}%"></div>
      </div>
    `;
    list.appendChild(row);
  }
}

function renderAnalytics() {
  populateMonthSelector();
  const select = document.getElementById("analytics-month-select");
  const selectedYm = select.value || monthKeyFromDate(new Date());
  const prevYm = getPrevMonthKey(selectedYm);

  const curr = getMonthMetrics(selectedYm);
  const prev = getMonthMetrics(prevYm);
  const { streakInfo } = computeStatsSummary();

  document.getElementById("kpi-month-rate").textContent = `${curr.rate}%`;
  renderDelta(document.getElementById("kpi-month-delta"), curr.rate, prev.rate, "%");

  document.getElementById("kpi-month-total").textContent = curr.totalCompleted;
  renderDelta(document.getElementById("kpi-total-delta"), curr.totalCompleted, prev.totalCompleted);

  document.getElementById("kpi-perfect-days").textContent = curr.perfectDays;
  renderDelta(document.getElementById("kpi-perfect-delta"), curr.perfectDays, prev.perfectDays);

  document.getElementById("kpi-best-streak").textContent = `${streakInfo.best} días`;
  document.getElementById("weekday-chart-sub").textContent = formatMonthLabel(selectedYm);

  renderMonthlyBarChart(selectedYm);
  renderWeekdayChart(curr);
  renderHeatmap();
  renderHabitBreakdown(curr, prev);
}

// ---------- WORKOUTS ----------
function renderWorkouts() {
  const grid = document.getElementById("workouts-grid");
  const empty = document.getElementById("empty-workouts");
  document.getElementById("workouts-total-pill").textContent = `${state.workoutSessions || 0} sesiones`;

  grid.innerHTML = "";
  const workouts = state.workouts || [];
  if (workouts.length === 0) {
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  for (const w of workouts) {
    const card = document.createElement("div");
    card.className = "workout-card";

    const exHtml = w.exercises
      .map(
        (ex, idx) => `
      <div class="exercise-row ${ex.done ? "checked" : ""}" data-w="${w.id}" data-idx="${idx}">
        <div class="exercise-left">
          <span class="ex-check">${ex.done ? "✓" : ""}</span>
          <span class="ex-name">${escapeHtml(ex.name)}</span>
        </div>
        <span class="ex-meta">${escapeHtml(ex.sets)}${ex.note ? " · " + escapeHtml(ex.note) : ""}</span>
      </div>
    `
      )
      .join("");

    card.innerHTML = `
      <div class="workout-card-top">
        <div>
          <div class="workout-title">${escapeHtml(w.name)}</div>
          <div class="workout-day-tag">${escapeHtml(w.day || "Rutina personalizada")}</div>
        </div>
        <div class="habit-actions" style="opacity:1;">
          <button class="icon-btn edit-w-btn" title="Editar rutina">✏️</button>
          <button class="icon-btn del-w-btn" title="Eliminar rutina">🗑️</button>
        </div>
      </div>
      <div class="exercise-list">${exHtml}</div>
      <div class="workout-footer">
        <span class="workout-meta-info">Completada: ${w.sessionsDone || 0}x${w.lastDone ? " · Última: " + w.lastDone : ""}</span>
        <button class="btn-primary complete-w-btn">Completar (+${WORKOUT_XP} XP)</button>
      </div>
    `;

    card.querySelectorAll(".exercise-row").forEach((row) => {
      row.addEventListener("click", () => toggleExercise(w.id, Number(row.dataset.idx)));
    });
    card.querySelector(".complete-w-btn").addEventListener("click", () => completeWorkout(w.id));
    card.querySelector(".edit-w-btn").addEventListener("click", () => openWorkoutModal(w));
    card.querySelector(".del-w-btn").addEventListener("click", () => deleteWorkout(w.id));

    grid.appendChild(card);
  }
}

function toggleExercise(workoutId, idx) {
  const w = (state.workouts || []).find((item) => item.id === workoutId);
  if (!w || !w.exercises[idx]) return;
  w.exercises[idx].done = !w.exercises[idx].done;
  if (w.exercises[idx].done) playTone("check");
  saveState();
  renderWorkouts();
}

function completeWorkout(workoutId) {
  const w = (state.workouts || []).find((item) => item.id === workoutId);
  if (!w) return;
  const prevLevel = computeStatsSummary().levelInfo.level;

  w.sessionsDone = (w.sessionsDone || 0) + 1;
  w.lastDone = toDateKey(new Date());
  w.exercises.forEach((ex) => (ex.done = false));
  state.workoutSessions = (state.workoutSessions || 0) + 1;

  saveState();
  playTone("perfect");
  showToast(`🏋️ ¡Rutina completada! +${WORKOUT_XP} XP`, "emerald");

  const newLevel = computeStatsSummary().levelInfo.level;
  if (newLevel > prevLevel) {
    showToast(`🎉 ¡Subiste a Nivel ${newLevel}!`, "emerald");
    launchConfetti();
  }
  renderAll();
}

function deleteWorkout(workoutId) {
  if (!confirm("¿Eliminar esta rutina?")) return;
  state.workouts = (state.workouts || []).filter((w) => w.id !== workoutId);
  saveState();
  renderWorkouts();
}

function openWorkoutModal(workout = null) {
  const modal = document.getElementById("workout-modal");
  document.getElementById("workout-modal-title").textContent = workout ? "Editar Rutina" : "Nueva Rutina";
  document.getElementById("workout-id-input").value = workout ? workout.id : "";
  document.getElementById("workout-name-input").value = workout ? workout.name : "";
  document.getElementById("workout-day-input").value = workout ? workout.day || "" : "";
  document.getElementById("workout-exercises-input").value = workout
    ? workout.exercises.map((ex) => `${ex.name} | ${ex.sets} | ${ex.note || ""}`).join("\n")
    : "";
  modal.classList.add("open");
  document.getElementById("workout-name-input").focus();
}

// ---------- ACHIEVEMENTS ----------
function renderAchievements() {
  const unlockedMap = getUnlockedAchievementsMap();

  const grid = document.getElementById("achievements-grid");
  grid.innerHTML = "";
  let unlockedCount = 0;

  for (const ach of ACHIEVEMENTS_DEF) {
    const isUnlocked = Boolean(unlockedMap[ach.id]);
    if (isUnlocked) unlockedCount++;
    const card = document.createElement("div");
    card.className = `ach-card ${isUnlocked ? "unlocked" : ""}`;
    card.innerHTML = `
      <div class="ach-icon">${ach.icon}</div>
      <div>
        <div class="ach-title">${ach.title}</div>
        <div class="ach-desc">${ach.desc}</div>
      </div>
    `;
    grid.appendChild(card);
  }

  document.getElementById("achievements-count").textContent = `${unlockedCount} / ${ACHIEVEMENTS_DEF.length}`;
}

// ---------- MODALS & ACTIONS ----------
function openHabitModal(habit = null) {
  const modal = document.getElementById("habit-modal");
  document.getElementById("habit-modal-title").textContent = habit ? "Editar Misión" : "Nueva Misión";
  document.getElementById("habit-id-input").value = habit ? habit.id : "";
  document.getElementById("habit-name-input").value = habit ? habit.name : "";
  document.getElementById("habit-category-input").value = habit ? habit.category : "Salud";
  document.getElementById("habit-difficulty-input").value = habit ? String(habit.xp) : "20";
  modal.classList.add("open");
  document.getElementById("habit-name-input").focus();
}

function closeHabitModal() {
  document.getElementById("habit-modal").classList.remove("open");
}

function loadDemoData() {
  const demo = createInitialState();
  const today = new Date();
  const habitIds = demo.habits.map((h) => h.id);

  // Generate 95 days of realistic improving history
  for (let i = 95; i >= 0; i--) {
    const d = addDays(today, -i);
    const key = toDateKey(d);
    const wd = d.getDay();
    // Base probability improves over months, slightly lower on Sundays
    const baseProb = i > 60 ? 0.45 : i > 30 ? 0.65 : 0.82;
    const dayPenalty = wd === 0 ? -0.18 : 0;
    const completed = [];

    for (const id of habitIds) {
      if (Math.random() < baseProb + dayPenalty) {
        completed.push(id);
      }
    }
    if (completed.length > 0) demo.logs[key] = completed;
  }

  state = demo;
  saveState();
  document.getElementById("data-modal").classList.remove("open");
  showToast("🎲 Datos de ejemplo cargados (3 meses)", "emerald");
  renderAll();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---------- FINANCE ----------
function formatMoney(num) {
  return "$" + Math.round(num).toLocaleString("es-AR");
}

function populateFinanceMonthSelector() {
  const select = document.getElementById("finance-month-select");
  const months = new Set([monthKeyFromDate(new Date())]);
  for (const tx of state.transactions || []) {
    if (tx.date) months.add(tx.date.slice(0, 7));
  }
  const sorted = Array.from(months).sort().reverse();
  const prev = select.value;
  select.innerHTML = "";
  for (const ym of sorted) {
    const opt = document.createElement("option");
    opt.value = ym;
    opt.textContent = formatMonthLabel(ym);
    select.appendChild(opt);
  }
  if (prev && sorted.includes(prev)) select.value = prev;
}

function renderFinance() {
  populateFinanceMonthSelector();
  const ym = document.getElementById("finance-month-select").value || monthKeyFromDate(new Date());
  const txs = (state.transactions || [])
    .filter((t) => t.date && t.date.startsWith(ym))
    .sort((a, b) => b.date.localeCompare(a.date));

  let income = 0;
  let expense = 0;
  const byCat = {};

  for (const t of txs) {
    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
      byCat[t.category] = (byCat[t.category] || 0) + t.amount;
    }
  }

  const balance = income - expense;
  document.getElementById("fin-income").textContent = formatMoney(income);
  document.getElementById("fin-expense").textContent = formatMoney(expense);
  const balEl = document.getElementById("fin-balance");
  balEl.textContent = (balance < 0 ? "-" : "") + formatMoney(Math.abs(balance));
  balEl.className = `kpi-value ${balance > 0 ? "delta-up" : balance < 0 ? "delta-down" : ""}`;

  // Category breakdown
  const catWrap = document.getElementById("fin-category-breakdown");
  catWrap.innerHTML = "";
  const catEntries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  if (catEntries.length === 0) {
    catWrap.innerHTML = `<p class="muted">No hay gastos registrados en este mes.</p>`;
  } else {
    for (const [cat, amt] of catEntries) {
      const pct = expense > 0 ? Math.round((amt / expense) * 100) : 0;
      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `
        <div class="breakdown-top">
          <span>${escapeHtml(cat)}</span>
          <span class="breakdown-stats"><span>${formatMoney(amt)} (${pct}%)</span></span>
        </div>
        <div class="breakdown-track">
          <div class="breakdown-fill" style="width: ${pct}%"></div>
        </div>
      `;
      catWrap.appendChild(row);
    }
  }

  // Transaction list
  const listEl = document.getElementById("fin-tx-list");
  document.getElementById("fin-tx-count").textContent = `${txs.length} registros`;
  listEl.innerHTML = "";
  if (txs.length === 0) {
    listEl.innerHTML = `<p class="muted">Todavía no cargaste movimientos este mes.</p>`;
    return;
  }

  for (const t of txs) {
    const row = document.createElement("div");
    row.className = "tx-row";
    const isInc = t.type === "income";
    row.innerHTML = `
      <div class="tx-left">
        <div class="tx-desc">${escapeHtml(t.desc)}</div>
        <div class="tx-sub">${escapeHtml(t.category)} · ${t.date}</div>
      </div>
      <div class="tx-right">
        <span class="tx-amount ${isInc ? "delta-up" : "delta-down"}">${isInc ? "+" : "-"}${formatMoney(t.amount)}</span>
        <button class="icon-btn del-tx-btn" title="Eliminar">🗑️</button>
      </div>
    `;
    row.querySelector(".del-tx-btn").addEventListener("click", () => {
      state.transactions = state.transactions.filter((x) => x.id !== t.id);
      saveState();
      renderFinance();
    });
    listEl.appendChild(row);
  }
}

// ---------- NOTES & ASSISTANT ----------
const ASSISTANT_KEYWORDS = {
  Salud: ["gym", "gimnasio", "entrenar", "correr", "caminar", "agua", "dormir", "siesta", "yoga", "estirar", "piernas", "pecho", "espalda", "cardio", "médico", "medico", "salud", "comer", "fruta", "verdura"],
  Mente: ["leer", "libro", "páginas", "paginas", "estudiar", "inglés", "ingles", "curso", "aprender", "meditar", "respirar", "escribir", "diario", "repasar", "examen", "facultad", "universidad"],
  Trabajo: ["proyecto", "código", "codigo", "programar", "trabajo", "mail", "correo", "reunión", "reunion", "informe", "cliente", "pagar", "banco", "factura", "luz", "internet", "alquiler", "trámite", "tramite", "cv"],
  Disciplina: ["ordenar", "limpiar", "cama", "escritorio", "celular", "pantalla", "temprano", "rutina", "ducha", "ropa", "cocinar", "preparar", "organizar"]
};

let pendingAssistantTasks = [];

function parseTasksWithAssistant(rawText) {
  const cleaned = rawText
    .replace(/\r/g, "")
    .replace(/^[-*•\d.)]+\s*/gm, "");

  // Split by newlines, commas, or connectors like " y ", " luego ", " también "
  const chunks = cleaned
    .split(/\n|,|;|\s+(?:y|luego|después|despues|además|ademas|también|tambien)\s+/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 3);

  return chunks.map((chunk) => {
    let taskName = chunk
      .replace(/^(?:hoy\s+)?(?:tengo que|debo|necesito|hay que|quiero|voy a|acordarme de)\s+/i, "")
      .trim();
    taskName = taskName.charAt(0).toUpperCase() + taskName.slice(1);

    const lower = taskName.toLowerCase();
    let category = "Disciplina";
    for (const [cat, words] of Object.entries(ASSISTANT_KEYWORDS)) {
      if (words.some((w) => lower.includes(w))) {
        category = cat;
        break;
      }
    }

    let xp = 20;
    if (/(?:1h|hora|45\s*min|60\s*min|proyecto|entrenar|gym|gimnasio|examen)/i.test(lower)) {
      xp = 35;
    } else if (/(?:agua|pagar|mail|cama|llamar|10\s*min|5\s*min)/i.test(lower)) {
      xp = 10;
    }

    return { name: taskName.slice(0, 60), category, xp };
  });
}

function renderAssistantPreview() {
  const wrap = document.getElementById("assistant-preview-wrap");
  const list = document.getElementById("assistant-preview-list");
  if (pendingAssistantTasks.length === 0) {
    wrap.style.display = "none";
    list.innerHTML = "";
    return;
  }

  wrap.style.display = "block";
  list.innerHTML = "";
  pendingAssistantTasks.forEach((t, idx) => {
    const row = document.createElement("div");
    row.className = "preview-task-row";
    row.innerHTML = `
      <input type="text" class="text-input prev-name" value="${escapeHtml(t.name)}" />
      <select class="select-input prev-cat">
        <option value="Salud" ${t.category === "Salud" ? "selected" : ""}>💚 Salud</option>
        <option value="Mente" ${t.category === "Mente" ? "selected" : ""}>🧠 Mente</option>
        <option value="Trabajo" ${t.category === "Trabajo" ? "selected" : ""}>⚡ Productividad</option>
        <option value="Disciplina" ${t.category === "Disciplina" ? "selected" : ""}>🛡️ Disciplina</option>
      </select>
      <select class="select-input prev-xp">
        <option value="10" ${t.xp === 10 ? "selected" : ""}>+10 XP</option>
        <option value="20" ${t.xp === 20 ? "selected" : ""}>+20 XP</option>
        <option value="35" ${t.xp === 35 ? "selected" : ""}>+35 XP</option>
        <option value="50" ${t.xp === 50 ? "selected" : ""}>+50 XP</option>
      </select>
      <button class="icon-btn prev-del" title="Quitar">✕</button>
    `;

    row.querySelector(".prev-name").addEventListener("input", (e) => (pendingAssistantTasks[idx].name = e.target.value));
    row.querySelector(".prev-cat").addEventListener("change", (e) => (pendingAssistantTasks[idx].category = e.target.value));
    row.querySelector(".prev-xp").addEventListener("change", (e) => (pendingAssistantTasks[idx].xp = Number(e.target.value)));
    row.querySelector(".prev-del").addEventListener("click", () => {
      pendingAssistantTasks.splice(idx, 1);
      renderAssistantPreview();
    });

    list.appendChild(row);
  });
}

function renderNotes() {
  const grid = document.getElementById("notes-grid");
  const empty = document.getElementById("empty-notes");
  const query = (document.getElementById("notes-search-input").value || "").trim().toLowerCase();

  const notes = (state.notes || [])
    .filter((n) => !query || n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query))
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  grid.innerHTML = "";
  if (notes.length === 0) {
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  for (const n of notes) {
    const card = document.createElement("div");
    card.className = `note-card ${n.pinned ? "pinned" : ""}`;
    card.innerHTML = `
      <div class="note-top">
        <div class="note-title">${n.pinned ? "📌 " : ""}${escapeHtml(n.title)}</div>
        <div class="habit-actions" style="opacity:1;">
          <button class="icon-btn pin-note-btn" title="Fijar/desfijar">📌</button>
          <button class="icon-btn edit-note-btn" title="Editar">✏️</button>
          <button class="icon-btn del-note-btn" title="Eliminar">🗑️</button>
        </div>
      </div>
      <div class="note-content">${escapeHtml(n.content)}</div>
      <div class="note-footer">
        <span class="note-date">${n.updatedAt || ""}</span>
        <button class="btn-subtle send-assist-btn">🤖 Enviar al Asistente</button>
      </div>
    `;

    card.querySelector(".pin-note-btn").addEventListener("click", () => {
      n.pinned = !n.pinned;
      saveState();
      renderNotes();
    });
    card.querySelector(".edit-note-btn").addEventListener("click", () => openNoteModal(n));
    card.querySelector(".del-note-btn").addEventListener("click", () => {
      state.notes = state.notes.filter((x) => x.id !== n.id);
      saveState();
      renderNotes();
    });
    card.querySelector(".send-assist-btn").addEventListener("click", () => {
      document.getElementById("assistant-input").value = n.content;
      pendingAssistantTasks = parseTasksWithAssistant(n.content);
      renderAssistantPreview();
      document.getElementById("assistant-input").scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("🤖 Nota analizada por el asistente");
    });

    grid.appendChild(card);
  }
}

function openNoteModal(note = null) {
  const modal = document.getElementById("note-modal");
  document.getElementById("note-modal-title").textContent = note ? "Editar Nota" : "Nueva Nota";
  document.getElementById("note-id-input").value = note ? note.id : "";
  document.getElementById("note-title-input").value = note ? note.title : "";
  document.getElementById("note-content-input").value = note ? note.content : "";
  modal.classList.add("open");
  document.getElementById("note-title-input").focus();
}

// ---------- GOALS ----------
const GOAL_CAT_ICONS = {
  Finanzas: "💰",
  Salud: "💚",
  Estudio: "📚",
  Trabajo: "⚡",
  Personal: "🌟"
};

let modalGoalSteps = [];

function suggestGoalStepsWithAssistant(title, category) {
  const lower = (title || "").toLowerCase();
  if (category === "Finanzas" || /ahorr|plata|dinero|invert|deuda|presupuesto/i.test(lower)) {
    return [
      { text: "Definir monto mensual fijo para apartar apenas cobro", done: false },
      { text: "Revisar y recortar 2 gastos hormiga o suscripciones", done: false },
      { text: "Registrar todos los movimientos en Finanzas cada semana", done: false },
      { text: "Alcanzar el 50% del objetivo y revisar avance", done: false },
      { text: "Completar el 100% del fondo objetivo", done: false }
    ];
  }
  if (category === "Salud" || /peso|bajar|subir|correr|gym|entrenar|salud|km/i.test(lower)) {
    return [
      { text: "Registrar peso inicial y datos físicos en Salud", done: false },
      { text: "Planificar 3-4 días semanales de entrenamiento en Rutinas", done: false },
      { text: "Cumplir hidratación diaria (2L de agua) y descanso de 7-8h", done: false },
      { text: "Hacer control de peso semanal y ajustar ritmo", done: false },
      { text: "Alcanzar la marca objetivo y consolidar el hábito", done: false }
    ];
  }
  if (category === "Estudio" || /estudiar|leer|libro|curso|ingl|examen|aprobar|materia/i.test(lower)) {
    return [
      { text: "Dividir el temario o material en bloques semanales", done: false },
      { text: "Cargar los temas en Centro de Estudio", done: false },
      { text: "Completar al menos 4 bloques Pomodoro de 25 min por semana", done: false },
      { text: "Hacer repaso activo o práctica de lo aprendido", done: false },
      { text: "Finalizar evaluación o lectura completa", done: false }
    ];
  }
  if (category === "Trabajo" || /proyecto|web|app|trabajo|cliente|portfolio|cv/i.test(lower)) {
    return [
      { text: "Definir alcance mínimo viable y fecha límite", done: false },
      { text: "Dividir en 3 entregas o hitos semanales", done: false },
      { text: "Dedicar 1 bloque de foco diario sin distracciones", done: false },
      { text: "Revisar, pulir detalles y pedir feedback", done: false },
      { text: "Publicar o entregar resultado final", done: false }
    ];
  }
  return [
    { text: `Definir el primer paso concreto para "${title || "tu meta"}"`, done: false },
    { text: "Reservar un horario fijo en el calendario", done: false },
    { text: "Completar el primer 30% de avance", done: false },
    { text: "Evaluar progreso a mitad de camino y ajustar", done: false },
    { text: "Cerrar último tramo y celebrar logro", done: false }
  ];
}

function renderGoalModalSteps() {
  const wrap = document.getElementById("goal-modal-steps");
  wrap.innerHTML = "";
  modalGoalSteps.forEach((step, idx) => {
    const row = document.createElement("div");
    row.className = "goal-modal-step-row";
    row.innerHTML = `
      <input type="text" class="text-input step-text-input" value="${escapeHtml(step.text)}" placeholder="Paso a seguir..." />
      <button type="button" class="icon-btn step-del-btn" title="Quitar paso">✕</button>
    `;
    row.querySelector(".step-text-input").addEventListener("input", (e) => {
      modalGoalSteps[idx].text = e.target.value;
    });
    row.querySelector(".step-del-btn").addEventListener("click", () => {
      modalGoalSteps.splice(idx, 1);
      renderGoalModalSteps();
    });
    wrap.appendChild(row);
  });
}

function renderGoals() {
  const grid = document.getElementById("goals-grid");
  const empty = document.getElementById("empty-goals");
  const filterCat = document.getElementById("goals-filter-select").value || "all";
  const allGoals = state.goals || [];
  const goals = filterCat === "all" ? allGoals : allGoals.filter((g) => (g.category || "Personal") === filterCat);

  const doneCount = allGoals.filter((g) => g.current >= g.target).length;
  document.getElementById("goals-summary-pill").textContent = `${doneCount} / ${allGoals.length} cumplidas`;

  grid.innerHTML = "";
  if (goals.length === 0) {
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  for (const g of goals) {
    const hasSteps = Array.isArray(g.steps) && g.steps.length > 0;
    const effectiveTarget = hasSteps ? g.steps.length : g.target;
    const effectiveCurrent = hasSteps ? g.steps.filter((s) => s.done).length : g.current;
    const isDone = effectiveCurrent >= effectiveTarget;
    const pct = Math.min(100, Math.round((effectiveCurrent / effectiveTarget) * 100));
    const cat = g.category || "Personal";

    const stepsHtml = hasSteps
      ? `<div class="goal-steps-list">${g.steps
          .map(
            (s, i) => `
          <div class="goal-step-item ${s.done ? "done" : ""}" data-step="${i}">
            <span>${s.done ? "✅" : "⬜"}</span>
            <span>${escapeHtml(s.text)}</span>
          </div>`
          )
          .join("")}</div>`
      : "";

    const card = document.createElement("div");
    card.className = `goal-card ${isDone ? "done" : ""}`;
    card.innerHTML = `
      <div class="goal-top">
        <div>
          <span class="goal-cat-badge">${GOAL_CAT_ICONS[cat] || "🌟"} ${escapeHtml(cat)}</span>
          <div class="goal-title">${isDone ? "🏆 " : "🎯 "}${escapeHtml(g.title)}</div>
          <div class="goal-meta">${g.deadline ? "Límite: " + g.deadline : "Sin fecha límite"}</div>
        </div>
        <div class="habit-actions" style="opacity:1;">
          <button class="icon-btn edit-g-btn" title="Editar meta">✏️</button>
          <button class="icon-btn del-g-btn" title="Eliminar meta">🗑️</button>
        </div>
      </div>
      <div class="goal-progress-row">
        <span>${effectiveCurrent} / ${effectiveTarget} ${hasSteps ? "pasos" : escapeHtml(g.unit || "")}</span>
        <span>${pct}%</span>
      </div>
      <div class="daily-progress-track">
        <div class="daily-progress-fill" style="width:${pct}%"></div>
      </div>
      ${stepsHtml}
      <div class="goal-controls">
        <span class="tag ${isDone ? "tag-xp" : ""}">${isDone ? `+${GOAL_XP} XP ganados` : `Recompensa: +${GOAL_XP} XP`}</span>
        ${
          hasSteps
            ? `<span class="panel-sub">Tildá los pasos</span>`
            : `<div class="goal-step-btns">
                <button class="btn-ghost g-minus-btn">-1</button>
                <button class="btn-secondary g-plus-btn">+1</button>
              </div>`
        }
      </div>
    `;

    if (hasSteps) {
      card.querySelectorAll(".goal-step-item").forEach((el) => {
        el.addEventListener("click", () => toggleGoalStep(g.id, Number(el.dataset.step)));
      });
    } else {
      card.querySelector(".g-minus-btn").addEventListener("click", () => stepGoal(g.id, -1));
      card.querySelector(".g-plus-btn").addEventListener("click", () => stepGoal(g.id, 1));
    }
    card.querySelector(".edit-g-btn").addEventListener("click", () => openGoalModal(g));
    card.querySelector(".del-g-btn").addEventListener("click", () => {
      state.goals = state.goals.filter((x) => x.id !== g.id);
      saveState();
      renderAll();
    });
    grid.appendChild(card);
  }
}

function toggleGoalStep(goalId, stepIdx) {
  const g = (state.goals || []).find((x) => x.id === goalId);
  if (!g || !g.steps || !g.steps[stepIdx]) return;
  const wasDone = g.steps.every((s) => s.done);
  const prevLevel = computeStatsSummary().levelInfo.level;

  g.steps[stepIdx].done = !g.steps[stepIdx].done;
  g.current = g.steps.filter((s) => s.done).length;
  g.target = g.steps.length;
  const isNowDone = g.steps.every((s) => s.done);
  saveState();

  if (!wasDone && isNowDone) {
    playTone("perfect");
    launchConfetti();
    showToast(`🏆 ¡Meta cumplida! +${GOAL_XP} XP`, "emerald");
  } else if (g.steps[stepIdx].done) {
    playTone("check");
  }

  const newLevel = computeStatsSummary().levelInfo.level;
  if (newLevel > prevLevel) showToast(`🎉 ¡Subiste a Nivel ${newLevel}!`, "emerald");
  renderAll();
}

function stepGoal(goalId, delta) {
  const g = (state.goals || []).find((x) => x.id === goalId);
  if (!g) return;
  const wasDone = g.current >= g.target;
  const prevLevel = computeStatsSummary().levelInfo.level;

  g.current = Math.max(0, Math.min(g.target, g.current + delta));
  const isNowDone = g.current >= g.target;
  saveState();

  if (!wasDone && isNowDone) {
    playTone("perfect");
    launchConfetti();
    showToast(`🏆 ¡Meta cumplida! +${GOAL_XP} XP`, "emerald");
  } else if (delta > 0) {
    playTone("check");
  }

  const newLevel = computeStatsSummary().levelInfo.level;
  if (newLevel > prevLevel) showToast(`🎉 ¡Subiste a Nivel ${newLevel}!`, "emerald");
  renderAll();
}

function openGoalModal(goal = null) {
  const modal = document.getElementById("goal-modal");
  document.getElementById("goal-modal-title").textContent = goal ? "Editar Meta" : "Nueva Meta";
  document.getElementById("goal-id-input").value = goal ? goal.id : "";
  document.getElementById("goal-title-input").value = goal ? goal.title : "";
  document.getElementById("goal-category-input").value = goal ? goal.category || "Personal" : "Finanzas";
  document.getElementById("goal-target-input").value = goal ? goal.target : 10;
  document.getElementById("goal-unit-input").value = goal ? goal.unit : "pasos";
  document.getElementById("goal-current-input").value = goal ? goal.current : 0;
  document.getElementById("goal-deadline-input").value = goal ? goal.deadline || "" : "";
  modalGoalSteps = goal && Array.isArray(goal.steps) ? goal.steps.map((s) => ({ ...s })) : [];
  renderGoalModalSteps();
  modal.classList.add("open");
  document.getElementById("goal-title-input").focus();
}

// ---------- HEALTH & WEIGHT TRACKER ----------
function renderHealth() {
  const hp = state.healthProfile || { heightCm: null, age: null, targetWeightKg: null };
  document.getElementById("health-height-input").value = hp.heightCm || "";
  document.getElementById("health-age-input").value = hp.age || "";
  document.getElementById("health-target-weight-input").value = hp.targetWeightKg || "";
  document.getElementById("weight-date-input").value = toDateKey(new Date());

  const logs = (state.weightLogs || []).slice().sort((a, b) => a.date.localeCompare(b.date));
  const latest = logs.length > 0 ? logs[logs.length - 1] : null;

  document.getElementById("health-last-weight").textContent = latest ? `${latest.weight} kg` : "—";
  if (latest && hp.targetWeightKg) {
    const diff = (latest.weight - hp.targetWeightKg).toFixed(1);
    document.getElementById("health-weight-diff").textContent =
      Number(diff) > 0 ? `+${diff} kg del objetivo` : Number(diff) < 0 ? `${diff} kg del objetivo` : "¡En tu objetivo!";
  } else {
    document.getElementById("health-weight-diff").textContent = "—";
  }

  // BMI Calculation
  const bmiPill = document.getElementById("health-bmi-pill");
  if (latest && hp.heightCm && hp.heightCm > 0) {
    const hM = hp.heightCm / 100;
    const bmi = (latest.weight / (hM * hM)).toFixed(1);
    let label = "Normal";
    if (bmi < 18.5) label = "Bajo peso";
    else if (bmi >= 25 && bmi < 30) label = "Sobrepeso";
    else if (bmi >= 30) label = "Obesidad";
    bmiPill.textContent = `IMC: ${bmi} (${label})`;
  } else {
    bmiPill.textContent = "IMC: —";
  }

  // Weight SVG Chart
  const chartWrap = document.getElementById("weight-chart");
  const recent = logs.slice(-10);
  if (recent.length < 2) {
    chartWrap.innerHTML = `<p class="muted" style="padding:12px 0;">Registrá al menos 2 pesajes para ver la curva de evolución.</p>`;
  } else {
    const w = 380;
    const h = 130;
    const padX = 24;
    const padY = 20;
    const weights = recent.map((r) => r.weight);
    const minW = Math.min(...weights) - 1;
    const maxW = Math.max(...weights) + 1;
    const range = maxW - minW || 1;

    const pts = recent.map((r, i) => {
      const x = padX + (i / (recent.length - 1)) * (w - padX * 2);
      const y = padY + (1 - (r.weight - minW) / range) * (h - padY * 2);
      return { x, y, weight: r.weight };
    });

    const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}">`;
    svg += `<polyline fill="none" stroke="#10b981" stroke-width="2.5" points="${polyline}" />`;
    pts.forEach((p) => {
      svg += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#f59e0b" />`;
      svg += `<text x="${p.x}" y="${p.y - 8}" text-anchor="middle" fill="#eef1f6" font-size="10" font-family="monospace">${p.weight}</text>`;
    });
    svg += `</svg>`;
    chartWrap.innerHTML = svg;
  }

  // Recent list (newest first)
  const listEl = document.getElementById("weight-log-list");
  listEl.innerHTML = "";
  logs
    .slice()
    .reverse()
    .slice(0, 8)
    .forEach((entry) => {
      const row = document.createElement("div");
      row.className = "weight-log-row";
      row.innerHTML = `
        <span><strong>${entry.weight} kg</strong> <span class="muted">· ${entry.date}</span></span>
        <button class="icon-btn del-weight-btn" style="width:28px;height:28px;font-size:0.8rem;" title="Eliminar">🗑️</button>
      `;
      row.querySelector(".del-weight-btn").addEventListener("click", () => {
        state.weightLogs = state.weightLogs.filter((x) => x.id !== entry.id);
        saveState();
        renderHealth();
      });
      listEl.appendChild(row);
    });
}

// ---------- STUDY & POMODORO ----------
let pomoMode = "focus";
let pomoSecondsLeft = 25 * 60;
let pomoInterval = null;

function formatTimer(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function updatePomoUI() {
  document.getElementById("pomo-display").textContent = formatTimer(pomoSecondsLeft);
  document.getElementById("study-sessions-pill").textContent = `${state.studySessions || 0} sesiones de estudio`;
}

function setPomoMode(mode, minutes) {
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
  }
  pomoMode = mode;
  pomoSecondsLeft = minutes * 60;
  document.getElementById("pomo-start-btn").disabled = false;
  document.getElementById("pomo-pause-btn").disabled = true;
  document.getElementById("pomo-status-text").textContent =
    mode === "focus"
      ? `Listo para empezar una sesión de estudio (+${STUDY_XP} XP)`
      : "Tiempo de descanso para recargar energía";

  document.querySelectorAll(".pomo-mode-btn").forEach((b) => {
    const active = b.dataset.mode === mode;
    b.className = `${active ? "btn-subtle" : "btn-ghost"} pomo-mode-btn ${active ? "active" : ""}`;
  });
  updatePomoUI();
}

function renderStudyTopics() {
  const list = document.getElementById("study-topics-list");
  const topics = state.studyTopics || [];
  document.getElementById("study-topics-count").textContent = `${topics.length} temas`;
  list.innerHTML = "";

  if (topics.length === 0) {
    list.innerHTML = `<p class="muted">Agregá materias o temas para llevar seguimiento.</p>`;
    return;
  }

  const statusLabels = { pending: "Pendiente", learning: "En curso", mastered: "Dominado" };
  const nextStatus = { pending: "learning", learning: "mastered", mastered: "pending" };

  for (const t of topics) {
    const row = document.createElement("div");
    row.className = "study-topic-row";
    row.innerHTML = `
      <span class="study-topic-name">${escapeHtml(t.name)}</span>
      <div class="study-topic-actions">
        <button class="status-pill ${t.status}">${statusLabels[t.status] || "Pendiente"}</button>
        <button class="icon-btn del-topic-btn" title="Eliminar">🗑️</button>
      </div>
    `;
    row.querySelector(".status-pill").addEventListener("click", () => {
      t.status = nextStatus[t.status] || "pending";
      if (t.status === "mastered") playTone("check");
      saveState();
      renderStudyTopics();
    });
    row.querySelector(".del-topic-btn").addEventListener("click", () => {
      state.studyTopics = state.studyTopics.filter((x) => x.id !== t.id);
      saveState();
      renderStudyTopics();
    });
    list.appendChild(row);
  }
}

// ---------- CALENDAR ----------
let calViewDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let calSelectedKey = toDateKey(new Date());

function renderCalendar() {
  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  const ym = monthKeyFromDate(calViewDate);
  document.getElementById("cal-month-title").textContent = formatMonthLabel(ym);

  const grid = document.getElementById("cal-grid");
  grid.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1; // Monday = 0
  const daysInMonth = getDaysInMonth(ym);
  const todayKey = toDateKey(new Date());

  for (let i = 0; i < offset; i++) {
    const empty = document.createElement("div");
    empty.className = "cal-cell empty";
    grid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${ym}-${String(d).padStart(2, "0")}`;
    const cell = document.createElement("div");
    cell.className = `cal-cell ${key === todayKey ? "today" : ""} ${key === calSelectedKey ? "selected" : ""}`;

    const hasHabits = (state.logs[key] || []).length > 0;
    const events = (state.calendarEvents && state.calendarEvents[key]) || [];
    const mood = state.moods && state.moods[key];

    cell.innerHTML = `
      <div class="cal-day-num">${d} ${mood ? MOOD_META[mood.mood].split(" ")[0] : ""}</div>
      <div class="cal-dots">
        ${hasHabits ? '<span class="cal-dot habit" title="Hábitos registrados"></span>' : ""}
        ${events.length > 0 ? '<span class="cal-dot event" title="Eventos"></span>' : ""}
      </div>
    `;

    cell.addEventListener("click", () => {
      calSelectedKey = key;
      renderCalendar();
    });
    grid.appendChild(cell);
  }

  renderCalendarDayPanel();
}

function renderCalendarDayPanel() {
  const dateObj = parseDateKey(calSelectedKey);
  document.getElementById("cal-selected-date-title").textContent = dateObj.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  const mood = state.moods && state.moods[calSelectedKey];
  document.getElementById("cal-selected-mood").textContent = mood
    ? `Ánimo: ${MOOD_META[mood.mood] || mood.mood}`
    : "";

  const container = document.getElementById("cal-day-events");
  container.innerHTML = "";
  const events = (state.calendarEvents && state.calendarEvents[calSelectedKey]) || [];

  if (events.length === 0) {
    container.innerHTML = `<p class="muted">No hay eventos para este día.</p>`;
    return;
  }

  events
    .slice()
    .sort((a, b) => (a.time || "").localeCompare(b.time || ""))
    .forEach((ev) => {
      const row = document.createElement("div");
      row.className = "cal-event-row";
      row.innerHTML = `
        <div>
          ${ev.time ? `<span class="cal-event-time">${escapeHtml(ev.time)}</span>` : ""}
          <span>${ev.source === "google" ? "☁️ " : ""}${escapeHtml(ev.title)}</span>
        </div>
        <button class="icon-btn del-ev-btn" title="Eliminar">🗑️</button>
      `;
      row.querySelector(".del-ev-btn").addEventListener("click", () => {
        state.calendarEvents[calSelectedKey] = state.calendarEvents[calSelectedKey].filter((x) => x.id !== ev.id);
        if (state.calendarEvents[calSelectedKey].length === 0) delete state.calendarEvents[calSelectedKey];
        saveState();
        renderCalendar();
      });
      container.appendChild(row);
    });
}

function parseIcsEvents(icsText) {
  const blocks = icsText.split("BEGIN:VEVENT").slice(1);
  let imported = 0;
  if (!state.calendarEvents) state.calendarEvents = {};

  for (const b of blocks) {
    const dtMatch = b.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);
    const sumMatch = b.match(/SUMMARY:([^\r\n]+)/);
    if (!dtMatch || !sumMatch) continue;

    const key = `${dtMatch[1]}-${dtMatch[2]}-${dtMatch[3]}`;
    const time = dtMatch[4] && dtMatch[5] ? `${dtMatch[4]}:${dtMatch[5]}` : "";
    const title = sumMatch[1].trim();
    if (!state.calendarEvents[key]) state.calendarEvents[key] = [];
    const exists = state.calendarEvents[key].some((e) => e.title === title && e.time === time);
    if (!exists) {
      state.calendarEvents[key].push({ id: "ics_" + Date.now() + "_" + imported, title, time, source: "google" });
      imported++;
    }
  }
  return imported;
}

// ---------- FIREBASE REAL-TIME SYNC & GOOGLE CALENDAR ----------
const FIREBASE_CONFIG_KEY = "questhabit_firebase_config_v1";
// Opcional: si querés dejar tu config fija para no pegarla en cada dispositivo, reemplazá null por tu objeto { apiKey: "...", ... }
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBJzFxyNA4jnE5ohq9Qj36KwE5qIXlFAHo",
  authDomain: "first-project-d6ed8.firebaseapp.com",
  projectId: "first-project-d6ed8",
  storageBucket: "first-project-d6ed8.firebasestorage.app",
  messagingSenderId: "338730132297",
  appId: "1:338730132297:web:7e4c9952f26ebe50e63098",
  measurementId: "G-Q5PXZVD76R"
};

let firebaseDb = null;
let firebaseUser = null;
let googleAccessToken = null;
let unsubscribeStateSnap = null;
let unsubscribeInboxSnap = null;
let cloudSyncTimer = null;

function getFirebaseConfig() {
  if (DEFAULT_FIREBASE_CONFIG) return DEFAULT_FIREBASE_CONFIG;
  try {
    const raw = localStorage.getItem(FIREBASE_CONFIG_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function updateGoogleUI() {
  const connected = Boolean(firebaseUser);
  const cfg = getFirebaseConfig();
  document.getElementById("google-status-label").textContent = connected
    ? `☁️ ${firebaseUser.displayName ? firebaseUser.displayName.split(" ")[0] : "Conectado"}`
    : "Cuenta Google";
  document.getElementById("google-connected-actions").style.display = connected ? "flex" : "none";
  document.getElementById("firebase-config-section").style.display = connected || DEFAULT_FIREBASE_CONFIG ? "none" : "flex";
  document.getElementById("google-signin-btn").style.display = connected ? "none" : "block";
  document.getElementById("google-env-warning").style.display = window.location.protocol === "file:" ? "block" : "none";

  if (cfg) {
    document.getElementById("firebase-config-input").value = JSON.stringify(cfg);
  }
  if (connected) {
    document.getElementById("google-user-badge").textContent = `Conectado: ${firebaseUser.email || firebaseUser.displayName}`;
    document.getElementById("firebase-uid-text").textContent = firebaseUser.uid;
  }
}

function initFirebaseIfConfigured() {
  const cfg = getFirebaseConfig();
  if (!cfg || !window.firebase) return false;
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(cfg);
    }
    firebaseDb = firebase.firestore();
    firebase.auth().onAuthStateChanged((user) => {
      firebaseUser = user;
      if (user) {
        startCloudListeners(user.uid);
      } else {
        stopCloudListeners();
      }
      updateGoogleUI();
    });
    return true;
  } catch (err) {
    console.error("Firebase init error:", err);
    return false;
  }
}

function stopCloudListeners() {
  if (unsubscribeStateSnap) { unsubscribeStateSnap(); unsubscribeStateSnap = null; }
  if (unsubscribeInboxSnap) { unsubscribeInboxSnap(); unsubscribeInboxSnap = null; }
}

function startCloudListeners(uid) {
  stopCloudListeners();
  if (!firebaseDb) return;

  const docRef = firebaseDb.collection("users").doc(uid).collection("app").doc("state");
  unsubscribeStateSnap = docRef.onSnapshot((snap) => {
    if (!snap.exists) {
      docRef.set(state).catch(() => {});
      return;
    }
    const cloudData = snap.data();
    if (!cloudData || !cloudData.habits) return;
    const localUpdated = state._updatedAt || 0;
    const cloudUpdated = cloudData._updatedAt || 0;
    if (cloudUpdated > localUpdated) {
      state = cloudData;
      saveState(true);
      renderAll();
    }
  });

  // Listener listo para Bot de Telegram / Atajo móvil:
  // Todo documento agregado en users/{uid}/inbox se importa automáticamente como Nota o Tarea del día
  const inboxRef = firebaseDb.collection("users").doc(uid).collection("inbox");
  unsubscribeInboxSnap = inboxRef.onSnapshot((snapshot) => {
    snapshot.docChanges().forEach((change) => {
      if (change.type !== "added") return;
      const item = change.doc.data();
      const text = (item && item.text ? String(item.text) : "").trim();
      if (!text) return;

      if (item.type === "task") {
        const parsed = parseTasksWithAssistant(text);
        const key = toDateKey(new Date());
        if (!state.dailyTasks) state.dailyTasks = {};
        if (!state.dailyTasks[key]) state.dailyTasks[key] = [];
        parsed.forEach((t, i) => {
          state.dailyTasks[key].push({ id: "bot_" + Date.now() + "_" + i, ...t, done: false });
        });
        showToast(`🤖 Bot agregó ${parsed.length} tarea(s) de hoy`, "emerald");
      } else {
        if (!state.notes) state.notes = [];
        state.notes.unshift({
          id: "bot_n_" + Date.now(),
          title: item.title || "Nota rápida (Bot)",
          content: text,
          pinned: false,
          updatedAt: toDateKey(new Date())
        });
        showToast("🤖 Nueva nota recibida desde tu Bot", "emerald");
      }

      saveState();
      renderAll();
      change.doc.ref.delete().catch(() => {});
    });
  });
}

function scheduleCloudSync() {
  if (!firebaseDb || !firebaseUser) return;
  if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    firebaseDb
      .collection("users")
      .doc(firebaseUser.uid)
      .collection("app")
      .doc("state")
      .set(state)
      .catch((err) => console.error("Cloud sync error:", err));
  }, 600);
}

async function signInWithGoogleFirebase() {
  if (window.location.protocol === "file:") {
    alert("Google Sign-In requiere abrir la página en tu link https:// o http://localhost.");
    return;
  }
  if (!firebaseDb && !initFirebaseIfConfigured()) {
    alert("Primero pegá y guardá tu configuración de Firebase (JSON).");
    return;
  }
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.addScope("https://www.googleapis.com/auth/calendar.readonly");
    const result = await firebase.auth().signInWithPopup(provider);
    if (result.credential && result.credential.accessToken) {
      googleAccessToken = result.credential.accessToken;
    }
    showToast("☁️ Sesión iniciada y sincronizando en tiempo real", "emerald");
  } catch (err) {
    alert("No se pudo iniciar sesión: " + (err.message || err));
  }
}

async function fetchGoogleCalendarEvents() {
  if (!googleAccessToken) {
    alert("Para traer eventos de Google Calendar, cerrá sesión y volvé a iniciar sesión con Google para renovar el permiso del calendario.");
    return;
  }
  try {
    const timeMin = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1).toISOString();
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${encodeURIComponent(timeMin)}&singleEvents=true&maxResults=100`,
      { headers: { Authorization: `Bearer ${googleAccessToken}` } }
    );
    const data = await res.json();
    if (!data.items) return;

    if (!state.calendarEvents) state.calendarEvents = {};
    let count = 0;
    for (const item of data.items) {
      const start = item.start && (item.start.dateTime || item.start.date);
      if (!start) continue;
      const key = start.slice(0, 10);
      const time = start.length > 10 ? start.slice(11, 16) : "";
      const title = item.summary || "(Sin título)";
      if (!state.calendarEvents[key]) state.calendarEvents[key] = [];
      if (!state.calendarEvents[key].some((e) => e.id === item.id)) {
        state.calendarEvents[key].push({ id: item.id, title, time, source: "google" });
        count++;
      }
    }
    saveState();
    renderCalendar();
    showToast(`📅 ${count} eventos importados de Google Calendar`, "emerald");
  } catch {
    alert("No se pudieron cargar los eventos de Google Calendar.");
  }
}

// ---------- VOICE DICTATION (Web Speech API) ----------
function startVoiceDictation(targetEl, btnEl, onResultExtra = null) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    alert("Tu navegador no soporta dictado por voz. Probá con Google Chrome o Edge.");
    return;
  }
  const rec = new SpeechRec();
  rec.lang = "es-AR";
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  const origText = btnEl.textContent;
  btnEl.classList.add("voice-recording");
  btnEl.textContent = "🔴 Escuchando...";
  btnEl.disabled = true;

  rec.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    targetEl.value = targetEl.value ? `${targetEl.value.trim()} ${transcript}` : transcript;
    if (onResultExtra) onResultExtra();
    showToast("🎙️ Audio transcripto");
  };
  rec.onerror = () => showToast("No se pudo capturar el audio");
  rec.onend = () => {
    btnEl.classList.remove("voice-recording");
    btnEl.textContent = origText;
    btnEl.disabled = false;
  };
  rec.start();
}

function renderAll() {
  renderHero();
  renderHomeOverview();
  renderQuests();
  renderCalendar();
  renderGoals();
  updatePomoUI();
  renderStudyTopics();
  renderHealth();
  renderWorkouts();
  renderFinance();
  renderNotes();
  renderAnalytics();
  renderAchievements();
  updateGoogleUI();
}

// ---------- EVENT LISTENERS ----------
function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar-backdrop").classList.remove("open");
}

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebar-backdrop").classList.add("open");
});

document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

document.querySelectorAll(".nav-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`view-${btn.dataset.view}`).classList.add("active");
    closeMobileSidebar();
    if (btn.dataset.view === "calendar") renderCalendar();
    if (btn.dataset.view === "goals") renderGoals();
    if (btn.dataset.view === "study") { updatePomoUI(); renderStudyTopics(); }
    if (btn.dataset.view === "workouts") { renderHealth(); renderWorkouts(); }
    if (btn.dataset.view === "finance") renderFinance();
    if (btn.dataset.view === "notes") renderNotes();
    if (btn.dataset.view === "analytics") renderAnalytics();
    if (btn.dataset.view === "achievements") renderAchievements();
  });
});

document.getElementById("prev-day-btn").addEventListener("click", () => {
  selectedDate = addDays(selectedDate, -1);
  renderQuests();
});

document.getElementById("next-day-btn").addEventListener("click", () => {
  const todayKey = toDateKey(new Date());
  if (toDateKey(selectedDate) < todayKey) {
    selectedDate = addDays(selectedDate, 1);
    renderQuests();
  }
});

document.getElementById("today-btn").addEventListener("click", () => {
  selectedDate = new Date();
  renderQuests();
});

document.getElementById("new-habit-btn").addEventListener("click", () => openHabitModal());
document.getElementById("empty-add-btn").addEventListener("click", () => openHabitModal());
document.getElementById("close-habit-modal").addEventListener("click", closeHabitModal);
document.getElementById("cancel-habit-btn").addEventListener("click", closeHabitModal);

document.getElementById("habit-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("habit-id-input").value;
  const name = document.getElementById("habit-name-input").value.trim();
  const category = document.getElementById("habit-category-input").value;
  const xp = Number(document.getElementById("habit-difficulty-input").value);
  if (!name) return;

  if (id) {
    const existing = state.habits.find((h) => h.id === id);
    if (existing) {
      existing.name = name;
      existing.category = category;
      existing.xp = xp;
    }
  } else {
    state.habits.push({
      id: "h_" + Date.now(),
      name,
      category,
      xp,
      createdAt: toDateKey(new Date())
    });
  }

  saveState();
  closeHabitModal();
  renderAll();
});

document.getElementById("sound-toggle").addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  renderHero();
});

document.getElementById("analytics-month-select").addEventListener("change", renderAnalytics);

// Data Modal
const dataModal = document.getElementById("data-modal");
document.getElementById("data-modal-btn").addEventListener("click", () => dataModal.classList.add("open"));
document.getElementById("close-data-modal").addEventListener("click", () => dataModal.classList.remove("open"));
document.getElementById("load-demo-btn").addEventListener("click", loadDemoData);

document.getElementById("export-json-btn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `questhabit-backup-${toDateKey(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("import-json-input").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (parsed.habits && parsed.logs) {
        state = parsed;
        saveState();
        dataModal.classList.remove("open");
        showToast("⬆️ Respaldo importado con éxito", "emerald");
        renderAll();
      } else {
        alert("El archivo JSON no tiene el formato esperado.");
      }
    } catch {
      alert("No se pudo leer el archivo JSON.");
    }
  };
  reader.readAsText(file);
});

document.getElementById("reset-data-btn").addEventListener("click", () => {
  if (!confirm("¿Seguro que querés borrar todos tus hábitos, XP y progreso?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = createInitialState();
  saveState();
  dataModal.classList.remove("open");
  renderAll();
});

// Profile Modal
const profileModal = document.getElementById("profile-modal");
function openProfileModal() {
  const profile = state.profile || { username: "Aventurero", avatar: "⚔️" };
  document.getElementById("profile-username-input").value = profile.username;
  document.getElementById("profile-avatar-input").value = profile.avatar;
  document.querySelectorAll(".avatar-opt").forEach((b) => {
    b.classList.toggle("selected", b.dataset.emoji === profile.avatar);
  });
  profileModal.classList.add("open");
  document.getElementById("profile-username-input").focus();
}

document.getElementById("profile-modal-btn").addEventListener("click", openProfileModal);
document.getElementById("edit-profile-inline-btn").addEventListener("click", openProfileModal);
document.getElementById("close-profile-modal").addEventListener("click", () => profileModal.classList.remove("open"));
document.getElementById("cancel-profile-btn").addEventListener("click", () => profileModal.classList.remove("open"));

document.querySelectorAll(".avatar-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".avatar-opt").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    document.getElementById("profile-avatar-input").value = btn.dataset.emoji;
  });
});

document.getElementById("profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("profile-username-input").value.trim() || "Aventurero";
  const avatar = document.getElementById("profile-avatar-input").value || "⚔️";
  state.profile = { username, avatar };
  saveState();
  profileModal.classList.remove("open");
  renderHero();
  showToast("👤 Perfil actualizado", "emerald");
});

// Workout Modal
const workoutModal = document.getElementById("workout-modal");
document.getElementById("new-workout-btn").addEventListener("click", () => openWorkoutModal());
document.getElementById("empty-workout-add-btn").addEventListener("click", () => openWorkoutModal());
document.getElementById("close-workout-modal").addEventListener("click", () => workoutModal.classList.remove("open"));
document.getElementById("cancel-workout-btn").addEventListener("click", () => workoutModal.classList.remove("open"));

document.getElementById("workout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("workout-id-input").value;
  const name = document.getElementById("workout-name-input").value.trim();
  const day = document.getElementById("workout-day-input").value.trim();
  const rawLines = document.getElementById("workout-exercises-input").value.split("\n");

  const exercises = rawLines
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((p) => p.trim());
      return {
        name: parts[0] || "Ejercicio",
        sets: parts[1] || "3x10",
        note: parts[2] || "",
        done: false
      };
    });

  if (!name || exercises.length === 0) return;

  if (!state.workouts) state.workouts = [];
  if (id) {
    const existing = state.workouts.find((w) => w.id === id);
    if (existing) {
      existing.name = name;
      existing.day = day;
      existing.exercises = exercises;
    }
  } else {
    state.workouts.push({
      id: "w_" + Date.now(),
      name,
      day,
      exercises,
      sessionsDone: 0,
      lastDone: null
    });
  }

  saveState();
  workoutModal.classList.remove("open");
  renderWorkouts();
});

// Finance Modal & Listeners
const financeModal = document.getElementById("finance-modal");
document.getElementById("finance-month-select").addEventListener("change", renderFinance);
document.getElementById("new-tx-btn").addEventListener("click", () => {
  document.getElementById("tx-date-input").value = toDateKey(new Date());
  document.getElementById("tx-amount-input").value = "";
  document.getElementById("tx-desc-input").value = "";
  financeModal.classList.add("open");
  document.getElementById("tx-desc-input").focus();
});
document.getElementById("close-finance-modal").addEventListener("click", () => financeModal.classList.remove("open"));
document.getElementById("cancel-finance-btn").addEventListener("click", () => financeModal.classList.remove("open"));

document.getElementById("finance-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("tx-type-input").value;
  const amount = Number(document.getElementById("tx-amount-input").value);
  const desc = document.getElementById("tx-desc-input").value.trim();
  const category = document.getElementById("tx-category-input").value;
  const date = document.getElementById("tx-date-input").value;
  if (!desc || !amount || amount <= 0 || !date) return;

  if (!state.transactions) state.transactions = [];
  state.transactions.push({ id: "tx_" + Date.now(), type, amount, desc, category, date });
  saveState();
  financeModal.classList.remove("open");
  renderFinance();
  showToast(type === "income" ? "💵 Ingreso registrado" : "💸 Gasto registrado");
});

// Notes Modal & Assistant Listeners
const noteModal = document.getElementById("note-modal");
document.getElementById("new-note-btn").addEventListener("click", () => openNoteModal());
document.getElementById("empty-note-add-btn").addEventListener("click", () => openNoteModal());
document.getElementById("close-note-modal").addEventListener("click", () => noteModal.classList.remove("open"));
document.getElementById("cancel-note-btn").addEventListener("click", () => noteModal.classList.remove("open"));
document.getElementById("notes-search-input").addEventListener("input", renderNotes);

document.getElementById("note-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("note-id-input").value;
  const title = document.getElementById("note-title-input").value.trim();
  const content = document.getElementById("note-content-input").value.trim();
  if (!title || !content) return;

  if (!state.notes) state.notes = [];
  if (id) {
    const existing = state.notes.find((n) => n.id === id);
    if (existing) {
      existing.title = title;
      existing.content = content;
      existing.updatedAt = toDateKey(new Date());
    }
  } else {
    state.notes.unshift({
      id: "n_" + Date.now(),
      title,
      content,
      pinned: false,
      updatedAt: toDateKey(new Date())
    });
  }

  saveState();
  noteModal.classList.remove("open");
  renderNotes();
});

document.getElementById("assistant-parse-btn").addEventListener("click", () => {
  const text = document.getElementById("assistant-input").value.trim();
  if (!text) return;
  pendingAssistantTasks = parseTasksWithAssistant(text);
  renderAssistantPreview();
  if (pendingAssistantTasks.length === 0) {
    showToast("No se detectaron tareas claras en el texto");
  }
});

document.getElementById("assistant-clear-btn").addEventListener("click", () => {
  document.getElementById("assistant-input").value = "";
  pendingAssistantTasks = [];
  renderAssistantPreview();
});

document.getElementById("assistant-confirm-btn").addEventListener("click", () => {
  const valid = pendingAssistantTasks.filter((t) => t.name && t.name.trim().length > 0);
  if (valid.length === 0) return;

  const key = toDateKey(selectedDate);
  if (!state.dailyTasks) state.dailyTasks = {};
  if (!state.dailyTasks[key]) state.dailyTasks[key] = [];

  valid.forEach((t, i) => {
    state.dailyTasks[key].push({
      id: "t_" + Date.now() + "_" + i,
      name: t.name.trim(),
      category: t.category,
      xp: t.xp,
      done: false
    });
  });

  saveState();
  pendingAssistantTasks = [];
  document.getElementById("assistant-input").value = "";
  renderAssistantPreview();
  renderAll();
  showToast(`📌 ${valid.length} tareas del día agregadas`, "emerald");
});

// One-off Daily Task Modal
const taskModal = document.getElementById("task-modal");
document.getElementById("new-task-btn").addEventListener("click", () => {
  document.getElementById("task-name-input").value = "";
  taskModal.classList.add("open");
  document.getElementById("task-name-input").focus();
});
document.getElementById("close-task-modal").addEventListener("click", () => taskModal.classList.remove("open"));
document.getElementById("cancel-task-btn").addEventListener("click", () => taskModal.classList.remove("open"));

document.getElementById("task-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("task-name-input").value.trim();
  const category = document.getElementById("task-category-input").value;
  const xp = Number(document.getElementById("task-xp-input").value);
  if (!name) return;

  const key = toDateKey(selectedDate);
  if (!state.dailyTasks) state.dailyTasks = {};
  if (!state.dailyTasks[key]) state.dailyTasks[key] = [];
  state.dailyTasks[key].push({ id: "t_" + Date.now(), name, category, xp, done: false });

  saveState();
  taskModal.classList.remove("open");
  renderAll();
});

// Goal Modal
const goalModal = document.getElementById("goal-modal");
document.getElementById("new-goal-btn").addEventListener("click", () => openGoalModal());
document.getElementById("empty-goal-add-btn").addEventListener("click", () => openGoalModal());
document.getElementById("close-goal-modal").addEventListener("click", () => goalModal.classList.remove("open"));
document.getElementById("cancel-goal-btn").addEventListener("click", () => goalModal.classList.remove("open"));

document.getElementById("goals-filter-select").addEventListener("change", renderGoals);

document.getElementById("goal-suggest-steps-btn").addEventListener("click", () => {
  const title = document.getElementById("goal-title-input").value.trim();
  const category = document.getElementById("goal-category-input").value;
  modalGoalSteps = suggestGoalStepsWithAssistant(title, category);
  renderGoalModalSteps();
  showToast("🤖 Pasos sugeridos por el asistente");
});

document.getElementById("goal-add-step-btn").addEventListener("click", () => {
  modalGoalSteps.push({ text: "", done: false });
  renderGoalModalSteps();
});

document.getElementById("goal-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("goal-id-input").value;
  const title = document.getElementById("goal-title-input").value.trim();
  const category = document.getElementById("goal-category-input").value;
  const cleanSteps = modalGoalSteps.filter((s) => s.text && s.text.trim().length > 0).map((s) => ({ text: s.text.trim(), done: Boolean(s.done) }));
  const target = cleanSteps.length > 0 ? cleanSteps.length : Math.max(1, Number(document.getElementById("goal-target-input").value));
  const unit = cleanSteps.length > 0 ? "pasos" : document.getElementById("goal-unit-input").value.trim();
  const current = cleanSteps.length > 0
    ? cleanSteps.filter((s) => s.done).length
    : Math.max(0, Math.min(target, Number(document.getElementById("goal-current-input").value)));
  const deadline = document.getElementById("goal-deadline-input").value;
  if (!title) return;

  if (!state.goals) state.goals = [];
  if (id) {
    const existing = state.goals.find((g) => g.id === id);
    if (existing) {
      existing.title = title;
      existing.category = category;
      existing.target = target;
      existing.unit = unit;
      existing.current = current;
      existing.deadline = deadline;
      existing.steps = cleanSteps;
    }
  } else {
    state.goals.push({ id: "g_" + Date.now(), title, category, target, unit, current, deadline, steps: cleanSteps });
  }

  saveState();
  goalModal.classList.remove("open");
  renderAll();
});

// Health Profile & Weight Tracker Listeners
document.getElementById("health-profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const heightCm = Number(document.getElementById("health-height-input").value) || null;
  const age = Number(document.getElementById("health-age-input").value) || null;
  const targetWeightKg = Number(document.getElementById("health-target-weight-input").value) || null;
  state.healthProfile = { heightCm, age, targetWeightKg };
  saveState();
  renderHealth();
  showToast("🩺 Datos físicos guardados", "emerald");
});

document.getElementById("weight-log-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const weight = Number(document.getElementById("weight-value-input").value);
  const date = document.getElementById("weight-date-input").value;
  if (!weight || weight <= 0 || !date) return;
  if (!state.weightLogs) state.weightLogs = [];
  state.weightLogs.push({ id: "wl_" + Date.now(), date, weight });
  document.getElementById("weight-value-input").value = "";
  saveState();
  renderHealth();
  showToast(`⚖️ Pesaje registrado: ${weight} kg`);
});

// Study Pomodoro & Topics Listeners
document.querySelectorAll(".pomo-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => setPomoMode(btn.dataset.mode, Number(btn.dataset.min)));
});

document.getElementById("pomo-start-btn").addEventListener("click", () => {
  if (pomoInterval) return;
  document.getElementById("pomo-start-btn").disabled = true;
  document.getElementById("pomo-pause-btn").disabled = false;
  document.getElementById("pomo-status-text").textContent =
    pomoMode === "focus" ? "🔥 Enfoque activo... ¡no sueltes!" : "☕ Descansando...";

  pomoInterval = setInterval(() => {
    pomoSecondsLeft--;
    updatePomoUI();
    if (pomoSecondsLeft <= 0) {
      clearInterval(pomoInterval);
      pomoInterval = null;
      document.getElementById("pomo-start-btn").disabled = false;
      document.getElementById("pomo-pause-btn").disabled = true;

      if (pomoMode === "focus") {
        state.studySessions = (state.studySessions || 0) + 1;
        saveState();
        playTone("perfect");
        showToast(`📚 ¡Sesión de estudio completada! +${STUDY_XP} XP`, "emerald");
        renderAll();
      } else {
        playTone("check");
        showToast("☕ Descanso terminado. ¡Volvamos al estudio!");
      }
      setPomoMode(pomoMode, pomoMode === "focus" ? 25 : pomoMode === "short" ? 5 : 15);
    }
  }, 1000);
});

document.getElementById("pomo-pause-btn").addEventListener("click", () => {
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
  }
  document.getElementById("pomo-start-btn").disabled = false;
  document.getElementById("pomo-pause-btn").disabled = true;
  document.getElementById("pomo-status-text").textContent = "⏸ Temporizador en pausa";
});

document.getElementById("pomo-reset-btn").addEventListener("click", () => {
  const mins = pomoMode === "focus" ? 25 : pomoMode === "short" ? 5 : 15;
  setPomoMode(pomoMode, mins);
});

document.getElementById("study-topic-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("study-topic-input");
  const name = input.value.trim();
  if (!name) return;
  if (!state.studyTopics) state.studyTopics = [];
  state.studyTopics.push({ id: "st_" + Date.now(), name, status: "pending" });
  input.value = "";
  saveState();
  renderStudyTopics();
});

// Mood Check-in Listeners
document.querySelectorAll(".mood-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = toDateKey(selectedDate);
    if (!state.moods) state.moods = {};
    const existingNote = (state.moods[key] && state.moods[key].note) || document.getElementById("mood-note-input").value.trim();
    state.moods[key] = { mood: btn.dataset.mood, note: existingNote };
    saveState();
    renderMoodWidget(key);
    renderCalendar();
    showToast(`Estado de ánimo guardado: ${MOOD_META[btn.dataset.mood]}`);
  });
});

document.getElementById("save-mood-note-btn").addEventListener("click", () => {
  const key = toDateKey(selectedDate);
  if (!state.moods) state.moods = {};
  const currentMood = (state.moods[key] && state.moods[key].mood) || "normal";
  const note = document.getElementById("mood-note-input").value.trim();
  state.moods[key] = { mood: currentMood, note };
  saveState();
  renderMoodWidget(key);
  showToast("📝 Nota de ánimo guardada");
});

// Calendar Listeners
document.getElementById("cal-prev-month").addEventListener("click", () => {
  calViewDate = new Date(calViewDate.getFullYear(), calViewDate.getMonth() - 1, 1);
  renderCalendar();
});

document.getElementById("cal-next-month").addEventListener("click", () => {
  calViewDate = new Date(calViewDate.getFullYear(), calViewDate.getMonth() + 1, 1);
  renderCalendar();
});

document.getElementById("cal-event-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("cal-event-input").value.trim();
  const time = document.getElementById("cal-event-time").value;
  if (!title) return;

  if (!state.calendarEvents) state.calendarEvents = {};
  if (!state.calendarEvents[calSelectedKey]) state.calendarEvents[calSelectedKey] = [];
  state.calendarEvents[calSelectedKey].push({ id: "ev_" + Date.now(), title, time, source: "local" });

  document.getElementById("cal-event-input").value = "";
  document.getElementById("cal-event-time").value = "";
  saveState();
  renderCalendar();
});

document.getElementById("import-ics-input").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const count = parseIcsEvents(reader.result);
    saveState();
    renderCalendar();
    showToast(`📥 ${count} eventos importados al calendario`, "emerald");
  };
  reader.readAsText(file);
});

// Voice Dictation Listeners
document.getElementById("assistant-voice-btn").addEventListener("click", (e) => {
  const input = document.getElementById("assistant-input");
  startVoiceDictation(input, e.currentTarget, () => {
    pendingAssistantTasks = parseTasksWithAssistant(input.value);
    renderAssistantPreview();
  });
});

document.getElementById("note-voice-btn").addEventListener("click", (e) => {
  startVoiceDictation(document.getElementById("note-content-input"), e.currentTarget);
});

// Google / Firebase Modal & Sync Listeners
const googleModal = document.getElementById("google-modal");
document.getElementById("google-modal-btn").addEventListener("click", () => {
  updateGoogleUI();
  googleModal.classList.add("open");
});
document.getElementById("cal-google-sync-btn").addEventListener("click", () => {
  if (googleAccessToken) {
    fetchGoogleCalendarEvents();
  } else {
    updateGoogleUI();
    googleModal.classList.add("open");
  }
});
document.getElementById("close-google-modal").addEventListener("click", () => googleModal.classList.remove("open"));

document.getElementById("save-firebase-config-btn").addEventListener("click", () => {
  const raw = document.getElementById("firebase-config-input").value.trim();
  try {
    const parsed = JSON.parse(raw);
    if (!parsed.apiKey || !parsed.projectId) {
      alert("El JSON debe incluir al menos apiKey y projectId.");
      return;
    }
    localStorage.setItem(FIREBASE_CONFIG_KEY, JSON.stringify(parsed));
    initFirebaseIfConfigured();
    showToast("💾 Config de Firebase guardada", "emerald");
  } catch {
    alert("El texto pegado no es un JSON válido. Asegurate de copiar solo el objeto {...} con comillas dobles.");
  }
});

document.getElementById("google-signin-btn").addEventListener("click", signInWithGoogleFirebase);
document.getElementById("google-cal-fetch-btn").addEventListener("click", fetchGoogleCalendarEvents);
document.getElementById("google-signout-btn").addEventListener("click", async () => {
  if (window.firebase && firebase.auth) {
    await firebase.auth().signOut();
  }
  googleAccessToken = null;
  firebaseUser = null;
  stopCloudListeners();
  updateGoogleUI();
  showToast("Sesión cerrada");
});

// Close modals on backdrop click
[document.getElementById("habit-modal"), dataModal, profileModal, workoutModal, financeModal, noteModal, taskModal, goalModal, googleModal].forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
});

// Initial render & Cloud Init
initFirebaseIfConfigured();
renderAll();
