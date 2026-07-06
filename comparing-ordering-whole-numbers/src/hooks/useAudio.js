import { useCallback, useRef } from 'react';
import { narrate, stopNarration } from '../utils/audio.js';

export function useAudio(audioEnabled) {
  const latestEnabled = useRef(audioEnabled);
  latestEnabled.current = audioEnabled;

  const play = useCallback((segments) => {
    stopNarration();
    if (latestEnabled.current && segments && segments.length) {
      narrate(segments, true);
    }
  }, []);

  const stop = useCallback(() => {
    stopNarration();
  }, []);

  return { play, stop };
}
