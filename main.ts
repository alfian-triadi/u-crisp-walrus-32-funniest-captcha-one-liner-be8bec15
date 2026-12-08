// Funniest CAPTCHA One-Liner — u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// Writes one line, spoken by a CAPTCHA challenge to a human proving they are
// not a robot, to /output/entry.txt. Deterministic, no network, no file reads.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters, not only
// whitespace, exactly one line. The joke's twist: failing the test twice is
// what proves the human is human — a robot would have passed first try —
// so the CAPTCHA's fake-polite suspicion lands on the human it addresses.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Please select every traffic light. A robot would have passed on the first try — you've failed twice, so congratulations, you're almost certainly human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
