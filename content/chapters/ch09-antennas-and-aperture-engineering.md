---
id: ch09
part: III
number: 9
slug: antennas-and-aperture-engineering
title: "Antenna & Aperture Engineering: Reflectarrays, Transmitarrays & Leaky-Wave Surfaces"
subtitle: "Array-factor theory, reflectarray/transmitarray phase synthesis under e^{+jωt}, f/D spillover–taper optimization, aperture efficiency decomposition, leaky-wave/holographic antennas, and Fabry–Pérot cavities"
reading_time: "45 min"
prerequisites: ["Chapter 2", "Chapter 5", "Chapter 8"]
learning_objectives:
  - "Formulate array-factor and reflectarray/transmitarray phase-compensation equations consistently under e^{+jωt}."
  - "Decompose total aperture efficiency into illumination, spillover, phase, polarization, blockage, and dissipative loss sub-efficiencies and optimize the focal-to-diameter (f/D) ratio."
  - "Design modulated-impedance leaky-wave, holographic surface-wave-fed, and Fabry–Pérot resonant-cavity metasurface antennas."
  - "Distinguish directivity, gain, and realized gain, and quantify half-power beamwidth, sidelobe level, scan loss, and scan blindness."
metapedia_links: ["C32", "C57", "C58", "C59", "C83"]
status: complete
---

# Chapter 9: Antenna & Aperture Engineering: Reflectarrays, Transmitarrays & Leaky-Wave Surfaces

## Learning Objectives

By the end of this chapter, you should be able to:
1. Synthesize exact element phase distributions for spatially fed reflectarrays and transmitarrays under $e^{+j\omega t}$, accounting for feed phase center and oblique local incidence.
2. Quantify the trade-off between feed spillover efficiency and illumination taper efficiency as a function of $f/D$ ratio and feed pattern factor $q_f$.
3. Explain the radiation physics of leaky-wave antennas, holographic impedance-modulated surfaces, Fabry–Pérot cavity superstrates, and metasurface-assisted low-profile patch arrays.
4. Report antenna gain, realized gain, radiation/total/aperture efficiency, beamwidth, sidelobe level, and scan loss cleanly per IEEE Std 145 [@ieee145].

---

## 9.1 Taxonomy of Metasurface Antenna Architectures

Metasurfaces transform antenna engineering by acting as planar spatially fed apertures, guided-to-radiated wave launchers, low-profile impedance ground planes, partially reflective superstrates, or multifunctional radomes [@balanis2016; @huang2008reflectarray; @glybovski2016]:

- **Reflectarrays and metasurface reflectors:** Planar grounded arrays illuminated by a primary feed horn, emulating a parabolic dish without curved machining.
- **Transmitarrays and antenna metalenses:** Transmissive multilayer or Huygens apertures illuminated from behind, eliminating feed blockage.
- **Leaky-wave and holographic surface-wave antennas:** Ultra-low-profile apertures excited by an integrated surface-wave launcher (e.g., monopole or waveguide slot), progressively coupling a bound TM/TE surface wave into a directional far-field beam via periodic impedance modulation [@fong2010].
- **Fabry–Pérot resonant-cavity (FPC) antennas:** A partially reflective metasurface superstrate placed $\approx \lambda_0/2$ (or subwavelength AMC-assisted height) above a ground plane and primary radiator to multiply directivity [@feresidis2005].
- **Metasurface-assisted patches, EBG decouplers & shared-aperture arrays:** Low-profile AMC-backed dipoles, broadband mushroom-loaded patches, MIMO mutual-coupling decoupling superstrates [@alibakhshikenari2020], dual-polarized / circularly polarized, multibeam, and beam-scanning apertures.

---

## 9.2 Array-Factor Theory and Reflectarray / Transmitarray Synthesis

For $N$ radiating or re-radiating elements located at positions $\mathbf{r}_n$ with complex excitation weights $w_n = |w_n| e^{j\psi_n}$, the idealized **array factor** in far-field observation direction $\hat{\mathbf{u}} = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)$ under $e^{+j\omega t}$ is [@balanis2016; @hansen2009]

$$\mathrm{AF}(\hat{\mathbf{u}}) = \sum_{n=1}^{N} w_n \, e^{+j k_0 \hat{\mathbf{u}} \cdot \mathbf{r}_n}.$$

The total radiated pattern factors approximately as $\mathbf{E}_{\mathrm{tot}}(\hat{\mathbf{u}}) \approx \mathbf{E}_{\mathrm{elem}}(\hat{\mathbf{u}})\,\mathrm{AF}(\hat{\mathbf{u}})$ only when mutual coupling and edge perturbations are weak enough that all elements share a common embedded element pattern.

### Reflectarray and Transmitarray Phase-Compensation Law ($e^{+j\omega t}$)
Consider a feed horn whose phase center sits at position $\mathbf{r}_f$, illuminating the $n$-th unit cell at $\mathbf{r}_n$ on the aperture plane $z = 0$. The spherical wave arriving from the feed reaches element $n$ with propagation phase lag $-k_0 |\mathbf{r}_n - \mathbf{r}_f|$. To collimate the outgoing wavefront into desired far-field beam direction $\hat{\mathbf{u}}_0$, the total phase $\psi_n + k_0 \hat{\mathbf{u}}_0 \cdot \mathbf{r}_n$ must be constant across all $n$. Hence the required reflection (or transmission) phase imparted by unit cell $n$ is [@huang2008reflectarray]

$$\phi_n = k_0 \left( |\mathbf{r}_n - \mathbf{r}_f| - \hat{\mathbf{u}}_0 \cdot \mathbf{r}_n \right) + \phi_0 \pmod{2\pi},$$

where $\phi_0$ is a free constant reference phase that can be optimized globally to minimize the average phase error or center the element library away from lossy resonant dips!

### Practical Finite-Aperture Synthesis Workflow
1. **Model the actual feed:** Measure or simulate the feed horn's 3D co-/cross-polarized pattern and exact phase center $\mathbf{r}_f$ (often slightly inside the horn aperture and frequency-dependent).
2. **Account for local oblique incidence:** Outer elements see incidence angles of $25^\circ\text{–}45^\circ$ and rotated local TE/TM polarizations; index the unit-cell phase lookup table by local angle $(\theta_{i,n}, \phi_{i,n})$, not normal incidence alone.
3. **Optimize $f/D$ ratio:** Choose focal-distance-to-diameter ratio $f/D$ (typically $0.6\text{–}1.0$) to balance feed spillover against edge illumination taper.
4. **Mitigate feed blockage (reflectarrays):** Use an offset-fed geometry ($\theta_{\mathrm{feed}} \approx 15^\circ\text{–}25^\circ$) to prevent the horn and support struts from shadowing the center of the aperture.
5. **Validate finite aperture:** Simulate the full illuminated aperture (via MoM, FEM/FDTD, or domain decomposition / SCT) to capture edge diffraction, mutual coupling, and cross-polarization.

---

## 9.3 Leaky-Wave, Holographic, and Fabry–Pérot Metasurface Antennas

### Modulated-Impedance Leaky-Wave and Holographic Antennas
Instead of requiring a bulky elevated feed horn ($f/D \sim 0.8$), a **holographic metasurface antenna** places a compact surface-wave launcher directly inside the plane of the aperture [@fong2010]. A surface wave with propagation constant $\beta_{\mathrm{sw}} > k_0$ travels along a sinusoidally modulated surface reactance:

$$X_s(x) = X_0 \left[ 1 + M \cos\!\left(\frac{2\pi x}{\Lambda}\right) \right],$$

where $X_0$ is average inductive reactance, $M$ is modulation depth, and $\Lambda$ is modulation period. Floquet modulation couples the bound surface wave into the $n = -1$ fast leaky radiating harmonic with longitudinal wavenumber $\beta_{-1} = \beta_{\mathrm{sw}} - \frac{2\pi}{\Lambda} < k_0$, radiating a pencil beam at elevation angle

$$\sin\theta_{\mathrm{rad}} \approx \frac{\beta_{\mathrm{sw}} - 2\pi/\Lambda}{k_0}.$$

Notice two critical properties:
- **Frequency beam scanning:** Because $\beta_{\mathrm{sw}}(\omega)$ is dispersive, varying frequency naturally steers $\theta_{\mathrm{rad}}$ without active phase shifters (useful for frequency-scanning radar, but causing **beam squint** in wideband communications).
- **Open-stopband mitigation:** At broadside radiation ($\theta_{\mathrm{rad}} = 0^\circ$, where $\beta_{\mathrm{sw}} = 2\pi/\Lambda$), counter-propagating reflections interfere constructively and create an impedance stopband unless unit-cell asymmetry or quarter-wave balancing is engineered.

### Fabry–Pérot Cavity (FPC) Antennas
Placing a partially reflective metasurface (reflectance $|R_{\mathrm{PRS}}| \approx 0.7\text{–}0.95$, reflection phase $\phi_{\mathrm{PRS}}$) at height $h$ above a ground plane (reflection phase $\phi_{\mathrm{GND}} = \pi$ for PEC, or $0$ for AMC) creates a resonant cavity whose broadside resonance condition is [@feresidis2005]

$$\phi_{\mathrm{PRS}} + \phi_{\mathrm{GND}} - 2 k_0 h = 2\pi m \quad (m = 0, \pm 1, \dots).$$

Using a standard PEC ground plane gives $h \approx \lambda_0/2$, whereas replacing the ground with an AMC or engineering positive-slope PRS phase reduces profile height to $\lambda_0/4$ or thinner. Maximum broadside directivity increases with $|R_{\mathrm{PRS}}|$ as $D_{\max} \propto \frac{1 + |R_{\mathrm{PRS}}|}{1 - |R_{\mathrm{PRS}}|}$, trading off directly against $3\text{ dB}$ gain bandwidth $\mathrm{FBW} \propto \frac{1 - |R_{\mathrm{PRS}}|}{\sqrt{|R_{\mathrm{PRS}}|}}$ (a direct manifestation of the gain–bandwidth product).

---

## 9.4 Rigorous Antenna & Aperture Performance Metrics

Per IEEE Std 145 [@ieee145], antenna efficiency and gain terms are **never interchangeable**:

1. **Directivity ($D$), Gain ($G$), and Realized Gain ($G_{\mathrm{real}}$):**
   $$D(\theta, \phi) = \frac{4\pi U(\theta, \phi)}{P_{\mathrm{rad}}}, \qquad G(\theta, \phi) = \eta_{\mathrm{rad}} D(\theta, \phi), \qquad G_{\mathrm{real}}(\theta, \phi) = (1 - |\Gamma_{\mathrm{in}}|^2)\,G(\theta, \phi),$$
   where $U(\theta, \phi)$ is radiation intensity, $P_{\mathrm{rad}}$ is total radiated power, $\eta_{\mathrm{rad}} = P_{\mathrm{rad}} / P_{\mathrm{acc}}$ is radiation efficiency, and $\eta_{\mathrm{tot}} = (1 - |\Gamma_{\mathrm{in}}|^2)\eta_{\mathrm{rad}}$ is total efficiency including input impedance mismatch ($S_{11}$).
2. **Effective Aperture and Aperture Efficiency ($\eta_{\mathrm{ap}}$):**
   $$A_e = \frac{\lambda_0^2 G}{4\pi}, \qquad \eta_{\mathrm{ap}} = \frac{A_e}{A_{\mathrm{phys}}} = \frac{G}{4\pi A_{\mathrm{phys}} / \lambda_0^2}.$$
   For a spatially fed reflectarray or transmitarray, engineering bookkeeping decomposes aperture efficiency into six physical sub-factors [@huang2008reflectarray]:
   $$\eta_{\mathrm{ap}} \approx \eta_{\mathrm{illum}} \cdot \eta_{\mathrm{spill}} \cdot \eta_{\mathrm{phase}} \cdot \eta_{\mathrm{pol}} \cdot \eta_{\mathrm{blockage}} \cdot \eta_{\mathrm{loss}},$$
   where:
   - $\eta_{\mathrm{spill}}$: fraction of feed power intercepted by the finite aperture (improves as $f/D$ decreases);
   - $\eta_{\mathrm{illum}}$ (taper efficiency): uniformity of amplitude illumination across the aperture (improves as $f/D$ increases);
   - $\eta_{\mathrm{phase}}$: efficiency retained after phase-quantization, limited phase range, and frequency phase errors ($\approx e^{-\sigma_\phi^2}$ for small RMS phase error $\sigma_\phi$ in radians, Ruze's formula);
   - $\eta_{\mathrm{pol}}$: co-polarized power purity;
   - $\eta_{\mathrm{blockage}}$: shadowing by feed horn and struts ($\approx 1$ for offset-fed reflectarrays and transmitarrays);
   - $\eta_{\mathrm{loss}}$: unit-cell conductor, dielectric, and reflection/insertion loss.
3. **Beamwidth, Sidelobe Level (SLL), Front-to-Back Ratio, and Scan Loss:**
   - **Half-power beamwidth (HPBW):** Angular separation between the two $-3\text{ dB}$ points flanking the main beam peak.
   - **Sidelobe level:** $\mathrm{SLL}_{\mathrm{dB}} = 20\log_{10}\!\left(|E_{\mathrm{side,max}}|/|E_{\mathrm{main,max}}|\right)$ (define the main-lobe angular exclusion region and co-/cross-polar basis explicitly).
   - **Scan loss:** $L_{\mathrm{scan}}(\theta_s) = G(0) - G(\theta_s)$ in dB (an ideal planar aperture suffers at least the projected-area $\cos\theta_s$ foreshortening loss, $-10\log_{10}(\cos\theta_s)$, plus element-pattern roll-off and mismatch).
   - **Scan blindness:** Sharp gain collapse at specific scan angles caused by Floquet excitation of a substrate surface-wave mode.
   - **Beam-pointing error:** $\Delta\theta = \theta_{\mathrm{measured}} - \theta_{\mathrm{target}}$.

---

## Worked Examples

### Worked Example 9.1 — Complete Aperture Efficiency Budget of a 28 GHz Reflectarray
**Problem.** A circular $28\text{ GHz}$ ($\lambda_0 = 10.71\text{ mm}$) center-fed reflectarray has diameter $D = 200\text{ mm}$ ($A_{\mathrm{phys}} = \pi (0.10)^2 = 0.03142\text{ m}^2$). Sub-efficiency characterization yields: spillover $\eta_{\mathrm{spill}} = 0.88$, illumination taper $\eta_{\mathrm{illum}} = 0.84$, RMS phase error $\sigma_\phi = 18^\circ$ ($0.314\text{ rad}$), polarization efficiency $\eta_{\mathrm{pol}} = 0.98$, feed blockage $\eta_{\mathrm{blockage}} = 0.95$, and average unit-cell reflection loss $0.6\text{ dB}$ ($\eta_{\mathrm{loss}} = 10^{-0.6/10} = 0.871$). Compute (a) the ideal uniform-aperture directivity $D_{\max}$, (b) the phase efficiency $\eta_{\mathrm{phase}}$ and total aperture efficiency $\eta_{\mathrm{ap}}$, and (c) the expected antenna gain $G$ in dBi.

**Solution.**
(a) Maximum uniform-aperture directivity:
$$D_{\max} = \frac{4\pi A_{\mathrm{phys}}}{\lambda_0^2} = \frac{4\pi (0.03142)}{(0.01071)^2} = 3441.5 \implies 10\log_{10}(3441.5) = 35.37\text{ dBi}.$$
(b) Phase efficiency (Ruze estimate):
$$\eta_{\mathrm{phase}} \approx e^{-\sigma_\phi^2} = e^{-(0.314)^2} = e^{-0.0987} = 0.906.$$
Total aperture efficiency:
$$\eta_{\mathrm{ap}} = 0.88 \times 0.84 \times 0.906 \times 0.98 \times 0.95 \times 0.871 = 0.543 \;(54.3\%).$$
(c) Expected antenna gain:
$$G = \eta_{\mathrm{ap}} D_{\max} = 0.543 \times 3441.5 = 1869 \implies 10\log_{10}(1869) = 32.72\text{ dBi}.$$
Notice how six individually modest losses ($0.5\text{–}0.8\text{ dB}$ each) compound to $2.65\text{ dB}$ below the uniform-aperture ceiling—highlighting why unit-cell loss alone never predicts reflectarray gain!

### Worked Example 9.2 — Reflectarray Element Phase Calculation
**Problem.** In the $28\text{ GHz}$ reflectarray above, the feed horn sits on-axis at $\mathbf{r}_f = (0, 0, 160\text{ mm})$ ($f/D = 0.8$). Compute the required reflection phase $\phi_n$ (wrapped to $[0^\circ, 360^\circ)$, with $\phi_0 = 0^\circ$) for an element at $\mathbf{r}_n = (60\text{ mm}, 0, 0)$ to form a beam steered to $\theta_0 = +20^\circ, \phi_0 = 0^\circ$.

**Solution.**
1. Feed-to-cell path length:
   $$|\mathbf{r}_n - \mathbf{r}_f| = \sqrt{60^2 + 0^2 + 160^2} = \sqrt{29200} = 170.88\text{ mm}.$$
2. Beam projection:
   $$\hat{\mathbf{u}}_0 \cdot \mathbf{r}_n = x_n \sin 20^\circ = 60 \times 0.3420 = 20.52\text{ mm}.$$
3. Required phase under $e^{+j\omega t}$:
   $$\phi_n = \frac{360^\circ}{10.71\text{ mm}} (170.88 - 20.52)\text{ mm} = 33.613^\circ/\text{mm} \times 150.36\text{ mm} = 5054.1^\circ \equiv 14.1^\circ \pmod{360^\circ}.$$

---

## End-of-Chapter Problems

1. **$f/D$ Spillover vs. Taper Trade-Off:** A center-fed circular reflectarray of diameter $D$ is illuminated by a horn whose power pattern is $\cos^{2q_f}(\theta_f)$ with $q_f = 6$. Compute the edge taper (in dB) at the aperture rim for $f/D = 0.5, 0.8, 1.2$, and explain quantitatively why $f/D \approx 0.7\text{–}0.9$ typically maximizes $\eta_{\mathrm{spill}} \cdot \eta_{\mathrm{illum}}$.
2. **Transmitarray vs. Reflectarray Bandwidth:** Explain why an identical aperture diameter $D$ with the same $f/D$ ratio suffers **differential spatial phase delay** bandwidth degradation at large electrical apertures ($D > 20\lambda_0$), and compute the fractional frequency shift that creates a $90^\circ$ edge phase error for a $30\lambda_0$ reflectarray with $f/D = 0.8$.
3. **Holographic Leaky-Wave Beam Squint:** A modulated-impedance leaky-wave metasurface operates at $f_0 = 15\text{ GHz}$ with effective surface-wave refractive index $n_{\mathrm{sw}} = \beta_{\mathrm{sw}}/k_0 = 1.35$ (assumed weakly dispersive) and modulation period $\Lambda = 16.0\text{ mm}$. Compute the radiation angle $\theta_{\mathrm{rad}}$ at $14\text{ GHz}$, $15\text{ GHz}$, and $16\text{ GHz}$.
4. **Fabry–Pérot Gain–Bandwidth Trade-Off:** A broadside FPC metasurface antenna operates at $10\text{ GHz}$ with a lossless PRS having $|R_{\mathrm{PRS}}| = 0.85$ and $\phi_{\mathrm{PRS}} = 160^\circ$ over a PEC ground plane. Calculate the cavity height $h$, the directivity enhancement factor over the primary feed alone, and the approximate $3\text{ dB}$ gain bandwidth.
5. **Companion Reference:** Explore holographic leaky-wave surfaces, AMC-backed antennas, and finite-array truncation effects in [MetaPedia C57–C59, C83](https://aamirrashid431-hash.github.io/metapedia/).
