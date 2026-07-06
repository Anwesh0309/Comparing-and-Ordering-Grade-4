import { say, ask, cheer, emphasize, think, celebrate, instruct, encourage } from './audio.js';

// ── WONDER PHASE ──
export const wonderNarration = () => [
  think("Hmm... I wonder..."),
  ask("Riverdale Town has 45,678 people. Brookfield Town has 45,687 people. Which town has MORE people?"),
  emphasize("We might need to compare digit by digit!"),
];

// ── STORY PHASE (4 panels) ──
export const storyNarrations = [
  // Panel 1
  [
    say("The Great Sports Day Count-Off has begun!"),
    say("Riverside Academy counted 34,215 students at their Sports Day."),
    say("Brookfield School counted 34,251 students at their Sports Day."),
    ask("Both schools wanted to know — who had MORE students at Sports Day?"),
    say("Let's line up the numbers and compare!"),
  ],
  // Panel 2
  [
    instruct("We use a PLACE-VALUE CHART to line up the digits column by column."),
    say("Riverside Academy: 3 in Ten Thousands, 4 in Thousands, 2 in Hundreds, 1 in Tens, 5 in Ones."),
    say("Brookfield School: 3 in Ten Thousands, 4 in Thousands, 2 in Hundreds, 5 in Tens, 1 in Ones."),
    ask("Where are the digits different?"),
  ],
  // Panel 3
  [
    instruct("We compare column by column, starting from the LEFT — the biggest place value first."),
    say("Ten Thousands: 3 equals 3. Thousands: 4 equals 4. Hundreds: 2 equals 2."),
    emphasize("Tens: 1 is LESS THAN 5. We found the difference!"),
    say("So 34,251 is GREATER than 34,215. Brookfield School had more students!"),
    cheer("The TENS column decided it! 34,251 is greater than 34,215!"),
  ],
  // Panel 4
  [
    say("Now we have four schools: Mapleton High with 52,340 students, Cliffview Academy with 48,920, Sunridge School with 52,043, and Valley Park Primary with 51,999."),
    instruct("To ORDER them, we compare two at a time from the greatest to smallest."),
    say("Result: 52,340 then 52,043 then 51,999 then 48,920. Greatest to Smallest."),
    cheer("Ordering is just comparing over and over — you've got this!"),
  ],
];

// ── SIMULATE PHASE ──
export const simulateNarrations = {
  stationA: [
    instruct("Welcome to the Place Value Chart Builder! Drag the digit tiles into the correct columns to build the target number."),
    say("Watch how the number and its word form update live as you place each digit."),
  ],
  stationB: [
    instruct("Welcome to the Digit-by-Digit Comparator! Drag the slider to change digits of Number B."),
    say("Watch the comparison banner update live — it shows you exactly where the two numbers first differ."),
  ],
  stationC: [
    instruct("Welcome to the Number Line Ranger! Drag the number chips to their correct positions on the number line."),
    say("Numbers that are greater sit further to the RIGHT on the number line."),
  ],
  stationD: [
    instruct("Welcome to Spot the Ordering Error! One number in this list is in the wrong position."),
    say("Tap the number that breaks the pattern. You can do it!"),
  ],
};

// ── REFLECT PHASE ──
export const reflectNarration = () => [
  celebrate("Journey Complete! You have finished all five phases!"),
  say("You compared whole numbers up to one hundred thousand using place value reasoning."),
  encourage("What strategy helped you most when comparing big numbers? Write your reflection!"),
];

// ── GAMIFICATION ──
export const correctNarration    = () => [cheer("Amazing! You compared it perfectly!")];
export const incorrectNarration  = () => [encourage("Let's look at the place-value chart again!")];
export const badgeNarration = (label) => [celebrate(`Badge unlocked! ${label}!`)];
export const worldCompleteNarration = (world, stars) => [
  celebrate(`World complete! You earned ${stars} star${stars !== 1 ? 's' : ''}!`),
];
