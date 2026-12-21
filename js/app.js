import { ANATOMY_QUESTIONS, ANATOMY_SECTIONS } from "./anatomy-data.js";
import { ANATOMY_ANSWER_IMAGES } from "./anatomy-images.js";
import { anatomyAudio, THINK_PAUSE_SEC } from "./anatomy-audio.js";
import { protocolAudio } from "./protocol-audio.js";
import { PROTOCOL_CARDS } from "./protocol-data.js";
import { initPomodoro } from "./pomodoro.js";

const STORAGE = {
  anatomyMastery: "anatomia-examen-mastery",
  protocolMastery: "anatomia-protocolo-mastery",
  anatomyOrder: "anatomia-examen-order",
  protocolOrder: "anatomia-protocolo-order",
  anatomyHideKnown: "anatomia-examen-hide-known",
  protocolHideKnown: "anatomia-protocolo-hide-known",
  anatomyAudioScope: "anatomia-examen-audio-scope",
  protocolAudioScope: "anatomia-protocolo-audio-scope",
};

const PROTOCOL_CARD_IDS = new Set(PROTOCOL_CARDS.map((c) => c.id));

const AUDIO_SCOPES = ["all", "review", "known"];

const TABS = { anatomia: "anatomia", espalda: "espalda" };

const ANATOMY_QUESTION_IDS = new Set(ANATOMY_QUESTIONS.map((q) => q.id));

let state = {
  tab: TABS.anatomia,
  anatomy: {
    sectionFilter: "all",
    reviewOnly: false,
    hideKnown: false,
    showAllSymbols: false,
    order: ANATOMY_QUESTIONS.map((q) => q.id),
    revealed: new Set(),
    hintLevel: {},
    mastery: loadJson(STORAGE.anatomyMastery, {}),
    audioScope: loadAnatomyAudioScope(),
  },
  protocol: {
    reviewOnly: false,
    hideKnown: false,
    order: PROTOCOL_CARDS.map((c) => c.id),
    revealed: new Set(),
    hintLevel: {},
    mastery: loadJson(STORAGE.protocolMastery, {}),
    audioScope: loadProtocolAudioScope(),
  },
};

function loadJson(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function pruneAnatomyMasteryRecord(record) {
  const out = {};
  for (const [id, val] of Object.entries(record || {})) {
    if (ANATOMY_QUESTION_IDS.has(id) && (val === "known" || val === "review")) out[id] = val;
  }
  return out;
}

function sanitizeAnatomyPersistedState() {
  const cleaned = pruneAnatomyMasteryRecord(state.anatomy.mastery);
  const before = JSON.stringify(state.anatomy.mastery);
  state.anatomy.mastery = cleaned;
  if (before !== JSON.stringify(cleaned)) saveMastery("anatomy");

  for (const id of Object.keys(state.anatomy.hintLevel)) {
    if (!ANATOMY_QUESTION_IDS.has(id)) delete state.anatomy.hintLevel[id];
  }
  for (const id of [...state.anatomy.revealed]) {
    if (!ANATOMY_QUESTION_IDS.has(id)) state.anatomy.revealed.delete(id);
  }
}

function countAnatomyMastery(status) {
  return ANATOMY_QUESTIONS.filter((q) => state.anatomy.mastery[q.id] === status).length;
}

function saveMastery(kind) {
  const key = kind === "anatomy" ? STORAGE.anatomyMastery : STORAGE.protocolMastery;
  if (kind === "anatomy") {
    state.anatomy.mastery = pruneAnatomyMasteryRecord(state.anatomy.mastery);
  }
  const data = kind === "anatomy" ? state.anatomy.mastery : state.protocol.mastery;
  localStorage.setItem(key, JSON.stringify(data));
}

function loadSavedOrder() {
  const a = loadJson(STORAGE.anatomyOrder, null);
  const p = loadJson(STORAGE.protocolOrder, null);
  if (a && Array.isArray(a)) {
    const ids = new Set(ANATOMY_QUESTIONS.map((q) => q.id));
    state.anatomy.order = a.filter((id) => ids.has(id));
    ANATOMY_QUESTIONS.forEach((q) => {
      if (!state.anatomy.order.includes(q.id)) state.anatomy.order.push(q.id);
    });
  }
  if (p && Array.isArray(p)) {
    const ids = new Set(PROTOCOL_CARDS.map((c) => c.id));
    state.protocol.order = p.filter((id) => ids.has(id));
    PROTOCOL_CARDS.forEach((c) => {
      if (!state.protocol.order.includes(c.id)) state.protocol.order.push(c.id);
    });
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sectionLabel(id) {
  return ANATOMY_SECTIONS.find((s) => s.id === id)?.label ?? id;
}

function loadAnatomyAudioScope() {
  const v = localStorage.getItem(STORAGE.anatomyAudioScope);
  return AUDIO_SCOPES.includes(v) ? v : "review";
}

function loadProtocolAudioScope() {
  const v = localStorage.getItem(STORAGE.protocolAudioScope);
  return AUDIO_SCOPES.includes(v) ? v : "review";
}

function saveProtocolAudioScope(scope) {
  localStorage.setItem(STORAGE.protocolAudioScope, scope);
}

function saveAnatomyAudioScope(scope) {
  localStorage.setItem(STORAGE.anatomyAudioScope, scope);
}

function anatomyMatchesSectionFilter(id) {
  const q = anatomyById[id];
  if (!q) return false;
  if (state.anatomy.sectionFilter !== "all" && q.section !== state.anatomy.sectionFilter) return false;
  return true;
}

function anatomyMatchesAudioScope(id, scope) {
  if (!anatomyMatchesSectionFilter(id)) return false;
  const mastery = state.anatomy.mastery[id] || "";
  switch (scope) {
    case "all":
      return true;
    case "review":
      return mastery !== "known";
    case "known":
      return mastery === "known";
    default: {
      const unexpected = scope;
      return unexpected;
    }
  }
}

function countAnatomyInAudioScope(scope) {
  let n = 0;
  state.anatomy.order.forEach((id) => {
    if (anatomyMatchesAudioScope(id, scope)) n++;
  });
  return n;
}

/** Card ids for progressive audio (section + Todo / Repasar / Lo sé), independent of Ocultar «Lo sé». */
function getAnatomyAudioQueueIds() {
  const scope = state.anatomy.audioScope;
  const ids = [];
  state.anatomy.order.forEach((id) => {
    if (anatomyMatchesAudioScope(id, scope)) ids.push(id);
  });
  return ids;
}

function protocolMatchesAudioScope(id, scope) {
  if (!PROTOCOL_CARD_IDS.has(id)) return false;
  const mastery = state.protocol.mastery[id] || "";
  switch (scope) {
    case "all":
      return true;
    case "review":
      return mastery !== "known";
    case "known":
      return mastery === "known";
    default: {
      const unexpected = scope;
      return unexpected;
    }
  }
}

function countProtocolInAudioScope(scope) {
  let n = 0;
  state.protocol.order.forEach((id) => {
    if (protocolMatchesAudioScope(id, scope)) n++;
  });
  return n;
}

function getProtocolAudioQueueIds() {
  const scope = state.protocol.audioScope;
  const ids = [];
  state.protocol.order.forEach((id) => {
    if (protocolMatchesAudioScope(id, scope)) ids.push(id);
  });
  return ids;
}

function protocolAudioScopeEmptyMessage(scope) {
  switch (scope) {
    case "known":
      return "No hay fichas en «Lo sé». Marca algunas con ✅ Lo sé.";
    case "review":
      return "No hay fichas para repasar. Marca algunas con 🔁 Repasar o quita «Lo sé».";
    case "all":
      return "No hay fichas en el protocolo.";
    default: {
      const unexpected = scope;
      return unexpected;
    }
  }
}

function setProtocolAudioScope(scope, { stopPlayback = true } = {}) {
  if (!AUDIO_SCOPES.includes(scope) || scope === state.protocol.audioScope) return;
  state.protocol.audioScope = scope;
  saveProtocolAudioScope(scope);
  if (stopPlayback && protocolAudio.isProgressiveActive()) {
    protocolAudio.stopProgressive();
  }
  protocolAudio.syncProgressiveCardIds(getProtocolAudioQueueIds());
  updateProtocolAudioScopeUi();
  updateProtocolAudioUi();
}

function audioScopeEmptyMessage(scope) {
  const section =
    state.anatomy.sectionFilter === "all"
      ? "esta vista"
      : `«${sectionLabel(state.anatomy.sectionFilter)}»`;
  switch (scope) {
    case "known":
      return `No hay tarjetas en «Lo sé» en ${section}.`;
    case "review":
      return `No hay tarjetas para repasar en ${section}. Marca algunas como «Repasar» o quita «Lo sé».`;
    case "all":
      return `No hay tarjetas en ${section}.`;
    default: {
      const unexpected = scope;
      return unexpected;
    }
  }
}

function setAnatomyAudioScope(scope, { stopPlayback = true } = {}) {
  if (!AUDIO_SCOPES.includes(scope) || scope === state.anatomy.audioScope) return;
  state.anatomy.audioScope = scope;
  saveAnatomyAudioScope(scope);
  if (stopPlayback && anatomyAudio.isProgressiveActive()) {
    anatomyAudio.stopProgressive();
  }
  anatomyAudio.syncProgressiveCardIds(getAnatomyAudioQueueIds());
  updateAnatomyAudioScopeUi();
  updateAnatomyAudioUi();
}

function updateAnatomyAudioScopeUi() {
  const scope = state.anatomy.audioScope;
  const counts = { all: 0, review: 0, known: 0 };
  for (const s of AUDIO_SCOPES) counts[s] = countAnatomyInAudioScope(s);

  document.querySelectorAll("[data-audio-scope-count]").forEach((el) => {
    const key = el.dataset.audioScopeCount;
    if (key && key in counts) el.textContent = `(${counts[key]})`;
  });

  document.querySelectorAll("[data-audio-scope]").forEach((btn) => {
    if (!(btn instanceof HTMLButtonElement)) return;
    const active = btn.dataset.audioScope === scope;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const queueLen = counts[scope] ?? 0;
  const emptyEl = document.getElementById("audio-scope-empty");
  if (emptyEl) {
    if (queueLen === 0) {
      emptyEl.textContent = audioScopeEmptyMessage(scope);
      emptyEl.hidden = false;
    } else {
      emptyEl.textContent = "";
      emptyEl.hidden = true;
    }
  }

  const disableTransport = queueLen === 0;
  for (const id of ["audio-play-pause", "audio-prev", "audio-next"]) {
    const el = document.getElementById(id);
    if (el instanceof HTMLButtonElement) el.disabled = disableTransport;
  }
}

const anatomyById = Object.fromEntries(ANATOMY_QUESTIONS.map((q) => [q.id, q]));

function getThinkPauseSec() {
  const key = document.getElementById("audio-think-pause")?.value || "medium";
  return THINK_PAUSE_SEC[key] ?? THINK_PAUSE_SEC.medium;
}

function getAudioPlaybackRate() {
  const raw = document.getElementById("audio-speed")?.value || "1";
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 1;
}

function anatomyMatchesViewFilters(id, { includeKnown = true } = {}) {
  const q = anatomyById[id];
  if (!q) return false;
  if (state.anatomy.sectionFilter !== "all" && q.section !== state.anatomy.sectionFilter) return false;
  const mastery = state.anatomy.mastery[id] || "";
  if (state.anatomy.reviewOnly && mastery !== "review") return false;
  if (!includeKnown && state.anatomy.hideKnown && mastery === "known") return false;
  return true;
}

/** Visible anatomy card ids in current deck order (section, repasar, ocultar dominadas). */
function getVisibleAnatomyIds() {
  const ids = [];
  state.anatomy.order.forEach((id) => {
    if (anatomyMatchesViewFilters(id, { includeKnown: false })) ids.push(id);
  });
  return ids;
}

function countAnatomyKnownHiddenInView() {
  if (!state.anatomy.hideKnown) return 0;
  let n = 0;
  state.anatomy.order.forEach((id) => {
    const q = anatomyById[id];
    if (!q) return;
    if (state.anatomy.sectionFilter !== "all" && q.section !== state.anatomy.sectionFilter) return;
    const mastery = state.anatomy.mastery[id] || "";
    if (state.anatomy.reviewOnly && mastery !== "review") return;
    if (mastery === "known") n++;
  });
  return n;
}

function countAnatomyVisibleInView(includeKnown = true) {
  let n = 0;
  state.anatomy.order.forEach((id) => {
    if (anatomyMatchesViewFilters(id, { includeKnown })) n++;
  });
  return n;
}

function protocolMatchesViewFilters(id, { includeKnown = true } = {}) {
  const c = PROTOCOL_CARDS.find((x) => x.id === id);
  if (!c) return false;
  const mastery = state.protocol.mastery[id] || "";
  if (state.protocol.reviewOnly && mastery !== "review") return false;
  if (!includeKnown && state.protocol.hideKnown && mastery === "known") return false;
  return true;
}

function countProtocolKnownHiddenInView() {
  if (!state.protocol.hideKnown) return 0;
  let n = 0;
  state.protocol.order.forEach((id) => {
    if (!protocolMatchesViewFilters(id, { includeKnown: true })) return;
    if (state.protocol.mastery[id] === "known") n++;
  });
  return n;
}

function countProtocolVisibleInView(includeKnown = true) {
  let n = 0;
  state.protocol.order.forEach((id) => {
    if (protocolMatchesViewFilters(id, { includeKnown })) n++;
  });
  return n;
}

function saveHideKnown(kind) {
  const key = kind === "anatomy" ? STORAGE.anatomyHideKnown : STORAGE.protocolHideKnown;
  const on = kind === "anatomy" ? state.anatomy.hideKnown : state.protocol.hideKnown;
  if (on) localStorage.setItem(key, "1");
  else localStorage.removeItem(key);
}

function loadHideKnownPrefs() {
  state.anatomy.hideKnown = localStorage.getItem(STORAGE.anatomyHideKnown) === "1";
  state.protocol.hideKnown = localStorage.getItem(STORAGE.protocolHideKnown) === "1";
}

function updateHideKnownToggle(kind) {
  const isAnatomy = kind === "anatomy";
  const btn = document.getElementById(isAnatomy ? "btn-hide-known-a" : "btn-hide-known-p");
  if (!btn) return;
  const hide = isAnatomy ? state.anatomy.hideKnown : state.protocol.hideKnown;
  const hiddenCount = isAnatomy ? countAnatomyKnownHiddenInView() : countProtocolKnownHiddenInView();
  btn.setAttribute("aria-pressed", hide ? "true" : "false");
  if (hide) {
    const nLabel = hiddenCount === 1 ? "1 oculta" : `${hiddenCount} ocultas`;
    btn.textContent = `👁️ Mostrar «Lo sé» (${nLabel})`;
  } else {
    btn.textContent = "👁️ Ocultar «Lo sé»";
  }
}

function masteredEmptyStateHtml(restoreAction) {
  return `<div class="empty-state-card" role="status">
    <p>🎉 ¡Ya dominas todas las tarjetas de esta vista!</p>
    <button type="button" class="btn btn-primary" data-show-known="${restoreAction}">Mostrar «Lo sé»</button>
  </div>`;
}

function updateAnatomyAudioUi() {
  const highlight = anatomyAudio.highlightCardId;
  document.querySelectorAll("#anatomy-card-list .q-card.flashcard").forEach((card) => {
    const playingQ = anatomyAudio.isPlayingKey(anatomyAudio.keyFor(card.dataset.id, "q"));
    const playingA = anatomyAudio.isPlayingKey(anatomyAudio.keyFor(card.dataset.id, "a"));
    card.classList.toggle("is-audio-active", highlight === card.dataset.id);
    card.querySelector("[data-audio='q']")?.classList.toggle("is-playing", playingQ);
    card.querySelector("[data-audio='a']")?.classList.toggle("is-playing", playingA);
  });

  const playBtn = document.getElementById("audio-play-pause");
  if (playBtn) {
    playBtn.textContent = anatomyAudio.isProgressivePlaying() ? "⏸ Pausa" : "▶ Repaso";
    playBtn.setAttribute("aria-pressed", anatomyAudio.isProgressivePlaying() ? "true" : "false");
  }

  const phaseEl = document.getElementById("audio-phase-label");
  if (phaseEl) phaseEl.textContent = anatomyAudio.phaseLabel();

  const labelEl = document.getElementById("audio-card-label");
  const p = anatomyAudio.progressive;
  if (labelEl) {
    if (p && p.cardIds.length) {
      const id = p.cardIds[p.index];
      const q = anatomyById[id];
      const pos = p.index + 1;
      const total = p.cardIds.length;
      labelEl.textContent = q ? `${pos}/${total} · ${q.title}` : `${pos}/${total}`;
    } else if (highlight) {
      const q = anatomyById[highlight];
      labelEl.textContent = q?.title ?? "—";
    } else {
      labelEl.textContent = "—";
    }
  }

  const meter = document.getElementById("audio-think-meter");
  const fill = document.getElementById("audio-think-fill");
  const showThink = anatomyAudio.isProgressivePlaying() && p?.phase === "think";
  if (meter) meter.hidden = !showThink;
  if (fill && showThink) {
    fill.style.width = `${Math.round(anatomyAudio.thinkProgress() * 100)}%`;
  } else if (fill) {
    fill.style.width = "0%";
  }
}

const protocolById = Object.fromEntries(PROTOCOL_CARDS.map((c) => [c.id, c]));

function updateProtocolAudioScopeUi() {
  const scope = state.protocol.audioScope;
  const counts = { all: 0, review: 0, known: 0 };
  for (const s of AUDIO_SCOPES) counts[s] = countProtocolInAudioScope(s);

  document.querySelectorAll("[data-protocol-audio-scope-count]").forEach((el) => {
    const key = el.dataset.protocolAudioScopeCount;
    if (key && key in counts) el.textContent = `(${counts[key]})`;
  });

  document.querySelectorAll("[data-protocol-audio-scope]").forEach((btn) => {
    if (!(btn instanceof HTMLButtonElement)) return;
    const active = btn.dataset.protocolAudioScope === scope;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const queueLen = counts[scope] ?? 0;
  const emptyEl = document.getElementById("protocol-audio-scope-empty");
  if (emptyEl) {
    if (queueLen === 0) {
      emptyEl.textContent = protocolAudioScopeEmptyMessage(scope);
      emptyEl.hidden = false;
    } else {
      emptyEl.textContent = "";
      emptyEl.hidden = true;
    }
  }

  const disableTransport = queueLen === 0;
  for (const id of ["protocol-audio-play-pause", "protocol-audio-prev", "protocol-audio-next"]) {
    const el = document.getElementById(id);
    if (el instanceof HTMLButtonElement) el.disabled = disableTransport;
  }
}

function getProtocolAudioPlaybackRate() {
  const raw = document.getElementById("protocol-audio-speed")?.value || "1";
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 1;
}

function updateProtocolAudioUi() {
  const highlight = protocolAudio.highlightCardId;
  document.querySelectorAll("#protocol-card-list .q-card.protocol-card").forEach((card) => {
    const id = card.dataset.id;
    const playing = protocolAudio.isPlayingId(id);
    card.classList.toggle("is-audio-active", highlight === id);
    const btn = card.querySelector("[data-protocol-audio]");
    if (!(btn instanceof HTMLButtonElement)) return;
    btn.classList.toggle("is-playing", playing);
    btn.textContent = playing ? "⏹" : "🔊";
    btn.setAttribute(
      "aria-label",
      playing ? "Detener explicación de la manipulación" : "Escuchar explicación de la manipulación"
    );
    btn.title = playing ? "Detener explicación" : "Escuchar explicación";
  });

  const playBtn = document.getElementById("protocol-audio-play-pause");
  if (playBtn) {
    playBtn.textContent = protocolAudio.isProgressivePlaying() ? "⏸ Pausa" : "▶ Protocolo";
    playBtn.setAttribute("aria-pressed", protocolAudio.isProgressivePlaying() ? "true" : "false");
  }

  const phaseEl = document.getElementById("protocol-audio-phase-label");
  if (phaseEl) phaseEl.textContent = protocolAudio.phaseLabel();

  const labelEl = document.getElementById("protocol-audio-card-label");
  const p = protocolAudio.progressive;
  if (labelEl) {
    if (p && p.cardIds.length) {
      const id = p.cardIds[p.index];
      const c = protocolById[id];
      const pos = p.index + 1;
      const total = p.cardIds.length;
      labelEl.textContent = c ? `${pos}/${total} · ${c.title}` : `${pos}/${total}`;
    } else if (highlight) {
      const c = protocolById[highlight];
      labelEl.textContent = c?.title ?? "—";
    } else {
      labelEl.textContent = "—";
    }
  }
}

function anatomyFiguresHtml(questionId) {
  const images = ANATOMY_ANSWER_IMAGES[questionId];
  if (!images?.length) return "";
  const figs = images
    .map(
      (img) => `<figure class="answer-figure">
        <img class="study-diagram" src="${img.src}" alt="${img.alt}" decoding="async" loading="eager" title="Pulsa para ampliar" />
        ${img.caption ? `<figcaption>${img.caption}</figcaption>` : ""}
      </figure>`
    )
    .join("");
  return `<div class="answer-figures">${figs}</div>`;
}

function getTabFromHash() {
  const h = (location.hash || "#anatomia").replace("#", "");
  return h === TABS.espalda ? TABS.espalda : TABS.anatomia;
}

function setTab(tab) {
  if (tab !== TABS.anatomia && state.tab === TABS.anatomia) {
    anatomyAudio.stopAll();
  }
  if (tab !== TABS.espalda && state.tab === TABS.espalda) {
    protocolAudio.stopAll();
  }
  state.tab = tab;
  location.hash = tab;
  document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
    btn.setAttribute("aria-selected", btn.dataset.tabBtn === tab ? "true" : "false");
  });
  document.getElementById("panel-anatomia").hidden = tab !== TABS.anatomia;
  document.getElementById("panel-espalda").hidden = tab !== TABS.espalda;
  render();
}

const HINT_BTN_LABELS = ["💡 Ver iconos", "💡 Ver claves", "💡 Ocultar pistas"];

function hintBtnLabel(level) {
  return HINT_BTN_LABELS[Math.min(Math.max(level, 0), 2)] ?? HINT_BTN_LABELS[0];
}

function anatomyHintAriaLabel(level) {
  if (level === 1) return "Mostrar mnemotecnia";
  if (level === 2) return "Ocultar pistas";
  return "Mostrar iconos de pista";
}

function hintCycle(_maxLevel, id, bucket) {
  const cur = bucket.hintLevel[id] || 0;
  const next = cur >= 2 ? 0 : cur + 1;
  bucket.hintLevel[id] = next;
  return next;
}

function updateAnatomyCardMasteryUi(card, id) {
  const mastery = state.anatomy.mastery[id] || "";
  if (mastery) card.dataset.mastery = mastery;
  else delete card.dataset.mastery;
  card.querySelectorAll("[data-mastery-footer] [data-mastery]").forEach((btn) => {
    const val = btn.dataset.mastery;
    btn.classList.toggle("known", val === "known" && mastery === "known");
    btn.classList.toggle("review", val === "review" && mastery === "review");
  });
}

function renderAnatomyProgress() {
  const total = ANATOMY_QUESTIONS.length;
  const known = countAnatomyMastery("known");
  const el = document.getElementById("anatomy-progress-fill");
  const lbl = document.getElementById("anatomy-progress-label");
  if (el) el.style.width = `${total ? (known / total) * 100 : 0}%`;
  if (lbl) lbl.textContent = `${known} / ${total} dominadas`;
}

function renderProtocolProgress() {
  const total = PROTOCOL_CARDS.length;
  const known = Object.values(state.protocol.mastery).filter((v) => v === "known").length;
  const el = document.getElementById("protocol-progress-fill");
  const lbl = document.getElementById("protocol-progress-label");
  if (el) el.style.width = `${total ? (known / total) * 100 : 0}%`;
  if (lbl) lbl.textContent = `${known} / ${total} dominadas`;
}

function renderAnatomy() {
  const root = document.getElementById("anatomy-card-list");
  if (!root) return;
  const byId = Object.fromEntries(ANATOMY_QUESTIONS.map((q) => [q.id, q]));
  const pills = document.getElementById("anatomy-section-pills");
  if (pills && !pills.dataset.built) {
    pills.innerHTML = `<button type="button" class="pill active" data-section="all">Todas</button>${ANATOMY_SECTIONS.map(
      (s) => `<button type="button" class="pill" data-section="${s.id}">${s.label}</button>`
    ).join("")}`;
    pills.dataset.built = "1";
  }
  pills?.querySelectorAll(".pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.section === state.anatomy.sectionFilter);
  });

  const symToggle = document.getElementById("btn-symbols");
  if (symToggle) symToggle.setAttribute("aria-pressed", state.anatomy.showAllSymbols ? "true" : "false");

  const reviewToggle = document.getElementById("btn-review-only");
  if (reviewToggle) reviewToggle.setAttribute("aria-pressed", state.anatomy.reviewOnly ? "true" : "false");
  updateHideKnownToggle("anatomy");

  root.innerHTML = "";
  let n = 0;
  state.anatomy.order.forEach((id) => {
    const q = byId[id];
    if (!q) return;
    if (!anatomyMatchesViewFilters(id, { includeKnown: false })) return;
    const mastery = state.anatomy.mastery[id] || "";

    n++;
    const revealed = state.anatomy.revealed.has(id);
    const hint = state.anatomy.hintLevel[id] || 0;
    const showHint = state.anatomy.showAllSymbols ? Math.max(hint, 1) : hint;

    const flipped = revealed;
    const masteryBtns = `<footer class="flashcard-mastery-footer" data-mastery-footer aria-label="Dominio de la tarjeta">
          <div class="mastery-btns">
            <button type="button" class="btn ${mastery === "known" ? "known" : ""}" data-mastery="known">✅ Lo sé</button>
            <button type="button" class="btn ${mastery === "review" ? "review" : ""}" data-mastery="review">🔁 Repasar</button>
          </div>
        </footer>`;

    const card = document.createElement("article");
    card.className = `q-card flashcard${flipped ? " is-flipped" : ""}`;
    card.dataset.id = id;
    card.dataset.section = q.section;
    if (mastery) card.dataset.mastery = mastery;

    const hintLabel = anatomyHintAriaLabel(hint);
    const hintActive = showHint > 0;

    card.innerHTML = `
      <div class="flashcard-scene">
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front">
            <header class="fc-header fc-header-band">
              <div class="fc-header-left">
                <span class="section-tag">${sectionLabel(q.section)}</span>
                <span class="q-num q-num-pill" aria-label="Tarjeta ${n}">#${n}</span>
              </div>
              <div class="fc-header-actions">
                <button type="button" class="fc-icon-btn hint-btn${hintActive ? " is-hint-active" : ""}" data-hint aria-label="${hintLabel}" title="${hintLabel}">💡</button>
                <button type="button" class="fc-icon-btn btn-audio-card" data-audio="q" aria-label="Escuchar pregunta" title="Escuchar pregunta">🔊</button>
              </div>
            </header>
            <div class="fc-body">
              <h2 class="fc-question">${q.title}</h2>
              <div class="hint-panel fc-hint${showHint > 0 ? " visible" : ""}" data-hint-panel>
                ${showHint >= 1 ? `<div class="hint-icons">${q.hintIcon}</div>` : ""}
                ${showHint >= 2 ? `<div class="hint-text"><span class="k">MNEMOTÉCNICA</span>${q.hintText}</div>` : ""}
              </div>
            </div>
            <footer class="fc-footer">
              <button type="button" class="fc-flip-btn" data-flip aria-expanded="${flipped ? "true" : "false"}">
                <span class="flip-cue">Toca para ver respuesta</span>
              </button>
            </footer>
          </div>
          <div class="flashcard-face flashcard-back">
            <header class="fc-header fc-header-band flashcard-back-head">
              <div class="fc-header-left">
                <span class="section-tag">${sectionLabel(q.section)}</span>
                <span class="q-num q-num-pill" aria-label="Tarjeta ${n}">#${n}</span>
              </div>
              <div class="fc-header-actions">
                <button type="button" class="fc-icon-btn btn-audio-card" data-audio="a" aria-label="Escuchar respuesta" title="Escuchar respuesta">🔊</button>
              </div>
            </header>
            <div class="fc-body fc-body-back">
              <div class="answer-content flashcard-answer">${q.answerHtml}${anatomyFiguresHtml(id)}</div>
            </div>
            <footer class="fc-footer">
              <button type="button" class="fc-flip-btn fc-flip-btn-back" data-flip aria-expanded="true">
                <span class="flip-cue">Toca para volver</span>
              </button>
            </footer>
          </div>
        </div>
      </div>
      ${masteryBtns}`;
    root.appendChild(card);
  });

  if (n === 0) {
    const totalInView = countAnatomyVisibleInView(true);
    if (state.anatomy.hideKnown && totalInView > 0) {
      root.innerHTML = masteredEmptyStateHtml("anatomy");
    } else {
      root.innerHTML = `<p class="empty-state">No hay tarjetas con este filtro. Prueba «Todas» o desactiva «Solo repasar».</p>`;
    }
  }
  anatomyAudio.syncProgressiveCardIds(getAnatomyAudioQueueIds());
  renderAnatomyProgress();
  updateAnatomyAudioScopeUi();
  updateAnatomyAudioUi();
}

function renderProtocol() {
  const root = document.getElementById("protocol-card-list");
  if (!root) return;
  const byId = Object.fromEntries(PROTOCOL_CARDS.map((c) => [c.id, c]));

  const reviewToggle = document.getElementById("btn-protocol-review");
  if (reviewToggle) reviewToggle.setAttribute("aria-pressed", state.protocol.reviewOnly ? "true" : "false");
  updateHideKnownToggle("protocol");

  root.innerHTML = "";
  let n = 0;
  state.protocol.order.forEach((id) => {
    const c = byId[id];
    if (!c) return;
    if (!protocolMatchesViewFilters(id, { includeKnown: false })) return;
    const mastery = state.protocol.mastery[id] || "";
    n++;

    const revealed = state.protocol.revealed.has(id);
    const hint = state.protocol.hintLevel[id] || 0;

    const fichaLine = c.ficha ? `<span class="ficha-tag">${c.ficha}</span> ` : "";

    const card = document.createElement("article");
    card.className = "q-card protocol-card";
    card.dataset.id = id;
    if (mastery) card.dataset.mastery = mastery;

    card.innerHTML = `
      <div class="q-card-header">
        <span class="section-tag">Paso ${c.protocolNum}</span>
        <span class="q-num">${n}</span>
        <h2 class="q-title">${c.cardIcon ? `<span class="card-icon" aria-hidden="true">${c.cardIcon}</span> ` : ""}${fichaLine}${c.title}</h2>
        <button type="button" class="fc-icon-btn btn-audio-card btn-protocol-audio" data-protocol-audio aria-label="Escuchar explicación de la manipulación" title="Escuchar explicación">🔊</button>
        <button type="button" class="hint-btn" aria-label="Pista progresiva" data-hint>${hintBtnLabel(hint)}</button>
      </div>
      <div class="hint-panel ${hint > 0 ? "visible" : ""}" data-hint-panel>
        ${hint >= 1 ? `<div class="hint-icons">${c.hintIcon}</div>` : ""}
        ${hint >= 2 ? `<div class="hint-text"><span class="k">NEMOTÉCNICA</span>${c.hintMnemonic || c.hintClue || ""}</div>` : ""}
      </div>
      <div class="q-body">
        <div class="ficha-box ${revealed ? "" : "collapsed"}" data-ficha-box>
          ${
            revealed
              ? `<div class="protocol-ficha">
                  <div class="side-reveal ${c.sideClass}">${c.sideHtml}</div>
                  ${c.bodyHtml}
                </div>`
              : "Escribe la ficha en el cuaderno · detalles ocultos"
          }
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-reveal" data-reveal>${revealed ? "Ocultar ficha" : "Mostrar ficha"}</button>
          <div class="mastery-btns">
            <button type="button" class="btn ${mastery === "known" ? "known" : ""}" data-mastery="known">✅ Lo sé</button>
            <button type="button" class="btn ${mastery === "review" ? "review" : ""}" data-mastery="review">🔁 Repasar</button>
          </div>
        </div>
      </div>`;
    root.appendChild(card);
  });

  if (n === 0) {
    const totalInView = countProtocolVisibleInView(true);
    if (state.protocol.hideKnown && totalInView > 0) {
      root.innerHTML = masteredEmptyStateHtml("protocol");
    } else {
      root.innerHTML = `<p class="empty-state">No hay fichas con «Solo repasar». Marca algunas con 🔁 o desactiva el filtro.</p>`;
    }
  }
  renderProtocolProgress();
  protocolAudio.syncProgressiveCardIds(getProtocolAudioQueueIds());
  updateProtocolAudioScopeUi();
  updateProtocolAudioUi();
}

function render() {
  if (state.tab === TABS.anatomia) renderAnatomy();
  else renderProtocol();
}

function bindEvents() {
  document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
    btn.addEventListener("click", () => setTab(btn.dataset.tabBtn));
  });

  window.addEventListener("hashchange", () => setTab(getTabFromHash()));

  document.getElementById("panel-anatomia")?.addEventListener("click", (e) => {
    const t = e.target.closest("#anatomy-section-pills .pill[data-section]");
    if (t?.dataset.section) {
      state.anatomy.sectionFilter = t.dataset.section;
      renderAnatomy();
      return;
    }
    handleCardClick(e, "anatomy");
  });

  document.getElementById("panel-espalda")?.addEventListener("click", (e) => {
    handleCardClick(e, "protocol");
  });

  document.getElementById("anatomy-toolbar")?.addEventListener("click", (e) => {
    const id = e.target.id;
    if (id === "btn-hide-all-a") {
      state.anatomy.revealed.clear();
      renderAnatomy();
    } else if (id === "btn-show-all-a") {
      ANATOMY_QUESTIONS.forEach((q) => state.anatomy.revealed.add(q.id));
      renderAnatomy();
    } else if (id === "btn-shuffle-a") {
      state.anatomy.order = shuffle(state.anatomy.order);
      localStorage.setItem(STORAGE.anatomyOrder, JSON.stringify(state.anatomy.order));
      renderAnatomy();
    } else if (id === "btn-reset-order-a") {
      state.anatomy.order = ANATOMY_QUESTIONS.map((q) => q.id);
      localStorage.removeItem(STORAGE.anatomyOrder);
      renderAnatomy();
    } else if (id === "btn-symbols") {
      state.anatomy.showAllSymbols = !state.anatomy.showAllSymbols;
      renderAnatomy();
    } else if (id === "btn-review-only") {
      state.anatomy.reviewOnly = !state.anatomy.reviewOnly;
      renderAnatomy();
    } else if (id === "btn-hide-known-a") {
      state.anatomy.hideKnown = !state.anatomy.hideKnown;
      saveHideKnown("anatomy");
      renderAnatomy();
    }
  });

  document.getElementById("anatomy-card-list")?.addEventListener("click", (e) => {
    const restore = e.target.closest("[data-show-known='anatomy']");
    if (!restore) return;
    state.anatomy.hideKnown = false;
    saveHideKnown("anatomy");
    renderAnatomy();
  });

  document.getElementById("anatomy-audio-bar")?.addEventListener("click", (e) => {
    const scopeBtn = e.target.closest("[data-audio-scope]");
    if (scopeBtn instanceof HTMLButtonElement && scopeBtn.dataset.audioScope) {
      setAnatomyAudioScope(scopeBtn.dataset.audioScope);
      return;
    }

    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const queue = getAnatomyAudioQueueIds();
    const thinkSec = getThinkPauseSec();
    const rate = getAudioPlaybackRate();
    anatomyAudio.setPlaybackRate(rate);

    if (t.id === "audio-play-pause") {
      anatomyAudio.toggleProgressivePlayback({ cardIds: queue, thinkSec, rate, startIndex: 0 });
      updateAnatomyAudioUi();
    } else if (t.id === "audio-prev") {
      anatomyAudio.progressivePrev();
      updateAnatomyAudioUi();
    } else if (t.id === "audio-next") {
      anatomyAudio.progressiveNext();
      updateAnatomyAudioUi();
    }
  });

  document.getElementById("audio-think-pause")?.addEventListener("change", (e) => {
    const thinkSec = THINK_PAUSE_SEC[e.target.value] ?? THINK_PAUSE_SEC.medium;
    anatomyAudio.updateThinkSec(thinkSec);
  });

  document.getElementById("audio-speed")?.addEventListener("change", () => {
    anatomyAudio.setPlaybackRate(getAudioPlaybackRate());
  });

  document.getElementById("protocol-audio-bar")?.addEventListener("click", (e) => {
    const scopeBtn = e.target.closest("[data-protocol-audio-scope]");
    if (scopeBtn instanceof HTMLButtonElement && scopeBtn.dataset.protocolAudioScope) {
      setProtocolAudioScope(scopeBtn.dataset.protocolAudioScope);
      return;
    }

    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const queue = getProtocolAudioQueueIds();
    const rate = getProtocolAudioPlaybackRate();
    protocolAudio.setPlaybackRate(rate);

    if (t.id === "protocol-audio-play-pause") {
      protocolAudio.toggleProgressivePlayback({ cardIds: queue, rate, startIndex: 0 });
      updateProtocolAudioUi();
      updateAnatomyAudioUi();
    } else if (t.id === "protocol-audio-prev") {
      protocolAudio.progressivePrev();
      updateProtocolAudioUi();
    } else if (t.id === "protocol-audio-next") {
      protocolAudio.progressiveNext();
      updateProtocolAudioUi();
    }
  });

  document.getElementById("protocol-audio-speed")?.addEventListener("change", () => {
    protocolAudio.setPlaybackRate(getProtocolAudioPlaybackRate());
  });

  document.getElementById("protocol-toolbar")?.addEventListener("click", (e) => {
    const id = e.target.id;
    if (id === "btn-hide-all-p") {
      state.protocol.revealed.clear();
      renderProtocol();
    } else if (id === "btn-show-all-p") {
      PROTOCOL_CARDS.forEach((c) => state.protocol.revealed.add(c.id));
      renderProtocol();
    } else if (id === "btn-shuffle-p") {
      state.protocol.order = shuffle(state.protocol.order);
      localStorage.setItem(STORAGE.protocolOrder, JSON.stringify(state.protocol.order));
      renderProtocol();
    } else if (id === "btn-reset-order-p") {
      state.protocol.order = PROTOCOL_CARDS.map((c) => c.id);
      localStorage.removeItem(STORAGE.protocolOrder);
      renderProtocol();
    } else if (id === "btn-protocol-review") {
      state.protocol.reviewOnly = !state.protocol.reviewOnly;
      renderProtocol();
    } else if (id === "btn-hide-known-p") {
      state.protocol.hideKnown = !state.protocol.hideKnown;
      saveHideKnown("protocol");
      renderProtocol();
    }
  });

  document.getElementById("protocol-card-list")?.addEventListener("click", (e) => {
    const restore = e.target.closest("[data-show-known='protocol']");
    if (!restore) return;
    state.protocol.hideKnown = false;
    saveHideKnown("protocol");
    renderProtocol();
  });
}

function handleCardClick(e, kind) {
  const card = e.target.closest(".q-card");
  if (!card) return;
  const id = card.dataset.id;
  const bucket = kind === "anatomy" ? state.anatomy : state.protocol;

  if (e.target.closest(".study-diagram")) {
    e.stopPropagation();
    e.target.closest(".answer-figure")?.classList.toggle("is-expanded");
    return;
  }

  if (kind === "anatomy" && e.target.closest("[data-audio]")) {
    e.stopPropagation();
    const part = e.target.closest("[data-audio]").dataset.audio;
    anatomyAudio.toggleCardClip(id, part);
    updateAnatomyAudioUi();
    updateProtocolAudioUi();
    return;
  }

  if (kind === "protocol" && e.target.closest("[data-protocol-audio]")) {
    e.stopPropagation();
    protocolAudio.toggleCard(id);
    updateProtocolAudioUi();
    updateAnatomyAudioUi();
    return;
  }

  if (e.target.closest("[data-hint]")) {
    e.stopPropagation();
    hintCycle(3, id, bucket);
    render();
    return;
  }

  if (e.target.closest("[data-mastery]")) {
    e.stopPropagation();
    e.preventDefault();
    const masteryBtn = e.target.closest("[data-mastery]");
    if (masteryBtn instanceof HTMLElement) masteryBtn.blur();
    const val = masteryBtn.dataset.mastery;
    const prev = bucket.mastery[id] || "";
    bucket.mastery[id] = prev === val ? "" : val;
    saveMastery(kind);
    if (kind === "anatomy") {
      updateAnatomyCardMasteryUi(card, id);
      renderAnatomyProgress();
      anatomyAudio.syncProgressiveCardIds(getAnatomyAudioQueueIds());
      updateAnatomyAudioScopeUi();
      updateAnatomyAudioUi();
      const masteryNow = bucket.mastery[id] || "";
      if (
        (state.anatomy.reviewOnly && masteryNow !== "review") ||
        (state.anatomy.hideKnown && (masteryNow === "known" || prev === "known"))
      ) {
        renderAnatomy();
      }
    } else {
      renderProtocol();
      if (kind === "protocol") {
        protocolAudio.syncProgressiveCardIds(getProtocolAudioQueueIds());
        updateProtocolAudioScopeUi();
        updateProtocolAudioUi();
      }
    }
    return;
  }

  if (kind === "anatomy" && e.target.closest("[data-flip]")) {
    e.stopPropagation();
    e.preventDefault();
    if (bucket.revealed.has(id)) bucket.revealed.delete(id);
    else bucket.revealed.add(id);
    card.classList.toggle("is-flipped", bucket.revealed.has(id));
    card.querySelectorAll("[data-flip]").forEach((flipBtn) => {
      flipBtn.setAttribute("aria-expanded", bucket.revealed.has(id) ? "true" : "false");
    });
    return;
  }

  if (kind === "protocol") {
    if (e.target.closest("[data-reveal]") || e.target.closest("[data-ficha-box]")) {
      if (e.target.closest("[data-reveal]") || e.target.closest(".ficha-box.collapsed")) {
        if (bucket.revealed.has(id)) bucket.revealed.delete(id);
        else bucket.revealed.add(id);
        render();
      }
    }
  }
}

function init() {
  sanitizeAnatomyPersistedState();
  loadSavedOrder();
  loadHideKnownPrefs();
  anatomyAudio.onChange(() => {
    updateAnatomyAudioUi();
    updateProtocolAudioUi();
  });
  protocolAudio.onChange(() => {
    updateProtocolAudioUi();
    updateAnatomyAudioUi();
  });
  bindEvents();
  initPomodoro();
  setTab(getTabFromHash());
}

init();