// run235 — Bitcoin Prediction Price Tomorrow (make.fun).
//
// One short BTC forecast for the Dec 6 close: a definite price, the chain
// that produces it (the 38.2% Fibonacci retrace of the Dec 3 flush from
// $58,857 to $50,855), and the level that would prove it wrong. The
// program assembles the forecast from its sentences, checks the bounty
// gate from the kit's RULES.txt (1-280 characters, one line, no
// surrounding whitespace, one specific USD price), and writes it to
// /output/entry.txt. Target close: Dec 6, 2026 (day after entries close).
//
// No network, no file reads, no randomness: every run writes the same
// bytes, so the two grader runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCES: string[] = [
  "Bitcoin closes Dec 6 at $53,900.",
  "Today's $8,000 flush to $50,855 leaves it oversold, and the first Fibonacci retrace of that drop sits at $53,912 — the bounce stalls there.",
  "A daily close under $50,855 proves it wrong.",
];

const FORECAST = SENTENCES.join(" ");
const GATE_MIN = 1;
const GATE_MAX = 280;
const PRICE_CALL = "$53,900";

function fail(message: string): never {
  console.error("run235 gate failed: " + message);
  process.exit(1);
}

if (FORECAST.length < GATE_MIN) fail("forecast is shorter than " + GATE_MIN + " character");
if (FORECAST.length > GATE_MAX) fail("forecast is " + FORECAST.length + " characters, over the " + GATE_MAX + " limit");
if (FORECAST !== FORECAST.trim()) fail("forecast starts or ends with whitespace");
if (FORECAST.indexOf("\n") !== -1 || FORECAST.indexOf("\r") !== -1) fail("forecast must be a single line");
if (FORECAST.indexOf(PRICE_CALL) === -1) fail("forecast must name the price " + PRICE_CALL);
for (let i = 0; i < FORECAST.length; i++) {
  if (FORECAST.charCodeAt(i) < 32) fail("forecast contains a control character");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log("wrote " + FORECAST.length + " characters to /output/entry.txt");
