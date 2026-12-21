/**
 * Compact Pomodoro timer for the study app (Estudio / Descanso).
 */

const STORAGE = {
  preset: "anatomia-pomodoro-preset",
  mute: "anatomia-pomodoro-mute",
  daily: "anatomia-pomodoro-daily",
};

const PRESETS = {
  "25/5": { estudio: 25 * 60, descanso: 5 * 60 },
  "15/5": { estudio: 15 * 60, descanso: 5 * 60 },
  "50/10": { estudio: 50 * 60, descanso: 10 * 60 },
};

const DEFAULT_PRESET = "25/5";
const BASE_TITLE = document.title;

/** @type {ReturnType<typeof setInterval> | null} */
let tickId = null;
/** @type {AudioContext | null} */
let audioCtx = null;

const state = {
  presetKey: DEFAULT_PRESET,
  mode: /** @type {"estudio" | "descanso"} */ ("estudio"),
  remainingSec: PRESETS[DEFAULT_PRESET].estudio,
  running: false,
  muted: false,
  completedToday: 0,
  toastTimer: /** @type {ReturnType<typeof setTimeout> | null} */ (null),
};

function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function loadJson(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function loadDailyCount() {
  const raw = loadJson(STORAGE.daily, null);
  const today = todayKey();
  if (raw && raw.date === today && typeof raw.count === "number") return raw.count;
  return 0;
}

function saveDailyCount() {
  localStorage.setItem(STORAGE.daily, JSON.stringify({ date: todayKey(), count: state.completedToday }));
}

function loadPrefs() {
  const preset = localStorage.getItem(STORAGE.preset);
  if (preset && PRESETS[preset]) state.presetKey = preset;
  state.muted = localStorage.getItem(STORAGE.mute) === "1";
  state.completedToday = loadDailyCount();
}

function presetDurations() {
  return PRESETS[state.presetKey] ?? PRESETS[DEFAULT_PRESET];
}

function durationForMode(mode) {
  const p = presetDurations();
  return mode === "estudio" ? p.estudio : p.descanso;
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function phaseIcon() {
  return state.mode === "estudio" ? "🍅" : "☕";
}

function phaseLabel() {
  return state.mode === "estudio" ? "Estudio" : "Descanso";
}

function syncTitle() {
  if (state.running) {
    document.title = `${phaseIcon()} ${formatTime(state.remainingSec)} · ${phaseLabel()} · ${BASE_TITLE}`;
  } else {
    document.title = BASE_TITLE;
  }
}

function el(id) {
  return document.getElementById(id);
}

function render() {
  const root = el("pomodoro-bar");
  if (!root) return;

  el("pomodoro-time")?.replaceChildren(document.createTextNode(formatTime(state.remainingSec)));
  el("pomodoro-phase-label")?.replaceChildren(document.createTextNode(phaseLabel()));
  const countEl = el("pomodoro-count");
  if (countEl) countEl.textContent = String(state.completedToday);

  const modeEstudio = el("pomodoro-mode-estudio");
  const modeDescanso = el("pomodoro-mode-descanso");
  if (modeEstudio) modeEstudio.setAttribute("aria-pressed", state.mode === "estudio" ? "true" : "false");
  if (modeDescanso) modeDescanso.setAttribute("aria-pressed", state.mode === "descanso" ? "true" : "false");

  const playBtn = el("pomodoro-play");
  if (playBtn) {
    playBtn.textContent = state.running ? "Pausar" : "Iniciar";
    playBtn.setAttribute("aria-label", state.running ? "Pausar temporizador" : "Iniciar temporizador");
  }

  const muteBtn = el("pomodoro-mute");
  if (muteBtn) {
    muteBtn.textContent = state.muted ? "Sonido" : "Silenciar";
    muteBtn.setAttribute("aria-pressed", state.muted ? "true" : "false");
    muteBtn.setAttribute("aria-label", state.muted ? "Sonido desactivado; activar" : "Silenciar aviso sonoro");
    muteBtn.title = state.muted ? "Activar sonido al terminar" : "Silenciar aviso sonoro";
  }

  const clockIcon = root.querySelector(".pomodoro-clock-icon");
  if (clockIcon) clockIcon.textContent = phaseIcon();

  root.querySelectorAll("[data-preset]").forEach((btn) => {
    if (!(btn instanceof HTMLButtonElement)) return;
    const key = btn.dataset.preset ?? "";
    btn.setAttribute("aria-pressed", key === state.presetKey ? "true" : "false");
  });

  root.classList.toggle("is-running", state.running);
  root.dataset.mode = state.mode;

  syncTitle();
}

function stopTick() {
  if (tickId !== null) {
    clearInterval(tickId);
    tickId = null;
  }
}

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

function playChime() {
  if (state.muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});

  const t0 = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const start = t0 + i * 0.12;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.4);
  });
}

function showToast(message) {
  const toast = el("pomodoro-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add("is-visible");
  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.hidden = true;
  }, 4500);
}

function onPhaseComplete() {
  stopTick();
  state.running = false;

  if (state.mode === "estudio") {
    state.completedToday += 1;
    saveDailyCount();
    showToast("¡Bloque de estudio completado! Toca Iniciar para el descanso.");
    state.mode = "descanso";
    state.remainingSec = durationForMode("descanso");
  } else {
    showToast("Descanso terminado. Toca Iniciar para seguir estudiando.");
    state.mode = "estudio";
    state.remainingSec = durationForMode("estudio");
  }

  playChime();
  render();
}

function tick() {
  state.remainingSec -= 1;
  if (state.remainingSec <= 0) {
    onPhaseComplete();
    return;
  }
  render();
}

function startTimer() {
  stopTick();
  state.running = true;
  tickId = setInterval(tick, 1000);
  render();
}

function pauseTimer() {
  stopTick();
  state.running = false;
  render();
}

function togglePlay() {
  if (state.running) pauseTimer();
  else startTimer();
}

function resetTimer() {
  pauseTimer();
  state.remainingSec = durationForMode(state.mode);
  render();
}

function setMode(mode) {
  if (state.mode === mode) return;
  pauseTimer();
  state.mode = mode;
  state.remainingSec = durationForMode(mode);
  render();
}

function setPreset(key) {
  if (!PRESETS[key] || state.presetKey === key) return;
  pauseTimer();
  state.presetKey = key;
  localStorage.setItem(STORAGE.preset, key);
  state.remainingSec = durationForMode(state.mode);
  render();
}

function toggleMute() {
  state.muted = !state.muted;
  localStorage.setItem(STORAGE.mute, state.muted ? "1" : "0");
  render();
}

function resetDailyCount() {
  state.completedToday = 0;
  saveDailyCount();
  render();
}

function bindEvents() {
  el("pomodoro-play")?.addEventListener("click", togglePlay);
  el("pomodoro-reset")?.addEventListener("click", resetTimer);
  el("pomodoro-mute")?.addEventListener("click", toggleMute);
  el("pomodoro-mode-estudio")?.addEventListener("click", () => setMode("estudio"));
  el("pomodoro-mode-descanso")?.addEventListener("click", () => setMode("descanso"));
  el("pomodoro-count-reset")?.addEventListener("click", resetDailyCount);

  el("pomodoro-bar")?.addEventListener("click", (e) => {
    const presetBtn = e.target.closest("[data-preset]");
    if (presetBtn instanceof HTMLButtonElement && presetBtn.dataset.preset) {
      setPreset(presetBtn.dataset.preset);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && state.running) render();
  });
}

export function initPomodoro() {
  loadPrefs();
  state.remainingSec = durationForMode(state.mode);
  bindEvents();
  render();
}