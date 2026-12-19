// Eight Ribs, One Day Off — make.fun entry.
//
// The bounty asks for the excuse an umbrella itself would give for
// vanishing in the rain. Most excuses blame the owner for losing it;
// this one lets the umbrella resign instead. The grievance has to be
// physical before it can be funny, so the line opens with the injury
// every umbrella actually suffers — a gust flipping the canopy inside
// out — then the insult that follows it, being called broken, then
// the abandonment, left behind in a taxi. Only after those three
// beats does the umbrella deliver its verdict: it did not vanish, it
// retired. The closing count of eight ribs is the umbrella's own
// anatomy doing the arithmetic of the joke: eight ribs, zero days
// off, one dry day requested. That specificity is what separates a
// canopy talking from a person talking about a canopy.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse is assembled from the umbrella's complaint file, in the
// order a resignation letter would cite them: what happened to its
// body, what it was called, where it was left, and what it wants now.
// Reordering them would break the escalation — the retirement only
// lands as a punchline because the mistreatment comes first.
const injury = "The wind flipped me inside out";
const insult = "you called it 'broken'";
const abandonment = "and left me dripping in a taxi";
const verdict = "so yes, I retired";
const demand = "a canopy with eight ribs deserves at least one dry day off";

const excuse = `${injury}, ${insult}, ${abandonment} — ${verdict}; ${demand}.`;

// The gate accepts UTF-8 text of 1 to 280 characters on one line.
// The brief adds English, umbrella voice, no lists and no links, so
// the guards below pin the properties the judge rewards: first
// person, a concrete rib count, and the day off as the last word.
const GATE_MAX = 280;
if (excuse.length === 0 || excuse.length > GATE_MAX) {
  throw new Error(`excuse is ${excuse.length} characters, gate is ${GATE_MAX}`);
}
if (excuse.includes("\n")) {
  throw new Error("the excuse must stay on one line");
}
if (/https?:|www\./.test(excuse)) {
  throw new Error("no links allowed in the line");
}
if (!excuse.includes("I retired")) {
  throw new Error("the umbrella has to resign in its own voice");
}
if (!excuse.includes("eight ribs")) {
  throw new Error("the rib count is the umbrella-specific detail");
}
if (!excuse.includes("dripping")) {
  throw new Error("the umbrella was left wet, not just left");
}
if (!excuse.endsWith("day off.")) {
  throw new Error("the demand for a dry day has to close the line");
}
if (excuse.indexOf("inside out") > excuse.indexOf("I retired")) {
  throw new Error("the injury must come before the resignation");
}
if (excuse.indexOf("taxi") > excuse.indexOf("eight ribs")) {
  throw new Error("the abandonment must come before the demand");
}
// One sentence keeps it quotable; a second full stop would turn the
// resignation into a paragraph the brief forbids.
if ((excuse.match(/\./g) ?? []).length !== 1) {
  throw new Error("exactly one sentence, or it stops being one line of comedy");
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, excuse + "\n", "utf8");

console.log(excuse);
console.log(`(${excuse.length} of ${GATE_MAX} characters)`);
