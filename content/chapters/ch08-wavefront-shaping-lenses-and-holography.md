---
id: ch08
part: III
number: 8
slug: wavefront-shaping-lenses-and-holography
title: "Wavefront Shaping, Metalenses & Holographic Metasurfaces"
subtitle: "Beam deflectors and splitters, hyperbolic metalens phase under e^{+jωt}, chromatic aberration and achromatic dispersion engineering, Gerchberg–Saxton holography, and OAM/Bessel/Airy structured waves"
reading_time: "45 min"
prerequisites: ["Chapter 2", "Chapter 3", "Chapter 5", "Chapter 7"]
learning_objectives:
  - "Synthesize spatially varying phase profiles under e^{+jωt} for beam deflectors, splitters, flat metalenses, axicons, and vortex/OAM beams."
  - "Evaluate metalens imaging quality via numerical aperture (NA), diffraction-limited FWHM, Strehl ratio, PSF, MTF, focusing efficiency, and chromatic focal shift."
  - "Apply dispersion engineering (group delay and group-delay dispersion) to design broadband achromatic metalenses within the delay–bandwidth bound."
  - "Formulate iterative phase-retrieval (Gerchberg–Saxton) and complex-amplitude holography, and quantify reconstruction fidelity, diffraction efficiency, and mode purity."
metapedia_links: ["C23", "C24", "C25", "C26", "C27", "C32", "C33", "C52", "C53", "L07"]
status: complete
---

# Chapter 8: Wavefront Shaping, Metalenses & Holographic Metasurfaces

## Learning Objectives

By the end of this chapter, you should be able to:
1. Write consistent $e^{+j\omega t}$ aperture phase profiles for beam steering, spherical focusing, Bessel beams, and orbital angular momentum (OAM) vortices.
2. Distinguish phase-only design metrics from complete finite-aperture optical/RF imaging metrics (PSF, MTF, Strehl ratio, and consistently defined focusing efficiency).
3. Calculate chromatic focal shift in a dispersive flat lens and formulate the group-delay condition required for achromatic focusing.
4. Design phase, amplitude, polarization, and complex-amplitude metasurface holograms while accounting for sampling, crosstalk, and speckle.

---

## 8.1 Phase-Gradient and Wavefront-Shaping Metasurfaces

A wavefront-shaping metasurface maps a prescribed spatial phase (or complex-amplitude) transformation $T(x,y) = A(x,y) e^{+j\Phi(x,y)}$ across a planar aperture by populating each lattice site $(x_n, y_n)$ with a meta-atom drawn from a pre-characterized unit-cell library—or via global inverse design [@yu2014; @khorasaninejad2017].

### Core Wavefront Applications
- **Beam deflectors and anomalous reflectors/transmitters:** Linear phase ramps $\Phi(x,y) = -k_0(x \sin\theta_s \cos\phi_s + y \sin\theta_s \sin\phi_s)$ (for normal incidence under $e^{+j\omega t}$).
- **Beam splitters and combiners:** Superposition of multiple weighted spatial-frequency gratings $T(x,y) = \sum_q w_q e^{-j\mathbf{k}_{t,q}\cdot\mathbf{r}_t}$ (requires complex amplitude + phase or iterative phase-only optimization to avoid spurious intermodulation orders).
- **Flat lenses, collimators, and wavefront correctors:** Hyperbolic, wide-field-of-view (Chevalier/doublet), and aberration-correcting phase profiles.
- **Structured-wave generators:** Non-diffracting Bessel beams (conical axicon phase), self-accelerating Airy beams (cubic phase $\Phi(x) \propto x^3$), vortex / orbital angular momentum (OAM) beams (azimuthal phase), and vector beams (spatially varying polarization).

### Four Physical Phase-Control Mechanisms
1. **Resonant phase:** Tuning geometric dimensions across an electric/magnetic resonance (compact, single-layer possible in reflection, narrowband, loss-sensitive).
2. **Huygens phase:** Balanced electric + magnetic resonances achieving $360^\circ$ transmission with minimal reflection (Chapter 2).
3. **Truncated-waveguide propagation phase:** Varying effective modal index $n_{\mathrm{eff}}(w)$ in high-index dielectric nanopillars of height $h$, giving $\Phi = -k_0 n_{\mathrm{eff}}(w) h$ (polarization-insensitive for symmetric cross sections, broadband, low loss).
4. **Pancharatnam–Berry geometric phase:** Rotating identical half-wave anisotropic elements by angle $\alpha(x,y)$ to impart $\Phi_{\mathrm{PB}} = \pm 2\alpha(x,y)$ to circularly polarized waves (Chapter 7).

### End-to-End Phase-Control Cell Workflows
- **Reflective phase-control cell:** Choose band, incidence range, polarization, and grounded substrate $\to$ sweep geometry and record **complex $S_{11}$** (never phase alone) $\to$ verify continuous phase span above an explicit amplitude floor (e.g., $|S_{11}| \ge -1.5\text{ dB}$) $\to$ check phase slope sensitivity, oblique stability, and etch tolerance $\to$ build library $\to$ validate in a finite-aperture simulation.
- **Transmissive phase-control cell:** Choose multilayer or dielectric/Huygens architecture $\to$ record full co- and cross-polarized $S_{21}, S_{11}$ from both sides if asymmetric $\to$ enforce low amplitude ripple across $360^\circ$ $\to$ include adhesives, protective coatings, and support frames $\to$ validate finite-aperture insertion loss.

---

## 8.2 Flat Metalenses and Focusing Devices

A planar **metalens** replaces curved bulk refractive optics or thick microwave dielectric lenses with an engineered phase profile [@khorasaninejad2016; @chen2020natrev].

### Hyperbolic Focusing Phase Profile ($e^{+j\omega t}$ Convention)
Consider a normally incident plane wave arriving at a planar metalens in the $z = 0$ plane that must focus constructively at the on-axis focal point $(0, 0, f)$ in a medium of refractive index $n$. Because a spherical wave propagating from $(x, y, 0)$ to $(0, 0, f)$ accumulates propagation phase lag $-k_0 n \sqrt{x^2 + y^2 + f^2}$ under $e^{+j\omega t}$, equalizing optical phase at the focus requires the metalens to impart the **hyperbolic phase advance**:

$$\Phi(x, y; \omega) = +k_0 n \left(\sqrt{x^2 + y^2 + f^2} - f\right) + \Phi_0,$$

modulo $2\pi$. *(Notice that the center $x = y = 0$ carries the least phase advance—equivalently the largest phase delay—so peripheral rays travel a longer free-space path while central rays experience greater delay inside the metalens, arriving in phase at $(0, 0, f)$.)*

### Quantitative Focusing and Imaging Metrics
For a circular metalens of diameter $D$ and focal length $f$ in medium $n$:
- **Numerical Aperture (NA):**
  $$\mathrm{NA} = n \sin\theta_{\max} = \frac{n D}{\sqrt{D^2 + 4f^2}}.$$
- **Diffraction-Limited Focal Spot Size (Abbe / Airy FWHM):**
  $$\mathrm{FWHM}_{\mathrm{ideal}} \approx \frac{0.514\,\lambda_0}{\mathrm{NA}}.$$
- **Depth of Focus (DoF):** $\mathrm{DoF} \approx \frac{n\lambda_0}{\mathrm{NA}^2}$ (paraxial approximation).
- **Point-Spread Function (PSF) & Modulation Transfer Function (MTF):** The PSF $I(x, y)$ is the focal-plane intensity distribution of an ideal point source; its normalized 2D Fourier transform magnitude gives the MTF describing contrast transfer vs. spatial frequency.
- **Strehl Ratio:** Ratio of measured peak focal intensity to that of an ideal aberration-free diffraction-limited lens of identical NA and transmitted power ($\ge 0.80$ is the Maréchal criterion for diffraction-limited performance).
- **Focusing Efficiency ($\eta_{\mathrm{foc}}$):** Fraction of incident power passing through the metalens aperture that lands inside a **clearly defined focal integration circle** (commonly diameter $3 \times \mathrm{FWHM}$ in the focal plane).

> **Reporting Rule for Metalenses.** Focusing efficiency changes dramatically depending on whether the denominator is total power incident on the aperture (absolute focusing efficiency) or total transmitted power (relative focusing efficiency), and whether the focal integration circle is $1\times$, $3\times$, or $5\times$ FWHM. Always state both the denominator and the integration aperture explicitly.

### Chromatic Aberration and Achromatic Dispersion Engineering
If a metalens implements a fixed phase profile designed at $\omega_0$ without dispersion control, the focal length shifts inversely with wavelength ($f(\lambda) \approx f_0 \lambda_0 / \lambda$), producing severe **chromatic aberration**. To keep the focus stationary across a continuous frequency band $[\omega_{\min}, \omega_{\max}]$, expand the target phase around $\omega_0$ [@chen2018nn; @shrestha2018]:

$$\Phi(r, \omega) = \Phi(r, \omega_0) + \left.\frac{\partial \Phi}{\partial \omega}\right|_{\omega_0}(\omega - \omega_0) + \frac{1}{2}\left.\frac{\partial^2 \Phi}{\partial \omega^2}\right|_{\omega_0}(\omega - \omega_0)^2 + \dots$$

Under $e^{+j\omega t}$, matching the first derivative requires every unit cell at radius $r$ to simultaneously supply both the target **phase** $\Phi(r, \omega_0)$ *and* the required **group delay**

$$\tau_g(r) = -\frac{\partial \Phi}{\partial \omega} = -\frac{n}{c_0}\left(\sqrt{r^2 + f^2} - f\right) + \tau_{g,0},$$

where $\tau_{g,0} \ge \frac{n}{c_0}(\sqrt{(D/2)^2 + f^2} - f)$ ensures physical causality ($\tau_g(r) \ge 0$ everywhere), while suppressing higher-order **group-delay dispersion (GDD)** $\partial^2\Phi/\partial\omega^2 \approx 0$. This is achieved using multi-parameter coupled dielectric resonators or integrated-resonant nanofin libraries—always bounded by the delay–bandwidth–aperture theorem of Section 3.5 [@presutti2020]. Wide-field-of-view (wide-FoV) imaging additionally requires correcting off-axis coma and astigmatism via quadratic phase profiles or cascaded doublet metalenses [@groever2017].

---

## 8.3 Metasurface Holography and Structured Waves

Metasurface holograms encode arbitrary 2D or 3D far-field/near-field intensity and polarization distributions with subwavelength pixel pitch, suppressing twin images and high-order diffraction compared with conventional spatial light modulators [@huang2018holo].

### Hologram Types and Synthesis Algorithms
- **Phase-only holograms:** Constant unit-cell amplitude ($A \approx 1$), phase retrieved iteratively via **Gerchberg–Saxton (GS)** or weighted-GS algorithms alternating between the metasurface aperture and the target reconstruction plane (via FFT for Fraunhofer far-field or angular-spectrum / Fresnel propagation for near-field planes).
- **Amplitude-only and binary holograms:** Simpler fabrication (e.g., resonant apertures) at the cost of lower diffraction efficiency.
- **Complex-amplitude holograms:** Independent pixel-by-pixel control of both $A(x,y)$ and $\Phi(x,y)$—achieved via detour phase, variable-efficiency PB nanofins, or C-shaped resonators—eliminating laser speckle and enabling multi-plane 3D reconstructions without iterative noise [@overvig2019].
- **Multiplexed holograms:** Polarization-multiplexed (independent images for $x/y$ or RCP/LCP), multiwavelength RGB holograms, and angularly multiplexed nonlocal holograms.

### Structured Wave Profiles ($e^{+j\omega t}$ Convention)
- **Vortex / Orbital Angular Momentum (OAM) beam** of topological charge $\ell \in \mathbb{Z}$ [@allen1992]:
  $$\Phi_{\mathrm{OAM}}(r, \phi) = -\ell \phi \quad \text{(or } +\ell\phi\text{ depending on twist sign)},$$
  producing a helical wavefront with a central phase singularity (doughnut intensity null). Key metric: **OAM mode purity**, computed by projecting the complex field at the observation plane onto azimuthal harmonics $e^{-jm\phi}$:
  $$P_\ell = \frac{|c_\ell|^2}{\sum_{m=-\infty}^{\infty} |c_m|^2}, \qquad c_m = \frac{1}{2\pi}\int_0^{2\pi} E(r_0, \phi) e^{+jm\phi}\,d\phi.$$
- **Bessel (quasi-non-diffracting) beam (axicon):** Linear radial phase $\Phi_{\mathrm{Bessel}}(r) = +k_0 r \sin\theta_B$, sustaining a tight central core over an extended propagation range $z_{\max} \approx \frac{D}{2\tan\theta_B}$.
- **Airy (self-accelerating curved-trajectory) beam:** Cubic phase $\Phi_{\mathrm{Airy}}(x) = \alpha x^3$ paired with an exponentially tapered amplitude envelope.

### Holography Performance Metrics
Diffraction efficiency, reconstruction fidelity (NRMSE / correlation / SSIM), image contrast and uniformity, signal-to-noise ratio (SNR), OAM/structured mode purity, inter-channel polarization or wavelength crosstalk, viewing angle, and reconstruction distance.

---

## Worked Examples

### Worked Example 8.1 — Designing a 28 GHz Microwave Metalens
**Problem.** A planar transmissive 28 GHz metalens ($\lambda_0 = 10.71\text{ mm}$) in free space ($n = 1$) has diameter $D = 150\text{ mm}$ ($14\,\lambda_0$) and focal length $f = 100\text{ mm}$.
(a) Compute its NA, ideal focal-spot FWHM, and total center-to-edge phase span (in full $2\pi$ zones).
(b) Compute the maximum radial phase gradient at the lens rim ($r = D/2 = 75\text{ mm}$) and verify the maximum allowable unit-cell pitch $p$ to sample the rim with at least 4 cells per $2\pi$ zone.

**Solution.**
(a) Numerical aperture and spot size:
$$\mathrm{NA} = \frac{D}{\sqrt{D^2 + 4f^2}} = \frac{150}{\sqrt{150^2 + 4(100)^2}} = \frac{150}{250} = 0.600 \quad (\theta_{\max} = 36.87^\circ),$$
$$\mathrm{FWHM}_{\mathrm{ideal}} \approx \frac{0.514 \times 10.71\text{ mm}}{0.600} = 9.18\text{ mm}.$$
Center-to-edge path difference: $\Delta L = \sqrt{75^2 + 100^2} - 100 = 125 - 100 = 25.0\text{ mm}$.
Total phase span:
$$\Delta\Phi_{\max} = k_0 \Delta L = 2\pi \frac{25.0}{10.71} = 2.334 \times (2\pi) = 840^\circ.$$
(b) Radial phase gradient at $r = 75\text{ mm}$:
$$\left.\frac{d\Phi}{dr}\right|_{r=D/2} = k_0 \frac{r}{\sqrt{r^2 + f^2}} = k_0 \cdot \mathrm{NA} = 0.600\,k_0.$$
Thus one full $2\pi$ Fresnel zone at the rim spans $\Lambda_{\mathrm{rim}} = \frac{\lambda_0}{\mathrm{NA}} = \frac{10.71}{0.600} = 17.85\text{ mm}$. To sample the rim with $\ge 4$ meta-atoms per $2\pi$ wrap, the unit-cell pitch must satisfy
$$p \le \frac{\Lambda_{\mathrm{rim}}}{4} = 4.46\text{ mm} \;(0.416\,\lambda_0).$$
Notice that sampling the steepest rim phase gradient—not just normal-incidence subwavelength intuition—dictates the required unit-cell pitch of a high-NA metalens!

### Worked Example 8.2 — Chromatic Focal Shift of a Narrowband Metalens
**Problem.** The $28\text{ GHz}$ metalens of Worked Example 8.1 is implemented with dispersionless geometric-phase elements (fixed phase map $\Phi(r)$ independent of frequency). Calculate its paraxial focal length at $f_L = 25\text{ GHz}$ and $f_H = 31\text{ GHz}$.

**Solution.**
In the paraxial limit ($\Phi(r) \approx \frac{k_0 r^2}{2f_0} = \frac{\pi r^2}{\lambda_0 f_0}$), holding $\Phi(r)$ fixed implies $\lambda f(\lambda) = \lambda_0 f_0$, or equivalently $f_{\mathrm{focal}}(\nu) = f_0 \frac{\nu}{\nu_0}$ (focal length scales **linearly** with frequency $\nu$, opposite to glass lenses!):
- At $25\text{ GHz}$: $f_{\mathrm{focal}} = 100\text{ mm} \times \frac{25}{28} = 89.3\text{ mm}$ ($-10.7\text{ mm}$ shift).
- At $31\text{ GHz}$: $f_{\mathrm{focal}} = 100\text{ mm} \times \frac{31}{28} = 110.7\text{ mm}$ ($+10.7\text{ mm}$ shift).
Compare this $21.4\text{ mm}$ focal shift against the depth of focus $\mathrm{DoF} \approx \lambda_0/\mathrm{NA}^2 = 10.71/0.36 = 29.8\text{ mm}$—showing that for this moderate aperture, a $\pm 10\%$ bandwidth barely remains within one DoF, whereas larger apertures or higher NAs immediately require group-delay dispersion engineering.

---

## End-of-Chapter Problems

1. **High-NA Rim Sampling Limit:** A visible optical metalens ($\lambda_0 = 532\text{ nm}$) in air has $\mathrm{NA} = 0.90$. Calculate the minimum Fresnel zone period $\Lambda_{\mathrm{rim}}$ at the lens edge and explain why 2-bit phase quantization ($4$ cells per $2\pi$) demands a sub-$150\text{ nm}$ lattice pitch.
2. **Achromatic Group-Delay Profile:** For the $28\text{ GHz}$ metalens in Worked Example 8.1 ($D = 150\text{ mm}, f = 100\text{ mm}$), calculate the required center-to-edge group delay difference $\Delta\tau_g$ in picoseconds to eliminate chromatic focal shift across $25\text{–}31\text{ GHz}$.
3. **OAM Mode Purity Calculation:** A 4-sector ($2$-bit quantized) reflective metasurface approximates an $\ell = 1$ vortex phase ($\Phi = 0, -\pi/2, -\pi, -3\pi/2$ in the four quadrants). Compute the Fourier expansion coefficients $c_m$ for $m = -3, -2, -1, 0, +1, +2, +3$ and determine the exact $\ell = 1$ mode purity $P_1$.
4. **Complex vs. Phase-Only Hologram:** Contrast Gerchberg–Saxton phase-only holography with complex-amplitude holography in terms of diffraction efficiency, reconstruction speckle, and unit-cell library dimensionality.
5. **Companion Lab:** Explore flat-lens phase synthesis, OAM vortex generation, and achromatic group-delay bounds in [MetaPedia C32–C33, C52–C53, L07](https://aamirrashid431-hash.github.io/metapedia/).
