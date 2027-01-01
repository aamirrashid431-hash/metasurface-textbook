---
id: ch07
part: III
number: 7
slug: filtering-absorbing-and-polarization-surfaces
title: "Frequency-Selective, Absorbing & Polarization-Control Metasurfaces"
subtitle: "Spatial filters (FSS), broadband and circuit-analog absorbers, shielding effectiveness, anisotropic waveplates, Pancharatnam–Berry geometric phase derivation, and PCR/AR/XPD analysis"
reading_time: "45 min"
prerequisites: ["Chapter 1", "Chapter 2", "Chapter 3", "Chapter 4", "Chapter 5"]
learning_objectives:
  - "Design single-layer and multilayer frequency-selective surfaces (FSSs) for bandpass, bandstop, angularly stable, and absorptive spatial filtering."
  - "Engineer narrowband, multi-resonant, and wideband circuit-analog absorbers while auditing power conservation, shielding effectiveness, and the Rozanov limit."
  - "Derive the Pancharatnam–Berry geometric phase law (Φ_PB = ±2α) from a rotated anisotropic Jones matrix and identify the half-wave condition for unity conversion."
  - "Evaluate polarization converters rigorously using both polarization conversion ratio (PCR) and absolute conversion efficiency, axial ratio (AR), and cross-polar discrimination (XPD)."
metapedia_links: ["C11", "C25", "C34", "C36", "C43", "C44", "C45", "C46", "C47", "C48", "C49", "L01", "L06"]
status: complete
---

# Chapter 7: Frequency-Selective, Absorbing & Polarization-Control Metasurfaces

## Learning Objectives

By the end of this chapter, you should be able to:
1. Classify frequency-selective surfaces (FSSs) and connect their transmission/rejection roll-off and angular stability to equivalent-circuit pole–zero placement and lattice pitch.
2. Distinguish absorptive impedance matching from transmission shielding, and design Salisbury, Jaumann, and circuit-analog metasurface absorbers against the Rozanov thickness bound.
3. Derive the Pancharatnam–Berry (PB) geometric phase relation $\Phi_{\mathrm{PB}} = \pm 2\alpha$ rigorously in the circular Jones basis.
4. Report polarization-conversion performance completely without falling into the "high PCR with high insertion loss" trap.

---

## 7.1 Frequency-Selective and Spatial Filtering Surfaces (FSS)

A **frequency-selective surface (FSS)** is a periodic or quasi-periodic planar array engineered to transmit, reflect, or absorb electromagnetic waves selectively across chosen frequency bands [@munk2000].

### Principal Application Families
- **Bandpass and bandstop FSSs:** Spatial filters for antenna radomes, subreflectors, diplexers, and EMI windows.
- **Low-pass and high-pass spatial filters:** Capacitive patch grids (low-pass) and inductive wire meshes (high-pass).
- **Dual-band, multiband, and wideband FSSs:** Nested rings, fractal/convoluted elements, or cascaded coupled resonators.
- **Angularly stable and miniaturized-element FSSs (MEFSS):** Deeply subwavelength cells ($p \ll \lambda_0$) using interdigitated capacitors and meandered inductors to suppress grating lobes and reduce TE/TM oblique-incidence resonance drift.
- **Polarization-selective FSSs:** Anisotropic grids or slots passing one linear/circular polarization while reflecting the orthogonal state.
- **Absorptive FSSs (AFSS / rasorbers):** Combine a low-loss transmission passband with resistive out-of-band absorption (rather than out-of-band reflection) to minimize radome radar cross section.

### Physical Design Trade-Offs and Key Metrics
Single-layer patches, slots, dipoles, loops, and Jerusalem crosses provide first-order filtering with gradual roll-off. Cascading $N$ patterned layers separated by quarter-wave dielectric spacers synthesizes higher-order Butterworth or Chebyshev bandpass responses with steep skirt selectivity and flatter passband group delay. A narrow high-$Q$ resonance provides sharp rejection but increases sensitivity to oblique incidence, conductor/dielectric loss, and PCB etching tolerances.

| FSS Metric | Physical Meaning & Reporting Requirement |
| :--- | :--- |
| **Center / cutoff frequency ($f_0, f_c$)** | Frequency of peak transmission (bandpass) or peak rejection (bandstop) |
| **Passband & stopband bandwidth** | Contiguous span meeting explicit criteria (e.g., $|S_{21}| \ge -1\text{ dB}$ passband, $\le -20\text{ dB}$ stopband) |
| **Insertion loss ($\mathrm{IL}$)** | $-20\log_{10}|S_{21}|$ in the passband (dB), including dielectric and conductor losses |
| **Rejection / attenuation** | $-20\log_{10}|S_{21}|$ in the stopband (dB) |
| **Fractional bandwidth ($\mathrm{FBW}$)** | $(f_H - f_L)/f_0 \times 100\%$ under a stated dB threshold |
| **Angular & polarization stability** | Frequency drift and TE/TM splitting across $(\theta_i, \phi_i)$ |
| **Transmission/reflection phase & group delay** | Critical for cascaded filters, radome boresight error, and pulse fidelity |

---

## 7.2 Absorbing and Impedance-Engineering Metasurfaces

An **electromagnetic absorber** eliminates both reflection and transmission by converting incident wave energy into heat through controlled ohmic or dielectric dissipation [@costa2010; @wang2023].

### Common Application Types
Perfect/near-perfect narrowband absorbers, broadband circuit-analog absorbers, multiband absorbers, wide-angle and polarization-insensitive absorbers, polarization-selective absorbers, thin radar-absorbing structures (RAS), frequency-selective absorbers (rasorbers), tunable/switchable absorbers, and resistive-sheet absorbers.

### Five Core Absorption Mechanisms
1. **Free-space impedance matching:** Match effective input impedance $Z_{\mathrm{in}}(\omega) \to \eta_0$ (equivalently $Y_{\mathrm{in}} \to Y_0$) so specular reflection vanishes.
2. **Ground-plane blocking:** Backing the slab with a conductor enforces $T \approx 0$, simplifying normalized power absorption to $A = 1 - R$ (bypassing the $50\%$ free-standing electric-sheet ceiling of Section 3.2).
3. **Critical coupling:** Balance external radiative decay rate $\gamma_{\mathrm{rad}}$ with internal dissipative decay rate $\gamma_{\mathrm{loss}}$ ($\gamma_{\mathrm{rad}} = \gamma_{\mathrm{loss}}$) to achieve $100\%$ absorption at resonance [@baranov2017].
4. **Resonant field confinement:** Concentrate electric or magnetic energy inside lossy dielectrics, resistive films (ITO, carbon ink, nichrome), or lumped SMD chip resistors.
5. **Multi-resonance and graded-impedance cascading:** Combine closely spaced circuit-analog resonances (nested resistive loops/patches) or multilayer graded Jaumann resistive sheets to broaden the $A \ge 90\%$ band toward the **Rozanov causal limit** (Section 3.4).

### Power Conservation and Shielding Effectiveness
For a passive structure with all propagating reflected and transmitted modes summed (Section 5.5),

$$A(f, \theta_i, \phi_i, \mathrm{pol}) = 1 - R_{\mathrm{tot}} - T_{\mathrm{tot}}.$$

For EMI shielding applications where minimizing transmitted energy is the objective (whether via reflection or absorption), **shielding effectiveness** is defined as

$$\mathrm{SE}_{\mathrm{dB}} = 10\log_{10}\!\left(\frac{P_{\mathrm{without\ shield}}}{P_{\mathrm{with\ shield}}}\right) = -20\log_{10}|S_{21}| \quad (\text{single-mode, matched media}).$$

> **Mandatory Reporting Discipline.** Never label an absorber "broadband" without stating its exact threshold ($A \ge A_{\mathrm{th}}$, such as $90\%$ or $95\%$), band edges $(f_L, f_H)$, electrical thickness $d/\lambda_{\max}$, Rozanov efficiency $\eta_{\mathrm{Roz}} = d_{\min}/d$, and oblique-incidence TE/TM stability. Low reflection ($|S_{11}| \ll 1$) never proves absorption until transmission $T$, cross-polarized reflection $|R_{xy}|^2$, and higher-order diffraction are verified negligible!

### Absorber Design Workflow
1. Compute the Rozanov minimum thickness $d_{\min}$ for the required $(f_L, f_H, A_{\mathrm{th}})$ and choose a physically feasible stack thickness $d \ge 1.2\,d_{\min}$.
2. Select resistive sheet architecture (Salisbury, multilayer Jaumann, lumped-resistor CA-FSS, or resistive-ink metasurface) and estimate $R_s, L, C$ via transmission-line modeling (Section 2.1).
3. Simulate full co- and cross-polarized $S$-parameters across frequency, TE/TM polarizations, and oblique angles up to $\theta_{\max}$ (e.g., $45^\circ\text{–}60^\circ$).
4. Inspect surface current and volume power-loss density to confirm the physical dissipation mechanism (dielectric vs. ohmic vs. lumped resistor) and assess high-power thermal loading.
5. Validate experimentally against a calibrated PEC reference plate of identical finite aperture (Chapter 15).

---

## 7.3 Polarization Manipulation, Conversion, and Geometric Phase

Polarization metasurfaces transform linear, circular, or elliptical states—implementing half-wave plates (linear-to-orthogonal-linear rotators and RCP $\leftrightarrow$ LCP converters), quarter-wave plates (linear-to-circular converters), chiral optical rotators, polarization beam splitters, polarizers, and polarimetric imaging elements [@grady2013; @khaliq2023].

### Anisotropic Birefringent Waveplates
Consider an anisotropic meta-atom whose orthogonal principal axes $(u, v)$ exhibit complex transmission (or reflection) coefficients $t_u = |t_u|e^{j\phi_u}$ and $t_v = |t_v|e^{j\phi_v}$.
- **Half-wave plate (HWP) condition:** $|t_u| \approx |t_v|$ and $|\phi_u - \phi_v| = 180^\circ$ ($\pi$). An incident linear wave oriented at $45^\circ$ to the $(u, v)$ axes undergoes a $90^\circ$ linear polarization rotation; an incident circularly polarized wave flips handedness (RCP $\leftrightarrow$ LCP).
- **Quarter-wave plate (QWP) condition:** $|t_u| \approx |t_v|$ and $|\phi_u - \phi_v| = 90^\circ$ ($\pi/2$). A linear wave oriented at $\pm 45^\circ$ converts into circular polarization (RCP or LCP depending on sign of $\phi_u - \phi_v$).

### Rigorous Derivation of the Pancharatnam–Berry (Geometric) Phase
Rotate an anisotropic meta-atom by an in-plane angle $\alpha$ counterclockwise in the $xy$-plane. Its linear-basis Jones matrix is obtained by similarity rotation $\mathbf{J}_{\mathrm{lin}}(\alpha) = \mathbf{R}(-\alpha)\,\operatorname{diag}(t_u, t_v)\,\mathbf{R}(\alpha)$, where $\mathbf{R}(\alpha) = \begin{bmatrix} \cos\alpha & \sin\alpha \\ -\sin\alpha & \cos\alpha \end{bmatrix}$.

Transforming $\mathbf{J}_{\mathrm{lin}}(\alpha)$ into the IEEE circular basis $(\hat{\mathbf{e}}_R, \hat{\mathbf{e}}_L)$ from Section 1.6 yields the exact circular Jones matrix [@berry1984; @bomzon2002; @huang2012]:

$$\mathbf{J}_{\mathrm{circ}}(\alpha) = \frac{t_u + t_v}{2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} + \frac{t_u - t_v}{2} \begin{bmatrix} 0 & e^{+j2\alpha} \\ e^{-j2\alpha} & 0 \end{bmatrix}.$$

Look closely at the physics contained in this two-term decomposition:
1. **Co-polarized unconverted term** $\frac{t_u + t_v}{2}$: Preserves handedness and carries **zero** dependence on rotation angle $\alpha$.
2. **Cross-polarized converted term** $\frac{t_u - t_v}{2} e^{\pm j2\alpha}$: Reverses circular handedness ($\text{RCP} \to \text{LCP}$ or $\text{LCP} \to \text{RCP}$) and acquires a **purely geometric Pancharatnam–Berry phase**:
   $$\Phi_{\mathrm{PB}}(\alpha) = \pm 2\alpha.$$
   Rotating identical elements from $\alpha = 0^\circ$ to $180^\circ$ sweeps the converted wave's phase cleanly across the full **$360^\circ$ ($2\pi$)** range—completely independent of wavelength!
3. **Efficiency condition:** The polarization conversion efficiency is $\eta_{\mathrm{PB}} = \left|\frac{t_u - t_v}{2}\right|^2$. Maximizing $\eta_{\mathrm{PB}} \to 1$ requires $|t_u| = |t_v| = 1$ and $\phi_u - \phi_v = \pi$ (an ideal **half-wave plate**). For a single-layer electric transmission sheet, $|t_u - t_v|/2 \le 0.5 \implies \eta_{\mathrm{PB}} \le 25\%$ (Section 3.2), whereas a grounded reflective cell or multilayer/dielectric Huygens HWP approaches $\eta_{\mathrm{PB}} \to 100\%$.

---

## 7.4 Polarization Performance Metrics

1. **Polarization Conversion Ratio (PCR):** For a specified linear incident basis (e.g., $x$-polarized input in reflection with co-polar $r_{xx}$ and cross-polar $r_{yx}$):
   $$\mathrm{PCR} = \frac{|r_{yx}|^2}{|r_{xx}|^2 + |r_{yx}|^2} \quad \left(\text{or } \frac{|E_{\mathrm{cross}}|^2}{|E_{\mathrm{co}}|^2 + |E_{\mathrm{cross}}|^2} \text{ in matched media}\right).$$
   > **Critical Warning (PCR vs. Conversion Efficiency).** PCR is a *relative* purity ratio, not an absolute power efficiency! A lossy surface with $|r_{yx}| = 0.20$ and $|r_{xx}| = 0.02$ boasts $\mathrm{PCR} = 99.0\%$ while converting only $|r_{yx}|^2 = 4\%$ of the incident power (dissipating $96\%$ as heat!). **Always report both PCR and absolute conversion efficiency** ($\eta_{\mathrm{conv}} = |r_{yx}|^2$ or $|t_{yx}|^2$).
2. **Axial Ratio (AR):** Ratio of major to minor axes of the polarization ellipse:
   $$\mathrm{AR} = \frac{|E_{\mathrm{major}}|}{|E_{\mathrm{minor}}|} \ge 1, \qquad \mathrm{AR}_{\mathrm{dB}} = 20\log_{10}(\mathrm{AR}).$$
   Pure circular polarization gives $\mathrm{AR}_{\mathrm{dB}} = 0\text{ dB}$; $\mathrm{AR}_{\mathrm{dB}} \le 3\text{ dB}$ is a common engineering threshold (corresponding to cross-polar handedness suppression $\ge 15.3\text{ dB}$), though precision satellite links often demand $\le 1\text{ dB}$.
3. **Cross-Polarization Discrimination (XPD) & Polarization Extinction Ratio (PER):**
   $$\mathrm{XPD}_{\mathrm{dB}} = 10\log_{10}\!\left(\frac{P_{\mathrm{co}}}{P_{\mathrm{cross}}}\right).$$
   Always identify the coordinate basis (e.g., IEEE Ludwig-3 for antenna patterns vs. laboratory Cartesian axes) and report both normal and oblique incidence.

---

## Worked Examples

### Worked Example 7.1 — Exposing Hidden Loss Behind a "99% PCR" Claim
**Problem.** A reflective linear polarization converter at $12\text{ GHz}$ under $x$-polarized normal incidence has simulated reflection parameters $|r_{xx}| = 0.05$ ($-26.0\text{ dB}$) and $|r_{yx}| = 0.65$ ($-3.74\text{ dB}$). Calculate (a) PCR, (b) absolute polarization conversion efficiency $\eta_{\mathrm{conv}}$, and (c) dissipative absorption loss $A$.

**Solution.**
(a) Relative PCR:
$$\mathrm{PCR} = \frac{0.65^2}{0.05^2 + 0.65^2} = \frac{0.4225}{0.0025 + 0.4225} = 99.4\%.$$
(b) Absolute conversion efficiency:
$$\eta_{\mathrm{conv}} = |r_{yx}|^2 = 0.4225 = 42.3\%.$$
(c) Power lost to ohmic/dielectric absorption ($T = 0$):
$$A = 1 - |r_{xx}|^2 - |r_{yx}|^2 = 1 - 0.0025 - 0.4225 = 0.575 = 57.5\%!$$
Reporting "$\mathrm{PCR} = 99.4\%$" alone would completely conceal that more than half of the incident microwave power is burned as heat inside the substrate.

### Worked Example 7.2 — Axial Ratio of an Imperfect Quarter-Wave Converter
**Problem.** A linear-to-circular transmissive converter illuminated at $45^\circ$ to its $(u,v)$ axes exhibits $|t_u| = 0.90$, $|t_v| = 0.85$, and phase difference $\Delta\phi = \phi_u - \phi_v = 80^\circ$ (a $10^\circ$ phase error from $90^\circ$). Compute its transmitted power efficiency and axial ratio in dB.

**Solution.**
1. Expressing output components in the circular basis (input $E_u = E_v = 1/\sqrt{2}$):
   $$E_R = \frac{E_u + j E_v}{\sqrt{2}} = \frac{0.90 e^{j80^\circ} + j(0.85)}{2}, \qquad E_L = \frac{E_u - j E_v}{\sqrt{2}} = \frac{0.90 e^{j80^\circ} - j(0.85)}{2}.$$
   Evaluating numerically ($0.90 e^{j80^\circ} = 0.1563 + j\,0.8863$):
   $$|E_R| = \frac{|0.1563 + j\,1.7363|}{2} = 0.8717, \qquad |E_L| = \frac{|0.1563 + j\,0.0363|}{2} = 0.0802.$$
2. Axial ratio:
   $$\mathrm{AR} = \frac{|E_R| + |E_L|}{|E_R| - |E_L|} = \frac{0.8717 + 0.0802}{0.8717 - 0.0802} = 1.203 \implies \mathrm{AR}_{\mathrm{dB}} = 20\log_{10}(1.203) = 1.60\text{ dB}.$$
3. Total transmitted power: $T = |E_R|^2 + |E_L|^2 = 0.760 + 0.006 = 76.6\%$, with desired RCP conversion efficiency $|E_R|^2 = 76.0\%$. Despite a $10^\circ$ phase error and $0.5\text{ dB}$ amplitude imbalance, $\mathrm{AR}_{\mathrm{dB}} = 1.60\text{ dB}$ still easily passes the $3\text{ dB}$ circular-polarization criterion.

---

## End-of-Chapter Problems

1. **Absorptive FSS (Rasorber) Specification:** Write a complete, measurable engineering specification for a dual-band X-band radome rasorber that transmits at $9.5\text{–}10.5\text{ GHz}$ and absorbs across $4\text{–}8\text{ GHz}$ and $12\text{–}16\text{ GHz}$. Specify every required $S$-parameter threshold, polarization, angle range, and Rozanov thickness check.
2. **PB-Phase Imperfect Half-Wave Plate:** Using the circular Jones matrix $\mathbf{J}_{\mathrm{circ}}(\alpha)$ derived in Section 7.3, compute the conversion efficiency $\eta_{\mathrm{PB}}$ and the unconverted co-polarized background power $|t_{\mathrm{co}}|^2$ when a lossless anisotropic dielectric nanopillar has $|t_u| = |t_v| = 0.95$ but a phase retardation error of $30^\circ$ ($\phi_u - \phi_v = 150^\circ$).
3. **Reflective vs. Transmissive PB Efficiency:** Explain physically why a single-layer patterned dipole array above a ground plane can approach $100\%$ PB geometric-phase conversion efficiency in reflection, whereas the identical dipole layer suspended in free space is strictly capped at $25\%$ conversion efficiency in transmission.
4. **Oblique TE/TM Stability of a Salisbury Screen:** Derive the reflection coefficients $\Gamma_{\mathrm{TE}}(\theta_i)$ and $\Gamma_{\mathrm{TM}}(\theta_i)$ of a Salisbury screen ($R_s = \eta_0$, air spacer $d = \lambda_0/4$) as a function of incidence angle $\theta_i$. At what angle does absorptance drop below $90\%$ for TE vs. TM polarization? Explain why filling the spacer with a higher-permittivity dielectric ($\epsilon_r = 4$) improves angular stability via Snell refraction.
5. **Companion Lab:** Design a multi-layer Salisbury/Jaumann absorber and verify its Rozanov efficiency in [MetaPedia C43–C49, L01](https://aamirrashid431-hash.github.io/metapedia/) and [MetaLab](https://aamirrashid431-hash.github.io/metalab/).
