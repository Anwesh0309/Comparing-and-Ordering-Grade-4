#!/usr/bin/env node
/**
 * Intellia SG — Grade 4 Math — Audio Generation Script
 * Generates all narration MP3 files using ElevenLabs API
 * Voice: Alice | Model: eleven_multilingual_v2
 *
 * Usage: node scripts/generate_audio.js
 * Requires: VITE_ELEVENLABS_API_KEY in .env.local
 */

import fs   from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

// Load .env.local
const envPath = path.join(ROOT, '.env.local');
let API_KEY = '';
if (fs.existsSync(envPath)) {
  const env = fs.readFileSync(envPath, 'utf8');
  const m = env.match(/VITE_ELEVENLABS_API_KEY\s*=\s*(.+)/);
  if (m) API_KEY = m[1].trim();
}
if (!API_KEY) {
  console.error('ERROR: VITE_ELEVENLABS_API_KEY not found in .env.local');
  process.exit(1);
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL    = 'eleven_multilingual_v2';
const OUT_DIR  = path.join(ROOT, 'public', 'assets', 'audio');
const MAP_PATH = path.join(ROOT, 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  celebration:  { stability:0.12, similarity_boost:0.45, style:0.75, use_speaker_boost:true },
  encouragement:{ stability:0.16, similarity_boost:0.50, style:0.65, use_speaker_boost:true },
  question:     { stability:0.20, similarity_boost:0.55, style:0.55, use_speaker_boost:true },
  emphasis:     { stability:0.16, similarity_boost:0.50, style:0.60, use_speaker_boost:true },
  thinking:     { stability:0.24, similarity_boost:0.60, style:0.35, use_speaker_boost:true },
  statement:    { stability:0.20, similarity_boost:0.55, style:0.50, use_speaker_boost:true },
  instruction:  { stability:0.20, similarity_boost:0.55, style:0.50, use_speaker_boost:true },
};

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,60);
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function httpsRequest(url, options, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks) }));
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
  const body = { text, model_id: MODEL, voice_settings: settings };
  const options = {
    method: 'POST',
    hostname: 'api.elevenlabs.io',
    path: `/v1/text-to-speech/${VOICE_ID}`,
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg',
    },
  };
  const res = await httpsRequest(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, options, body);
  if (res.status !== 200) throw new Error(`ElevenLabs API error ${res.status}: ${res.body.toString()}`);
  return res.body;
}

// ── ALL PHRASES TO GENERATE ──
const phrases = [
  // Wonder
  { text:"Hmm... I wonder...", style:'thinking' },
  { text:"Riverdale Town has 45,678 people. Brookfield Town has 45,687 people. Which town has MORE people?", style:'question' },
  { text:"We might need to compare digit by digit!", style:'emphasis' },

  // Story Panel 1
  { text:"The Great Sports Day Count-Off has begun!", style:'statement' },
  { text:"Riverside Academy counted 34,215 students at their Sports Day.", style:'statement' },
  { text:"Brookfield School counted 34,251 students at their Sports Day.", style:'statement' },
  { text:"Both schools wanted to know — who had MORE students at Sports Day?", style:'question' },
  { text:"Let's line up the numbers and compare!", style:'instruction' },

  // Story Panel 2
  { text:"We use a PLACE-VALUE CHART to line up the digits column by column.", style:'instruction' },
  { text:"Riverside Academy: 3 in Ten Thousands, 4 in Thousands, 2 in Hundreds, 1 in Tens, 5 in Ones.", style:'statement' },
  { text:"Brookfield School: 3 in Ten Thousands, 4 in Thousands, 2 in Hundreds, 5 in Tens, 1 in Ones.", style:'statement' },
  { text:"Where are the digits different?", style:'question' },

  // Story Panel 3
  { text:"We compare column by column, starting from the LEFT — the biggest place value first.", style:'instruction' },
  { text:"Ten Thousands: 3 equals 3. Thousands: 4 equals 4. Hundreds: 2 equals 2.", style:'statement' },
  { text:"Tens: 1 is LESS THAN 5. We found the difference!", style:'emphasis' },
  { text:"So 34,251 is GREATER than 34,215. Brookfield School had more students!", style:'statement' },
  { text:"The TENS column decided it! 34,251 is greater than 34,215!", style:'celebration' },

  // Story Panel 4
  { text:"Now we have four schools: Mapleton High with 52,340 students, Cliffview Academy with 48,920, Sunridge School with 52,043, and Valley Park Primary with 51,999.", style:'statement' },
  { text:"To ORDER them, we compare two at a time from the greatest to smallest.", style:'instruction' },
  { text:"Result: 52,340 then 52,043 then 51,999 then 48,920. Greatest to Smallest.", style:'statement' },
  { text:"Ordering is just comparing over and over — you've got this!", style:'encouragement' },

  // Simulate stations
  { text:"Welcome to the Place Value Chart Builder! Drag the digit tiles into the correct columns to build the target number.", style:'instruction' },
  { text:"Watch how the number and its word form update live as you place each digit.", style:'statement' },
  { text:"Welcome to the Digit-by-Digit Comparator! Drag the slider to change digits of Number B.", style:'instruction' },
  { text:"Watch the comparison banner update live — it shows you exactly where the two numbers first differ.", style:'statement' },
  { text:"Welcome to the Number Line Ranger! Drag the number chips to their correct positions on the number line.", style:'instruction' },
  { text:"Numbers that are greater sit further to the RIGHT on the number line.", style:'emphasis' },
  { text:"Welcome to Spot the Ordering Error! One number in this list is in the wrong position.", style:'instruction' },
  { text:"Tap the number that breaks the pattern. You can do it!", style:'encouragement' },

  // Gamification feedback
  { text:"Amazing! You compared it perfectly!", style:'celebration' },
  { text:"Let's look at the place-value chart again!", style:'encouragement' },

  // Reflect
  { text:"Journey Complete! You have finished all five phases!", style:'celebration' },
  { text:"You compared whole numbers up to one hundred thousand using place value reasoning.", style:'statement' },
  { text:"What strategy helped you most when comparing big numbers? Write your reflection!", style:'question' },
  { text:"Outstanding! You're a Number Champion!", style:'celebration' },
  { text:"Great work! Keep practising!", style:'encouragement' },
  { text:"Good effort! Try again to improve!", style:'encouragement' },
];

// Add all 100 question texts
import('../src/data/questionBank.js').then(({ questionBank }) => {
  questionBank.forEach(q => {
    phrases.push({ text: q.questionText, style:'question' });
  });
  run();
}).catch(() => {
  console.log('Could not import question bank, generating without question audio...');
  run();
});

async function run() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive:true });

  const audioMap = {};
  const total = phrases.length;
  let done = 0, skipped = 0, failed = 0;

  for (const phrase of phrases) {
    const slug = slugify(phrase.text) + '_' + done + '.mp3';
    const filePath = path.join(OUT_DIR, slug);
    const webPath  = `/assets/audio/${slug}`;

    if (fs.existsSync(filePath)) {
      audioMap[phrase.text] = webPath;
      skipped++;
      done++;
      continue;
    }

    try {
      process.stdout.write(`[${done+1}/${total}] Generating: ${phrase.text.slice(0,50)}... `);
      const mp3 = await generateAudio(phrase.text, phrase.style);
      fs.writeFileSync(filePath, mp3);
      audioMap[phrase.text] = webPath;
      console.log('✓');
      done++;
      await sleep(500); // Rate limit
    } catch (e) {
      console.log(`✗ (${e.message})`);
      failed++;
      done++;
    }
  }

  // Write audioMap
  const mapContent = `// Auto-generated by scripts/generate_audio.js — ${new Date().toISOString()}\nconst audioMap = ${JSON.stringify(audioMap, null, 2)};\nexport default audioMap;\n`;
  fs.writeFileSync(MAP_PATH, mapContent);

  console.log(`\n✅ Done! ${done-failed-skipped} generated, ${skipped} skipped, ${failed} failed.`);
  console.log(`audioMap.js written with ${Object.keys(audioMap).length} entries.`);
}
