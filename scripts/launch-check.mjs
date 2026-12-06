#!/usr/bin/env node
// Lists everything that still looks like template placeholder content.
// Run before launching a client site: `npm run launch-check`.
// Exits with code 1 if anything is found, so it can gate a deploy.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const scan = ["src", "wrangler.jsonc"];
const checks = [
  { re: /TODO:/, why: "claim or detail to verify" },
  { re: /\[[A-Z][^\]\n]{1,40}\]/, why: "bracketed placeholder" },
  { re: /example\.com/, why: "placeholder domain/email" },
  { re: /555-01\d\d/, why: "fake 555 phone number" },
  { re: /1x00000000000000000000AA/, why: "Turnstile TEST site key" },
];

const files = [];
const walk = (p) => {
  const st = statSync(p);
  if (st.isDirectory()) readdirSync(p).forEach((f) => walk(join(p, f)));
  else if (/\.(ts|astro|mjs|jsonc|css|md)$/.test(p)) files.push(p);
};
scan.forEach((p) => walk(join(root, p)));

let count = 0;
for (const file of files) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      for (const { re, why } of checks) {
        if (re.test(line)) {
          count++;
          console.log(`${relative(root, file)}:${i + 1}  (${why})\n    ${line.trim().slice(0, 140)}`);
          break;
        }
      }
    });
}

// Photos still using the generated placeholders are tiny solid gradients.
const photoDir = join(root, "src/assets/photos");
for (const f of readdirSync(photoDir)) {
  if (statSync(join(photoDir, f)).size < 60_000) {
    count++;
    console.log(`src/assets/photos/${f}  (looks like a placeholder photo; replace with a real one)`);
  }
}

console.log(count ? `\n${count} item(s) to fix before launch.` : "No placeholders found. Ready to launch.");
process.exit(count ? 1 : 0);
