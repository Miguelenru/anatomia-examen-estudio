import { registerStudyAudioStopper, stopOtherStudyAudio } from "./audio-bus.js";

const AUDIO_BASE = "assets/audio/anatomy/";

export const THINK_PAUSE_SEC = { short: 3, medium: 6, long: 10 };
export const BREATH_SEC = 1.5;

class AnatomyAudioManager {
  constructor() {
    this.audio = new Audio();
    this.currentKey = null;
    this._manualRate = 1;
    this._waitingClipEnd = false;
    this._progressive = null;
    this._thinkTimer = null;
    this._phaseTimer = null;
    this._soloHighlightId = null;
    this.listeners = new Set();
    this._stopSelf = () => this.stopAll();
    registerStudyAudioStopper(this._stopSelf);

    this.audio.addEventListener("ended", () => {
      if (this._progressive && !this._progressive.paused && this._waitingClipEnd) {
        this._waitingClipEnd = false;
        this._afterClipEnded();
      }
      this._emit();
    });
    this.audio.addEventListener("play", () => this._emit());
    this.audio.addEventListener("pause", () => this._emit());
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    for (const fn of this.listeners) fn();
  }

  _clearTimers() {
    if (this._thinkTimer) {
      clearInterval(this._thinkTimer);
      this._thinkTimer = null;
    }
    if (this._phaseTimer) {
      clearTimeout(this._phaseTimer);
      this._phaseTimer = null;
    }
  }

  keyFor(id, part) {
    return `${id}_${part}`;
  }

  srcFor(id, part) {
    return `${AUDIO_BASE}${id}_${part}.mp3`;
  }

  isPlayingKey(key) {
    return this.currentKey === key && !this.audio.paused && !this.audio.ended;
  }

  get highlightCardId() {
    if (this._progressive) {
      const id = this._progressive.cardIds[this._progressive.index];
      return id ?? null;
    }
    return this._soloHighlightId;
  }

  get progressive() {
    return this._progressive;
  }

  isProgressiveActive() {
    return this._progressive !== null;
  }

  isProgressivePlaying() {
    return this._progressive !== null && !this._progressive.paused;
  }

  thinkProgress() {
    const p = this._progressive;
    if (!p || p.phase !== "think" || p.thinkTotal <= 0) return 0;
    return 1 - p.thinkRemaining / p.thinkTotal;
  }

  phaseLabel() {
    const p = this._progressive;
    if (!p) return "Detenido";
    if (p.paused) {
      const base = { question: "Pregunta", think: "Pausa para pensar…", answer: "Respuesta", breath: "Respira…" }[
        p.phase
      ];
      return base ? `${base} (pausado)` : "Pausado";
    }
    switch (p.phase) {
      case "question":
        return "Pregunta";
      case "think":
        return "Pausa para pensar…";
      case "answer":
        return "Respuesta";
      case "breath":
        return "Respira…";
      default:
        return "Detenido";
    }
  }

  stopAll() {
    this._clearTimers();
    this._progressive = null;
    this._waitingClipEnd = false;
    this._soloHighlightId = null;
    this.audio.pause();
    this.currentKey = null;
    this._emit();
  }

  stopProgressive() {
    this._clearTimers();
    this._progressive = null;
    this._waitingClipEnd = false;
    this.audio.pause();
    this.currentKey = null;
    this._emit();
  }

  setPlaybackRate(rate) {
    this._manualRate = rate;
    this.audio.playbackRate = rate;
    if (this._progressive) this._progressive.rate = rate;
  }

  syncProgressiveCardIds(cardIds) {
    if (!this._progressive) return;
    if (!cardIds.length) {
      this.stopProgressive();
      return;
    }
    const curId = this._progressive.cardIds[this._progressive.index];
    this._progressive.cardIds = cardIds;
    let idx = cardIds.indexOf(curId);
    if (idx < 0) idx = Math.min(this._progressive.index, cardIds.length - 1);
    this._progressive.index = idx;
    this._emit();
  }

  toggleCardClip(id, part) {
    const key = this.keyFor(id, part);
    if (this.isPlayingKey(key)) {
      this.audio.pause();
      this._emit();
      return;
    }
    stopOtherStudyAudio(this._stopSelf);
    this.stopProgressive();
    this._soloHighlightId = id;
    this.currentKey = key;
    const src = this.srcFor(id, part);
    if (!this.audio.src.endsWith(src)) {
      this.audio.src = src;
    }
    this.audio.playbackRate = this._manualRate;
    this._waitingClipEnd = false;
    this.audio.play().catch(() => {});
    this._emit();
  }

  toggleProgressivePlayback({ cardIds, thinkSec, rate, startIndex = 0 }) {
    if (!cardIds.length) return;

    if (this._progressive && !this._progressive.paused) {
      this._progressive.paused = true;
      this._clearTimers();
      this._waitingClipEnd = false;
      this.audio.pause();
      this._emit();
      return;
    }

    if (this._progressive && this._progressive.paused) {
      this._progressive.paused = false;
      this._resumeProgressive();
      this._emit();
      return;
    }

    stopOtherStudyAudio(this._stopSelf);
    this._clearTimers();
    this.audio.pause();
    this._waitingClipEnd = false;
    this._soloHighlightId = null;
    this._progressive = {
      cardIds: [...cardIds],
      thinkSec,
      rate,
      index: Math.min(startIndex, cardIds.length - 1),
      phase: null,
      paused: false,
      thinkRemaining: 0,
      thinkTotal: 0,
      breathRemaining: 0,
    };
    this.audio.playbackRate = rate;
    this._beginPhase("question");
  }

  progressivePrev() {
    if (!this._progressive?.cardIds.length) return;
    this._clearTimers();
    this.audio.pause();
    this._waitingClipEnd = false;
    this._progressive.paused = false;
    this._progressive.index = Math.max(0, this._progressive.index - 1);
    this._beginPhase("question");
  }

  progressiveNext() {
    if (!this._progressive?.cardIds.length) return;
    this._clearTimers();
    this.audio.pause();
    this._waitingClipEnd = false;
    this._progressive.paused = false;
    const max = this._progressive.cardIds.length - 1;
    this._progressive.index = Math.min(max, this._progressive.index + 1);
    this._beginPhase("question");
  }

  updateThinkSec(thinkSec) {
    if (this._progressive) this._progressive.thinkSec = thinkSec;
  }

  _resumeProgressive() {
    const p = this._progressive;
    if (!p) return;
    this.audio.playbackRate = p.rate;
    if (p.phase === "question" || p.phase === "answer") {
      this._waitingClipEnd = true;
      this.audio.play().catch(() => {});
    } else if (p.phase === "think") {
      this._startThinkCountdown(p.thinkRemaining);
    } else if (p.phase === "breath") {
      this._phaseTimer = setTimeout(() => this._advanceToNextCard(), Math.max(0, p.breathRemaining) * 1000);
    }
    this._emit();
  }

  _beginPhase(phase) {
    const p = this._progressive;
    if (!p || p.paused) return;
    p.phase = phase;
    const id = p.cardIds[p.index];

    if (phase === "question") {
      this.currentKey = this.keyFor(id, "q");
      const src = this.srcFor(id, "q");
      if (!this.audio.src.endsWith(src)) this.audio.src = src;
      this.audio.playbackRate = p.rate;
      this._waitingClipEnd = true;
      this.audio.play().catch(() => {});
    } else if (phase === "think") {
      this.currentKey = null;
      this.audio.pause();
      p.thinkTotal = p.thinkSec;
      this._startThinkCountdown(p.thinkSec);
    } else if (phase === "answer") {
      this.currentKey = this.keyFor(id, "a");
      const src = this.srcFor(id, "a");
      if (!this.audio.src.endsWith(src)) this.audio.src = src;
      this.audio.playbackRate = p.rate;
      this._waitingClipEnd = true;
      this.audio.play().catch(() => {});
    } else if (phase === "breath") {
      this.currentKey = null;
      this.audio.pause();
      p.breathRemaining = BREATH_SEC;
      this._phaseTimer = setTimeout(() => this._advanceToNextCard(), BREATH_SEC * 1000);
    }
    this._emit();
  }

  _startThinkCountdown(seconds) {
    const p = this._progressive;
    if (!p) return;
    p.thinkRemaining = seconds;
    const started = performance.now();
    const totalMs = seconds * 1000;
    this._thinkTimer = setInterval(() => {
      const elapsed = performance.now() - started;
      p.thinkRemaining = Math.max(0, (totalMs - elapsed) / 1000);
      this._emit();
      if (p.thinkRemaining <= 0) {
        this._clearTimers();
        if (!p.paused) this._beginPhase("answer");
      }
    }, 80);
  }

  _afterClipEnded() {
    const p = this._progressive;
    if (!p || p.paused) return;
    if (p.phase === "question") {
      this._beginPhase("think");
    } else if (p.phase === "answer") {
      this._beginPhase("breath");
    }
  }

  _advanceToNextCard() {
    const p = this._progressive;
    if (!p || p.paused) return;
    if (p.index < p.cardIds.length - 1) {
      p.index += 1;
      this._beginPhase("question");
    } else {
      this.stopProgressive();
    }
    this._emit();
  }
}

export const anatomyAudio = new AnatomyAudioManager();