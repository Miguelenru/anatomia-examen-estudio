import { registerStudyAudioStopper, stopOtherStudyAudio } from "./audio-bus.js";

const AUDIO_BASE = "assets/audio/protocol/";
export const PROTOCOL_BREATH_SEC = 1.5;

class ProtocolAudioManager {
  constructor() {
    this.audio = new Audio();
    this.currentId = null;
    this._manualRate = 1;
    this._progressive = null;
    this._phaseTimer = null;
    this._waitingClipEnd = false;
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
    if (this._phaseTimer) {
      clearTimeout(this._phaseTimer);
      this._phaseTimer = null;
    }
  }

  srcFor(id) {
    return `${AUDIO_BASE}${id}.mp3`;
  }

  isPlayingId(id) {
    return this.currentId === id && !this.audio.paused && !this.audio.ended;
  }

  get highlightCardId() {
    if (this._progressive) {
      return this._progressive.cardIds[this._progressive.index] ?? null;
    }
    return this.currentId;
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

  phaseLabel() {
    const p = this._progressive;
    if (!p) return "Detenido";
    if (p.paused) return p.phase === "explain" ? "Explicación (pausado)" : "Pausado";
    switch (p.phase) {
      case "explain":
        return "Explicación";
      case "breath":
        return "Siguiente…";
      default:
        return "Detenido";
    }
  }

  stopAll() {
    this._clearTimers();
    this._progressive = null;
    this._waitingClipEnd = false;
    this.audio.pause();
    this.currentId = null;
    this._emit();
  }

  stopProgressive() {
    this._clearTimers();
    this._progressive = null;
    this._waitingClipEnd = false;
    this.audio.pause();
    this.currentId = null;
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

  toggleCard(id) {
    if (this.isPlayingId(id)) {
      this.audio.pause();
      this._emit();
      return;
    }
    stopOtherStudyAudio(this._stopSelf);
    this.stopProgressive();
    this.currentId = id;
    const src = this.srcFor(id);
    if (!this.audio.src.endsWith(src)) {
      this.audio.src = src;
    }
    this.audio.playbackRate = this._manualRate;
    this._waitingClipEnd = false;
    this.audio.play().catch(() => {});
    this._emit();
  }

  toggleProgressivePlayback({ cardIds, rate, startIndex = 0 }) {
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
    this._progressive = {
      cardIds: [...cardIds],
      rate,
      index: Math.min(startIndex, cardIds.length - 1),
      phase: null,
      paused: false,
    };
    this.audio.playbackRate = rate;
    this._beginPhase("explain");
  }

  progressivePrev() {
    if (!this._progressive?.cardIds.length) return;
    this._clearTimers();
    this.audio.pause();
    this._waitingClipEnd = false;
    this._progressive.paused = false;
    this._progressive.index = Math.max(0, this._progressive.index - 1);
    this._beginPhase("explain");
  }

  progressiveNext() {
    if (!this._progressive?.cardIds.length) return;
    this._clearTimers();
    this.audio.pause();
    this._waitingClipEnd = false;
    this._progressive.paused = false;
    const max = this._progressive.cardIds.length - 1;
    this._progressive.index = Math.min(max, this._progressive.index + 1);
    this._beginPhase("explain");
  }

  _resumeProgressive() {
    const p = this._progressive;
    if (!p) return;
    this.audio.playbackRate = p.rate;
    if (p.phase === "explain") {
      this._waitingClipEnd = true;
      this.audio.play().catch(() => {});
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

    if (phase === "explain") {
      this.currentId = id;
      const src = this.srcFor(id);
      if (!this.audio.src.endsWith(src)) this.audio.src = src;
      this.audio.playbackRate = p.rate;
      this._waitingClipEnd = true;
      this.audio.play().catch(() => {});
    } else if (phase === "breath") {
      this.currentId = null;
      this.audio.pause();
      p.breathRemaining = PROTOCOL_BREATH_SEC;
      this._phaseTimer = setTimeout(() => this._advanceToNextCard(), PROTOCOL_BREATH_SEC * 1000);
    }
    this._emit();
  }

  _afterClipEnded() {
    const p = this._progressive;
    if (!p || p.paused) return;
    if (p.phase === "explain") {
      this._beginPhase("breath");
    }
  }

  _advanceToNextCard() {
    const p = this._progressive;
    if (!p || p.paused) return;
    if (p.index < p.cardIds.length - 1) {
      p.index += 1;
      this._beginPhase("explain");
    } else {
      this.stopProgressive();
    }
    this._emit();
  }
}

export const protocolAudio = new ProtocolAudioManager();