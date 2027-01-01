---
id: ch12
part: III
number: 12
slug: energy-thermal-nonlinear-optical-and-topological
title: "Emerging Frontiers: Energy Harvesting, Thermal, Nonlinear, Nanophotonic & Topological Metasurfaces"
subtitle: "RF-to-DC harvesting efficiencies, radiative cooling and Kirchhoff's law, nonlinear harmonic generation vs. time modulation, Mie/Fano/BIC/anapole nanophotonics, and nonreciprocal/topological/PT-symmetric systems"
reading_time: "40 min"
prerequisites: ["Chapter 2", "Chapter 3", "Chapter 4", "Chapter 10"]
learning_objectives:
  - "Define RF-to-DC energy-harvesting efficiency rigorously, distinguishing incident power, captured aperture power, and rectifier input power."
  - "Apply Kirchhoff's law of thermal radiation carefully to selective thermal emitters, daytime radiative coolers (8–13 μm window), and infrared camouflage."
  - "Distinguish intrinsic nonlinear harmonic generation (SHG/THG/FWM) from linear time-modulated frequency sidebands."
  - "Classify optical/nanophotonic resonances (Mie, plasmonic, Fano, BIC/quasi-BIC, anapole) and distinguish reciprocal asymmetric transmission from true nonreciprocity and topological protection."
metapedia_links: ["C12", "C13", "C16", "C39", "C40", "C42", "C55"]
status: complete
---

# Chapter 12: Emerging Frontiers: Energy Harvesting, Thermal, Nonlinear, Nanophotonic & Topological Metasurfaces

## Learning Objectives

By the end of this chapter, you should be able to:
1. Audit RF energy-harvesting metasurface claims by separating capture efficiency from rectifier conversion efficiency.
2. Design spectral emissivity profiles for radiative cooling, thermophotovoltaics, and thermal camouflage without misapplying Kirchhoff's law.
3. Explain resonant field enhancement and symmetry-breaking requirements for optical harmonic generation, and separate true nonlinearity from linear temporal modulation.
4. Distinguish bright/dark Fano interference, bound states in the continuum (BICs), non-radiating anapoles, reciprocal asymmetric transmission, and genuine nonreciprocal or topological phenomena.

---

## 12.1 Electromagnetic Energy Harvesting and Wireless Power Transfer

An **energy-harvesting (rectifying) metasurface** couples ambient RF/microwave, solar, or dedicated wireless-power-transfer (WPT) fields into subwavelength collector cells and channels that energy directly into rectifying diodes or photovoltaic junctions rather than dissipating it as heat.

### Key Application Architectures
RF energy-harvesting arrays, rectifying metasurfaces (rectenna arrays), microwave power concentrators, frequency-selective harvesters, solar broadband absorbers, photovoltaic-enhancing antireflection/light-trapping surfaces, and thermophotovoltaic (TPV) selective emitters.

### Rigorous Efficiency Accounting
For an RF-to-DC harvesting metasurface, overall conversion efficiency is

$$\eta_{\mathrm{RF\text{-}DC}} = \frac{P_{\mathrm{DC,out}}}{P_{\mathrm{RF,in}}} \times 100\%, \qquad P_{\mathrm{DC,out}} = \frac{V_{\mathrm{load}}^2}{R_{\mathrm{load}}}.$$

> **Mandatory Definition Check.** Always decompose $\eta_{\mathrm{RF\text{-}DC}} = \eta_{\mathrm{capture}} \cdot \eta_{\mathrm{match}} \cdot \eta_{\mathrm{rect}}$ and state **exactly** how $P_{\mathrm{RF,in}}$ is defined:
> 1. **Physical-aperture incident power:** $P_{\mathrm{inc}} = S_{\mathrm{inc}} A_{\mathrm{phys}}$ (most conservative and physically transparent);
> 2. **Effective-aperture captured power:** $P_{\mathrm{cap}} = S_{\mathrm{inc}} A_e$;
> 3. **Power delivered to the rectifier terminals:** $P_{\mathrm{rect,in}}$ (measures diode/matching efficiency only, ignoring collector losses).
> Because Schottky diode efficiency depends strongly on input RF power density ($S_{\mathrm{inc}}$ in $\mu\text{W/cm}^2$) and load resistance $R_{\mathrm{load}}$, always report $\eta_{\mathrm{RF\text{-}DC}}$ versus incident power density, load impedance, polarization, and incidence angle.

---

## 12.2 Thermal and Radiative-Control Metasurfaces

Metasurfaces engineered across mid-infrared and solar wavelengths control thermal emission and absorption with spectral, angular, and polarization selectivity.

### Principal Applications
- **Daytime radiative cooling:** High solar reflectance ($0.3\text{–}2.5\,\mu\text{m}$, $\bar{A}_{\mathrm{solar}} \to 0$) combined with near-unity thermal emissivity across the Earth's **$8\text{–}13\,\mu\text{m}$ atmospheric transparency window**, radiating heat directly to outer space ($\sim 3\text{ K}$) for passive sub-ambient cooling.
- **Thermophotovoltaic (TPV) selective emitters:** High emissivity just above the photovoltaic cell bandgap ($\lambda < \lambda_g$) and ultra-low emissivity below bandgap ($\lambda > \lambda_g$) to recycle sub-bandgap photons.
- **Infrared / thermal camouflage & adaptive thermal surfaces:** Suppressing emissivity in atmospheric detection windows ($3\text{–}5\,\mu\text{m}$ and $8\text{–}14\,\mu\text{m}$) while optionally dumping excess heat inside opaque atmospheric absorption bands ($5\text{–}8\,\mu\text{m}$), or dynamically tuning emissivity via $\text{VO}_2$/GST phase transitions (Chapter 10).

### Kirchhoff's Law of Thermal Radiation and Its Limits
For a reciprocal metasurface in local thermodynamic equilibrium, **Kirchhoff's law** equates directional spectral emissivity $\varepsilon(\lambda, \theta, \phi, \mathrm{pol})$ to directional spectral absorptivity:

$$\varepsilon(\lambda, \theta, \phi, \mathrm{pol}) = A(\lambda, \theta, \phi, \mathrm{pol}).$$

> **Validity Caveat.** Kirchhoff's law applies strictly at the **same wavelength, direction, polarization, and temperature** under reciprocal equilibrium. Do not equate normal-incidence absorptance with hemispherical total emissivity, and note that **nonreciprocal** thermal metasurfaces (e.g., magneto-optic InAs under magnetic bias) intentionally break directional Kirchhoff equality ($\varepsilon(\theta) \neq A(\theta)$), opening new thermodynamic energy-harvesting bounds.

Key thermal metrics: spectral and angular emissivity, solar absorptance, atmospheric-window emissivity, net cooling power ($\text{W/m}^2$), sub-ambient temperature drop ($\Delta T$), thermal response time, and durability under thermal cycling.

---

## 12.3 Nonlinear and Frequency-Conversion Metasurfaces

By concentrating optical or RF pump fields inside high-$Q$ dielectric, plasmonic, or semiconductor meta-atoms (e.g., $\text{GaAs}$, $\text{AlGaAs}$, $\text{LiNbO}_3$, $\text{Si}$, or varactor-loaded microwave cells), nonlinear metasurfaces relax traditional bulk phase-matching constraints because interaction thickness is subwavelength ($h \ll \lambda_0$).

### Core Nonlinear Processes
- **Second-harmonic generation (SHG, $2\omega$)** and **sum/difference-frequency generation (SFG/DFG):** Governed by $\chi^{(2)}$; requires **broken inversion symmetry** (non-centrosymmetric crystals or asymmetric meta-atoms).
- **Third-harmonic generation (THG, $3\omega$)** and **four-wave mixing (FWM):** Governed by $\chi^{(3)}$; permitted in centrosymmetric materials such as silicon.
- **Nonlinear wavefront shaping & holography:** Applying Pancharatnam–Berry rotation $\alpha(x,y)$ to a $C_n$-symmetric nonlinear meta-atom imparts **nonlinear geometric phases** $\Phi_{\mathrm{NL}} = (n \pm 1)\sigma\alpha$ directly onto the generated harmonic wave, steering or focusing harmonic beams independently of the fundamental pump!

> **Terminology Distinction.** A **time-modulated linear** metasurface (Chapter 10.5) creates frequency sidebands $\omega_0 \pm m\omega_M$ by varying linear parameters externally—its output scales linearly with incident wave amplitude. A **nonlinear** metasurface relies on intrinsic field-dependent susceptibility ($\chi^{(2)}, \chi^{(3)}$) where harmonic output scales super-linearly with pump power ($P_{2\omega} \propto P_\omega^2$, $P_{3\omega} \propto P_\omega^3$). Report normalized conversion efficiency (e.g., $P_{2\omega}/P_\omega^2$ in $\text{W}^{-1}$), pump peak/average intensity, damage threshold, harmonic beam quality, and spurious harmonic suppression.

---

## 12.4 Optical and Nanophotonic Metasurfaces

Operating from near-infrared through visible and ultraviolet wavelengths, nanophotonic metasurfaces span plasmonic metallic antennas and low-loss high-index all-dielectric arrays ($\text{TiO}_2$, $\text{Si}$, $\text{Si}_3\text{N}_4$, $\text{GaN}$, $\text{GaAs}$) [@yu2014; @kuznetsov2024].

### Principal Applications
Optical metalenses and achromatic doublets, structural-color pixels (subwavelength diffraction-free printing), spectral/polarimetric filters, waveplates, holograms, beam shapers, chiral/spin-photonic routers, optical modulators, enhanced spontaneous-emission surfaces, and **quantum-optical metasurfaces** (entangled photon-pair generation via SPDC, multiphoton quantum state tomography).

### Signature Nanophotonic Resonance Modes
1. **Plasmonic resonances:** Collective free-electron oscillations in $\text{Au}/\text{Ag}/\text{Al}$ nanostructures; extreme subwavelength field confinement ($V_{\mathrm{eff}} \ll \lambda^3$) at the cost of high ohmic loss [@khurgin2015].
2. **Electric and magnetic Mie resonances:** Multipole displacement-current modes in high-index dielectric nanoparticles ($\text{Si}, \text{TiO}_2$); low loss and engineerable Kerker scattering [@staude2013; @fu2013].
3. **Fano resonances:** Asymmetric spectral line shapes arising from interference between a broad continuum ("bright" radiative mode) and a narrow discrete ("dark" subradiant) state [@fan2003].
4. **Bound States in the Continuum (BICs) and Quasi-BICs:** Symmetry-protected or parameter-tuned eigenmodes lying *inside* the radiation continuum yet possessing theoretically infinite $Q$ due to vanishing far-field coupling; introducing a small controlled asymmetry parameter $\alpha_{\mathrm{asym}}$ converts a BIC into a **quasi-BIC** with controllable $Q \propto \alpha_{\mathrm{asym}}^{-2}$ [@hsu2016; @rybin2017].
5. **Anapole modes:** Non-radiating state formed when an electric dipole $\mathbf{p}$ and a **toroidal dipole** $\mathbf{T}$ satisfy $\mathbf{p} = -j k_0 \mathbf{T}$ in the far field, trapping electromagnetic energy cleanly inside a dielectric disk for enhanced harmonic generation and lasing [@miroshnichenko2015].

---

## 12.5 Nonreciprocal, Topological, and Non-Hermitian Metasurfaces

Frontier metasurfaces intentionally break classical symmetry assumptions—reciprocity, spatial triviality, or Hermitian energy conservation—to unlock robust one-way or singularity-enhanced wave transport [@caloz2018; @kang2023].

- **Nonreciprocal metasurfaces and isolators:** Break Lorentz reciprocity ($\mathbf{S} \neq \mathbf{S}^\mathsf{T}$) via magneto-optic / ferrite bias, traveling space-time modulation (Chapter 10.5), active transistor amplifiers, or asymmetric nonlinearity (power-dependent isolation). Key metrics: forward insertion loss, reverse isolation (dB), operating bandwidth, dynamic range, and bias power/magnetic field.
  > **Mandatory Caution (Asymmetric Transmission $\neq$ Nonreciprocity).** A passive chiral or anisotropic polarization-converting metasurface can exhibit high forward $x \to y$ transmission ($T_{yx}^f \approx 1$) and zero backward $x \to y$ transmission ($T_{yx}^b \approx 0$) while remaining **100% reciprocal** ($T_{yx}^f = T_{xy}^b$) [@fedotov2006; @jalas2013]. True nonreciprocity requires proving $S_{ij} \neq S_{ji}$ between the *same* ports and *same* modal polarization basis!
- **Topological metasurfaces:** Engineer nontrivial photonic band topology (quantum Hall, quantum spin Hall, or valley-Hall Chern numbers) so that interface edge states propagate unidirectionally around sharp bends and fabrication defects without backscattering. Key metrics: topological bandgap width, edge-state transmission robustness vs. defect disorder, and isolation ratio.
- **Non-Hermitian and Parity–Time ($\mathcal{PT}$) Symmetric Metasurfaces:** Balance spatial gain and loss distributions to create **exceptional points (EPs)** where eigenvalues and eigenvectors coalesce simultaneously. Near an $N$-th order EP, eigenfrequency splitting scales as $\Delta\omega \propto \varepsilon^{1/N}$ for small perturbation $\varepsilon$, inspiring ultra-sensitive EP sensors—though **noise amplification (Petermann factor)** must be included when evaluating true SNR and LOD!

---

## Worked Examples

### Worked Example 12.1 — Auditing RF Energy-Harvesting Efficiency Definitions
**Problem.** A $2.45\text{ GHz}$ rectifying metasurface panel of physical area $A_{\mathrm{phys}} = 0.04\text{ m}^2$ ($20\text{ cm} \times 20\text{ cm}$) is illuminated by a normally incident plane wave of power density $S_{\mathrm{inc}} = 50\,\mu\text{W/cm}^2$ ($0.50\text{ W/m}^2$). Its collector captures $15.0\text{ mW}$ into the rectifier input port, and the rectifier outputs $V_{\mathrm{load}} = 2.4\text{ V}$ across $R_{\mathrm{load}} = 600\,\Omega$. Compute (a) incident power $P_{\mathrm{inc}}$, (b) capture efficiency $\eta_{\mathrm{capture}}$, (c) rectifier efficiency $\eta_{\mathrm{rect}}$, and (d) overall aperture RF-to-DC efficiency $\eta_{\mathrm{RF\text{-}DC}}$.

**Solution.**
(a) Incident power on physical aperture: $P_{\mathrm{inc}} = S_{\mathrm{inc}} A_{\mathrm{phys}} = (0.50\text{ W/m}^2)(0.04\text{ m}^2) = 20.0\text{ mW}$.
(b) Capture efficiency: $\eta_{\mathrm{capture}} = 15.0\text{ mW} / 20.0\text{ mW} = 75.0\%$.
(c) DC output power: $P_{\mathrm{DC,out}} = V_{\mathrm{load}}^2 / R_{\mathrm{load}} = (2.4)^2 / 600 = 9.60\text{ mW}$. Rectifier efficiency: $\eta_{\mathrm{rect}} = 9.60 / 15.0 = 64.0\%$.
(d) Overall aperture RF-to-DC efficiency:
$$\eta_{\mathrm{RF\text{-}DC}} = \frac{9.60\text{ mW}}{20.0\text{ mW}} = 48.0\% = 0.750 \times 0.640.$$
Notice how quoting $\eta_{\mathrm{rect}} = 64\%$ as "metasurface harvesting efficiency" overstates true system efficiency by one-third!

### Worked Example 12.2 — Quasi-BIC Asymmetry Tuning
**Problem.** A symmetry-protected all-dielectric BIC metasurface at $\lambda_0 = 1500\text{ nm}$ exhibits radiative quality factor $Q_{\mathrm{rad}}(\alpha_{\mathrm{asym}}) = 50 / \alpha_{\mathrm{asym}}^2$ as a function of dimensionless geometric asymmetry $\alpha_{\mathrm{asym}} = \Delta L / L$. Intrinsic material and scattering loss imposes a fixed non-radiative ceiling $Q_{\mathrm{loss}} = 4000$. Choose $\alpha_{\mathrm{asym}}$ to achieve **critical coupling** ($Q_{\mathrm{rad}} = Q_{\mathrm{loss}}$) and compute the resulting total loaded $Q_{\mathrm{tot}}$ and spectral linewidth $\mathrm{FWHM}$.

**Solution.**
1. Critical coupling requires $Q_{\mathrm{rad}} = Q_{\mathrm{loss}} = 4000$:
   $$\frac{50}{\alpha_{\mathrm{asym}}^2} = 4000 \implies \alpha_{\mathrm{asym}} = \sqrt{\frac{50}{4000}} = 0.1118 \;(11.2\% \text{ geometric asymmetry}).$$
2. Total loaded quality factor:
   $$Q_{\mathrm{tot}} = \left(\frac{1}{Q_{\mathrm{rad}}} + \frac{1}{Q_{\mathrm{loss}}}\right)^{-1} = \frac{4000}{2} = 2000.$$
3. Spectral linewidth: $\mathrm{FWHM} = \lambda_0 / Q_{\mathrm{tot}} = 1500\text{ nm} / 2000 = 0.75\text{ nm}$. Pushing $\alpha_{\mathrm{asym}}$ smaller increases $Q_{\mathrm{rad}}$ further, but the resonance becomes *under-coupled* and its modulation depth vanishes into background loss.

---

## End-of-Chapter Problems

1. **Radiative Cooling Power Balance:** A daytime radiative-cooling metasurface at $T = 300\text{ K}$ has average solar absorptance $\bar{A}_{\mathrm{solar}} = 0.04$ under $1000\text{ W/m}^2$ solar irradiance, and emits $P_{\mathrm{rad}} = 135\text{ W/m}^2$ within the $8\text{–}13\,\mu\text{m}$ atmospheric window while absorbing $P_{\mathrm{atm}} = 30\text{ W/m}^2$ of downward atmospheric radiation. Neglecting convection, compute the net cooling power ($\text{W/m}^2$). What happens if solar absorptance degrades to $0.12$ due to dust?
2. **Reciprocal Asymmetric Transmission Proof:** Consider a lossless reciprocal chiral metasurface whose forward linear transmission matrix has $T_{yx}^f = 1$ and $T_{xx}^f = T_{yy}^f = T_{xy}^f = 0$. Prove using Lorentz reciprocity ($\mathbf{T}^b = (\mathbf{T}^f)^\mathsf{T}$) and unitarity ($\mathbf{S}^\dagger \mathbf{S} = \mathbf{I}$) that the backward transmission matrix must satisfy $T_{xy}^b = 1$ and $T_{yx}^b = 0$, and explain why this asymmetric polarization transmission is *not* an optical isolator.
3. **Second-Harmonic vs. Time-Modulated Scaling:** An experimentalist measures an output signal at $2 f_0$ from a metasurface driven at $f_0$. Describe two simple experimental tests (varying pump power and varying bias/modulation frequency) that unambiguously distinguish intrinsic $\chi^{(2)}$ SHG from externally driven linear time modulation.
4. **Exceptional-Point Noise Trade-Off:** Explain qualitatively why the enhanced $\varepsilon^{1/2}$ eigenfrequency splitting near a second-order non-Hermitian exceptional point does not automatically guarantee an improved Signal-to-Noise Ratio (SNR) or Limit of Detection (LOD) compared with a Hermitian high-$Q$ sensor.
5. **Companion Reference:** Explore Mie/anapole/BIC nanophotonics and Lorentz reciprocity in [MetaPedia C12–C13, C40–C42, C55](https://aamirrashid431-hash.github.io/metapedia/).
