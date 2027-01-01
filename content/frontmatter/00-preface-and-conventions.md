---
id: preface
title: "Preface, Notation & Design Philosophy"
subtitle: "How to read, model, verify, and engineer electromagnetic metasurfaces from first principles to measured systems"
status: complete
---

# Preface, Notation & Design Philosophy

## Purpose and Scope

An **electromagnetic metasurface** is a two-dimensional or electrically thin engineered array of subwavelength or wavelength-scale scatterers (*meta-atoms*) whose collective electromagnetic response imposes controlled transformations on incident, reflected, transmitted, or guided waves [@holloway2012; @glybovski2016; @achouri2021book]. Depending on the operating frequency regime—spanning radio frequency (RF), microwave, millimeter-wave, terahertz, infrared, and visible optics—a metasurface can manipulate phase, amplitude, polarization, effective surface impedance, dispersion, propagation direction, scattering, absorption, thermal emission, or nonlinear wave-matter coupling.

The word *surface* is functional rather than strictly geometric. A practical metasurface may incorporate multiple patterned metallic or dielectric layers, dielectric spacers, conductive vias, DC bias networks, active semiconductor switches, encapsulation layers, and a conducting ground plane. Its physical thickness may be non-negligible compared with the free-space wavelength, particularly in wideband microwave absorbers and multilayer transmitarrays.

This textbook unifies three pillars that are too often taught in isolation:

1. **Electromagnetic theory and fundamental physical bounds** (Part I), establishing what wave transformations are physically admissible under Maxwell's equations, passivity, reciprocity, and causality.
2. **Meta-atom architectures, materials, and computational electromagnetics** (Part II), connecting physical scatterers to periodic Bloch–Floquet analysis, full-wave solvers, multiscale domain decomposition, and parameter retrieval.
3. **Functional metasurfaces and performance engineering** (Parts III–IV), mapping 17 application families onto disciplined metric definitions, multi-objective optimization, tolerance engineering, VNA/free-space/near-field experimental validation, and fair literature benchmarking.

> **Guiding Thesis.** *A metasurface is not designed by selecting a novel geometry and admiring a colorful unit-cell phase curve. The unit cell is the alphabet; the finite surface is the sentence; the measured system performance is the meaning.*

---

## The Organizing Chain of Metasurface Engineering

Every rigorous metasurface study—whether an academic dissertation, an IEEE transaction manuscript, or an industrial hardware prototype—should make the following causal chain explicit:

$$\text{Application requirement} \;\longrightarrow\; \text{Physical mechanism \& bound} \;\longrightarrow\; \text{Mathematical sheet model} \;\longrightarrow\; \text{Unit-cell architecture} \;\longrightarrow\; \text{Finite-aperture behavior} \;\longrightarrow\; \text{Measured system performance}$$

This textbook separates five levels of physical description:

| Level | Core Engineering Question | Typical Models & Tools |
| :--- | :--- | :--- |
| **Field level** | What electromagnetic fields satisfy Maxwell's equations and boundary conditions? | Analytical EM, FEM, FDTD, integral equations |
| **Surface level** | What macroscopic boundary jump or constitutive response does the sheet impose? | GSTCs, surface susceptibility tensors, impedance/admittance sheets |
| **Cell level** | How does one periodic scatterer respond across frequency, angle, and polarization? | Unit-cell FEM/FDTD/MoM/RCWA, Floquet ports |
| **Array level** | How do finite, non-identical cells interact and form a macroscopic wavefront? | Array theory, MoM, domain decomposition / SCT, full-wave finite-array solvers |
| **System level** | Does the fabricated device satisfy its real operating objective under tolerances? | Link budgets, anechoic/VNA measurements, imaging, radar, or sensing tests |

### Six-Step Hierarchy of Design Fidelity

Use the least computationally expensive model capable of answering the current design question, and escalate fidelity whenever its underlying assumptions break down:

1. **Analytical estimate:** physical bounds (Rozanov, Bode–Fano, Floquet grating-lobe cutoff), resonant length scale, required phase gradient, and aperture size.
2. **Periodic unit-cell simulation:** complex co- and cross-polarized scattering parameters ($S_{11}, S_{21}$) under specified incidence angle and polarization.
3. **Extracted surface model:** equivalent surface impedance $Z_s$, admittance $Y_s$, susceptibility tensors $\overline{\overline{\chi}}$, or equivalent RLC/transmission-line circuit.
4. **Supercell and finite-array simulation:** local-periodic-approximation breakdown, mutual coupling, edge diffraction, feed illumination taper, and blockage.
5. **Prototype measurement:** actual conductor roughness, dielectric dispersion, fabrication tolerances, bias-network parasitics, and calibration uncertainty.
6. **System-level verification:** realized gain, aperture efficiency, scan loss, image reconstruction fidelity, RCS redistribution, sensing limit of detection (LOD), or wireless link throughput.

### Three Non-Negotiable Principles

- **Unit-cell results do not establish finite-array or system performance.** A periodic cell with ideal $360^\circ$ phase coverage can yield poor aperture efficiency once feed spillover, phase quantization, mutual coupling, edge truncation, and ohmic loss are accounted for.
- **No single metric defines a useful device.** Bandwidth, efficiency, angular stability, polarization purity, electrical thickness, loss, fabrication tolerance, and bias complexity compete along physical Pareto fronts.
- **A new resonator shape is not scientific novelty.** Changing a square patch into a floral or fractal motif without introducing a new physical mechanism, architecture, operating capability, validated performance improvement, or system-level advantage does not constitute a meaningful research contribution.

---

## Global Conventions and Notation

To prevent the sign-convention errors that frequently arise when mixing IEEE/RF and optics papers, **this entire textbook adheres strictly to the engineering time-harmonic convention $e^{+j\omega t}$** (matching [MetaPedia](https://aamirrashid431-hash.github.io/metapedia/)):

- **Time-harmonic fields:** $\mathcal{E}(\mathbf{r}, t) = \operatorname{Re}\!\left\{\mathbf{E}(\mathbf{r}) e^{+j\omega t}\right\}$.
- **Forward plane wave along $+\hat{\mathbf{k}}$:** $\mathbf{E}(\mathbf{r}) = \mathbf{E}_0 e^{-j\mathbf{k}\cdot\mathbf{r}}$, accumulating phase lag ($-k r$) with propagation distance $r$.
- **Complex permittivity (passive lossy medium):** $\epsilon_c = \epsilon' - j\epsilon'' - j\frac{\sigma}{\omega} = \epsilon'(1 - j\tan\delta_{\mathrm{eff}})$ with $\epsilon'' \ge 0$ and $\sigma \ge 0$.
- **Complex scattering coefficients:** $\Gamma = |\Gamma| e^{+j\phi_r}$ and $T = |T| e^{+j\phi_t}$.
- **Phase-gradient law under $e^{+j\omega t}$:** Imposing a phase profile $e^{+j\Phi(x)}$ on an incident wave $e^{-jk_0 x \sin\theta_i}$ shifts the tangential wavevector by $-\nabla_t\Phi$, yielding $k_0(\sin\theta_r - \sin\theta_i) = -\frac{d\Phi}{dx}$ (see Chapter 5 for the explicit sign conversion to the optics $e^{-j\omega t}$ convention).
- **Group delay:** $\tau_g = -\frac{d\phi}{d\omega}$, positive for causal passive propagation delay.

| Symbol | Meaning | SI Units |
| :--- | :--- | :--- |
| $f, \omega$ | Frequency ($f$) and angular frequency ($\omega = 2\pi f$) | $\text{Hz},\;\text{rad/s}$ |
| $c_0, \lambda_0, k_0$ | Free-space speed of light ($2.99792458\times 10^8\text{ m/s}$), wavelength ($\lambda_0 = c_0/f$), wavenumber ($k_0 = 2\pi/\lambda_0$) | $\text{m/s},\;\text{m},\;\text{rad/m}$ |
| $\epsilon_0, \mu_0, \eta_0$ | Free-space permittivity ($8.854\times 10^{-12}$), permeability ($4\pi\times 10^{-7}$), intrinsic impedance ($\eta_0 = \sqrt{\mu_0/\epsilon_0} \approx 376.73\,\Omega$) | $\text{F/m},\;\text{H/m},\;\Omega$ |
| $\mathbf{E}, \mathbf{H}, \mathbf{D}, \mathbf{B}$ | Electric field, magnetic field, electric flux density, magnetic flux density | $\text{V/m},\;\text{A/m},\;\text{C/m}^2,\;\text{T}$ |
| $\mathbf{J}_s, \mathbf{M}_s$ | Effective electric and magnetic surface current densities | $\text{A/m},\;\text{V/m}$ |
| $\mathbf{P}, \mathbf{M}$ | Effective surface electric and magnetic polarization densities (in GSTCs) | $\text{C/m},\;\text{A}$ |
| $\overline{\overline{\chi}}_{ee}, \overline{\overline{\chi}}_{mm}, \overline{\overline{\chi}}_{em}, \overline{\overline{\chi}}_{me}$ | Electric, magnetic, and magnetoelectric surface susceptibility tensors | $\text{m}$ (standard GSTC normalization) |
| $Z_s, Y_s$ | Effective surface impedance and surface admittance ($Y_s = Z_s^{-1}$) | $\Omega,\;\text{S}$ |
| $(\theta_i, \phi_i), (\theta_s, \phi_s)$ | Incident and scattered/observed elevation and azimuth angles | $\text{rad}$ or $\text{deg}$ |
| $p, p_x, p_y$ | Unit-cell lattice period(s) | $\text{m}$ |
| $P_{\mathrm{inc}}, P_{\mathrm{refl}}, P_{\mathrm{trans}}, P_{\mathrm{abs}}$ | Incident, reflected, transmitted, and absorbed powers | $\text{W}$ |
| $R, T, A$ | Normalized reflectance, transmittance, and absorptance ($A = 1 - R - T$) | dimensionless |
| $S_{ij}, \mathbf{J}, \mathbf{M}$ | Scattering parameters, Jones matrix, Mueller matrix | dimensionless |
| $D, G, G_{\mathrm{real}}$ | Directivity, antenna gain, and realized gain | dimensionless or $\text{dBi}$ |
| $\eta_{\mathrm{rad}}, \eta_{\mathrm{tot}}, \eta_{\mathrm{ap}}$ | Radiation, total, and aperture efficiencies | dimensionless or $\%$ |

---

## Companion Open Resources

Every chapter in this textbook cross-links directly to two companion platforms curated by Dr. Aamir Rashid:
- **[MetaPedia](https://aamirrashid431-hash.github.io/metapedia/):** Open theoretical encyclopedia of 84 core metasurface concepts (`C01`–`C84`) and 15 fundamental physical limits (`L01`–`L15`).
- **[MetaLab](https://aamirrashid431-hash.github.io/metalab/):** Interactive browser-based electromagnetic calculators and visualizers for hands-on experimentation alongside end-of-chapter problems.
