#!/usr/bin/env node
/**
 * Electromagnetic Metasurfaces — Zero-Dependency Static Web Textbook Generator
 * Repository: https://github.com/aamirrashid431-hash/metasurface-textbook
 * Live URL:   https://aamirrashid431-hash.github.io/metasurface-textbook/
 *
 * Usage:
 *   node scripts/build-book.mjs          # Validate and build complete static site into dist/
 *   node scripts/build-book.mjs --check  # Validate only without emitting dist/
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CONTENT_DIR = path.join(ROOT, "content");
const ASSETS_DIR = path.join(ROOT, "assets");
const FIGURES_DIR = path.join(CONTENT_DIR, "figures");
const DIST_DIR = path.join(ROOT, "dist");

const SITE_URL = "https://aamirrashid431-hash.github.io/metasurface-textbook";
const REPO_URL = "https://github.com/aamirrashid431-hash/metasurface-textbook";
const HOMEPAGE_URL = "https://aamirrashid431-hash.github.io/";
const METAPEDIA_URL = "https://aamirrashid431-hash.github.io/metapedia/";
const METALAB_URL = "https://aamirrashid431-hash.github.io/metalab/";
const KATEX_VER = "0.16.11";

const CHECK_ONLY = process.argv.includes("--check");

const book = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "book.json"), "utf8"));
const refs = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "references.json"), "utf8"));
const mpMap = fs.existsSync(path.join(CONTENT_DIR, "metapedia-map.json"))
  ? JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "metapedia-map.json"), "utf8"))
  : {};

/* Map custom vector figures to target pages */
const PAGE_FIGURES = {
  preface: {
    file: "fig-01-five-level-hierarchy.svg",
    num: "Figure 0.1",
    caption:
      "The five-level description hierarchy of electromagnetic metasurface engineering, escalating from Maxwell's equations and physical bounds through sheet GSTCs and periodic meta-atoms to finite-aperture arrays and measured system performance.",
  },
  ch02: {
    file: "fig-02-gstc-huygens-sheet.svg",
    num: "Figure 2.1",
    caption:
      "(a) Tangential electric and magnetic field discontinuities across a zero-thickness GSTC sheet at z = 0 under e^{+jωt}. (b) Balanced electric and magnetic dipole superposition satisfying the first Kerker condition (χ_ee = χ_mm) for reflectionless 2π transmission.",
  },
  ch03: {
    file: "fig-03-physical-bounds-map.svg",
    num: "Figure 3.1",
    caption:
      "(a) Maximum anomalous reflection efficiency of a strictly local passive metasurface vs. deflection angle compared with omega-bianisotropic / metagrating designs. (b) Rozanov causal minimum thickness d_min vs. wavelength bandwidth Δλ for non-magnetic absorbers at 90% and 99% thresholds.",
  },
  ch05: {
    file: "fig-04-floquet-diffraction-cone.svg",
    num: "Figure 5.1",
    caption:
      "2D reciprocal-lattice Floquet harmonics k_t,mn plotted against the free-space propagation circle (radius k₀) and a higher-index dielectric substrate circle (radius n_d k₀), illustrating trapped substrate-only diffraction orders and Rayleigh–Wood anomaly thresholds.",
  },
  ch09: {
    file: "fig-05-reflectarray-ris-geometry.svg",
    num: "Figure 9.1",
    caption:
      "(a) Offset-fed reflectarray geometry illustrating spherical feed path compensation |r_n − r_f| and collimated beam û₀ under e^{+jωt}. (b) Cascaded RIS wireless link geometry highlighting product-distance far-field path loss and B-bit quantization loss.",
  },
  ch15: {
    file: "fig-06-validation-ladder.svg",
    num: "Figure 15.1",
    caption:
      "The end-to-end seven-level metasurface validation ladder distinguishing Level 1 analytical bounds and Level 2 periodic unit-cell simulations from Level 6 calibrated prototype measurements and Level 7 operational system demonstrations.",
  },
  "appendix-c": {
    file: "fig-06-validation-ladder.svg",
    num: "Figure C.1",
    caption:
      "Visual summary of the Seven-Level Validation Ladder: always disclose the highest level actually completed.",
  },
};

/* Interactive Engineering Lab HTML Templates */
const LAB_TEMPLATES = {
  huygens: `
<section class="lab-widget" data-lab="huygens" aria-label="Interactive Lab: Huygens and GSTC Sheet Explorer">
  <div class="lab-header">
    <h3>Interactive Lab 2.1 · Huygens &amp; GSTC Sheet Explorer</h3>
    <span class="lab-badge"><em>e</em><sup>+<em>jωt</em></sup> · Normal Incidence</span>
  </div>
  <div class="lab-body">
    <div class="lab-controls">
      <div class="lab-field">
        <label for="huy-be"><span>Electric Susceptance <em>b</em><sub>e</sub> = Im(<em>y</em><sub>e</sub>)</span><output data-out="be-val">1.00</output></label>
        <input id="huy-be" type="range" min="-5" max="5" step="0.05" value="1.00" data-in="be" />
      </div>
      <div class="lab-field">
        <label for="huy-bm"><span>Magnetic Reactance <em>b</em><sub>m</sub> = Im(<em>z</em><sub>m</sub>)</span><output data-out="bm-val">1.00</output></label>
        <input id="huy-bm" type="range" min="-5" max="5" step="0.05" value="1.00" data-in="bm" />
      </div>
      <div class="lab-field">
        <label for="huy-loss"><span>Symmetric Loss <em>g</em> = Re(<em>y</em><sub>e</sub>) = Re(<em>z</em><sub>m</sub>)</span><output data-out="loss-val">0.00</output></label>
        <input id="huy-loss" type="range" min="0" max="1.5" step="0.02" value="0.00" data-in="loss" />
      </div>
    </div>
    <div class="lab-outputs">
      <div class="lab-metric-grid">
        <div class="lab-metric"><div class="lab-metric-label">Reflectance <em>R</em> = |<em>S</em><sub>11</sub>|²</div><div class="lab-metric-val" data-out="s11">0.0%</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Transmittance <em>T</em> = |<em>S</em><sub>21</sub>|²</div><div class="lab-metric-val" data-out="s21">100.0%</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Transmission Phase <em>φ</em><sub>t</sub></div><div class="lab-metric-val" data-out="phit">-90.0°</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Absorptance <em>A</em> = 1−<em>R</em>−<em>T</em></div><div class="lab-metric-val" data-out="abs">0.0%</div></div>
      </div>
      <div class="lab-status is-pass" data-out="status"></div>
    </div>
  </div>
</section>`,

  rozanov: `
<section class="lab-widget" data-lab="rozanov" aria-label="Interactive Lab: Rozanov Causal Absorber Bound Auditor">
  <div class="lab-header">
    <h3>Interactive Lab 3.1 · Rozanov Causal Absorber Bound Auditor</h3>
    <span class="lab-badge">Causal Limit · L01</span>
  </div>
  <div class="lab-body">
    <div class="lab-controls">
      <div class="lab-field">
        <label for="roz-fl"><span>Lower Band Edge <em>f</em><sub>L</sub></span><output data-out="fl-val">8.0 GHz</output></label>
        <input id="roz-fl" type="range" min="1" max="20" step="0.5" value="8" data-in="fl" />
      </div>
      <div class="lab-field">
        <label for="roz-fh"><span>Upper Band Edge <em>f</em><sub>H</sub></span><output data-out="fh-val">18.0 GHz</output></label>
        <input id="roz-fh" type="range" min="2" max="40" step="0.5" value="18" data-in="fh" />
      </div>
      <div class="lab-field">
        <label for="roz-ath"><span>Absorption Threshold <em>A</em><sub>th</sub></span><output data-out="ath-val">90%</output></label>
        <input id="roz-ath" type="range" min="80" max="99" step="1" value="90" data-in="ath" />
      </div>
      <div class="lab-field">
        <label for="roz-d"><span>Claimed Stack Thickness <em>d</em></span><output data-out="d-val">2.00 mm</output></label>
        <input id="roz-d" type="range" min="0.5" max="12" step="0.1" value="2.0" data-in="d" />
      </div>
      <div class="lab-field">
        <label for="roz-mu"><span>Static Permeability <em>μ</em><sub>s</sub></span><output data-out="mu-val">1.0</output></label>
        <input id="roz-mu" type="range" min="1" max="5" step="0.5" value="1" data-in="mu" />
      </div>
    </div>
    <div class="lab-outputs">
      <div class="lab-metric-grid">
        <div class="lab-metric"><div class="lab-metric-label">Rozanov Minimum <em>d</em><sub>min</sub></div><div class="lab-metric-val" data-out="dmin">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Rozanov FOM <em>η</em><sub>Roz</sub></div><div class="lab-metric-val" data-out="etaroz">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Electrical Thickness</div><div class="lab-metric-val" data-out="elec-d">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Fractional Bandwidth</div><div class="lab-metric-val" data-out="fbw">—</div></div>
      </div>
      <div class="lab-status is-pass" data-out="status"></div>
    </div>
  </div>
</section>`,

  floquet: `
<section class="lab-widget" data-lab="floquet" aria-label="Interactive Lab: Floquet Grating-Lobe and Generalized Snell Calculator">
  <div class="lab-header">
    <h3>Interactive Lab 5.1 · Floquet Grating-Lobe &amp; Generalized Snell Calculator</h3>
    <span class="lab-badge"><em>e</em><sup>+<em>jωt</em></sup> · L04 &amp; L05</span>
  </div>
  <div class="lab-body">
    <div class="lab-controls">
      <div class="lab-field">
        <label for="flq-f"><span>Operating Frequency <em>f</em></span><output data-out="f-val">28.0 GHz</output></label>
        <input id="flq-f" type="range" min="2" max="60" step="0.5" value="28" data-in="f" />
      </div>
      <div class="lab-field">
        <label for="flq-p"><span>Unit-Cell Period <em>p</em></span><output data-out="p-val">4.50 mm</output></label>
        <input id="flq-p" type="range" min="1" max="20" step="0.25" value="4.5" data-in="p" />
      </div>
      <div class="lab-field">
        <label for="flq-er"><span>Substrate Permittivity <em>ε</em><sub>r</sub></span><output data-out="er-val">3.0</output></label>
        <input id="flq-er" type="range" min="1" max="12" step="0.2" value="3.0" data-in="er" />
      </div>
      <div class="lab-field">
        <label for="flq-ti"><span>Incidence Angle <em>θ</em><sub>i</sub></span><output data-out="ti-val">0°</output></label>
        <input id="flq-ti" type="range" min="0" max="65" step="1" value="0" data-in="ti" />
      </div>
      <div class="lab-field">
        <label for="flq-tr"><span>Target Anomalous Angle <em>θ</em><sub>r</sub></span><output data-out="tr-val">45°</output></label>
        <input id="flq-tr" type="range" min="-80" max="80" step="1" value="45" data-in="tr" />
      </div>
    </div>
    <div class="lab-outputs">
      <div class="lab-metric-grid">
        <div class="lab-metric"><div class="lab-metric-label">Air Electrical Size</div><div class="lab-metric-val" data-out="p-air">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Substrate Electrical Size</div><div class="lab-metric-val" data-out="p-sub">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Required dΦ/dx (<em>e</em><sup>+<em>jωt</em></sup>)</div><div class="lab-metric-val" data-out="grad">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Local Passive Limit <em>η</em><sub>max</sub></div><div class="lab-metric-val" data-out="eta-local">—</div></div>
      </div>
      <div class="lab-status is-pass" data-out="status"></div>
    </div>
  </div>
</section>`,

  polarization: `
<section class="lab-widget" data-lab="polarization" aria-label="Interactive Lab: Polarization Conversion PCR vs Absolute Efficiency and Axial Ratio Auditor">
  <div class="lab-header">
    <h3>Interactive Lab 7.1 · PCR vs. Absolute Efficiency &amp; Axial Ratio Auditor</h3>
    <span class="lab-badge">Polarization Discipline</span>
  </div>
  <div class="lab-body">
    <div class="lab-controls">
      <div class="lab-field">
        <label for="pol-rxx"><span>Co-Polar Reflection |<em>r</em><sub>xx</sub>|</span><output data-out="rxx-val">0.05</output></label>
        <input id="pol-rxx" type="range" min="0" max="1" step="0.01" value="0.05" data-in="rxx" />
      </div>
      <div class="lab-field">
        <label for="pol-ryx"><span>Cross-Polar Reflection |<em>r</em><sub>yx</sub>|</span><output data-out="ryx-val">0.65</output></label>
        <input id="pol-ryx" type="range" min="0" max="1" step="0.01" value="0.65" data-in="ryx" />
      </div>
      <div class="lab-field">
        <label for="pol-dphi"><span>Waveplate Phase Retardation Δ<em>φ</em></span><output data-out="dphi-val">90°</output></label>
        <input id="pol-dphi" type="range" min="0" max="180" step="1" value="90" data-in="dphi" />
      </div>
    </div>
    <div class="lab-outputs">
      <div class="lab-metric-grid">
        <div class="lab-metric"><div class="lab-metric-label">Relative PCR</div><div class="lab-metric-val" data-out="pcr">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Absolute Conversion |<em>r</em><sub>yx</sub>|²</div><div class="lab-metric-val" data-out="eta-conv">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Dissipated Loss <em>A</em></div><div class="lab-metric-val" data-out="loss">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Waveplate AR &amp; PB <em>η</em></div><div class="lab-metric-val" data-out="ar-pb">—</div></div>
      </div>
      <div class="lab-status is-warn" data-out="status"></div>
    </div>
  </div>
</section>`,

  ris: `
<section class="lab-widget" data-lab="ris" aria-label="Interactive Lab: B-Bit RIS Quantization and Cascaded Far-Field Link Budget Calculator">
  <div class="lab-header">
    <h3>Interactive Lab 10.1 · <em>B</em>-Bit RIS Quantization &amp; Far-Field Link Budget</h3>
    <span class="lab-badge"><em>P</em><sub>t</sub>=20 dBm · <em>G</em><sub>t</sub>=15 dBi · <em>G</em><sub>r</sub>=10 dBi</span>
  </div>
  <div class="lab-body">
    <div class="lab-controls">
      <div class="lab-field">
        <label for="ris-f"><span>Carrier Frequency <em>f</em></span><output data-out="f-val">28.0 GHz</output></label>
        <input id="ris-f" type="range" min="3.5" max="60" step="0.5" value="28" data-in="f" />
      </div>
      <div class="lab-field">
        <label for="ris-side"><span>Array Size (<em>M</em>×<em>M</em>, <em>λ</em><sub>0</sub>/2 pitch)</span><output data-out="side-val">32×32</output></label>
        <input id="ris-side" type="range" min="8" max="64" step="4" value="32" data-in="side" />
      </div>
      <div class="lab-field">
        <label for="ris-bits"><span>Phase Quantization Resolution <em>B</em></span><output data-out="bits-val">2-bit</output></label>
        <input id="ris-bits" type="range" min="1" max="4" step="1" value="2" data-in="bits" />
      </div>
      <div class="lab-field">
        <label for="ris-dt"><span>TX → RIS Distance <em>d</em><sub>t</sub></span><output data-out="dt-val">12 m</output></label>
        <input id="ris-dt" type="range" min="2" max="60" step="1" value="12" data-in="dt" />
      </div>
      <div class="lab-field">
        <label for="ris-dr"><span>RIS → RX Distance <em>d</em><sub>r</sub></span><output data-out="dr-val">38 m</output></label>
        <input id="ris-dr" type="range" min="2" max="60" step="1" value="38" data-in="dr" />
      </div>
      <div class="lab-field">
        <label for="ris-il"><span>Unit-Cell Reflection Loss</span><output data-out="il-val">1.2 dB</output></label>
        <input id="ris-il" type="range" min="0" max="5" step="0.2" value="1.2" data-in="il" />
      </div>
    </div>
    <div class="lab-outputs">
      <div class="lab-metric-grid">
        <div class="lab-metric"><div class="lab-metric-label">Quantization Loss <em>L</em><sub>q</sub>(<em>B</em>)</div><div class="lab-metric-val" data-out="lq">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Fraunhofer 2<em>D</em>²/<em>λ</em><sub>0</sub></div><div class="lab-metric-val" data-out="rff">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Received Power <em>P</em><sub>r</sub></div><div class="lab-metric-val" data-out="pr">—</div></div>
        <div class="lab-metric"><div class="lab-metric-label">Est. PIN Bias Power</div><div class="lab-metric-val" data-out="pdc">—</div></div>
      </div>
      <div class="lab-status is-pass" data-out="status"></div>
    </div>
  </div>
</section>`,
};

const CHAPTER_LABS = {
  ch02: "huygens",
  ch03: "rozanov",
  ch05: "floquet",
  ch07: "polarization",
  ch10: "ris",
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/\$[^$]*\$/g, (m) => m.replace(/[^a-z0-9]+/gi, ""))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseFrontmatter(raw, relPath) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`Missing YAML frontmatter in ${relPath}`);
  const meta = {};
  const lines = m[1].split(/\r?\n/);
  let currentListKey = null;
  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      meta[currentListKey].push(stripQuotes(listItem[1]));
      continue;
    }
    currentListKey = null;
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const val = line.slice(colon + 1).trim();
    if (!val) {
      meta[key] = [];
      currentListKey = key;
    } else if (val.startsWith("[") && val.endsWith("]")) {
      meta[key] = val
        .slice(1, -1)
        .split(",")
        .map((x) => stripQuotes(x.trim()))
        .filter(Boolean);
    } else {
      meta[key] = stripQuotes(val);
    }
  }
  return { meta, body: m[2].trim() };
}

function stripQuotes(s) {
  const t = s.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1);
  }
  return t;
}

function renderInline(text, ctx) {
  const tokens = [];
  const stash = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\u0000T${idx}\u0000`;
  };

  // 1. Protect inline code
  let s = text.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));

  // 2. Protect inline math $...$
  s = s.replace(/\$([^\n$]+?)\$/g, (_, expr) => stash(`$${escapeHtml(expr)}$`));

  // 3. Protect citations [@key; @key2]
  s = s.replace(/\[((?:@[a-zA-Z0-9_-]+(?:\s*[;,]\s*)?)+)\]/g, (_, group) => {
    const keys = [...group.matchAll(/@([a-zA-Z0-9_-]+)/g)].map((m) => m[1]);
    const parts = [];
    for (const key of keys) {
      if (!refs[key]) {
        ctx.errors.push(`Unknown reference [@${key}] in ${ctx.relPath}`);
        parts.push(`?${escapeHtml(key)}`);
        continue;
      }
      if (!ctx.citeNums.has(key)) {
        ctx.citeOrder.push(key);
        ctx.citeNums.set(key, ctx.citeOrder.length);
      }
      const num = ctx.citeNums.get(key);
      parts.push(`<a href="#ref-${num}" title="${escapeHtml(refs[key].citation)}">${num}</a>`);
    }
    return stash(`<sup class="cite-ref">[${parts.join(", ")}]</sup>`);
  });

  // 4. Protect Markdown links [label](url)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const isExt = /^https?:\/\//i.test(url);
    const resolved = isExt || url.startsWith("#") ? url : `${ctx.depthPrefix}${url.replace(/^\.\//, "")}`;
    const attrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
    return stash(`<a href="${escapeHtml(resolved)}"${attrs}>${renderInline(label, ctx)}</a>`);
  });

  // 5. Escape raw HTML
  s = escapeHtml(s);

  // 6. Bold & italic
  s = s.replace(/\*\*((?:(?!\*\*).)+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  // 7. Restore stashed tokens
  return s.replace(/\u0000T(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
}

function classifyCallout(firstLine) {
  if (/(Warning|Caution|Pitfall|Trap|Violation|Limitation)/i.test(firstLine)) return "callout callout-warn";
  if (/(Mandatory|Never|Critical Distinction|Critical Warning)/i.test(firstLine)) return "callout callout-danger";
  if (/(Guiding Thesis|Core Principle|Insight|Reality Check|Discipline|Sign-Convention)/i.test(firstLine)) return "callout callout-emerald";
  return "callout";
}

function renderMarkdown(md, ctx) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const toc = [];
  let i = 0;
  let inWorkedExample = false;
  let chkCounter = 0;
  let tableCounter = 0;
  let skippedFirstH1 = false;

  const closeWorkedExample = () => {
    if (inWorkedExample) {
      out.push("</div>");
      inWorkedExample = false;
    }
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Skip top-level H1 because page header renders it cleanly
    if (!skippedFirstH1 && /^#\s+/.test(trimmed)) {
      skippedFirstH1 = true;
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : "";
      out.push(`<pre><code${cls}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    // Display math block $$...$$
    if (trimmed.startsWith("$$")) {
      const mathLines = [];
      if (trimmed.length > 2 && trimmed.endsWith("$$")) {
        mathLines.push(trimmed);
        i++;
      } else {
        mathLines.push(line);
        i++;
        while (i < lines.length) {
          mathLines.push(lines[i]);
          if (lines[i].trim().endsWith("$$")) {
            i++;
            break;
          }
          i++;
        }
      }
      out.push(`<div class="math-block">${escapeHtml(mathLines.join("\n"))}</div>`);
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      closeWorkedExample();
      out.push("<hr />");
      i++;
      continue;
    }

    // Headings
    const hMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const content = hMatch[2].trim();
      const plain = content.replace(/[*`[\]]/g, "");
      const id = slugify(plain) || `sec-${toc.length + 1}`;

      if (level === 2) {
        closeWorkedExample();
        // Inject chapter figure right before Worked Examples (or before End-of-Chapter)
        if (
          ctx.figure &&
          !ctx.figureInjected &&
          (/Worked Examples|The Organizing Chain|Seven-Level/i.test(content) || /^2\.5|^3\.4|^5\.3|^9\.2|^15\.4/.test(content))
        ) {
          out.push(renderFigureHtml(ctx.figure, ctx.depthPrefix));
          ctx.figureInjected = true;
        }
        // Inject interactive lab right before Worked Examples
        if (ctx.labKey && !ctx.labInjected && /Worked Examples/i.test(content)) {
          out.push(LAB_TEMPLATES[ctx.labKey]);
          ctx.labInjected = true;
        }
      }

      if (level === 3 && /^Worked Example/i.test(content)) {
        closeWorkedExample();
        out.push(`<div class="worked-example">`);
        inWorkedExample = true;
      } else if (level <= 2) {
        closeWorkedExample();
      }

      if (level === 2 || level === 3) {
        const tocText = content
          .replace(/\[((?:@[a-zA-Z0-9_-]+(?:\s*[;,]\s*)?)+)\]/g, "")
          .replace(/\*\*((?:(?!\*\*).)+)\*\*/g, "$1")
          .replace(/`([^`]+)`/g, "$1")
          .trim();
        toc.push({ level, id, text: tocText });
      }

      out.push(`<h${level} id="${id}">${renderInline(content, ctx)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote / Callout
    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      const cls = classifyCallout(qLines[0] || "");
      const paragraphs = qLines
        .join("\n")
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((p) => `<p>${renderInline(p.replace(/\n/g, " "), ctx)}</p>`)
        .join("");
      out.push(`<div class="${cls}">${paragraphs}</div>`);
      continue;
    }

    // GFM Pipe Table
    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|[\s|:-]+$/.test(lines[i + 1].trim())
    ) {
      const parseRow = (row) => {
        const inner = row.trim().replace(/^\|/, "").replace(/\|$/, "");
        return inner.split("|").map((c) => c.trim());
      };
      const headers = parseRow(line);
      const aligns = parseRow(lines[i + 1]).map((sep) => {
        if (sep.startsWith(":") && sep.endsWith(":")) return "center";
        if (sep.endsWith(":")) return "right";
        return "left";
      });
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().includes("|") && !lines[i].trim().startsWith("#")) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      tableCounter++;
      const thead = headers
        .map((h, idx) => `<th scope="col" style="text-align:${aligns[idx] || "left"}">${renderInline(h, ctx)}</th>`)
        .join("");
      const tbody = rows
        .map(
          (r) =>
            `<tr>${r
              .map((c, idx) => `<td style="text-align:${aligns[idx] || "left"}">${renderInline(c, ctx)}</td>`)
              .join("")}</tr>`
        )
        .join("");
      out.push(
        `<div tabindex="0" role="region" aria-label="Data table ${tableCounter}" class="table-wrapper"><table><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`
      );
      continue;
    }

    // Unordered or Checklist List
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      let isChecklist = false;
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const content = lines[i].trim().replace(/^[-*]\s+/, "");
        const chk = content.match(/^\[([ xX])\]\s+(.*)$/);
        if (chk) {
          isChecklist = true;
          chkCounter++;
          const id = `chk-${ctx.pageId}-${chkCounter}`;
          items.push(
            `<li class="checklist-item"><input type="checkbox" id="${id}" /><label for="${id}">${renderInline(chk[2], ctx)}</label></li>`
          );
        } else {
          items.push(`<li>${renderInline(content, ctx)}</li>`);
        }
        i++;
      }
      out.push(`<ul${isChecklist ? ' class="checklist-list"' : ""}>${items.join("")}</ul>`);
      continue;
    }

    // Ordered List
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        let itemText = lines[i].trim().replace(/^\d+\.\s+/, "");
        i++;
        // Absorb indented continuation lines (e.g. display math or nested lines)
        const extra = [];
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i])) {
          extra.push(lines[i].trim());
          i++;
        }
        if (extra.length) {
          const joinedExtra = extra.join(" ");
          if (joinedExtra.includes("$$")) {
            itemText += " " + joinedExtra;
          } else {
            itemText += " " + joinedExtra;
          }
        }
        items.push(`<li>${renderInline(itemText, ctx)}</li>`);
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s+|```|\$\$|>|[-*]\s+|\d+\.\s+|(-{3,}|\*{3,}|_{3,})$)/.test(lines[i].trim())
    ) {
      if (
        lines[i].trim().includes("|") &&
        i + 1 < lines.length &&
        /^\|?[\s:-]+\|[\s|:-]+$/.test(lines[i + 1].trim())
      ) {
        break;
      }
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length) {
      out.push(`<p>${renderInline(paraLines.join(" "), ctx)}</p>`);
    }
  }

  closeWorkedExample();

  // Fallback inject figure/lab if section heading wasn't matched earlier
  if (ctx.figure && !ctx.figureInjected) {
    out.splice(Math.min(4, out.length), 0, renderFigureHtml(ctx.figure, ctx.depthPrefix));
    ctx.figureInjected = true;
  }
  if (ctx.labKey && !ctx.labInjected) {
    out.push(LAB_TEMPLATES[ctx.labKey]);
    ctx.labInjected = true;
  }

  return { html: out.join("\n"), toc };
}

function formatUiText(str) {
  return escapeHtml(str).replace(/e\^\{\+j(?:ω|\\omega)\s*t\}/g, "<em>e</em><sup>+<em>jωt</em></sup>");
}

function truncateWords(str, maxLen = 32) {
  const clean = String(str || "").split("(")[0].trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 12 ? cut.slice(0, lastSpace) : cut).replace(/[,:&–-]+$/, "").trim() + "…";
}

function renderFigureHtml(fig) {
  const svgPath = path.join(FIGURES_DIR, fig.file);
  const svgMarkup = fs.existsSync(svgPath) ? fs.readFileSync(svgPath, "utf8").trim() : "";
  return `<figure class="book-figure">
  ${svgMarkup}
  <figcaption><strong>${escapeHtml(fig.num)}.</strong> ${formatUiText(fig.caption)}</figcaption>
</figure>`;
}

function stripMarkdownForSearch(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/\[((?:@[a-zA-Z0-9_-]+(?:\s*[;,]\s*)?)+)\]/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* Build unified linear sequence of all pages for Prev/Next navigation */
const allPages = [];

for (const fm of book.frontmatter) {
  const raw = fs.readFileSync(path.join(ROOT, fm.file), "utf8");
  const { meta, body } = parseFrontmatter(raw, fm.file);
  allPages.push({
    kind: "frontmatter",
    id: fm.id,
    sectionLabel: "Front Matter",
    title: meta.title || fm.title,
    subtitle: meta.subtitle || "",
    urlPath: "preface/",
    relPath: fm.file,
    meta,
    body,
  });
}

for (const part of book.parts) {
  for (const ch of part.chapters) {
    const raw = fs.readFileSync(path.join(ROOT, ch.file), "utf8");
    const { meta, body } = parseFrontmatter(raw, ch.file);
    allPages.push({
      kind: "chapter",
      id: ch.id,
      number: ch.number,
      partNumber: part.number,
      partTitle: part.title,
      sectionLabel: `Part ${part.number} · Chapter ${ch.number}`,
      title: meta.title || ch.title,
      subtitle: meta.subtitle || "",
      readingTime: meta.reading_time || "35 min",
      metapediaLinks: Array.isArray(meta.metapedia_links) ? meta.metapedia_links : [],
      urlPath: `chapters/${ch.slug}/`,
      relPath: ch.file,
      meta,
      body,
    });
  }
}

for (const bm of book.backmatter) {
  const raw = fs.readFileSync(path.join(ROOT, bm.file), "utf8");
  const { meta, body } = parseFrontmatter(raw, bm.file);
  allPages.push({
    kind: "backmatter",
    id: bm.id,
    label: bm.label,
    sectionLabel: bm.label,
    title: meta.title || bm.title,
    subtitle: meta.subtitle || "",
    urlPath: `backmatter/${bm.id}/`,
    relPath: bm.file,
    meta,
    body,
  });
}

function renderSidebarHtml(currentId, depthPrefix) {
  const partsHtml = book.parts
    .map((part) => {
      const items = part.chapters
        .map((ch) => {
          const cur = ch.id === currentId ? ' class="is-current"' : "";
          return `<li><a href="${depthPrefix}chapters/${ch.slug}/"${cur} data-chapter-id="${ch.id}"><span class="sidebar-ch-num">${String(
            ch.number
          ).padStart(2, "0")}</span><span>${escapeHtml(ch.title)}</span><span class="sidebar-check" aria-hidden="true">✓</span></a></li>`;
        })
        .join("");
      return `<div class="sidebar-group"><div class="sidebar-group-title">Part ${escapeHtml(part.number)} · ${escapeHtml(
        part.title.split("&")[0].trim()
      )}</div><ul class="sidebar-list">${items}</ul></div>`;
    })
    .join("");

  const bmItems = book.backmatter
    .map((bm) => {
      const cur = bm.id === currentId ? ' class="is-current"' : "";
      return `<li><a href="${depthPrefix}backmatter/${bm.id}/"${cur}><span>${escapeHtml(bm.label)}: ${escapeHtml(
        bm.title.replace(/^Master\s+|^End-to-End\s+/, "")
      )}</span></a></li>`;
    })
    .join("");

  return `
<aside id="book-sidebar" class="book-sidebar" aria-label="Textbook Chapters">
  <div class="sidebar-group">
    <div class="sidebar-group-title">Front Matter</div>
    <ul class="sidebar-list">
      <li><a href="${depthPrefix}"${currentId === "home" ? ' class="is-current"' : ""}><span>Book Cover &amp; Contents</span></a></li>
      <li><a href="${depthPrefix}preface/"${currentId === "preface" ? ' class="is-current"' : ""}><span>Preface &amp; Conventions</span></a></li>
      <li><a href="${depthPrefix}labs/"${currentId === "labs" ? ' class="is-current"' : ""}><span>Interactive EM Labs (5)</span></a></li>
    </ul>
  </div>
  ${partsHtml}
  <div class="sidebar-group">
    <div class="sidebar-group-title">Appendices &amp; Back Matter</div>
    <ul class="sidebar-list">${bmItems}</ul>
  </div>
</aside>`;
}

function renderShell({ title, description, canonicalUrl, depthPrefix, activeNav, hasSidebar, hasLabs, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en" data-root="${depthPrefix}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <script>
    try {
      const s = localStorage.getItem("color-scheme");
      if (s === "light" || s === "dark") {
        document.querySelector('meta[name="color-scheme"]').content = s;
      }
    } catch {}
  </script>
  <title>${escapeHtml(title)} — Electromagnetic Metasurfaces Textbook</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23162647'/%3E%3Ctext x='16' y='23' text-anchor='middle' font-family='Georgia,serif' font-size='20' font-weight='700' fill='%23FAF9F6'%3EM%3C/text%3E%3C/svg%3E" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/katex.min.css" crossorigin="anonymous" />
  <link rel="stylesheet" href="${depthPrefix}assets/book.css" />
</head>
<body>
  <div id="reading-progress" class="reading-progress" aria-hidden="true"></div>

  <header class="site-header">
    <div class="header-inner">
      <div class="header-left">
        ${
          hasSidebar
            ? `<button type="button" id="sidebar-toggle-btn" class="icon-btn sidebar-toggle-btn" aria-expanded="false" aria-controls="book-sidebar">☰ Chapters</button>`
            : ""
        }
        <a href="${depthPrefix}" class="brand">
          <span class="brand-mark" aria-hidden="true">M</span>
          <span class="brand-text">
            <span class="brand-name">Electromagnetic Metasurfaces</span>
            <span class="brand-sub">Open Textbook · Dr. Aamir Rashid (UET Taxila)</span>
          </span>
        </a>
      </div>

      <nav class="header-nav" aria-label="Primary">
        <a href="${depthPrefix}"${activeNav === "home" ? ' class="is-active"' : ""}>Contents</a>
        <a href="${depthPrefix}labs/"${activeNav === "labs" ? ' class="is-active"' : ""}>Interactive Labs</a>
        <a href="${depthPrefix}backmatter/appendix-a/"${activeNav === "appendix-a" ? ' class="is-active"' : ""}>Checklists</a>
        <a href="${depthPrefix}backmatter/glossary/"${activeNav === "glossary" ? ' class="is-active"' : ""}>Glossary</a>
        <a href="${METAPEDIA_URL}" target="_blank" rel="noopener noreferrer">MetaPedia ↗</a>
        <a href="${METALAB_URL}" target="_blank" rel="noopener noreferrer">MetaLab ↗</a>
      </nav>

      <div class="header-actions">
        <button type="button" class="icon-btn search-trigger" data-open-search aria-label="Search textbook">
          <span>Search</span>
          <kbd>/</kbd>
        </button>
        <button type="button" id="theme-toggle-btn" class="icon-btn theme-toggle" aria-label="Toggle color theme">
          <span class="icon-moon" aria-hidden="true">☾</span>
          <span class="icon-sun" aria-hidden="true">☀</span>
          <span class="sr-only">Toggle light or dark color scheme</span>
        </button>
      </div>
    </div>
  </header>

  <dialog id="search-dialog" class="search-dialog" closedby="any" aria-labelledby="search-dialog-title">
    <h1 id="search-dialog-title" class="sr-only">Search Electromagnetic Metasurfaces Textbook</h1>
    <div class="search-dialog-header">
      <span aria-hidden="true">⌕</span>
      <input id="search-dialog-input" type="search" placeholder="Search 16 chapters, equations, physical bounds, glossary…" autofocus autocomplete="off" />
      <form method="dialog"><button type="submit" class="search-close-btn">Esc</button></form>
    </div>
    <div id="search-results" class="search-results" role="region" aria-live="polite" aria-label="Search results"></div>
    <div class="search-dialog-footer">
      <span>↑↓ navigate · Enter open · Esc close</span>
      <span><em>e</em><sup>+<em>jωt</em></sup> · 16 Chapters · 6 Appendices</span>
    </div>
  </dialog>

  ${bodyHtml}

  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <strong>Electromagnetic Metasurfaces: Theory, Design, and Performance Engineering</strong> · Curated by
        <a href="${HOMEPAGE_URL}" target="_blank" rel="noopener noreferrer">Dr. Aamir Rashid</a> (UET Taxila) · Convention: <em>e</em><sup>+<em>jωt</em></sup>
      </div>
      <div class="footer-links">
        <a href="${REPO_URL}" target="_blank" rel="noopener noreferrer">GitHub Source ↗</a>
        <a href="${METAPEDIA_URL}" target="_blank" rel="noopener noreferrer">MetaPedia ↗</a>
        <a href="${METALAB_URL}" target="_blank" rel="noopener noreferrer">MetaLab ↗</a>
        <a href="${HOMEPAGE_URL}" target="_blank" rel="noopener noreferrer">Faculty Homepage ↗</a>
      </div>
    </div>
  </footer>

  <script defer src="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/katex.min.js" crossorigin="anonymous"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/contrib/auto-render.min.js" crossorigin="anonymous"></script>
  <script>
    document.addEventListener("DOMContentLoaded", () => {
      if (typeof renderMathInElement === "function") {
        renderMathInElement(document.body, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      }
    });
  </script>
  <script defer src="${depthPrefix}assets/search-index.js"></script>
  <script defer src="${depthPrefix}assets/book.js"></script>
  ${hasLabs ? `<script defer src="${depthPrefix}assets/labs.js"></script>` : ""}
</body>
</html>`;
}

function writeFileEnsure(absPath, content) {
  fs.mkdirSync(path.dirname(absPath), { recursive: true });
  fs.writeFileSync(absPath, content, "utf8");
}

function copyDirRecursive(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

/* ==========================================================================
   Render & Emit All Pages
   ========================================================================== */

const errors = [];
const searchIndex = [];
const sitemapUrls = [`${SITE_URL}/`, `${SITE_URL}/labs/`];

if (!CHECK_ONLY) {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });
  copyDirRecursive(ASSETS_DIR, path.join(DIST_DIR, "assets"));
  copyDirRecursive(FIGURES_DIR, path.join(DIST_DIR, "figures"));
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "", "utf8");
}

for (let idx = 0; idx < allPages.length; idx++) {
  const p = allPages[idx];
  const depth = p.urlPath.split("/").filter(Boolean).length;
  const depthPrefix = "../".repeat(depth);
  const ctx = {
    pageId: p.id,
    relPath: p.relPath,
    depthPrefix,
    citeOrder: [],
    citeNums: new Map(),
    errors,
    figure: PAGE_FIGURES[p.id] || null,
    figureInjected: false,
    labKey: CHAPTER_LABS[p.id] || null,
    labInjected: false,
  };

  const { html, toc } = renderMarkdown(p.body, ctx);

  // Add Search entry
  searchIndex.push({
    id: p.id,
    section: p.sectionLabel,
    title: p.title,
    subtitle: p.subtitle,
    url: p.urlPath,
    headings: toc.map((t) => t.text),
    text: stripMarkdownForSearch(p.body).slice(0, 6000),
  });
  sitemapUrls.push(`${SITE_URL}/${p.urlPath}`);

  if (CHECK_ONLY) continue;

  // Checklist interactive toolbar on Appendix A
  const checklistToolbar =
    p.id === "appendix-a"
      ? `<div class="checklist-toolbar">
          <div><strong>Audit Progress:</strong> <span id="checklist-progress-text">0 verified</span></div>
          <div style="display:flex;gap:0.5rem;">
            <button type="button" id="checklist-export-btn" class="btn btn-primary" style="padding:0.4rem 0.85rem;font-size:0.82rem;">Export Report (.md)</button>
            <button type="button" id="checklist-reset-btn" class="btn btn-outline" style="padding:0.4rem 0.85rem;font-size:0.82rem;">Reset All</button>
          </div>
        </div>`
      : "";

  // Live filter bar on Glossary & Bibliography
  const filterBar =
    p.id === "glossary" || p.id === "bibliography"
      ? `<div class="filter-bar">
          <input id="list-filter-input" type="search" placeholder="Filter ${p.id === "glossary" ? "glossary terms" : "authors, titles, years, or DOIs"}…" aria-label="Filter entries" />
          <span id="list-filter-count" class="filter-count"></span>
        </div>`
      : "";

  // MetaPedia Cross-Link Chips
  const mpChipsHtml =
    p.metapediaLinks && p.metapediaLinks.length
      ? `<section class="metapedia-bar" aria-label="Companion MetaPedia Entries">
          <div class="metapedia-bar-title">Companion MetaPedia Concepts &amp; Physical Limits</div>
          <div class="chip-row">
            ${p.metapediaLinks
              .map((code) => {
                const entry = mpMap[code];
                const isLim = code.startsWith("L");
                const href = entry ? entry.url : METAPEDIA_URL;
                const title = entry ? `${code}: ${entry.title}` : code;
                const shortLabel = entry ? truncateWords(entry.title, 34) : "";
                return `<a class="mp-chip${isLim ? " is-limit" : ""}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(title)}">${escapeHtml(code)}${shortLabel ? ` · ${escapeHtml(shortLabel)}` : ""} ↗</a>`;
              })
              .join("")}
          </div>
        </section>`
      : "";

  // Per-chapter references block
  const refsHtml = ctx.citeOrder.length
    ? `<section class="chapter-refs" id="references">
        <h2>References</h2>
        <ol>
          ${ctx.citeOrder
            .map((key, idxRef) => {
              const r = refs[key];
              const doiLink = r.url ? ` · <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">DOI: ${escapeHtml(r.doi)} ↗</a>` : "";
              return `<li id="ref-${idxRef + 1}">${escapeHtml(r.citation)}${doiLink}</li>`;
            })
            .join("")}
        </ol>
      </section>`
    : "";

  // Prev / Next Pager
  const prev = idx > 0 ? allPages[idx - 1] : null;
  const next = idx < allPages.length - 1 ? allPages[idx + 1] : null;
  const pagerHtml = `<nav class="chapter-pager" aria-label="Chapter navigation">
    ${
      prev
        ? `<a class="pager-card" href="${depthPrefix}${prev.urlPath}"><span class="pager-dir">← Previous</span><span class="pager-title">${escapeHtml(prev.title)}</span></a>`
        : `<div></div>`
    }
    ${
      next
        ? `<a class="pager-card is-next" href="${depthPrefix}${next.urlPath}"><span class="pager-dir">Next →</span><span class="pager-title">${escapeHtml(next.title)}</span></a>`
        : `<div></div>`
    }
  </nav>`;

  // Right TOC
  const tocHtml = toc.length
    ? `<aside class="page-toc" aria-label="On this page">
        <div class="page-toc-title">On This Page</div>
        <ul>
          ${toc
            .map(
              (item) =>
                `<li class="toc-h${item.level}"><a href="#${item.id}">${escapeHtml(item.text)}</a></li>`
            )
            .join("")}
          ${ctx.citeOrder.length ? `<li class="toc-h2"><a href="#references">References (${ctx.citeOrder.length})</a></li>` : ""}
        </ul>
      </aside>`
    : `<aside class="page-toc" aria-hidden="true"></aside>`;

  const metaBarHtml =
    p.kind === "chapter"
      ? `<div class="chapter-meta-bar">
          <div>
            <span>Reading time: <strong>${escapeHtml(p.readingTime)}</strong></span>
            <span> · Convention: <strong><em>e</em><sup>+<em>jωt</em></sup></strong></span>
            <span> · <button type="button" onclick="window.print()" style="background:none;border:none;color:var(--accent);cursor:pointer;font:inherit;padding:0;">Print / PDF</button></span>
          </div>
          <button type="button" id="mark-read-btn" class="mark-read-btn" data-mark-chapter="${p.id}" aria-pressed="false">○ Mark Chapter Completed</button>
        </div>`
      : `<div class="chapter-meta-bar">
          <span>${escapeHtml(p.sectionLabel)} · Convention: <strong><em>e</em><sup>+<em>jωt</em></sup></strong></span>
          <button type="button" onclick="window.print()" class="mark-read-btn">Print / Save PDF</button>
        </div>`;

  const bodyHtml = `<div class="reader-layout">
    ${renderSidebarHtml(p.id, depthPrefix)}
    <main class="reader-main">
      <div class="chapter-kicker">
        <span>${escapeHtml(p.sectionLabel)}</span>
        ${p.partTitle ? `<span class="sep">·</span><span>${escapeHtml(p.partTitle)}</span>` : ""}
      </div>
      <h1>${escapeHtml(p.title)}</h1>
      ${p.subtitle ? `<p class="chapter-lead">${formatUiText(p.subtitle)}</p>` : ""}
      ${metaBarHtml}
      ${checklistToolbar}
      ${filterBar}
      <article class="prose">
        ${html}
      </article>
      ${mpChipsHtml}
      ${refsHtml}
      ${pagerHtml}
    </main>
    ${tocHtml}
  </div>`;

  const pageHtml = renderShell({
    title: p.title,
    description: p.subtitle || p.title,
    canonicalUrl: `${SITE_URL}/${p.urlPath}`,
    depthPrefix,
    activeNav: p.id,
    hasSidebar: true,
    hasLabs: Boolean(ctx.labKey),
    bodyHtml,
  });

  writeFileEnsure(path.join(DIST_DIR, p.urlPath, "index.html"), pageHtml);
}

/* ==========================================================================
   Build Interactive Labs Hub (dist/labs/index.html)
   ========================================================================== */
if (!CHECK_ONLY) {
  const labsBodyHtml = `<div class="reader-layout">
    ${renderSidebarHtml("labs", "../")}
    <main class="reader-main">
      <div class="chapter-kicker"><span>Interactive Computational Labs</span><span class="sep">·</span><span>Zero-Backend Client Physics Engines</span></div>
      <h1>Interactive Metasurface Engineering Labs</h1>
      <p class="chapter-lead">Explore key governing equations and fundamental physical bounds from Chapters 2, 3, 5, 7, and 10 interactively in real time—strictly adhering to the <em>e</em><sup>+<em>jωt</em></sup> convention.</p>
      <div class="prose">
        ${LAB_TEMPLATES.huygens}
        ${LAB_TEMPLATES.rozanov}
        ${LAB_TEMPLATES.floquet}
        ${LAB_TEMPLATES.polarization}
        ${LAB_TEMPLATES.ris}
      </div>
    </main>
    <aside class="page-toc" aria-label="Labs list">
      <div class="page-toc-title">Five Live Labs</div>
      <ul>
        <li class="toc-h2"><a href="../chapters/sheet-models-and-gstcs/">Ch. 2 · Huygens &amp; GSTC</a></li>
        <li class="toc-h2"><a href="../chapters/fundamental-physical-limits/">Ch. 3 · Rozanov Auditor</a></li>
        <li class="toc-h2"><a href="../chapters/periodic-structures-and-floquet-analysis/">Ch. 5 · Floquet &amp; Snell</a></li>
        <li class="toc-h2"><a href="../chapters/filtering-absorbing-and-polarization-surfaces/">Ch. 7 · PCR &amp; Axial Ratio</a></li>
        <li class="toc-h2"><a href="../chapters/reconfigurable-programmable-and-spacetime-surfaces/">Ch. 10 · B-Bit RIS Link</a></li>
      </ul>
    </aside>
  </div>`;

  writeFileEnsure(
    path.join(DIST_DIR, "labs", "index.html"),
    renderShell({
      title: "Interactive Engineering Labs",
      description: "Five interactive browser-based electromagnetic metasurface calculators: Huygens/GSTC, Rozanov bound, Floquet grating lobes, PCR/Axial Ratio, and B-bit RIS link budget.",
      canonicalUrl: `${SITE_URL}/labs/`,
      depthPrefix: "../",
      activeNav: "labs",
      hasSidebar: true,
      hasLabs: true,
      bodyHtml: labsBodyHtml,
    })
  );

  /* ==========================================================================
     Build Editorial Textbook Portal Homepage (dist/index.html)
     ========================================================================== */
  const partsCardsHtml = book.parts
    .map((part) => {
      const cards = part.chapters
        .map((ch) => {
          const full = allPages.find((p) => p.id === ch.id);
          const hasLab = Boolean(CHAPTER_LABS[ch.id]);
          const hasFig = Boolean(PAGE_FIGURES[ch.id]);
          const extras = [hasFig ? "SVG Figure" : null, hasLab ? "Interactive Lab" : null].filter(Boolean).join(" · ");
          return `<a class="chapter-card" href="chapters/${ch.slug}/" data-chapter-id="${ch.id}">
            <div class="chapter-card-top">
              <span class="chapter-num">Chapter ${ch.number}</span>
              <span class="chapter-done-badge">✓ Completed</span>
            </div>
            <h3>${escapeHtml(full.title)}</h3>
            <p>${formatUiText(full.subtitle)}</p>
            <div class="chapter-card-foot">
              <span>${escapeHtml(full.readingTime)}</span>
              <span>${extras || "Worked Examples + Problems"}</span>
            </div>
          </a>`;
        })
        .join("");

      return `<section class="part-section">
        <div class="part-header">
          <div>
            <div class="part-badge">Part ${escapeHtml(part.number)}</div>
            <h2>${escapeHtml(part.title)}</h2>
          </div>
        </div>
        <div class="chapter-grid">${cards}</div>
      </section>`;
    })
    .join("");

  const bmCardsHtml = book.backmatter
    .map((bm) => {
      const full = allPages.find((p) => p.id === bm.id);
      return `<a class="chapter-card" href="backmatter/${bm.id}/">
        <div class="chapter-card-top"><span class="chapter-num">${escapeHtml(bm.label)}</span></div>
        <h3>${escapeHtml(full.title)}</h3>
        <p>${formatUiText(full.subtitle)}</p>
        <div class="chapter-card-foot"><span>Reference Material</span><span>Open →</span></div>
      </a>`;
    })
    .join("");

  const homeBodyHtml = `<main class="portal-wrap">
    <section class="book-hero">
      <div class="hero-kicker">Open Graduate &amp; Research Textbook · 1st Edition · <span class="no-caps"><em>e</em><sup>+<em>jωt</em></sup></span> Convention</div>
      <h1>${escapeHtml(book.title)}</h1>
      <p class="hero-subtitle">${escapeHtml(book.subtitle)}</p>
      <div class="hero-byline">
        Authored &amp; Curated by <strong>${escapeHtml(book.author)}</strong> · ${escapeHtml(book.affiliation)}
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" href="preface/">Start Reading (Preface) →</a>
        <a class="btn btn-outline" href="chapters/electromagnetic-foundations/">Chapter 1: Foundations</a>
        <a class="btn btn-outline" href="labs/">Interactive EM Labs (5)</a>
        <a class="btn btn-outline" href="backmatter/appendix-a/">Interactive Audit Checklists</a>
        <button type="button" class="btn btn-outline" data-open-search>Search Book (/)</button>
      </div>
      <div class="stats-strip">
        <div class="stat-card"><div class="stat-val">4 Parts · 16 Ch.</div><div class="stat-label">Deduplicated from Volumes I–III</div></div>
        <div class="stat-card"><div class="stat-val">192 Equations</div><div class="stat-label">Strict <em>e</em><sup>+<em>jωt</em></sup> KaTeX math</div></div>
        <div class="stat-card"><div class="stat-val">32 Examples · 79 Problems</div><div class="stat-label">Worked derivations &amp; exercises</div></div>
        <div class="stat-card"><div class="stat-val">5 Live Labs · 6 SVGs</div><div class="stat-label">Interactive bounds &amp; diagrams</div></div>
        <div class="stat-card"><div class="stat-val">120 Verified Refs</div><div class="stat-label">DOI &amp; ISBN synced with MetaPedia</div></div>
      </div>
      <div class="portal-progress-bar">
        <span><strong>Your Reading Progress:</strong> <span id="portal-read-count">0 / 16 chapters completed</span></span>
        <div class="portal-progress-track"><div id="portal-read-fill" class="portal-progress-fill"></div></div>
      </div>
    </section>

    ${partsCardsHtml}

    <section class="part-section">
      <div class="part-header">
        <div>
          <div class="part-badge">Back Matter &amp; Reference Tools</div>
          <h2>Appendices, Master Glossary &amp; Verified Bibliography</h2>
        </div>
      </div>
      <div class="chapter-grid">${bmCardsHtml}</div>
    </section>
  </main>`;

  writeFileEnsure(
    path.join(DIST_DIR, "index.html"),
    renderShell({
      title: "Home",
      description: book.subtitle,
      canonicalUrl: `${SITE_URL}/`,
      depthPrefix: "./",
      activeNav: "home",
      hasSidebar: false,
      hasLabs: false,
      bodyHtml: homeBodyHtml,
    })
  );

  // Search index (both JSON and JS bundle for zero-fetch/offline reliability) & Sitemap
  const searchJson = JSON.stringify(searchIndex);
  writeFileEnsure(path.join(DIST_DIR, "search-index.json"), searchJson);
  writeFileEnsure(path.join(DIST_DIR, "assets", "search-index.js"), `window.__BOOK_SEARCH_INDEX__=${searchJson};\n`);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
    .map((u) => `  <url><loc>${escapeHtml(u)}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  writeFileEnsure(path.join(DIST_DIR, "sitemap.xml"), sitemapXml);
}

console.log("=== Metasurface Web Textbook Build ===");
console.log(`Pages built: ${allPages.length + 2} (Cover + Preface + 16 Chapters + 6 Backmatter + Interactive Labs Hub)`);
console.log(`Search index entries: ${searchIndex.length} | Figures copied: ${Object.keys(PAGE_FIGURES).length} | Errors: ${errors.length}`);

if (errors.length) {
  for (const e of errors) console.error("ERROR:", e);
  process.exit(1);
}
console.log(CHECK_ONLY ? "CHECK PASSED." : `BUILD COMPLETE -> ${DIST_DIR}`);
