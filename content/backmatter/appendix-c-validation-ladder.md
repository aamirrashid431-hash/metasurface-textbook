---
id: appendix-c
label: "Appendix C"
title: "End-to-End Seven-Level Validation Ladder"
subtitle: "A strict evidence hierarchy distinguishing analytical feasibility, periodic simulation, finite-array physics, tolerance yield, laboratory measurement, and system demonstration"
status: complete
---

# Appendix C: End-to-End Seven-Level Validation Ladder

Every metasurface publication, thesis, or technical datasheet should state explicitly **the highest validation level actually completed**. Skipping levels—such as quoting a Level 2 periodic unit-cell phase plot as proof of Level 7 wireless link improvement—is the single most common source of non-reproducible claims in the literature.

| Level | Stage Name | Core Question Answered | Mandatory Evidence Artifacts |
| :---: | :--- | :--- | :--- |
| **Level 1** | **Analytical Sanity & Physical Bounds** | Does the proposed function obey Maxwell's equations, passivity, causality, and fundamental bounds? | Resonant scaling, grating-lobe cutoff in all media, Rozanov / Bode–Fano / Chu / local-efficiency bound audit |
| **Level 2** | **Periodic Unit-Cell & Supercell Simulation** | Does a manufacturable meta-atom achieve the required complex response across band, angle, and polarization? | De-embedded complex co/cross $S$-parameters, multi-order power balance ($\sum = 1$), TE/TM oblique sweeps |
| **Level 3** | **Numerical Convergence Verification** | Are the simulated numbers true electromagnetic physics rather than mesh or truncation artifacts? | Mesh refinement / RCWA harmonic convergence table showing stabilized $f_r$, $|S_{ij}|$, and $\arg(S_{ij})$ |
| **Level 4** | **Finite-Array & Realistic-Feed Simulation** | Does performance survive edge truncation, mutual coupling, feed taper, blockage, and bias lines? | Full-wave or verified multiscale (DDM/SCT) finite-aperture patterns, realized gain, $\eta_{\mathrm{ap}}$, SLL, or bistatic RCS |
| **Level 5** | **Tolerance & Robustness Engineering** | Does the design maintain specifications under real foundry process variation and operating drift? | Normalized sensitivity ranking, correlated etch-bias audit, and process-grounded Monte Carlo yield $Y$ |
| **Level 6** | **Calibrated Prototype Measurement** | Does fabricated physical hardware reproduce the simulated complex electromagnetic response? | Calibrated VNA / anechoic / optical measurements vs. reference targets, repeatability trials, complex error $\epsilon_S$, uncertainty budget |
| **Level 7** | **End-to-End System Demonstration** | Does the metasurface deliver measurable application-level value in its intended operational system? | Over-the-air RIS link SNR/throughput gain, radar-signature change, computational image reconstruction, or calibrated biosensor LOD |

> **Evidence Integrity Rule.** A Level 2 unit-cell simulation is **not** a prototype demonstration (Level 6), and a Level 6 free-space $S_{11}$ measurement is **not** automatically a Level 7 system-level validation. Transparently reporting the completed validation level strengthens—never weakens—scientific credibility.
