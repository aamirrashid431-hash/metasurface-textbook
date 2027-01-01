# Electromagnetic Metasurfaces: Theory, Design, and Performance Engineering

**An Open Graduate & Research Textbook — RF, Microwave, Millimeter-Wave, Terahertz, and Optical Regimes**

- **Author / Editor:** [Dr. Aamir Rashid](https://aamirrashid431-hash.github.io/) — Tenured Associate Professor, Faculty of Electronics and Electrical Engineering, UET Taxila
- **Companion Ecosystem:** [MetaPedia (84 Concepts & 15 Physical Limits)](https://aamirrashid431-hash.github.io/metapedia/) · [MetaLab Interactive Playground](https://aamirrashid431-hash.github.io/metalab/) · [SCT-EM Multiscale Solver](https://github.com/aamirrashid431-hash/sct-em)
- **Global Time-Harmonic Convention:** $e^{+j\omega t}$ enforced strictly across all 16 chapters
- **Editorial Standard:** US English (IEEE style), clean GFM pipe tables, balanced KaTeX math, DOI/ISBN-verified bibliography (`content/references.json`)

---

## Editorial Philosophy

> *A metasurface is not designed by selecting a novel geometry and admiring a colorful unit-cell phase plot. The unit cell is the alphabet; the finite surface is the sentence; the measured system performance is the meaning.*

This textbook unifies and upgrades three foundational technical manuscripts (*Metasurface Applications Encyclopedia*, *Metasurface Design Atlas*, and *Metasurface Performance Engineering*) into a single deduplicated, pedagogically ordered **4-Part, 16-Chapter + 6-Appendix** graduate textbook—adding fundamental physical bounds (Rozanov, Bode–Fano, Chu–Harrington, single-sheet ceilings, local anomalous-reflection impedance-mismatch bounds, and achromatic metalens delay–bandwidth limits), closed-form derivations (GSTC retrieval, Kerker balance, Babinet complementarity, Pancharatnam–Berry geometric phase, $B$-bit phase quantization loss, and RIS product-distance link budgets), 32 worked numerical examples, and 79 end-of-chapter problems.

---

## Table of Contents

### Front Matter
- [Preface, Notation & Design Philosophy](content/frontmatter/00-preface-and-conventions.md)

### Part I — Electromagnetic Foundations, Sheet Models & Physical Limits
1. [Chapter 1: Electromagnetic Foundations & Wave Representations](content/chapters/ch01-electromagnetic-foundations.md)
2. [Chapter 2: Sheet Boundary Models, GSTCs & Constitutive Tensors](content/chapters/ch02-sheet-models-and-gstcs.md)
3. [Chapter 3: Passivity, Causality & Fundamental Physical Limits](content/chapters/ch03-fundamental-physical-limits.md)

### Part II — Meta-Atoms, Materials & Computational Electromagnetics
4. [Chapter 4: Unit-Cell Architecture Taxonomy, Materials & Fabrication-Aware Design](content/chapters/ch04-unit-cell-architectures-and-materials.md)
5. [Chapter 5: Periodic Structures, Bloch–Floquet Analysis & Diffraction](content/chapters/ch05-periodic-structures-and-floquet-analysis.md)
6. [Chapter 6: Numerical Simulation Methodologies & Parameter Retrieval](content/chapters/ch06-numerical-simulation-and-parameter-retrieval.md)

### Part III — Functional Metasurfaces & System Applications
7. [Chapter 7: Frequency-Selective, Absorbing & Polarization-Control Metasurfaces](content/chapters/ch07-filtering-absorbing-and-polarization-surfaces.md)
8. [Chapter 8: Wavefront Shaping, Metalenses & Holographic Metasurfaces](content/chapters/ch08-wavefront-shaping-lenses-and-holography.md)
9. [Chapter 9: Antenna & Aperture Engineering: Reflectarrays, Transmitarrays & Leaky-Wave Surfaces](content/chapters/ch09-antennas-and-aperture-engineering.md)
10. [Chapter 10: Reconfigurable, Programmable, RIS & Space-Time Metasurfaces](content/chapters/ch10-reconfigurable-programmable-and-spacetime-surfaces.md)
11. [Chapter 11: Scattering Control, Surface Waves, Computational Imaging & Sensing](content/chapters/ch11-scattering-guided-wave-imaging-and-sensing.md)
12. [Chapter 12: Emerging Frontiers: Energy Harvesting, Thermal, Nonlinear, Nanophotonic & Topological Metasurfaces](content/chapters/ch12-energy-thermal-nonlinear-optical-and-topological.md)

### Part IV — Performance Engineering, Optimization & Experimental Validation
13. [Chapter 13: Performance Metric Architecture, Power Accounting & Dispersion Analysis](content/chapters/ch13-performance-metrics-power-and-dispersion.md)
14. [Chapter 14: Optimization, Inverse Design, Machine Learning & Tolerance Engineering](content/chapters/ch14-optimization-inverse-design-and-robustness.md)
15. [Chapter 15: Measurement Methodologies, Simulation Correlation & Diagnostics](content/chapters/ch15-measurement-and-experimental-validation.md)
16. [Chapter 16: Literature Benchmarking, Research Novelty & Reproducibility](content/chapters/ch16-benchmarking-novelty-and-reproducibility.md)

### Appendices & Back Matter
- [Appendix A: Master Design, Validation & Reporting Checklists](content/backmatter/appendix-a-checklists.md)
- [Appendix B: Performance Evaluation Templates & Recommended Plots](content/backmatter/appendix-b-templates-and-plots.md)
- [Appendix C: End-to-End Seven-Level Validation Ladder](content/backmatter/appendix-c-validation-ladder.md)
- [Appendix D: Master Application Taxonomy & Cross-Reference Index](content/backmatter/appendix-d-application-index.md)
- [Master Glossary](content/backmatter/glossary.md)
- [Verified Bibliography & Further Reading](content/backmatter/bibliography.md)

---

## Manuscript Integrity & Automated Validation

This repository uses a zero-dependency Node.js validation gate (`scripts/validate-manuscript.mjs`) that verifies:
- `content/book.json` manifest completeness (every referenced file exists)
- Complete YAML frontmatter on all chapters, front matter, and back matter
- Zero Pandoc `{=tex}` artifacts, zero collapsed lists, zero truncated formulas, and zero UK English regressions
- Balanced inline (`$...$`) and display (`$$...$$`) KaTeX math delimiters
- Every `[@key]` citation resolves to a DOI/ISBN-verified entry in `content/references.json`
- Every chapter includes Learning Objectives, Worked Examples, and End-of-Chapter Problems

```bash
npm run validate   # Audit frontmatter, KaTeX math, US English, citations & pedagogical gates
npm run build      # Compile complete interactive web textbook into dist/
```

---

## Live Site & Architecture

- **Live Web Textbook (GitHub Pages):** https://aamirrashid431-hash.github.io/metasurface-textbook/
- **Zero-dependency static build (`scripts/build-book.mjs`):** Compiles the cover portal, preface, 16 chapters, 6 appendices, 6 custom vector SVG figures, 5 interactive physics labs (`/labs/` + embedded inside Chapters 2, 3, 5, 7, and 10), client-side full-text search (`search-index.json`), persistent interactive checklists (`localStorage` + Markdown report export), dark/light scholarly reader, and per-chapter DOI-linked references.
- **Automatic deployment:** Every push to `main` runs `npm run validate && npm run build` via `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages.
