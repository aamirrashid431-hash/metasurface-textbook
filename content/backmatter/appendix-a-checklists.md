---
id: appendix-a
label: "Appendix A"
title: "Master Design, Validation & Reporting Checklists"
subtitle: "Actionable engineering checklists spanning pre-simulation sizing, unit-cell verification, finite-aperture modeling, application-specific validation, and publication-grade reporting"
status: complete
---

# Appendix A: Master Design, Validation & Reporting Checklists

## A.1 Before the First Simulation

- [ ] Target physical function, operating frequency band $(f_L, f_H)$, and simultaneous pass thresholds defined explicitly.
- [ ] Incidence angle cone $(\theta_i, \phi_i)$ and observation geometry defined.
- [ ] Input and output polarization bases defined (Cartesian $x/y$, local TE/TM, circular RCP/LCP, or IEEE Ludwig-3).
- [ ] Time-harmonic convention ($e^{+j\omega t}$) declared consistently across equations, scripts, and solver setup.
- [ ] Fundamental physical bounds checked (Rozanov absorber thickness, local anomalous-reflection ceiling, single-sheet limit, delay–bandwidth bound).
- [ ] Material dispersion ($\epsilon_r, \tan\delta$), conductor roughness ($R_q$), and datasheet tolerances verified at the operating frequency.
- [ ] Unit-cell lattice period $p$ audited against wavelength in **every** surrounding medium (air *and* substrate) across $f_H$ and $\theta_{i,\max}$.
- [ ] All propagating Floquet diffraction orders identified in both superstrate and substrate.
- [ ] Foundry fabrication minimums (trace width, gap, via drill, aspect ratio, registration) encoded directly into parameter bounds.

## A.2 Periodic Unit-Cell and Supercell Simulation

- [ ] Appropriate periodic or Bloch–Floquet lateral phase shifts applied consistently with $(\theta_i, \phi_i)$.
- [ ] Floquet ports placed outside evanescent near fields ($\ge \lambda_0/2$ or $1\text{–}2\,p$) and de-embedded accurately to the physical surface reference plane.
- [ ] Sufficient Floquet modes included to capture **all** propagating diffraction orders and both orthogonal polarizations.
- [ ] Complex co- and cross-polarized $S$-parameters saved (both sides $S_{11}, S_{21}, S_{22}, S_{12}$ for asymmetric or bianisotropic cells).
- [ ] Complete multi-order power conservation verified ($R_{\mathrm{tot}} + T_{\mathrm{tot}} + A = 1$ for passive media).
- [ ] Mesh density (FEM/MoM/FDTD) or harmonic truncation order (RCWA) convergence proved on resonance frequency, $|S_{ij}|$, and $\arg(S_{ij})$.
- [ ] Usable phase coverage reported strictly above a stated amplitude threshold.
- [ ] Frequency, oblique-incidence, azimuth, and geometric tolerance sweeps completed.
- [ ] Supercell simulation performed for gradient, coding, or metagrating structures to audit breakdown of the Local Periodic Approximation (LPA).

## A.3 Finite-Aperture and System Validation

- [ ] Actual physical aperture dimensions, element count, and spatial arrangement modeled (full-wave or verified multiscale/DDM/SCT).
- [ ] Realistic feed horn pattern, phase center, polarization, amplitude taper, and spillover included (where spatially fed).
- [ ] Edge cells, aperture truncation, and feed/strut blockage accounted for.
- [ ] Non-identical mutual coupling and active bias-network interconnects evaluated.
- [ ] Co- and cross-polarized 2D and principal-plane radiation/scattering patterns computed.
- [ ] Directivity, gain, realized gain, and aperture efficiency reported with exact numerator and denominator definitions.
- [ ] Sidelobe level (SLL), half-power beamwidth (HPBW), beam pointing error, and scan loss quantified.
- [ ] Fabrication tolerance sensitivity and Monte Carlo yield evaluated under realistic correlated process distributions.

## A.4 Essential Validation by Application Family

| Application Family | Non-Negotiable Validation Items |
| :--- | :--- |
| **FSS / Spatial filter** | Complex $S_{21}/S_{11}$ magnitude & phase, insertion loss, rejection, TE/TM oblique stability, group delay |
| **Absorber** | Explicit threshold ($A \ge A_{\mathrm{th}}$), band edges, $d/\lambda_{\max}$, Rozanov FOM $\eta_{\mathrm{Roz}}$, TE/TM oblique maps, loss-mechanism proof |
| **Polarization converter** | Full co/cross matrix, PCR **and** absolute conversion efficiency, axial ratio, XPD, oblique stability |
| **Reflectarray / Transmitarray** | Aperture phase error, finite-array realized gain, aperture efficiency decomposition, SLL, cross-pol, gain bandwidth |
| **RIS / Programmable** | Complex amplitude & phase of every state, RMS phase error, switching/settling time, DC power, finite-array beam & wireless link gain |
| **Metalens** | Focal spot FWHM, PSF, MTF, Strehl ratio, absolute focusing efficiency (with integration radius), chromatic focal shift |
| **Hologram / Structured wave** | Diffraction efficiency, NRMSE/contrast, speckle, viewing angle, OAM mode purity, channel crosstalk |
| **RCS-reduction surface** | Reference PEC plate dimensions, monostatic **and** 3D bistatic patterns, angular & frequency bandwidth |
| **Sensor / Biosensor** | Calibration curve, $S_f / S_\lambda$, loaded & unloaded $Q$, FOM, measured noise floor $\sigma_y$, LOD, repeatability & thermal drift |
| **Thermal / Energy harvester** | Directional spectral emissivity / solar absorptance, net cooling power; or $\eta_{\mathrm{RF\text{-}DC}}$ with exact $P_{\mathrm{RF,in}}$ and $S_{\mathrm{inc}}$ |

## A.5 Publication-Quality Reporting & Reproducibility

- [ ] Dimensioned CAD drawing includes every geometric parameter and unit.
- [ ] Material properties, frequency dispersion, roughness models, and datasheet/measurement sources stated.
- [ ] Solver name, version, boundary conditions, port definitions, and convergence evidence documented.
- [ ] Complex response (magnitude **and** phase) and complete power balance reported.
- [ ] Unit-cell results, finite-aperture simulations, and prototype measurements clearly distinguished.
- [ ] Measurement equipment, calibration targets, range distance ($2D^2/\lambda_0$), time-gating parameters, repeatability, and uncertainty bands disclosed.
- [ ] Simulation and measurement compared like-for-like at identical reference planes with quantitative error metrics ($\epsilon_S, \Delta f_r$).
- [ ] State-of-the-art benchmarking table aligns frequency, thickness normalization, angle, polarization, metric definitions, and validation level.
- [ ] Remaining limitations, model assumptions, and open data/code repository links stated transparently.
