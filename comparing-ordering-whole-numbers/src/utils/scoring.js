import { shuffleArray } from './shuffle.js';

export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}

export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3;
  if (correct >= 7) return 2;
  if (correct >= 5) return 1;
  return 0;
}

export function canUnlockWorld(worldScore) {
  return worldScore !== null;
}

export function generateDistractors(correct, min = 0, max = 100000, count = 3) {
  const distractors = new Set();
  let attempts = 0;
  while (distractors.size < count && attempts < 100) {
    const magnitude = Math.pow(10, Math.floor(Math.random() * 3));
    const offset = (Math.random() > 0.5 ? 1 : -1) * (Math.ceil(Math.random() * 3) * magnitude);
    const d = correct + offset;
    if (d >= min && d <= max && d !== correct && !distractors.has(d)) {
      distractors.add(Math.floor(d));
    }
    attempts++;
  }
  while (distractors.size < count) {
    const d = correct + (distractors.size + 1) * 10;
    if (d !== correct) distractors.add(d);
  }
  return shuffleArray([correct, ...distractors]);
}
