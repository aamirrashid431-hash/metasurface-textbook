---
id: ch04
part: II
number: 4
slug: unit-cell-architectures-and-materials
title: "Unit-Cell Architecture Taxonomy, Materials & Fabrication-Aware Design"
subtitle: "Metallic and all-dielectric meta-atoms, multilayer and Huygens stacks, coding/tunable elements, frequency regimes, skin depth, substrates, and manufacturing constraints"
reading_time: "45 min"
prerequisites: ["Chapter 1", "Chapter 2", "Chapter 3"]
learning_objectives:
  - "Classify metallic, complementary-slot, dielectric Mie, multilayer, Huygens, bianisotropic, gradient/supercell, coding, and tunable unit-cell architectures by physical mechanism and trade-offs."
  - "Select conductors, dielectric substrates, and dispersive optical/THz materials matched to the target frequency regime without orphaned band boundaries."
  - "Compute conductor skin depth, surface-roughness loss penalties, and dielectric loss impacts on resonant Q-factor."
  - "Embed PCB, micromachining, and nanofabrication design rules (minimum trace/gap, etch undercut, layer registration, aspect ratio) into parameter bounds before optimization."
metapedia_links: ["C03", "C10", "C12", "C13", "C14", "C22", "C63", "C64", "C82"]
status: complete
---

# Chapter 4: Unit-Cell Architecture Taxonomy, Materials & Fabrication-Aware Design

## Learning Objectives

By the end of this chapter, you should be able to:
1. Map any metasurface functional requirement onto an appropriate unit-cell architecture and articulate its strengths and fundamental limitations.
2. Distinguish resonant microwave metallic scatterers from all-dielectric Mie-mode and truncated-waveguide optical meta-atoms.
3. Choose realistic conductors, laminates, ceramics, semiconductors, and tunable media across RF, microwave, millimeter-wave, terahertz, infrared, and visible regimes.
4. Translate manufacturing process tolerances directly into electromagnetic simulation parameter bounds before running parameter sweeps or optimization.

---

## 4.1 The Meta-Atom as Electromagnetic Vocabulary

The **unit cell** (or *meta-atom*) is the physical vocabulary of a metasurface. Its geometry governs surface current paths, charge accumulation, stored electric and magnetic energy, inter-cell coupling, ohmic/dielectric dissipation, spectral dispersion, and angular sensitivity [@glybovski2016; @holloway2012].

> **Design Discipline.** Geometry is solely a means of controlling currents, multipoles, and boundary impedances. Modifying a square patch into a complex floral, star, or fractal contour without changing the underlying physical mechanism or advancing a measurable Pareto trade-off does not constitute a new electromagnetic concept.

---

## 4.2 Canonical Metallic Unit-Cell Architectures (RF, Microwave & THz)

### Patch and Island Cells
A metallic patch printed atop a dielectric substrate (frequently backed by a ground plane) forms the workhorse reflective metasurface architecture. Patch length sets the fundamental resonant scale ($\sim \lambda_d/2$), while inter-patch gap controls capacitive coupling to neighboring cells.
- **Strengths:** Simple single-layer PCB fabrication, compact profile, smooth reflective phase control when paired with a grounded slab.
- **Limitations:** Narrow resonant bandwidth, sensitivity to incidence angle and dielectric tolerance, and coupled amplitude–phase loss near resonance.

### Dipole and Strip Cells
Straight, crossed, bow-tie, loaded, or multi-resonant metallic strips support linear electric-dipole currents. Length sets the primary resonance; trace width, end-loading, and orientation govern input impedance and polarization selectivity.

### Loop, Ring, and Split-Ring Resonators (SRR / CSRR / ELC)
Closed loops and split-ring resonators (SRRs) [@pendry1999] support circulating currents that produce strong magnetic-dipole moments normal to the loop plane (or electric–LC responses in symmetric ELC geometries). Adding splits introduces localized capacitance, miniaturizing the electrical footprint well below $\lambda_0/2$.
- **Variants:** Circular/square rings, double nested SRRs, complementary SRRs (CSRRs etched in a metal plane), multi-gap rings, and dog-bone resonators.
- **Design caution:** A periodic array of SRRs exhibits strong mutual magnetic and electric coupling; an isolated-particle resonance is never a valid proxy for a periodic unit-cell simulation.

### Slot, Aperture, and Jerusalem-Cross Cells
Slots etched in a conducting sheet are approximately Babinet-complementary (Section 2.1) to metallic patches and strips. Rectangular slots, crossed slots, annular slots, and Jerusalem crosses provide clean bandpass transmission windows and polarization-selective filtering in radomes and spatial filters [@munk2000].

### Cross, Multi-Arm, Meander, and Fractal Cells
- **Crossed elements** provide two orthogonal principal axes for dual-polarized or anisotropic birefringent control; unequal arm lengths or $45^\circ$ rotation yield linear-to-linear and linear-to-circular polarization conversion.
- **Meandered and space-filling (fractal) traces** fold electrical path length into a deeply subwavelength footprint ($p \ll \lambda_0$) to suppress grating lobes or introduce multiple resonances. However, current crowding along narrow bends markedly increases ohmic loss, reduces radiation efficiency, and amplifies sensitivity to PCB etch tolerances (consistent with the Chu–Harrington $Q$ bound of Chapter 3).

---

## 4.3 Dielectric Resonator and Nanophotonic Meta-Atoms

Above millimeter-wave frequencies—especially across terahertz, infrared, and visible spectra—plasmonic ohmic losses in metals severely degrade efficiency [@khurgin2015]. **All-dielectric metasurfaces** avoid conductive loss by structuring high-permittivity, low-loss dielectrics (e.g., $\text{TiO}_2$, $\text{Si}$, $\text{Si}_3\text{N}_4$, $\text{GaAs}$, or high-$\epsilon_r$ microwave ceramics) into subwavelength resonators [@kildishev2013; @yu2014; @staude2013]:

- **Canonical geometries:** Circular cylinders/nanodisks, rectangular/elliptical nanopillars and nanofins, spheres/hemispheres, slotted dielectric blocks, and multi-layer hybrid nanostructures.
- **Operating physical modes:**
  - **Electric and magnetic Mie resonances:** Displacement-current loops inside a high-index nanodisk generate strong magnetic dipoles without metal; spectrally overlapping electric and magnetic Mie modes realizes all-dielectric **Huygens meta-atoms** [@decker2015].
  - **Truncated-waveguide propagation phase:** Tall high-index nanopillars ($h \sim \lambda_0$) behave as weakly coupled miniature waveguides whose effective index $n_{\mathrm{eff}}(w)$ tunes propagation phase $\phi = k_0 n_{\mathrm{eff}} h$ smoothly over $2\pi$ with low dispersion [@khorasaninejad2016].
  - **Anapole, Fano, and Quasi-BIC modes:** Destructive interference between electric and toroidal dipoles produces non-radiating anapoles [@miroshnichenko2015]; slight symmetry breaking of bound states in the continuum (BICs) yields ultrahigh-$Q$ resonances for sensing and nonlinear optics [@hsu2016].
- **Trade-offs:** Minimal conductor loss and high power handling versus high aspect-ratio lithography demands, sidewall tapering, permittivity variation, and closely spaced higher-order mode crowding.

---

## 4.4 Advanced Structural Architectures

### Grounded Reflective Cells
A patterned impedance sheet above a grounded dielectric slab blocks transmission ($T = 0$), concentrating design effort on the complex reflection coefficient $\Gamma = |\Gamma| e^{j\phi_r}$. Used in reflectarrays, reflective beam steerers, absorbers, reflective polarization converters, and RCS-reduction surfaces.

### Multilayer and Cascaded Cells
Stacking two, three, or more patterned layers separated by dielectric spacers unlocks multiple coupled resonances and overcomes the single-sheet electric transmission ceiling (Section 3.2). Common architectures include three-layer transmitarrays, cascaded bandpass FSSs, offset/rotated chiral stacks, and graded Jaumann/circuit-analog absorbers. The price paid is added thickness, bonding adhesive permittivity/loss, inter-layer alignment tolerance, and higher fabrication cost.

### Huygens and Bianisotropic Cells
Coordinated electric and magnetic scatterers—implemented via metallic wire–loop pairs, cascaded asymmetric three-layer impedance sheets, omega-shaped inclusions, tilted/displaced layers, or high-index dielectric nanodisks—enable reflectionless transmission phase control and asymmetric wave-impedance matching [@pfeiffer2013; @epstein2016josab]. Because bianisotropic cells are physically asymmetric along $\pm z$, they **must always be simulated from both Port 1 and Port 2** ($S_{11} \neq S_{22}$).

### Anisotropic and Geometric-Phase Cells
Breaking rotational symmetry ($C_2$ or $C_1$ symmetry rather than $C_4$) produces distinct complex responses along orthogonal principal axes $(u, v)$. Designing a $\approx 180^\circ$ differential phase shift with balanced amplitudes ($|t_u| \approx |t_v|$) yields a half-wave plate; rotating such an element by angle $\alpha$ imparts a dispersionless Pancharatnam–Berry geometric phase $\Phi_{\mathrm{PB}} = \pm 2\alpha$ to circularly polarized waves (derived in Chapter 7). A $\approx 90^\circ$ differential phase yields a quarter-wave linear-to-circular converter.

### Multi-Resonant, Supercell, Coding, and Tunable Architectures
- **Multi-resonant / broadband cells:** Nested rings, coupled patches, or multi-layer resonators only deliver broadband performance when adjacent resonances overlap with smooth phase progression, acceptable magnitude ripple, and stable cross-polarization.
- **Gradient supercells and metagratings:** Spatially graded sequences of $M$ distinct cells (or sparse optimized metagrating scatterers) repeated with supercell period $D$ (Chapter 5).
- **Digital / coding cells:** Cells switched among $2^B$ discrete electromagnetic states ($B$-bit quantization: $B = 1 \implies 2$ states, $180^\circ$ ideal step; $B = 2 \implies 4$ states, $90^\circ$ step; $B = 3 \implies 8$ states, $45^\circ$ step) [@cui2014]. Digital labels specify only the control alphabet—every physical state must be measured for amplitude, phase error, polarization purity, and switching loss.
- **Tunable and active cells:** Integrate PIN diodes, varactor diodes, RF MEMS, FET switches, liquid crystals, graphene, vanadium dioxide ($\text{VO}_2$), chalcogenide phase-change alloys (GST), ferroelectrics, or piezoelectric/mechanical actuators [@abdelraouf2022]. Active gain-loaded or non-Foster elements can compensate loss or broaden bandwidth, but introduce oscillation stability, noise figure, nonlinearity, and DC power-budget constraints (Chapter 10).

### Architecture Comparison Matrix

| Architecture | Dominant Physical Mechanism | Principal Strengths | Principal Limitations |
| :--- | :--- | :--- | :--- |
| **Grounded patch** | Resonant surface impedance over grounded stub | Compact, simple PCB fabrication, clean reflective phase | Narrowband, ohmic loss at resonance, angle sensitive |
| **Dipole / strip** | Linear electric-dipole resonance | Simple analytical ECM, clean polarization selectivity | High coupling sensitivity, narrowband |
| **Loop / SRR / ring** | Circulating current & magnetic dipole | Compact electrical size, magnetic & polarization control | Strong lattice coupling, sharp loss peak |
| **Slot / aperture** | Complementary aperture resonance | Bandpass transmission, mechanically robust ground frame | Asymmetric substrate shifts Babinet duality |
| **Dielectric resonator** | Electric/magnetic Mie or waveguide modes | Low conductor loss, high optical/RF power handling | High aspect-ratio fabrication, mode crowding |
| **Multilayer stack** | Coupled multi-resonances / cascaded transmission lines | Full $360^\circ$ transmission, wider bandwidth | Added thickness, bonding loss, registration error |
| **Huygens** | Balanced $\chi_{ee} = \chi_{mm}$ (Kerker condition) | Reflectionless transmission with $360^\circ$ phase | Electric–magnetic balance degrades off-angle / off-band |
| **Bianisotropic ($\Omega / \kappa$)** | Magnetoelectric coupling ($\chi_{em}, \chi_{me}$) | Power-conserving steep steering, chiral control | Complex two-sided retrieval and synthesis |
| **Coding / digital cell** | Discrete $2^B$-state switching | Real-time reconfigurability, simple digital control | Quantization loss, diode/bias-line parasitics |
| **Nonlocal / guided-wave** | Engineered spatial dispersion $\overline{\overline{\chi}}(\omega, \mathbf{k}_t)$ | High-$Q$ filtering, wide-angle efficiency, spaceplates | Sensitive to finite aperture truncation & disorder |

---

## 4.5 Frequency Regimes and Material Systems

Electromagnetic material properties scale dramatically across frequency. A conductor or substrate that is nearly ideal at $5\text{ GHz}$ can become prohibitively lossy or strongly dispersive at $300\text{ GHz}$ or $500\text{ THz}$. The contiguous spectrum below summarizes standard regimes and material platforms (boundaries overlap slightly across engineering standards):

| Regime | Approximate Frequency Range | Free-Space Wavelength ($\lambda_0$) | Typical Material & Fabrication Platforms |
| :--- | :--- | :--- | :--- |
| **RF / Microwave** | $300\text{ MHz}\text{–}30\text{ GHz}$ | $1\text{ m}\text{–}10\text{ mm}$ | Copper, aluminum, Rogers/Taconic low-loss PTFE laminates, FR-4 (low-cost/absorbers), PIN/varactor PCB assembly |
| **Millimeter-Wave (mmWave)** | $30\text{–}300\text{ GHz}$ | $10\text{–}1\text{ mm}$ | Ultra-low-loss PTFE/LCP laminates, alumina/quartz ceramics, high-resistivity silicon, precision lithography / LTCC |
| **Terahertz (THz)** | $0.1\text{–}10\text{ THz}$ | $3\text{ mm}\text{–}30\,\mu\text{m}$ | High-resistivity silicon, quartz, polyimide/COC polymers, gold, graphene, $\text{VO}_2$, semiconductors, photolithography |
| **Infrared (Far-, Mid-, Near-IR)** | $10\text{–}400\text{ THz}$ *(overlaps THz below $10\text{ THz}$)* | $30\,\mu\text{m}\text{–}750\text{ nm}$ | Silicon, germanium, $\text{CaF}_2$, $\text{BaF}_2$, gold/silver, GST phase-change alloys, $\text{VO}_2$, electron-beam / DUV lithography |
| **Visible** | $400\text{–}790\text{ THz}$ | $750\text{–}380\text{ nm}$ | $\text{TiO}_2$, $\text{Si}_3\text{N}_4$, amorphous $\text{Si}$, $\text{GaN}$, $\text{GaAs}$, glass/quartz substrates, EBL / nanoimprint lithography |

### Conductors, Skin Depth, and Surface Roughness
At RF, microwave, and millimeter-wave frequencies, current in a good conductor ($\sigma \gg \omega\epsilon'$) concentrates within the **skin depth** [@pozar2011]:

$$\delta = \sqrt{\frac{2}{\omega \mu \sigma}} = \frac{1}{\sqrt{\pi f \mu \sigma}},$$

producing an ideal smooth-surface sheet resistance $R_{\mathrm{surf}} = (\sigma \delta)^{-1} = \sqrt{\pi f \mu / \sigma}$. Once metallization thickness $t_m$ exceeds roughly $3\text{–}5\,\delta$, further thickening provides minimal RF loss reduction. However, as frequency enters the millimeter-wave band, PCB copper foil root-mean-square surface roughness $R_q$ becomes comparable to $\delta$, forcing currents over a longer tortuous path and increasing effective conductor resistance by up to $1.5\text{–}2\times$ (modeled by the Hammerstad–Jensen or Groisse roughness correction [@hammerstad1980]):

$$R_{\mathrm{surf,rough}} \approx R_{\mathrm{surf}} \left[ 1 + \frac{2}{\pi} \arctan\!\left( 1.4 \left(\frac{R_q}{\delta}\right)^2 \right) \right].$$

### Dielectric Substrates and Dispersive Optical Media
Key substrate parameters include relative permittivity $\epsilon_r$, dielectric loss tangent $\tan\delta = \epsilon''/\epsilon'$, thickness and thickness tolerance, uniaxial anisotropy (common in woven fiberglass PTFE laminates), frequency dispersion, moisture absorption, coefficient of thermal expansion (CTE), and copper-cladding adhesion.

> **Material Modeling Rule.** Nominal datasheet values (often specified at $1\text{ MHz}$ or $10\text{ GHz}$) do not automatically hold at $60\text{ GHz}$ or $0.5\text{ THz}$. For FR-4, $\epsilon_r$ and $\tan\delta \approx 0.02$ vary significantly across batches and frequency—making FR-4 acceptable for lossy absorbers or low-cost educational prototypes at $<6\text{ GHz}$, but unsuitable for high-efficiency mmWave reflectarrays. At THz and optical wavelengths, replace constant real indices with tabulated complex refractive indices $n(\omega) - j\kappa(\omega)$ or causal Drude–Lorentz dispersion models.

---

## 4.6 Fabrication-Aware Design Constraints

Electromagnetic optimization performed without manufacturing rules routinely produces unbuildable geometries. Before launching any parametric sweep or topology optimization, convert the target foundry's process design kit (PDK) into hard geometric bounds:

| Process Domain | Critical Manufacturing Constraints to Enforce in Simulation |
| :--- | :--- |
| **Standard / High-Freq PCB** | Minimum trace width & gap (typically $75\text{–}150\,\mu\text{m}$ standard, $50\,\mu\text{m}$ advanced), etch undercut/trapezoidal copper cross-section, minimum drill via diameter & annular ring, layer-to-layer registration ($\pm 25\text{–}75\,\mu\text{m}$), dielectric thickness tolerance ($\pm 5\text{–}10\%$), bonding prepreg resin flow, solder-mask dielectric loading, panel warpage. |
| **Active / RIS PCB Assembly** | SMD component footprint pads (0402/0201), solder fillet parasitics, DC bias-trace routing clearance, RF choke/via placement, connector launch geometry. |
| **Optical / THz Lithography** | Minimum feature size & gap, maximum pillar aspect ratio ($h/w$), etch sidewall taper angle, proximity-effect rounding, substrate-interface adhesion layers (e.g., $\text{Ti}$/$\text{Cr}$ adhesion layers add measurable optical loss!). |

> **Reality Check.** A simulated unit cell that requires a $50\,\mu\text{m}$ capacitive gap on a PCB process whose reliable production floor is $150\,\mu\text{m}$ is not a "near-success"—it is an unmanufacturable geometry.

---

## Worked Examples

### Worked Example 4.1 — Copper Skin Depth and Roughness Loss at 28 GHz vs. 2.4 GHz
**Problem.** Compare the skin depth $\delta$ and Hammerstad–Jensen rough-surface resistance multiplier for electro-deposited copper ($\sigma = 5.8 \times 10^7\text{ S/m}$, $\mu = \mu_0$, RMS roughness $R_q = 1.2\,\mu\text{m}$) at $f_1 = 2.4\text{ GHz}$ and $f_2 = 28\text{ GHz}$. Determine whether standard $0.5\text{ oz}$ copper ($t_m = 17.5\,\mu\text{m}$) is thick enough.

**Solution.**
1. At $f_1 = 2.4\text{ GHz}$:
   $$\delta_1 = \frac{1}{\sqrt{\pi (2.4\times 10^9)(4\pi\times 10^{-7})(5.8\times 10^7)}} = 1.35\,\mu\text{m}.$$
   Roughness ratio $R_q/\delta_1 = 1.2 / 1.35 = 0.89 \implies 1.4(0.89)^2 = 1.11 \implies$ multiplier $= 1 + \frac{2}{\pi}\arctan(1.11) = 1.53\times$.
2. At $f_2 = 28\text{ GHz}$:
   $$\delta_2 = 1.35\,\mu\text{m} \times \sqrt{\frac{2.4}{28}} = 0.395\,\mu\text{m}.$$
   Roughness ratio $R_q/\delta_2 = 1.2 / 0.395 = 3.04 \implies 1.4(3.04)^2 = 12.92 \implies$ multiplier $= 1 + \frac{2}{\pi}\arctan(12.92) = 1.95\times$!
3. **Engineering takeaway:** Although $t_m = 17.5\,\mu\text{m} \gg 5\delta$ at both frequencies (so copper thickness is ample), copper roughness **nearly doubles conductor loss** at $28\text{ GHz}$. High-efficiency mmWave reflectarrays should specify rolled-annealed or very-low-profile (VLP) copper ($R_q \le 0.4\,\mu\text{m}$) and include roughness in the full-wave solver.

### Worked Example 4.2 — Impact of PCB Etch Tolerance on a High-$Q$ Resonant Cell
**Problem.** A 10 GHz resonant patch cell has gap $g = 200\,\mu\text{m}$ and loaded quality factor $Q = 40$ ($\Delta f_{3\text{dB}} = 250\text{ MHz}$). Sensitivity analysis shows $\partial f_r / \partial g = +4.5\text{ MHz}/\mu\text{m}$. If standard PCB etching introduces a uniform over-etch error of $\Delta g = +25\,\mu\text{m}$, calculate the resonance shift and evaluate whether the cell remains inside its 3-dB passband.

**Solution.**
$$\Delta f_r \approx \frac{\partial f_r}{\partial g} \Delta g = (+4.5\text{ MHz}/\mu\text{m})(25\,\mu\text{m}) = +112.5\text{ MHz}.$$
Because the half-bandwidth is $\Delta f_{3\text{dB}}/2 = 125\text{ MHz}$, a mere $25\,\mu\text{m}$ etch bias shifts the resonance across **90% of its usable half-bandwidth**—causing severe phase error in a reflectarray or complete detuning of a narrowband sensor. Robust fabrication-aware design (Chapter 14) resolves this by widening gaps, lowering $Q$, or pre-compensating etch bias in Gerber files.

---

## End-of-Chapter Problems

1. **Architecture Selection:** You are tasked with designing a transmissive $28\text{ GHz}$ beam-steering transmitarray requiring $>85\%$ transmission efficiency and $360^\circ$ phase coverage over $10\%$ fractional bandwidth. Compare a single-layer metallic patch array, a three-layer cascaded metallic stack, and an all-dielectric ceramic nanopillar array using the bounds of Chapter 3 and the taxonomy of Section 4.4.
2. **Dielectric vs. Conductor Loss Budget:** A resonant cavity meta-atom at $15\text{ GHz}$ has unloaded conductor quality factor $Q_c = 180$ and sits on a dielectric substrate with $\tan\delta = 0.004$ (assuming all electric energy is stored in the substrate so $Q_d = 1/\tan\delta$). Compute the total unloaded quality factor $Q_u = (Q_c^{-1} + Q_d^{-1})^{-1}$. How much does switching to a low-loss PTFE substrate ($\tan\delta = 0.0009$) improve $Q_u$?
3. **Optical Aspect Ratio Check:** An amorphous silicon ($\epsilon_r \approx 12.25$, $n \approx 3.5$) nanopillar meta-atom operates at $\lambda_0 = 1550\text{ nm}$ using truncated-waveguide propagation phase ($n_{\mathrm{eff}}$ varying from $1.5$ to $3.1$). Compute the minimum pillar height $h$ required for a full $2\pi$ phase sweep, and determine the maximum aspect ratio $h/w_{\min}$ if the narrowest pillar diameter is $w_{\min} = 180\text{ nm}$.
4. **Foundry Audit:** Obtain the standard manufacturing rules for a 2-layer Rogers RO4003C PCB process (minimum trace/gap, dielectric tolerance, copper roughness) and write an explicit parameter-bound constraint table for a $24\text{ GHz}$ reflectarray unit cell.
5. **Companion Reference:** Review active hardware models and tunable materials in [MetaPedia C63–C64](https://aamirrashid431-hash.github.io/metapedia/).
