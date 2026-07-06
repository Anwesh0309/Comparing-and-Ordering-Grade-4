import audioMap from './audioMap.js';

const VOICE_SETTINGS = {
  celebration:  { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement:{ stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:     { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:     { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:     { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:    { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:  { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL    = 'eleven_multilingual_v2';
const API_KEY  = import.meta.env.VITE_ELEVENLABS_API_KEY || '';

let currentAudio = null;
let currentQueueId = null;

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 60);
}

export async function getAudioUrl(text, style = 'statement') {
  if (audioMap[text]) return audioMap[text];
  if (!API_KEY) return null;
  try {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text, model_id: MODEL,
        voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
      }),
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch { return null; }
}

export function stopNarration() {
  currentQueueId = null;
  if (currentAudio) { currentAudio.pause(); currentAudio.src = ''; currentAudio = null; }
}

export async function narrate(segments, enabled = true) {
  stopNarration();
  if (!enabled || !segments || !segments.length) return;
  const queueId = Symbol();
  currentQueueId = queueId;
  for (const seg of segments) {
    if (currentQueueId !== queueId) break;
    const url = await getAudioUrl(seg.text, seg.style || 'statement');
    if (!url || currentQueueId !== queueId) break;
    await new Promise((resolve) => {
      const audio = new Audio(url);
      currentAudio = audio;
      audio.onended = resolve;
      audio.onerror = resolve;
      audio.play().catch(resolve);
    });
  }
}

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'celebration' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });
export const encourage = (text) => ({ text, style: 'encouragement' });
