// Funniest CAPTCHA One-Liner — u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// Writes one line, spoken by a CAPTCHA challenge to a human proving they are
// not a robot, to /output/entry.txt. Deterministic, no network, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Please select every image with a traffic light. A robot would have passed on the first try — you've failed twice, so congratulations, you're almost certainly human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
