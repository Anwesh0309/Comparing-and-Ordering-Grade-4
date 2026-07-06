import { shuffleArray } from './shuffle.js';

export const PLACES = ['tenThousands', 'thousands', 'hundreds', 'tens', 'ones'];
export const PLACE_LABELS = ['Ten Thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'];

export function getDigits(n) {
  return String(Math.abs(Math.floor(n))).padStart(5, '0').split('').map(Number);
}

export function findFirstDifferingPlace(a, b) {
  const da = getDigits(a);
  const db = getDigits(b);
  const steps = [];
  for (let i = 0; i < 5; i++) {
    if (da[i] === db[i]) {
      steps.push({ place: PLACES[i], label: `${PLACE_LABELS[i]}: ${da[i]} = ${db[i]} → tie, move right`, type: 'tie' });
    } else {
      steps.push({ place: PLACES[i], label: `${PLACE_LABELS[i]}: ${da[i]} ${da[i] > db[i] ? '>' : '<'} ${db[i]} → difference found!`, type: 'diff' });
      return { place: i, steps, result: 'difference-found', symbol: a > b ? '>' : '<', greater: a > b ? a : b };
    }
  }
  return { place: -1, steps, result: 'equal', symbol: '=', greater: null };
}

export function generateBrokenSequence(order = 'ascending', count = 5, max = 100000) {
  const base = Math.floor(Math.random() * (max * 0.8));
  const step = Math.floor(Math.random() * 1000) + 200;
  let nums = Array.from({ length: count }, (_, i) => base + i * step);
  if (order === 'descending') nums = [...nums].reverse();
  const i = Math.floor(Math.random() * (count - 1));
  [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
  return { sequence: nums, errorIndex: i };
}

export function formatNumber(n) {
  return n.toLocaleString('en-US');
}
