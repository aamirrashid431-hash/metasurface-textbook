---
id: ch13
part: IV
number: 13
slug: performance-metrics-power-and-dispersion
title: "Performance Metric Architecture, Power Accounting & Dispersion Analysis"
subtitle: "Measurable specifications, 10-log vs. 20-log decibels, unified efficiency taxonomy, complex phase-amplitude error, fractional bandwidth, group delay ripple, and multidimensional angular robustness"
reading_time: "40 min"
prerequisites: ["Chapter 1", "Chapter 5", "Chapter 7", "Chapter 9"]
learning_objectives:
  - "Translate application requirements into unambiguous, measurable metasurface specifications stating band, angle, azimuth, polarization, normalization, and reference planes."
  - "Build complete power-conservation and loss budgets separating dissipative loss from unwanted diffraction, mismatch, spillover, and bias losses."
  - "Quantify complex-response fidelity using wrapped RMS phase error (σ_φ), weighted phase error (σ_{φ,w}), and normalized complex-response error (ε_c)."
  - "Compute fractional bandwidth, simultaneous multi-criterion bandwidth, beam squint, group delay (τ_g = -dφ/dω), and multidimensional angular robustness maps."
metapedia_links: ["C52", "L09", "L12", "L13"]
status: complete
---

# Chapter 13: Performance Metric Architecture, Power Accounting & Dispersion Analysis

## Learning Objectives

By the end of this chapter, you should be able to:
1. Write rigorous, testable engineering specifications and select primary and secondary metrics directly from the target application.
2. Distinguish every standard metasurface efficiency definition by its exact numerator and denominator.
3. Evaluate both phase and amplitude fidelity jointly via wrapped phase error and complex error metrics.
4. Characterize frequency dispersion, group-delay ripple, and multidimensional angular/polarization stability without concealing degradation.

---

## 13.1 The Role of Performance Engineering

> **Core Principle.** *A performance metric is meaningful only when its mathematical definition, reference plane, excitation, normalization, operating conditions, and measurement procedure are stated explicitly.*

A metasurface cannot be characterized by a unit-cell reflection phase curve or a single simulated near-field snapshot. Complete performance engineering spans five interlocking levels:
1. **Unit-cell response:** Complex co- and cross-polarized reflection/transmission coefficients, dissipative loss, dispersion, and angular stability.
2. **Finite aperture:** Edge diffraction, non-identical mutual coupling, feed illumination taper, phase quantization, and aperture truncation.
3. **System performance:** Realized gain, aperture efficiency, beam pointing, imaging fidelity, link SNR/capacity, absorption, or bistatic RCS reduction.
4. **Implementation reality:** Bias-network loss, fabrication tolerances, packaging/radome loading, thermal behavior, and cycling reliability.
5. **Evidence quality:** Mesh/harmonic convergence, calibration reference, measurement uncertainty, repeatability, and open reproducibility.

### Application-to-Metric Selection Map

| Function | Primary Metrics | Essential Secondary Metrics |
| :--- | :--- | :--- |
| **Beam steering** | Steering angle, realized gain, desired-order efficiency, SLL | Scan loss, bandwidth, angular stability, cross-pol |
| **Focusing (metalens)** | Focal distance, spot FWHM, focal intensity, Strehl ratio | Absolute focusing efficiency, depth of focus, chromatic shift |
| **Polarization conversion** | Absolute conversion efficiency, PCR, axial ratio | Insertion loss, conversion bandwidth, oblique stability |
| **Absorption** | Absorptance $A(f,\theta,\mathrm{pol})$, threshold bandwidth | Thickness $d/\lambda_{\max}$, Rozanov FOM $\eta_{\mathrm{Roz}}$, TE/TM stability |
| **RCS reduction** | Monostatic & bistatic RCSR ($\Delta\sigma_{\mathrm{dB}}$), angular coverage | Bandwidth, polarization dependence, scattering redistribution |
| **Holography** | Image fidelity (NRMSE/SSIM), diffraction efficiency | Background/speckle level, viewing angle, channel crosstalk |
| **RIS / programmable** | Complex state accuracy, RMS phase error, amplitude spread | Switching/settling time, DC power, finite-array link SNR gain |
| **Sensing** | Sensitivity ($S_f, S_\lambda$), FOM, noise-limited LOD | Loaded/unloaded $Q$, selectivity, thermal drift, repeatability |
| **Computational imaging** | Resolution, PSF/MTF, NRMSE, singular-value conditioning | Field of view, CNR/SNR, acquisition time, calibration sensitivity |
| **Spatial filtering (FSS)** | Passband insertion loss, stopband rejection, band edges | Skirt selectivity, group delay ripple, angular & pol stability |

### Writing a Measurable Specification
A vague goal such as *"high-efficiency broadband anomalous reflector"* is untestable. A measurable engineering specification reads:
> *"At least $80\%$ of normally incident $x$-polarized power redirected into the $m = +1$ reflected order at $\theta_r = 35^\circ \pm 1^\circ$ continuously from $5.70\text{ GHz}$ to $5.90\text{ GHz}$, with specular reflection below $-15\text{ dB}$ and cross-polarized reflection below $-20\text{ dB}$, validated on a $20\lambda_0 \times 20\lambda_0$ fabricated prototype."*

---

## 13.2 Reporting Conventions, Decibels, and Reference Planes

### Absolute, Relative, and Normalized Quantities
An **absolute** quantity carries physical units (e.g., gain in dBi, RCS in dBsm, power in watts). A **relative** quantity compares a response against an explicit baseline (e.g., RCSR relative to an equal-sized PEC plate). A **normalized** quantity divides by a stated reference $X_{\mathrm{ref}}$:

$$X_{\mathrm{norm}}(f) = \frac{X(f)}{X_{\mathrm{ref}}}.$$

Always identify $X_{\mathrm{ref}}$ explicitly—normalizing each curve independently to its own peak conceals differences in absolute efficiency and insertion loss.

### Decibel Rules (10-Log vs. 20-Log)
For a **power ratio**, use the $10\log_{10}$ form; for a **field or voltage amplitude ratio under equal impedance conditions**, use the $20\log_{10}$ form:

$$L_{\mathrm{dB}} = 10\log_{10}\!\left(\frac{P_2}{P_1}\right), \qquad L_{\mathrm{dB}} = 20\log_{10}\!\left|\frac{E_2}{E_1}\right|.$$

In particular, return loss and insertion loss for single-mode matched ports are defined strictly as:

$$\mathrm{RL}_{\mathrm{dB}} = -20\log_{10}|S_{11}|, \qquad \mathrm{IL}_{\mathrm{dB}} = -20\log_{10}|S_{21}|.$$

Never interchange the $10\log_{10}$ and $20\log_{10}$ conventions.

### Peak, Average, and Weighted Angular Metrics
When performance matters across a field of view $\Omega$ rather than a single boresight angle, report peak, worst-case, and weighted angular-average metrics:

$$\overline{M} = \frac{\int_\Omega M(\theta, \phi)\, w(\theta, \phi)\, d\Omega}{\int_\Omega w(\theta, \phi)\, d\Omega},$$

where the weighting function $w(\theta, \phi)$ reflects the application's angular importance. Always declare exact **reference planes** (unit-cell de-embedded Floquet planes, waveguide flange, antenna feed terminals, or calibrated free-space sample planes).

---

## 13.3 Power Conservation, Loss Budgets, and Efficiency Taxonomy

For any passive metasurface in steady state with **all** outgoing propagating diffraction orders and polarizations accounted for:

$$P_{\mathrm{inc}} = P_{\mathrm{refl}} + P_{\mathrm{trans}} + P_{\mathrm{abs}} \quad \Longleftrightarrow \quad R_{\mathrm{tot}} + T_{\mathrm{tot}} + A = 1.$$

Crucially, separate **desired-channel efficiency** from total reflectance or transmittance:

$$\eta_r = \frac{P_{\mathrm{desired,reflected}}}{P_{\mathrm{inc}}}, \qquad \eta_t = \frac{P_{\mathrm{desired,transmitted}}}{P_{\mathrm{inc}}}.$$

A lossless beam deflector can exhibit $R_{\mathrm{tot}} = 100\%$ while delivering only $\eta_r = 45\%$ into the desired anomalous order (wasting $55\%$ in specular and conjugate lobes). A complete **loss budget** separates true dissipation (conductor skin/roughness loss, dielectric $\tan\delta$, semiconductor/PIN resistance, bias-network loss) from redirection losses (unwanted diffraction orders, cross-polarization, feed spillover, blockage, surface-wave leakage, and impedance mismatch).

### Unified Efficiency Taxonomy

| Efficiency Metric | Exact Definition (Numerator / Denominator) | Primary Domain |
| :--- | :--- | :--- |
| **Radiation efficiency ($\eta_{\mathrm{rad}}$)** | Total radiated power / accepted antenna input power | Antennas & arrays |
| **Total efficiency ($\eta_{\mathrm{tot}}$)** | Total radiated power / available input power (includes $1 - |\Gamma_{\mathrm{in}}|^2$) | Antenna systems |
| **Aperture efficiency ($\eta_{\mathrm{ap}}$)** | Effective aperture $A_e = \lambda_0^2 G/(4\pi)$ / physical aperture $A_{\mathrm{phys}}$ | Reflectarrays, transmitarrays |
| **Diffraction efficiency ($\eta_m$)** | Power in selected $(m,n)$ diffraction order / total incident power | Deflectors, metagratings |
| **Conversion efficiency ($\eta_{\mathrm{conv}}$)** | Power in target converted polarization or harmonic / incident power | Polarization & nonlinear surfaces |
| **Focusing efficiency ($\eta_{\mathrm{foc}}$)** | Power inside defined focal spot (e.g., $3\times\mathrm{FWHM}$) / incident aperture power | Metalenses |
| **RF-to-DC efficiency ($\eta_{\mathrm{RF\text{-}DC}}$)** | Delivered DC load power / incident RF aperture power | Energy harvesters |
| **Link efficiency** | Useful received power or capacity relative to an explicit deployment baseline | RIS wireless links |

---

## 13.4 Phase, Amplitude, and Complex-Response Quality

For scalar normal-incidence complex reflection $\Gamma = |\Gamma| e^{j\phi_r}$ or transmission $T = |T| e^{j\phi_t}$, reporting *"360° phase coverage"* without an amplitude floor is misleading because states near a sharp loss resonance may have negligible amplitude. Always report **usable phase coverage above a stated amplitude floor** (e.g., *"335° phase span with $|S_{11}| \ge -1.5\text{ dB}$"*).

### Wrapped Phase Error and Complex-Response Error
Given target aperture phases $\phi_{\mathrm{target},n}$ and realized phases $\phi_n$ across $N$ elements, wrap each residual strictly onto $[-\pi, \pi)$:

$$\Delta\phi_n = \operatorname{wrap}_{[-\pi,\pi)}\!\left(\phi_n - \phi_{\mathrm{target},n}\right).$$

The unweighted and illumination-weighted RMS phase errors are

$$\sigma_\phi = \sqrt{\frac{1}{N}\sum_{n=1}^{N} (\Delta\phi_n)^2}, \qquad \sigma_{\phi,w} = \sqrt{\frac{\sum_{n=1}^{N} w_n (\Delta\phi_n)^2}{\sum_{n=1}^{N} w_n}},$$

where weights $w_n$ reflect feed amplitude taper (errors at heavily illuminated center cells penalize gain far more than errors at weakly illuminated edge cells).

Because phase-only error ignores amplitude ripple across meta-atom states, evaluate the **normalized complex-response error**:

$$\epsilon_c = \sqrt{\frac{\sum_{n=1}^{N} w_n |r_n - r_{\mathrm{target},n}|^2}{\sum_{n=1}^{N} w_n |r_{\mathrm{target},n}|^2}}.$$

---

## 13.5 Bandwidth, Dispersion, Group Delay, and Angular Robustness

### Fractional and Simultaneous Threshold Bandwidth
For contiguous band edges $f_L$ and $f_H$ meeting **all** required performance thresholds simultaneously (e.g., $|S_{11}| \le -10\text{ dB}$ AND gain drop $\le 3\text{ dB}$ AND $\mathrm{AR}_{\mathrm{dB}} \le 3\text{ dB}$), the arithmetic-center **fractional bandwidth** is

$$\mathrm{FBW} = \frac{f_H - f_L}{f_0} \times 100\%, \qquad f_0 = \frac{f_H + f_L}{2}.$$

(For ultrawideband ratios exceeding $2:1$, report the band ratio $f_H/f_L$ alongside $\mathrm{FBW}$ so arithmetic-center saturation at $200\%$ does not obscure comparison.)

### Phase Dispersion, Beam Squint, and Group Delay
A spatially graded phase profile $\Phi(x, \omega)$ produces frequency-dependent beam tilt (**beam squint**) unless every meta-atom supplies matching true-time delay. Under the $e^{+j\omega t}$ convention, **group delay** and **peak-to-peak group-delay ripple** are

$$\tau_g(\omega) = -\frac{d\phi(\omega)}{d\omega}, \qquad \Delta\tau_g = \max_{f \in [f_L, f_H]} \tau_g(f) - \min_{f \in [f_L, f_H]} \tau_g(f).$$

> **Numerical Caution.** Always unwrap $\phi(\omega)$ cleanly before differentiating, and beware that measurement noise on a VNA phase trace amplifies sharply under finite-difference differentiation, creating artificial group-delay ripple unless smoothing aperture and frequency step $\Delta f$ are disclosed.

### Multidimensional Angular and Polarization Robustness
Treat every metasurface performance metric as a multidimensional field:

$$M = M(f, \theta_i, \phi_i, \mathrm{pol}).$$

A single principal-plane angular cut ($\phi_i = 0^\circ$) cannot establish azimuth-independent or wide-angle performance. Quantify local angular sensitivity via $S_\theta = \partial M / \partial \theta_i$, and report the contiguous $(\theta_i, \phi_i)$ angular cone over which **both** TE and TM (or RCP and LCP) polarizations simultaneously satisfy all target specifications.

---

## Worked Examples

### Worked Example 13.1 — Weighted Phase Error vs. Complex Error in a 4-Cell Supercell
**Problem.** A 4-element uniform-amplitude reflective supercell targets $r_{\mathrm{target}} = [1, e^{-j90^\circ}, e^{-j180^\circ}, e^{-j270^\circ}]$. Full-wave simulation returns $r = [0.95 e^{j5^\circ}, 0.90 e^{-j98^\circ}, 0.60 e^{-j170^\circ}, 0.92 e^{-j276^\circ}]$. Compute (a) RMS phase error $\sigma_\phi$ (in degrees) and (b) normalized complex-response error $\epsilon_c$.

**Solution.**
(a) Wrapped phase errors: $\Delta\phi = [+5^\circ, -8^\circ, +10^\circ, -6^\circ]$.
$$\sigma_\phi = \sqrt{\frac{5^2 + (-8)^2 + 10^2 + (-6)^2}{4}} = \sqrt{\frac{25 + 64 + 100 + 36}{4}} = \sqrt{56.25} = 7.50^\circ.$$
(b) Squared complex errors $|r_n - r_{\mathrm{target},n}|^2 = |r_n|^2 + 1 - 2|r_n|\cos(\Delta\phi_n)$:
- Cell 1: $0.95^2 + 1 - 2(0.95)\cos 5^\circ = 0.0097$
- Cell 2: $0.90^2 + 1 - 2(0.90)\cos 8^\circ = 0.0275$
- Cell 3: $0.60^2 + 1 - 2(0.60)\cos 10^\circ = 0.1782$ (dominated by the $0.60$ amplitude dip!)
- Cell 4: $0.92^2 + 1 - 2(0.92)\cos 6^\circ = 0.0165$
$$\epsilon_c = \sqrt{\frac{0.0097 + 0.0275 + 0.1782 + 0.0165}{4}} = \sqrt{0.0580} = 0.241 \;(24.1\%).$$
Although $\sigma_\phi = 7.5^\circ$ looks tiny, $\epsilon_c = 24.1\%$ immediately exposes the severe resonance loss dip in Cell 3!

### Worked Example 13.2 — Group Delay from Measured Transmission Phase
**Problem.** A bandpass spatial filter exhibits unwrapped transmission phase $\phi_t = -40^\circ$ at $9.90\text{ GHz}$ and $\phi_t = -112^\circ$ at $10.10\text{ GHz}$. Estimate the average group delay $\tau_g$ at $10.00\text{ GHz}$ in nanoseconds.

**Solution.**
$$\Delta\phi = (-112^\circ) - (-40^\circ) = -72^\circ = -1.2566\text{ rad}, \qquad \Delta\omega = 2\pi(0.20 \times 10^9) = 1.2566 \times 10^9\text{ rad/s}.$$
$$\tau_g \approx -\frac{\Delta\phi}{\Delta\omega} = -\frac{-1.2566}{1.2566 \times 10^9} = 1.00\text{ ns}.$$
Notice the sign check: $\phi_t$ decreases with frequency under $e^{+j\omega t}$, giving positive physical group delay $\tau_g = +1.00\text{ ns}$.

---

## End-of-Chapter Problems

1. **Simultaneous Bandwidth Determination:** A circularly polarized reflectarray meets $|S_{11}| \le -10\text{ dB}$ over $26.0\text{–}31.0\text{ GHz}$, $3\text{ dB}$ gain flatness over $27.2\text{–}30.4\text{ GHz}$, and $\mathrm{AR}_{\mathrm{dB}} \le 3\text{ dB}$ over $26.8\text{–}29.6\text{ GHz}$. Determine the true simultaneous operating band and its fractional bandwidth.
2. **10-Log vs. 20-Log Audit:** A student computes return loss as $-10\log_{10}|S_{11}|$ and obtains $7.5\text{ dB}$. What is the actual return loss in dB, and what fraction of incident power is reflected?
3. **Weighted vs. Unweighted Phase Error:** Repeat Worked Example 13.1 assuming Cell 3 sits at the strongly illuminated center ($w_3 = 4$) while Cells 1, 2, 4 sit near the edge ($w_1 = w_2 = w_4 = 1$). How much does $\epsilon_c$ worsen?
4. **Specification Writing:** Draft a complete, publication-grade measurable specification (one paragraph + parameter table) for a $60\text{ GHz}$ automotive radar radome bandpass FSS.
5. **Companion Reference:** Review dispersion, group-delay bounds, and loss ceilings in [MetaPedia C52, L12–L13](https://aamirrashid431-hash.github.io/metapedia/).
