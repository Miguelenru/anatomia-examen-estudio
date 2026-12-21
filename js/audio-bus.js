/** Mutual exclusion between Anatomía and Protocolo de espalda audio players. */
const stoppers = new Set();

export function registerStudyAudioStopper(stop) {
  stoppers.add(stop);
  return () => stoppers.delete(stop);
}

export function stopOtherStudyAudio(activeStop) {
  for (const stop of stoppers) {
    if (stop !== activeStop) stop();
  }
}