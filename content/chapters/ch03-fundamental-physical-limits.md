---
id: ch03
part: I
number: 3
slug: fundamental-physical-limits
title: "Passivity, Causality & Fundamental Physical Limits"
subtitle: "Why metasurfaces cannot cheat Maxwell: conservation laws, single-sheet ceilings, local anomalous-reflection limits, Rozanov, Bode–Fano, Chu–Harrington, and achromatic lens bounds"
reading_time: "45 min"
prerequisites: ["Chapter 1", "Chapter 2"]
learning_objectives:
  - "Apply passivity, Lorentz reciprocity, and Kramers–Kronig causality to validate claimed metasurface dispersion and efficiency."
  - "Prove the 50% absorption ceiling and 25% cross-polar/anomalous transmission ceiling of single-layer electric-only sheets."
  - "Explain why local passive phase-gradient surfaces fail at steep deflection angles and how omega-bianisotropy, auxiliary surface waves, and metagratings overcome the bound."
  - "Compute quantitative performance ceilings using the Rozanov absorber bound, Bode–Fano matching bound, Chu–Harrington Q limit, and achromatic metalens delay–bandwidth bound."
  - "Frame metasurface design decisions rigorously as multi-objective Pareto fronts rather than isolated single-metric claims."
metapedia_links: ["C20", "C29", "C30", "C41", "L01", "L02", "L03", "L05", "L06", "L07", "L08", "L09"]
status: complete
---

# Chapter 3: Passivity, Causality & Fundamental Physical Limits

## Learning Objectives

By the end of this chapter, you should be able to:
1. Audit any proposed metasurface response against passivity, reciprocity, Foster's reactance theorem, and Kramers–Kronig causality.
2. Quantify the hard efficiency limits of single-layer electric sheets (50% maximum free-standing absorption; limited transmission phase/amplitude coverage).
3. Derive the wave-impedance mismatch limit of local passive phase-gradient reflectors and refractors, and identify the exact physical mechanisms that achieve $100\%$ anomalous efficiency.
4. Benchmark absorbers against the **Rozanov limit**, matching networks against **Bode–Fano**, compact resonators against **Chu–Harrington**, and broadband lenses against the **delay–bandwidth–aperture bound**.
5. Map competing engineering metrics onto explicit **Pareto trade-off fronts**.

---

## 3.1 Passivity, Reciprocity, Foster's Theorem, and Causality

Before running a single full-wave simulation or optimization loop, an engineer should check whether the desired electromagnetic response is **physically admissible**. Four fundamental laws constrain every linear, time-invariant (LTI) metasurface:

1. **Passivity:** Without an external energy pump, a metasurface cannot supply net electromagnetic power. For any incident excitation vector $\mathbf{a}$, the total scattered power cannot exceed the incident power: $\mathbf{a}^\dagger (\mathbf{I} - \mathbf{S}^\dagger \mathbf{S}) \mathbf{a} \ge 0$. In effective sheet terms, passive electric and magnetic sheets require $\operatorname{Re}(Z_s) \ge 0$ and $\operatorname{Re}(Y_s) \ge 0$ at all real frequencies.
2. **Lorentz Reciprocity:** Whenever the constitutive tensors satisfy $\overline{\overline{\epsilon}} = \overline{\overline{\epsilon}}^\mathsf{T}$, $\overline{\overline{\mu}} = \overline{\overline{\mu}}^\mathsf{T}$, and $\overline{\overline{\xi}} = -\overline{\overline{\zeta}}^\mathsf{T}$ (no magnetic bias, no temporal modulation, no active nonreciprocal transistors, no nonlinearity), the scattering matrix is symmetric ($\mathbf{S} = \mathbf{S}^\mathsf{T}$). Note that **asymmetric transmission** between orthogonal polarizations ($T_{xy}^f \neq T_{xy}^b$) is *fully compatible* with reciprocity and does **not** constitute optical or RF isolation [@jalas2013; @caloz2018].
3. **Causality and Kramers–Kronig Relations:** Because no physical effect precedes its cause, the time-domain impulse response vanishes for $t < 0$. Consequently, the complex susceptibility $\chi(\omega) = \chi'(\omega) - j\chi''(\omega)$ (under $e^{+j\omega t}$) is analytic in the lower half of the complex $\omega$-plane, coupling its real (dispersive) and imaginary (lossy) parts via Hilbert transforms:
   $$\chi'(\omega) = \frac{2}{\pi} \mathcal{P} \int_0^\infty \frac{\omega' \chi''(\omega')}{\omega'^2 - \omega^2}\,d\omega', \qquad \chi''(\omega) = -\frac{2\omega}{\pi} \mathcal{P} \int_0^\infty \frac{\chi'(\omega')}{\omega'^2 - \omega^2}\,d\omega'.$$
   Causality forbids arbitrary dispersionless broadband phase profiles without thickness or loss, and prevents extrapolating a narrowband polynomial or neural fit outside its fitted band.
4. **Foster's Reactance Theorem:** For any passive, **lossless** LTI network or reactive sheet impedance $Z_s = jX(\omega)$ and admittance $Y_s = jB(\omega)$, the frequency slope is strictly non-negative everywhere away from poles [@foster1924]:
   $$\frac{dX(\omega)}{d\omega} > 0, \qquad \frac{dB(\omega)}{d\omega} > 0.$$
   Any claimed passive lossless sheet exhibiting a negative reactance slope ($dX/d\omega < 0$, *non-Foster* behavior) violates causality; achieving broadband negative-slope reactance requires active negative-impedance converters (NICs), which introduce stability, noise, and power-handling constraints.

---

## 3.2 Fundamental Ceilings of Single-Layer Electric-Only Sheets

A single electrically thin patterned metallic sheet in free space (with negligible magnetic polarization, $\chi_{mm} = 0$) obeys $T = 1 + \Gamma$ (Section 2.1). Two sharp theoretical limits follow directly from this identity [@monticone2013; @thongrattanasiri2012]:

### Ceiling 1: 50% Maximum Free-Standing Absorption
For a resistive electric sheet $Y_s = G_s \ge 0$ in free space, writing $g = G_s \eta_0 \ge 0$ gives
$$R = \left|\frac{-g}{2 + g}\right|^2, \qquad T = \left|\frac{2}{2 + g}\right|^2, \qquad A = 1 - R - T = \frac{4g}{(2 + g)^2}.$$
Maximizing $A(g)$ gives $dA/dg = 0$ at $g = 2$ ($R_s = \eta_0/2 \approx 188.4\,\Omega$), where
$$A_{\max} = 0.50 \;(50\%), \qquad R = 0.25, \qquad T = 0.25.$$
No single-layer symmetric electric-only sheet suspended in free space—regardless of how clever the fractal or resonator shape—can absorb more than $50\%$ of a single incident plane wave! Surpassing $50\%$ requires **breaking front–back symmetry** (adding a ground plane, as in Salisbury/AMC absorbers) or **exciting balanced electric and magnetic dipoles** (a lossy Huygens absorber with $y_e = z_m = 1$, which achieves $R = T = 0$ and $A = 100\%$).

### Ceiling 2: 25% Cross-Polarized / Phase-Shaped Transmission Efficiency
For a lossless single-layer electric sheet ($Y_s = jB_s$), Chapter 2 Problem 1 shows $|T| = \cos\phi_t$ with $\phi_t \in (-\pi/2, +\pi/2)$. Consequently:
- A single lossless electric sheet can only cover **$180^\circ$ of co-polarized transmission phase**, and transmission amplitude collapses to zero at the band edges ($\phi_t \to \pm 90^\circ$).
- When rotating anisotropic single-layer electric elements to implement Pancharatnam–Berry geometric phase in transmission, the maximum theoretically achievable cross-polarized transmitted power is **only $25\%$** (because symmetric electric radiation emits equally forward and backward, putting $25\%$ into cross-pol transmission, $25\%$ into cross-pol reflection, and $50\%$ remaining co-polarized) [@monticone2013].
- **Engineering consequence:** Achieving full $360^\circ$ transmission phase with near-unity efficiency requires **at least three cascaded metallic impedance layers** (separated by dielectric spacers, acting as an effective Huygens/bianisotropic stack) or **high-index all-dielectric Mie/waveguide pillars** supporting both electric and magnetic modes [@pfeiffer2013; @monticone2013].

---

## 3.3 The Local Power-Conservation Limit of Anomalous Reflection and Refraction

In Chapter 5 we will write the generalized Snell's law linking an imposed linear phase gradient $d\Phi/dx$ to an outgoing deflection angle $\theta_r$. A critical historical discovery in metasurface physics is that **a local, passive, lossless phase-gradient surface CANNOT achieve $100\%$ anomalous reflection or refraction** when $|\theta_r| \neq |\theta_i|$ [@asadchy2016; @mohammadiestakhri2016; @diazrubio2017].

### Why Local Phase Gradients Fail at Steep Angles
Consider an incident TE plane wave arriving at angle $\theta_i$ (wave impedance $\eta_{\mathrm{TE},i} = \eta_0 / \cos\theta_i$) reflected anomalously into angle $\theta_r$ (wave impedance $\eta_{\mathrm{TE},r} = \eta_0 / \cos\theta_r$). For global power conservation across one supercell period $D$, the normal Poynting flux must match:

$$P_{\mathrm{inc},z} = P_{\mathrm{refl},z} \quad \Longrightarrow \quad \frac{|E_i|^2}{2\eta_0}\cos\theta_i = \frac{|E_r|^2}{2\eta_0}\cos\theta_r \quad \Longrightarrow \quad |E_r| = |E_i|\sqrt{\frac{\cos\theta_i}{\cos\theta_r}}.$$

Crucially, because the incident and anomalous waves have different tangential wavevectors, their interference produces a **spatially oscillating normal Poynting flux** $S_z(x) \propto \cos\theta_i - \cos\theta_r + \text{interference terms}(x)$ along the surface! Locally, some regions of the supercell must **absorb** net power ($S_z(x) > 0$) while adjacent regions must **re-emit** that power ($S_z(x) < 0$).

A strictly **local, passive, lossless** surface impedance ($Z_s(x) = jX_s(x)$) enforces $S_z(x) = 0$ at *every point* $x$, making it mathematically impossible to satisfy the required field interference without exciting parasitic diffraction orders. Under the standard local phase-gradient design, the maximum anomalous reflection efficiency drops steeply with deflection angle [@asadchy2016]:

$$\eta_{\mathrm{local,max}}(\theta_i, \theta_r) = \frac{4\cos\theta_i \cos\theta_r}{(\cos\theta_i + \cos\theta_r)^2}.$$

For normal incidence ($\theta_i = 0^\circ$) deflected to $\theta_r = 70^\circ$ ($\cos 70^\circ = 0.342$), a local passive phase-gradient surface can achieve at most $\eta_{\mathrm{local,max}} = 4(1)(0.342)/(1.342)^2 = 76\%$—and actual implementations with discretization and loss fall even lower.

### Three Physical Ways to Break the Local Efficiency Limit (100% Efficiency)
To channel $100\%$ of incident power into a steep anomalous angle passively and losslessly, the metasurface must transport energy laterally along the interface from the locally absorbing regions to the locally emitting regions:
1. **Omega-bianisotropic surfaces:** Introduce tailored $\Omega$-coupling so the asymmetric wave impedances match without spurious reflection [@epstein2016prl; @asadchy2016].
2. **Nonlocal surfaces with auxiliary evanescent surface waves:** Engineer strongly coupled, spatially dispersive cells that guide auxiliary surface currents laterally along the supercell [@epstein2016prl; @diazrubio2017].
3. **Metagratings:** Abandon continuous phase-gradient discretization altogether and optimize a sparse periodic array of 1–3 tailored scatterers per supercell period $D$ to cancel all unwanted Floquet diffraction orders directly [@radi2017; @wong2018].

---

## 3.4 The Rozanov Causal Thickness–Bandwidth Limit for Absorbers

For any linear, passive, causal, time-invariant, grounded non-magnetic ($\mu_r = 1$) metasurface absorber of total physical thickness $d$ illuminated at normal incidence, **Rozanov's theorem** (derived from Kramers–Kronig analyticity of the reflection coefficient $R(\lambda)$ in the complex wavelength plane) establishes an unbreakable ceiling on integrated reflection suppression [@rozanov2000]:

$$\left|\int_0^{\infty} \ln |R(\lambda)| \, d\lambda\right| \le 2\pi^2 d \qquad (\text{non-magnetic},\;\mu_s = 1).$$

If the structure incorporates magnetic layers with static relative permeability $\mu_{s,i}$ and thickness $d_i$, the right-hand side generalizes to $2\pi^2 \sum_i \mu_{s,i} d_i$ (which itself is bounded at high frequencies by **Snoek's ferromagnetic limit** [@snoek1948]).

For a practical absorber targeting reflectance $|R(\lambda)| \le R_0$ (e.g., $R_0 = -10\text{ dB} = 0.316$, corresponding to $A \ge 90\%$) across a wavelength band $[\lambda_{\min}, \lambda_{\max}]$, Rozanov's integral yields the **minimum physically achievable thickness** $d_{\min}$:

$$d \ge d_{\min} = \frac{|\ln R_0|\,(\lambda_{\max} - \lambda_{\min})}{2\pi^2} = \frac{|\ln(1 - A_{\mathrm{th}})|\,(\lambda_{\max} - \lambda_{\min})}{4\pi^2}.$$

The **Rozanov figure of merit (FOM)**, $\eta_{\mathrm{Roz}} = d_{\min}/d \le 1$, measures how closely a real absorber approaches the causal limit. Well-engineered multilayer circuit-analog absorbers achieve $\eta_{\mathrm{Roz}} \approx 0.65\text{–}0.85$; any published non-magnetic passive absorber claiming $\eta_{\mathrm{Roz}} > 1$ has either violated a modeling assumption (e.g., unreported transmission, unmonitored diffraction orders, non-causal frequency-independent material parameters, or an incorrect thickness accounting) [@wang2023].

---

## 3.5 Bode–Fano, Chu–Harrington, and Achromatic Metalens Bounds

Three additional bounds govern impedance matching, electrically small meta-atoms, and broadband flat optics:

### 1. Bode–Fano Broadband Matching Limit
Any reactive load (such as an inductive grounded slab or resonant patch modeled as parallel $RC$ or series $RL$) matched by an arbitrary passive lossless network obeys Fano's integral bound [@fano1950]:

$$\int_0^{\infty} \ln\frac{1}{|\Gamma(\omega)|}\,d\omega \le \frac{\pi}{RC} \quad (\text{parallel } RC\text{ load}).$$

For a fixed target reflection level $|\Gamma| \le \Gamma_m$ across bandwidth $\Delta\omega$, decreasing the allowed reflection $|\Gamma_m|$ shrinks the maximum achievable matching bandwidth inversely with $\ln(1/\Gamma_m)$.

### 2. Chu–Harrington–Gustafsson $Q$-Factor Limit
An electrically small resonant meta-atom enclosed within a circumscribing sphere of radius $a$ (with $ka < 1$) stores predominantly reactive near-field energy, enforcing a lower bound on its radiation quality factor $Q$ [@wheeler1947; @chu1948; @gustafsson2007]:

$$Q \ge Q_{\mathrm{Chu}} = \frac{1}{(ka)^3} + \frac{1}{ka}.$$

Because fractional bandwidth scales inversely with $Q$ ($\mathrm{FBW} \propto 1/Q$), shrinking a resonant unit cell deep into the subwavelength regime ($ka \ll 1$) causes its intrinsic single-resonance bandwidth to collapse cubically as $(ka)^3$ unless ohmic loss is intentionally added (which degrades radiation efficiency) or multiple coupled resonances are stacked.

### 3. Delay–Bandwidth–Aperture Limit for Achromatic Metalenses
To focus a broadband pulse of bandwidth $\Delta\omega$ across a flat lens of diameter $D$ and numerical aperture $\mathrm{NA} = \sin\theta_{\max}$ without chromatic focal shift, the center of the lens must impart a greater **group delay** than the edge to equalize arrival times at the focus. The required differential group delay is [@presutti2020; @shrestha2018]

$$\Delta T_{\mathrm{req}} = \frac{f}{c_0}\left(\sqrt{1 + \left(\frac{D}{2f}\right)^2} - 1\right) = \frac{D}{2c_0}\frac{1 - \sqrt{1 - \mathrm{NA}^2}}{\mathrm{NA}}.$$

Because an electrically thin passive layer of thickness $h$ and refractive-index contrast $\Delta n$ can store only a finite **time–bandwidth product** $\kappa \propto \Delta\omega \cdot \Delta T_{\max}$, the maximum achievable bandwidth of an achromatic metalens scales inversely with aperture diameter $D$ and numerical aperture:

$$\Delta\omega \cdot \Delta T_{\mathrm{req}} \le \kappa_{\max}(h, \Delta n).$$

Consequently, **large-diameter, high-NA, ultrathin, broadband achromatic metalenses are mutually incompatible**—increasing $D$ at fixed NA forces either a thicker multi-layer/volumetric structure (Miller's *"why optics needs thickness"* bound [@shastri2023]) or a narrower operating bandwidth!

---

## 3.6 The Pareto Trade-Off Atlas of Metasurface Design

Because fundamental physics couples every major metric, metasurface engineering is inherently a **multi-objective Pareto optimization problem** (Chapter 14). A credible paper or engineering specification must identify *which* Pareto frontier it is navigating rather than touting one isolated metric:

| Competing Objectives | Governing Physical Mechanism / Bound |
| :--- | :--- |
| **Absorption bandwidth vs. thickness ($d/\lambda$)** | Rozanov causal integral bound |
| **Impedance/matching bandwidth vs. return loss** | Bode–Fano integral bound |
| **Subwavelength miniaturization ($ka$) vs. bandwidth & efficiency** | Chu–Harrington $Q$ bound & conductor skin-depth loss |
| **Anomalous deflection angle ($\theta_r$) vs. local efficiency** | Local wave-impedance mismatch ($\cos\theta_i \neq \cos\theta_r$) |
| **Achromatic lens bandwidth vs. diameter $D$ and $\mathrm{NA}$** | Delay–bandwidth–aperture bound |
| **Phase coverage vs. transmission/reflection magnitude** | Single-sheet electric constraint ($T = 1 + \Gamma$) & resonant loss |
| **Sensor $Q$-factor / sensitivity vs. fabrication tolerance & dynamic range** | Ohmic/dielectric loss ceiling & tolerance sensitivity $\partial f_r / \partial x_i$ |
| **RIS pixel density vs. bias-network loss & control complexity** | Parasitic routing, switching power, and mutual coupling |
| **Monostatic RCS reduction vs. bistatic angular coverage** | Optical theorem / energy conservation (redistribution vs. dissipation) |

---

## Worked Examples

### Worked Example 3.1 — Auditing an Absorber Claim Against the Rozanov Limit
**Problem.** A proposed non-magnetic grounded metasurface absorber reports $A \ge 90\%$ ($|R| \le -10\text{ dB}$) continuously from $f_L = 4\text{ GHz}$ to $f_H = 16\text{ GHz}$ using a single FR-4 substrate of thickness $d = 2.5\text{ mm}$. Evaluate whether this claim is physically possible.

**Solution.**
1. Band-edge free-space wavelengths:
   $$\lambda_{\max} = \frac{3\times 10^8}{4\times 10^9} = 75.0\text{ mm}, \qquad \lambda_{\min} = \frac{3\times 10^8}{16\times 10^9} = 18.75\text{ mm}.$$
   Wavelength span: $\Delta\lambda = \lambda_{\max} - \lambda_{\min} = 56.25\text{ mm}$.
2. Threshold reflection amplitude: $A_{\mathrm{th}} = 0.90 \implies |R|^2 \le 0.10 \implies |\ln R_0| = \frac{1}{2}\ln(10) = 1.1513$.
3. Rozanov minimum thickness:
   $$d_{\min} = \frac{1.1513 \times 56.25\text{ mm}}{2\pi^2} = \frac{64.76}{19.739} = 3.28\text{ mm}.$$
4. **Physical audit:** The claimed thickness ($d = 2.5\text{ mm}$) is **below the absolute causal limit** ($3.28\text{ mm}$), yielding $\eta_{\mathrm{Roz}} = 3.28 / 2.50 = 1.31 > 1$! This immediately flags a modeling or measurement error (such as ignoring cross-polarized reflection $|R_{xy}|^2$, omitting higher-order grating lobes above 10 GHz, or mistaking finite-sample scattering redirection for absorption).

### Worked Example 3.2 — Local Efficiency Bound vs. Metagrating Need
**Problem.** A passive reflective metasurface at $28\text{ GHz}$ must steer a normally incident wave ($\theta_i = 0^\circ$) to $\theta_r = 75^\circ$. Compute the upper bound on anomalous reflection efficiency for a strictly local passive phase-gradient surface, and state the required supercell period $D$.

**Solution.**
1. Local passive efficiency bound:
   $$\eta_{\mathrm{local,max}} = \frac{4\cos 0^\circ \cos 75^\circ}{(\cos 0^\circ + \cos 75^\circ)^2} = \frac{4(1)(0.2588)}{(1 + 0.2588)^2} = \frac{1.0353}{1.5846} = 65.3\%.$$
   At least $34.7\%$ of the incident power is inevitably lost into specular ($0^\circ$) or parasitic ($-75^\circ$) diffraction orders unless nonlocal lateral power flow or omega-bianisotropy is engineered.
2. Required supercell period for first-order deflection:
   $$D = \frac{\lambda_0}{\sin\theta_r} = \frac{10.71\text{ mm}}{\sin 75^\circ} = 11.09\text{ mm}.$$
   A passive metagrating or nonlocal supercell of period $11.09\text{ mm}$ can recover $>95\%$ efficiency into the $m = +1$ order at $75^\circ$.

---

## End-of-Chapter Problems

1. **Free-Standing Resistive Sheet Proof:** Derive $A_{\max} = 50\%$ for a general complex sheet admittance $Y_s = G_s + jB_s$ in free space and prove that nonzero reactive susceptance $B_s \neq 0$ strictly reduces peak absorption below $50\%$.
2. **Rozanov Limit with Air Spacer:** A wideband X/Ku-band absorber ($8\text{–}18\text{ GHz}$) targets $A \ge 90\%$ using a $3.2\text{ mm}$ total stack ($\mu_r = 1$). Calculate $d_{\min}$ and the Rozanov figure of merit $\eta_{\mathrm{Roz}}$. How thick must the absorber become if the requirement tightens to $A \ge 99\%$ ($-20\text{ dB}$ reflection) over the same band?
3. **Achromatic Metalens Scaling:** A visible-light achromatic metalens operates across $\lambda \in [450, 650]\text{ nm}$ with $\mathrm{NA} = 0.5$ and diameter $D = 100\,\mu\text{m}$. Calculate the required center-to-edge differential group delay $\Delta T_{\mathrm{req}}$ in femtoseconds and the required delay–bandwidth product $\Delta f \cdot \Delta T_{\mathrm{req}}$. Discuss why scaling $D$ to $10\text{ mm}$ at fixed $\mathrm{NA} = 0.5$ breaks single-layer nanopillar designs.
4. **Foster's Theorem Check:** A student extracts a lossless surface reactance $X_s(f) = -120\text{ }\Omega$ at $9.5\text{ GHz}$ and $X_s(f) = -150\text{ }\Omega$ at $10.5\text{ GHz}$ (with no resonance pole between $9.5$ and $10.5\text{ GHz}$). Explain why this retrieval is unphysical for a passive lossless sheet and identify two likely extraction mistakes (Chapter 6).
5. **Companion Limits Study:** Compare all 15 canonical physical limits in [MetaPedia L01–L15](https://aamirrashid431-hash.github.io/metapedia/) and verify the Rozanov bound interactively in [MetaLab](https://aamirrashid431-hash.github.io/metalab/).
