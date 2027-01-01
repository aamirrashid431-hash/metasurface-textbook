#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const bookPath = path.join(ROOT, "content", "book.json");
const refsPath = path.join(ROOT, "content", "references.json");

const book = JSON.parse(fs.readFileSync(bookPath, "utf8"));
const refs = JSON.parse(fs.readFileSync(refsPath, "utf8"));

const errors = [];
const warnings = [];
let totalWords = 0;
let totalEquations = 0;
let totalCitations = 0;
const citedKeys = new Set();

const ukRegex =
  /\b(polarisation|polarisations|polarised|homogenisation|optimisation|optimise|optimised|modelling|characterise|characterised|realise|realised|normalised|normalisation|centre|millimetre|analyser|analysers|behaviour|minimise|maximise|quantisation|quantised|stabilise|colour)\b/gi;

function checkFile(relPath, kind) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file listed in book.json: ${relPath}`);
    return;
  }
  const raw = fs.readFileSync(fullPath, "utf8");
  const lines = raw.split(/\r?\n/);

  // 1. Frontmatter check
  if (!raw.startsWith("---\n")) {
    errors.push(`${relPath}: missing YAML frontmatter`);
  } else {
    const endIdx = raw.indexOf("\n---\n", 4);
    if (endIdx === -1) {
      errors.push(`${relPath}: unclosed YAML frontmatter`);
    } else if (kind === "chapter") {
      const fm = raw.slice(4, endIdx);
      for (const req of ["id:", "part:", "number:", "slug:", "title:", "learning_objectives:", "metapedia_links:", "status:"]) {
        if (!fm.includes(req)) {
          errors.push(`${relPath}: missing frontmatter field '${req}'`);
        }
      }
    }
  }

  // Strip frontmatter for content checks
  const body = raw.startsWith("---\n") ? raw.slice(raw.indexOf("\n---\n", 4) + 5) : raw;
  totalWords += body.trim().split(/\s+/).length;

  // 2. Pandoc / formatting regressions
  if (/\{=tex\}/.test(body)) {
    errors.push(`${relPath}: contains raw Pandoc {=tex} artifact`);
  }
  lines.forEach((line, idx) => {
    if (/:\s+-\s+/.test(line) && !line.trim().startsWith("|")) {
      errors.push(`${relPath}:${idx + 1}: collapsed inline bullet list detected`);
    }
    if (/not a claim that every bibliographic field|independently verified here/i.test(line)) {
      errors.push(`${relPath}:${idx + 1}: unverified bibliography disclaimer found`);
    }
  });

  // 3. US English check (outside citations/DOIs/URLs)
  const proseWithoutUrls = body.replace(/https?:\/\/\S+/g, "").replace(/`[^`]+`/g, "");
  let m;
  while ((m = ukRegex.exec(proseWithoutUrls)) !== null) {
    // Allow book titles inside bibliography.md
    if (relPath.endsWith("bibliography.md")) continue;
    errors.push(`${relPath}: UK spelling '${m[0]}' detected (standard is US English)`);
  }

  // 4. Balanced math delimiters (ignore fenced code blocks and inline code)
  const noCode = body.replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "");
  const displayMatches = noCode.match(/\$\$/g) || [];
  if (displayMatches.length % 2 !== 0) {
    errors.push(`${relPath}: unbalanced display math '$$' delimiters (${displayMatches.length})`);
  }
  totalEquations += displayMatches.length / 2;

  const withoutDisplay = noCode.replace(/\$\$[\s\S]*?\$\$/g, "");
  const escapedStripped = withoutDisplay.replace(/\\\$/g, "");
  const singleDollars = escapedStripped.match(/\$/g) || [];
  if (singleDollars.length % 2 !== 0) {
    errors.push(`${relPath}: unbalanced inline math '$' delimiters (${singleDollars.length})`);
  }

  // 5. Citation validation [@key; @key2]
  const citeBlockRegex = /\[((?:@[a-zA-Z0-9_-]+(?:\s*;\s*)?)+)\]/g;
  let cm;
  while ((cm = citeBlockRegex.exec(body)) !== null) {
    const keys = cm[1].match(/@([a-zA-Z0-9_-]+)/g) || [];
    for (const rawKey of keys) {
      const key = rawKey.slice(1);
      totalCitations++;
      citedKeys.add(key);
      if (!refs[key]) {
        errors.push(`${relPath}: unknown citation key '@${key}' not in content/references.json`);
      }
    }
  }

  // 6. Chapter pedagogical completeness
  if (kind === "chapter") {
    if (!body.includes("## Learning Objectives")) {
      errors.push(`${relPath}: missing '## Learning Objectives' section`);
    }
    if (!body.includes("## Worked Examples")) {
      errors.push(`${relPath}: missing '## Worked Examples' section`);
    }
    if (!body.includes("## End-of-Chapter Problems")) {
      errors.push(`${relPath}: missing '## End-of-Chapter Problems' section`);
    }
  }
}

for (const fm of book.frontmatter) checkFile(fm.file, "frontmatter");
for (const part of book.parts) {
  for (const ch of part.chapters) checkFile(ch.file, "chapter");
}
for (const bm of book.backmatter) checkFile(bm.file, "backmatter");

console.log("=== Metasurface Textbook Manuscript Validation ===");
console.log(`Parts: ${book.parts.length} | Chapters: ${book.parts.reduce((s, p) => s + p.chapters.length, 0)} | Backmatter: ${book.backmatter.length}`);
console.log(`Total words: ${totalWords.toLocaleString()} | Display equations: ${totalEquations} | Citations: ${totalCitations} (${citedKeys.size} unique keys)`);
console.log(`Errors: ${errors.length} | Warnings: ${warnings.length}`);

if (warnings.length) {
  console.log("\nWarnings:");
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error("\nErrors:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("\nPASS: Manuscript meets all formatting, math, orthography, citation, and pedagogical gates.");
