---
id: ch10
part: III
number: 10
slug: reconfigurable-programmable-and-spacetime-surfaces
title: "Reconfigurable, Programmable, RIS & Space-Time Metasurfaces"
subtitle: "Tuning hardware parasitics, bias-network RF isolation, B-bit phase-quantization loss, RIS far-field/near-field path loss and link budgets, calibration, and 4D space-time harmonic modulation"
reading_time: "50 min"
prerequisites: ["Chapter 4", "Chapter 5", "Chapter 9"]
learning_objectives:
  - "Model realistic active/tunable meta-atoms incorporating PIN-diode, varactor, RF-MEMS, and tunable-material parasitics alongside DC bias networks."
  - "Derive exact B-bit digital phase-quantization gain losses (3.92 dB for 1-bit, 0.91 dB for 2-bit, 0.22 dB for 3-bit) and quantify amplitude–phase coupling across states."
  - "Evaluate Reconfigurable Intelligent Surfaces (RIS) from unit-cell physics to wireless channel models, distinguishing far-field product-distance (d_t^{-2} d_r^{-2}) from near-field scaling."
  - "Formulate space-time-modulated (4D) metasurface Floquet frequency harmonics (ω_m = ω_0 + mω_M), Doppler-like frequency translation, and nonreciprocal beam steering."
metapedia_links: ["C60", "C61", "C62", "C63", "C64", "C65", "C66", "C67", "C68", "C69", "C70", "C71", "L10", "L14"]
status: complete
---

# Chapter 10: Reconfigurable, Programmable, RIS & Space-Time Metasurfaces

## Learning Objectives

By the end of this chapter, you should be able to:
1. Contrast RF/microwave and optical/THz tuning technologies across switching speed, insertion loss, continuous vs. discrete phase range, and DC control power.
2. Quantify phase-quantization gain penalty and parasitic lobe generation for $B$-bit coding metasurfaces.
3. Connect RIS hardware state errors, switching latency, and bias losses to realistic wireless link budgets (far-field vs. near-field path loss, SNR, achievable rate, and channel-estimation overhead).
4. Explain how periodic temporal modulation creates asymmetric space-time Floquet harmonics and breaks Lorentz reciprocity without magnetic bias.

---

## 10.1 Taxonomy and State-Dependent Electromagnetic Response

A **reconfigurable** or **programmable** metasurface modifies its electromagnetic response dynamically after fabrication in response to an external electrical, thermal, optical, or mechanical control state $q$ [@cui2014; @abdelraouf2022]:

$$\mathbf{S} = \mathbf{S}(\omega, \theta_i, \phi_i, \mathrm{pol}, q).$$

Major system architectures include tunable absorbers and filters, digital/coding metasurfaces, passive Reconfigurable Intelligent Surfaces (RIS / IRS), Simultaneously Transmitting and Reflecting RIS (STAR-RIS), active/hybrid RIS (incorporating low-noise reflection amplifiers), beyond-diagonal RIS (BD-RIS, introducing inter-element reactive coupling networks), stacked intelligent metasurfaces (SIM) for wave-domain analog computing [@an2023], and space-time-modulated (4D) metasurfaces [@zhang2018].

> **Hardware Reality Principle.** A digital control bit ("state 0" or "state 1") is **not** an electromagnetic phase state until its complex reflection/transmission amplitude, phase error, cross-polarization, switching transient, bias power, and temperature drift have been physically characterized.

---

## 10.2 Tuning Technologies and Realistic Hardware Modeling

| Tuning Technology | Primary Frequency Band | Switching Speed | Phase Control | Principal Engineering Trade-Offs |
| :--- | :--- | :--- | :--- | :--- |
| **PIN diodes** | RF – mmWave ($\le 60\text{ GHz}$) | $\sim 5\text{–}50\text{ ns}$ | Discrete ($1\text{–}3\text{ bit}$) | Fast, mature PCB assembly; steady-state forward DC bias power ($\sim 5\text{–}20\text{ mW/diode}$), series $R_s$ loss |
| **Varactor diodes** | RF – Ku/K band | $\sim 10\text{–}100\text{ ns}$ | Continuous analog | Near-zero DC bias current; low $Q$ at high frequency, high loss near resonance, RF power nonlinearity |
| **RF MEMS** | Microwave – mmWave | $\sim 5\text{–}50\,\mu\text{s}$ | Discrete / stepped | Ultra-low insertion loss & negligible static power; high actuation voltage ($20\text{–}60\text{ V}$), packaging, stiction/cycling wear |
| **CMOS / GaAs FETs** | Microwave – sub-THz | $< 5\text{ ns}$ | Discrete / analog | Monolithic integration & low static power; finite ON-resistance and parasitic capacitance |
| **Liquid crystals (LC)** | mmWave – THz – Optical | $\sim 1\text{–}100\text{ ms}$ | Continuous analog | Very low static power, scales well above $60\text{ GHz}$; slow switching, temperature drift, dielectric loss |
| **Graphene** | THz – Mid-IR | $\sim\text{ns}\text{–}\mu\text{s}$ | Continuous (Fermi tuning) | Electrically gated surface conductivity; high loss at microwave bands, fabrication uniformity |
| **$\text{VO}_2$ / GST (PCM)** | THz – IR – Optical | $\text{ns}$ (optical) / $\text{ms}$ (thermal) | Continuous / non-volatile | Zero holding power (GST non-volatile); thermal management, hysteresis, cycling endurance |
| **Mechanical / Piezo** | RF – Optical | $\sim\text{ms}$ | Continuous | Low RF loss, high power handling; bulk, vibration sensitivity, limited speed |

### Modeling Parasitics and Bias Networks
- **PIN diodes:** Never model a PIN diode as an ideal short/open circuit unless explicitly justified at low frequency. At microwave/mmWave frequencies, include the vendor's full equivalent circuit: forward series resistance $R_{\mathrm{on}}$ ($1\text{–}5\,\Omega$) in series with package inductance $L_p$ ($0.1\text{–}0.6\text{ nH}$), and reverse parallel resistance $R_{\mathrm{off}}$ with junction capacitance $C_j$ ($0.02\text{–}0.2\text{ pF}$) in series with $L_p$.
- **Varactors:** Model bias-dependent $C_j(V)$ together with series resistance $R_s$, package parasitics $(L_p, C_p)$, and **amplitude–phase coupling** (reflection magnitude dips sharpest right where phase slope is steepest, distorting beam patterns unless accounted for [@abeywickrama2020]).
- **Bias networks:** DC bias traces, vias, shift registers, and power rails act as parasitic antennas or resonant stubs if left out of the electromagnetic model. Isolate RF currents using quarter-wave high-impedance lines, radial stubs, or SMD RF chokes, and **simulate the complete unit cell including representative bias interconnects**.

### Calibration, Switching Dynamics, and Control Overhead
Define switching time explicitly using initial/final RF states and amplitude/phase thresholds (e.g., $10\%\text{–}90\%$ transition time) plus settling time when ringing or thermal relaxation occurs. Because PCB tolerances and diode batch spreads cause identical digital commands to produce different physical phases across an array, programmable apertures require **per-cell state lookup tables** calibrated via near-field probing or closed-loop far-field feedback, along with reporting of driver architecture (FPGA/MCU/row-column addressing), total DC power, update rate, control latency, and cycling reliability.

---

## 10.3 Digital Coding Metasurfaces and Phase-Quantization Theory

For an ideal $B$-bit phase-coded metasurface, each meta-atom switches among $M = 2^B$ nominal phase states spaced by

$$\Delta\phi = \frac{360^\circ}{2^B} = \frac{2\pi}{2^B}.$$

When a continuous target aperture phase $\phi_{\mathrm{target}}(x,y)$ is rounded to the nearest $B$-bit state, the quantization error $e_\phi = \phi_q - \phi_{\mathrm{target}}$ is approximately uniformly distributed on $[-\Delta\phi/2, +\Delta\phi/2]$ (assuming non-periodic or randomized feed phase illumination). The coherent on-axis field amplitude is attenuated by the expected value $\mathbb{E}[e^{je_\phi}] = \operatorname{sinc}(\Delta\phi/2)$, giving the **exact $B$-bit phase-quantization efficiency** [@hansen2009; @yang2016]:

$$\eta_q(B) = \left[\frac{\sin(\pi / 2^B)}{\pi / 2^B}\right]^2, \qquad L_q(B) = -10\log_{10}\eta_q(B)\;\text{dB}.$$

| Coding Resolution ($B$) | Number of States ($2^B$) | Ideal Phase Step ($\Delta\phi$) | Quantization Efficiency ($\eta_q$) | Quantization Gain Loss ($L_q$) | Structural Artifact |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **1-bit** | $2$ | $180^\circ$ | $40.5\%$ | $3.92\text{ dB}$ | Symmetric mirror/quantization lobe under plane-wave illumination (mitigated by spherical feed phase) |
| **2-bit** | $4$ | $90^\circ$ | $81.1\%$ | $0.91\text{ dB}$ | Weak quantization sidelobes; strong sweet spot for practical RIS/reflectarray hardware |
| **3-bit** | $8$ | $45^\circ$ | $95.0\%$ | $0.22\text{ dB}$ | Negligible quantization loss; typically dominated by diode ohmic loss instead |
| **4-bit** | $16$ | $22.5^\circ$ | $98.7\%$ | $0.06\text{ dB}$ | Diminishing returns relative to added bias-line complexity |

> **System Trade-Off Insight.** Moving from 2-bit to 3-bit recovers at most $0.69\text{ dB}$ of ideal quantization loss, yet often doubles the number of PIN diodes per cell—adding ohmic loss, bias-line shadowing, and DC power that can easily exceed $0.69\text{ dB}$! Always evaluate **quantization gain minus added hardware loss**.

---

## 10.4 Reconfigurable Intelligent Surfaces (RIS) and Wireless Link Budgets

An **RIS** shapes the wireless propagation environment by reflecting (or transmitting/reflecting in STAR-RIS) signals around blockages toward target users [@direnzo2020; @tang2021]. A credible RIS evaluation **must connect physical unit-cell states to a channel model and realistic deployment geometry**.

### Far-Field Product-Distance Path Loss vs. Near-Field Focusing
Consider a transmitter of power $P_t$ and gain $G_t$ at distance $d_t$ illuminating a passive planar RIS of $N$ identical unit cells (each of physical area $A_{\mathrm{cell}} = p_x p_y$, reflection amplitude $|\Gamma|$, and radiation pattern factor $F(\theta)$) reflecting coherently toward a receiver of gain $G_r$ at distance $d_r$.

1. **Far-field regime** ($d_t, d_r > 2 D^2 / \lambda_0$, where $D$ is the largest RIS diagonal): Every cell sees nearly identical incidence/exit angles, and coherent phase alignment sums $N$ scattered field amplitudes ($N^2$ in received power!), yielding the **free-space RIS far-field path-loss equation** [@tang2021]:
   $$P_r^{\mathrm{FF}} = P_t \frac{G_t G_r \lambda_0^2}{(4\pi)^3} \frac{N^2 A_{\mathrm{cell}}^2 \,|\Gamma|^2 \,\eta_q \, F(\theta_i,\theta_r)}{d_t^2 \, d_r^2} = P_t \frac{G_t G_r \lambda_0^2}{(4\pi)^3} \frac{A_{\mathrm{RIS}}^2 \,|\Gamma|^2 \,\eta_q \, F(\theta_i,\theta_r)}{d_t^2 \, d_r^2}.$$
   Notice the **product-distance penalty** $1/(d_t^2 d_r^2)$: a passive RIS suffers severe path loss when placed midway between transmitter and receiver, and achieves maximum link gain when placed **close to either the transmitter or the receiver** (minimizing $d_t d_r$ for a fixed total distance $d_t + d_r$).
2. **Radiating near-field (Fresnel) regime** ($0.62\sqrt{D^3/\lambda_0} < d < 2D^2/\lambda_0$): Spherical wavefront curvature across a large RIS allows **3D beamfocusing** (depth-resolved focusing at a specific range $r_0$, not just angle), and in the deep specular near-field the received power approaches the favorable **sum-distance scaling** $P_r^{\mathrm{NF}} \propto (d_t + d_r)^{-2}$ (similar to a mirror).

### Communication Metrics and Shannon-Capacity Caveats
Key system-level RIS metrics include received-power gain over a metal plate or no-RIS baseline, SNR/SINR, outage probability, coverage probability, energy efficiency ($\text{bits/J}$ including controller and diode DC power!), channel-estimation pilot overhead (which scales with $N$ unless sub-surface grouping or codebook training is used [@zheng2022]), reconfiguration latency, and robustness to imperfect CSI.

For an idealized AWGN channel of bandwidth $B$, the Shannon capacity ceiling is

$$C = B \log_2(1 + \mathrm{SNR}).$$

> **System-Level Discipline.** Never present $B\log_2(1 + \mathrm{SNR})$ as predicted practical wireless throughput without accounting for pilot/channel-estimation overhead, finite modulation/coding gaps, phase-quantization loss, hardware amplitude variation, and multi-user interference.

---

## 10.5 Space-Time-Modulated (4D) Metasurfaces

When the reflection or transmission coefficient of each unit cell is modulated periodically in **both space and time** at modulation frequency $f_M = \omega_M / (2\pi) \ll f_0$ (a **space-time-coding [STC] metasurface** [@zhang2018; @caloz2018]), the time-varying complex reflection coefficient expands as a temporal Fourier series:

$$\Gamma(x, t) = \sum_{m=-\infty}^{\infty} a_m(x)\,e^{+j m \omega_M t}.$$

Illuminating this surface with a monochromatic carrier $e^{+j\omega_0 t}$ generates an infinite comb of **space-time Floquet frequency harmonics** at frequencies

$$\omega_m = \omega_0 + m\omega_M \qquad (m = 0, \pm 1, \pm 2, \dots),$$

each directed into its own independently programmable spatial angle $\theta_m$ determined by the spatial phase gradient of $a_m(x)$! Three transformative capabilities emerge:
1. **Direct wave-domain modulation:** Synthesizing QPSK/QAM or frequency-shift-keyed wireless constellations directly on the reflecting aperture without RF mixers or DAC chains.
2. **Synthetic Doppler frequency translation:** Shifting all reflected power cleanly into the $m = +1$ or $m = -1$ harmonic using a continuous or multi-state traveling temporal phase ramp (serrodyne modulation).
3. **Magnetless nonreciprocity:** A traveling space-time modulation wave $\Gamma(x - v_m t)$ imparts asymmetric energy–momentum transitions $(\Delta\omega, \Delta k_x) = (+m\omega_M, +m\beta_M)$ in the forward direction versus opposite transitions in reverse, breaking Lorentz reciprocity cleanly without bulky ferrites or magnets [@sounas2017; @zhang2019nonrecip].

---

## Worked Examples

### Worked Example 10.1 — Far-Field RIS Link Budget & Placement Optimization at 28 GHz
**Problem.** A 28 GHz ($\lambda_0 = 10.71\text{ mm}$) 2-bit passive RIS has $N = 32 \times 32 = 1024$ elements on a $p = \lambda_0/2 = 5.36\text{ mm}$ square lattice ($A_{\mathrm{RIS}} = N p^2 = 0.0294\text{ m}^2$, diagonal $D = 0.242\text{ m}$). Assume $P_t = 20\text{ dBm}$ ($0.1\text{ W}$), $G_t = 15\text{ dBi}$ ($31.62$), $G_r = 10\text{ dBi}$ ($10.0$), average unit-cell loss $1.2\text{ dB}$ ($|\Gamma|^2 = 0.759$), 2-bit quantization efficiency $\eta_q = 0.811$, and oblique projection factor $F(\theta_i,\theta_r) = \cos 30^\circ \cos 30^\circ = 0.75$.
(a) Compute the Fraunhofer far-field boundary $2D^2/\lambda_0$.
(b) Compare received power $P_r$ when the RIS is placed at the midpoint ($d_t = d_r = 25\text{ m}$) versus near the transmitter ($d_t = 12\text{ m}, d_r = 38\text{ m}$).

**Solution.**
(a) Far-field boundary:
$$R_{\mathrm{FF}} = \frac{2 D^2}{\lambda_0} = \frac{2(0.242)^2}{0.01071} = 10.94\text{ m}.$$
Both placements ($d_t, d_r \ge 12\text{ m}$) lie in the far-field regime.
(b) Computing the common numerator constant:
$$K = P_t \frac{G_t G_r \lambda_0^2}{(4\pi)^3} A_{\mathrm{RIS}}^2 |\Gamma|^2 \eta_q F = 0.1 \times \frac{31.62 \times 10 \times (0.01071)^2}{1984.4} \times (0.0294)^2 \times 0.759 \times 0.811 \times 0.75$$
$$= 0.1 \times 1.828\times 10^{-3} \times 8.644\times 10^{-4} \times 0.4616 = 7.29 \times 10^{-8}\text{ W}\cdot\text{m}^4.$$
- **Midpoint ($d_t = 25\text{ m}, d_r = 25\text{ m}$):** $d_t^2 d_r^2 = 3.906\times 10^5\text{ m}^4 \implies P_r = 1.87\times 10^{-13}\text{ W} = -97.3\text{ dBm}$.
- **Near-TX ($d_t = 12\text{ m}, d_r = 38\text{ m}$):** $d_t^2 d_r^2 = 2.079\times 10^5\text{ m}^4 \implies P_r = 3.51\times 10^{-13}\text{ W} = -94.5\text{ dBm}$ ($+2.74\text{ dB}$ free gain simply from asymmetric placement!).

### Worked Example 10.2 — DC Power Budget of a 1-Bit vs. 2-Bit PIN-Diode RIS
**Problem.** Compare the worst-case DC bias power of the $1024$-element RIS above if implemented with (a) 1-bit cells (1 PIN diode per cell, $10\text{ mA}$ at $1.0\text{ V}$ when ON, $50\%$ average ON duty) versus (b) 2-bit cells (2 PIN diodes per cell, $50\%$ ON duty), and contrast DC power with the $3.01\text{ dB}$ RF quantization gain improvement.

**Solution.**
(a) 1-bit RIS: average ON diodes $= 512 \implies P_{\mathrm{DC}} = 512 \times 10\text{ mW} = 5.12\text{ W}$ (plus FPGA/driver overhead, typically $2\text{–}4\text{ W}$).
(b) 2-bit RIS: average ON diodes $= 1024 \implies P_{\mathrm{DC}} = 10.24\text{ W}$.
Doubling DC diode power (+5.12 W) buys $+3.01\text{ dB}$ (2× RF power gain) and eliminates the symmetric 1-bit mirror lobe—usually a decisive system-level win compared with doubling aperture area ($4\times$ elements needed for $+6\text{ dB}$).

---

## End-of-Chapter Problems

1. **1-Bit Quantization Lobe Suppression:** Explain why a 1-bit planar RIS illuminated by a normally incident plane wave produces two symmetric beams at $+\theta_0$ and $-\theta_0$ of equal amplitude, and prove mathematically why illuminating the same 1-bit surface with a nearby horn feed (quadratic spherical incident phase) breaks the symmetry and suppresses the mirror lobe.
2. **Amplitude–Phase Coupled Loss:** A varactor-tuned RIS unit cell exhibits $|\Gamma(\phi)| = 0.85 - 0.35\exp\!\left[-(\phi - \pi)^2 / 0.5\right]$ across $\phi \in [0, 2\pi)$. Compute the average coherent amplitude $\frac{1}{2\pi}\int_0^{2\pi} |\Gamma(\phi)|\,d\phi$ and compare it with the naive assumption of constant $|\Gamma| = 0.85$.
3. **Near-Field Beamfocusing Boundary:** A $1\text{ m} \times 1\text{ m}$ RIS operates at $f = 28\text{ GHz}$. Calculate its reactive near-field, Fresnel ($0.62\sqrt{D^3/\lambda_0}$), and Fraunhofer ($2D^2/\lambda_0$) boundaries, and explain why typical indoor $28\text{ GHz}$ RIS deployments operate deep inside the radiative near field!
4. **Space-Time Harmonic Steering:** A 2-bit space-time-coding metasurface switches periodically through four states $(0^\circ, 90^\circ, 180^\circ, 270^\circ)$ at modulation frequency $f_M = 1\text{ MHz}$ on a $10\text{ GHz}$ carrier. Compute the Fourier coefficients $a_m$ for $m = -3, -2, -1, 0, +1, +2, +3$ and determine what fraction of incident power converts cleanly into the desired $m = +1$ harmonic ($10.001\text{ GHz}$).
5. **Companion Reference:** Study RIS product-distance scaling, phase-quantization bounds, and space-time nonreciprocity in [MetaPedia C61–C71, L10, L14](https://aamirrashid431-hash.github.io/metapedia/).
