---
id: ch02
part: I
number: 2
slug: sheet-models-and-gstcs
title: "Sheet Boundary Models, GSTCs & Constitutive Tensors"
subtitle: "Surface impedance, Babinet's principle, grounded slabs, equivalent circuits, coupled dipoles, GSTCs, Huygens/Kerker balance, and spatial dispersion"
reading_time: "45 min"
prerequisites: ["Chapter 1"]
learning_objectives:
  - "Derive reflection and transmission coefficients for scalar electric impedance sheets, Babinet-complementary apertures, and grounded dielectric slabs (Salisbury/AMC)."
  - "Construct multi-branch RLC equivalent-circuit and coupled-dipole polarizability models and recognize when lumped approximations fail."
  - "Formulate the Generalized Sheet Transition Conditions (GSTCs) and 6×6 bianisotropic surface susceptibility tensors under e^{+jωt}."
  - "Derive exact scattering coefficients for a Huygens metasurface and establish the Kerker reflectionless impedance-balance condition."
  - "Distinguish local constitutive sheets from spatially dispersive (nonlocal) metasurfaces."
metapedia_links: ["C02", "C03", "C04", "C05", "C06", "C08", "C09", "C10", "C11", "C14", "C19"]
status: complete
---

# Chapter 2: Sheet Boundary Models, GSTCs & Constitutive Tensors

## Learning Objectives

By the end of this chapter, you should be able to:
1. Relate complex scattering parameters $(R, T)$ directly to effective electric surface impedance $Z_s$, admittance $Y_s$, and grounded-substrate input impedance.
2. Apply Babinet's principle to relate complementary patch and slot sheets and identify when substrate loading breaks complementarity.
3. Interpret resonant unit cells through series/parallel RLC equivalent circuits and coupled electric–magnetic dipole arrays.
4. Formulate the Generalized Sheet Transition Conditions (GSTCs) and surface susceptibility tensors ($\overline{\overline{\chi}}_{ee}, \overline{\overline{\chi}}_{em}, \overline{\overline{\chi}}_{me}, \overline{\overline{\chi}}_{mm}$) for isotropic, anisotropic, chiral, omega-bianisotropic, and Huygens sheets.
5. Diagnose when a local sheet description fails and spatial dispersion $\overline{\overline{\chi}}(\omega, \mathbf{k}_t)$ must be retained.

---

## 2.1 Impedance and Admittance Sheet Models

When a patterned metallic metasurface is electrically thin ($h \ll \lambda$) and supports primarily tangential electric currents $\mathbf{J}_s$ (an **electric-only sheet**), the tangential electric field is continuous across the sheet ($\mathbf{E}_{1,t} = \mathbf{E}_{2,t} = \mathbf{E}_{\mathrm{av},t}$) while the tangential magnetic field jumps by $\hat{\mathbf{n}} \times (\mathbf{H}_2 - \mathbf{H}_1) = \mathbf{J}_s$. The sheet is characterized by a surface impedance tensor $\overline{\overline{\mathbf{Z}}}_s$ or surface admittance tensor $\overline{\overline{\mathbf{Y}}}_s = \overline{\overline{\mathbf{Z}}}_s^{-1}$ [@tretyakov2003; @holloway2012]:

$$\mathbf{E}_{\mathrm{av},t} = \overline{\overline{\mathbf{Z}}}_s \mathbf{J}_s, \qquad \mathbf{J}_s = \overline{\overline{\mathbf{Y}}}_s \mathbf{E}_{\mathrm{av},t},$$

where the averaged tangential fields across the two sides of the interface are defined as

$$\mathbf{E}_{\mathrm{av}} = \frac{\mathbf{E}_1 + \mathbf{E}_2}{2}, \qquad \mathbf{H}_{\mathrm{av}} = \frac{\mathbf{H}_1 + \mathbf{H}_2}{2}.$$

For an isotropic scalar sheet of impedance $Z_s = R_s + jX_s$ (or admittance $Y_s = G_s + jB_s = 1/Z_s$) suspended in free space of intrinsic impedance $\eta_0$ at normal incidence, enforcing continuity of $E_t$ and the jump in $H_t$ yields the exact transmission-line shunt-admittance scattering coefficients:

$$\Gamma = S_{11} = \frac{-\eta_0}{2Z_s + \eta_0} = \frac{-Y_s \eta_0}{2 + Y_s \eta_0}, \qquad T = S_{21} = \frac{2Z_s}{2Z_s + \eta_0} = \frac{2}{2 + Y_s \eta_0}.$$

Notice immediately that $1 + \Gamma = T$. This single identity imposes a **severe constraint** on any single-layer electric-only sheet: transmission phase and transmission amplitude are locked together on a circle in the complex plane (Section 3.2).

### Babinet's Principle and Complementary Sheets

An infinitesimally thin, perfectly conducting patterned sheet (a *patch/island metafilm*) and its geometric complement—where metal and aperture are interchanged (a *slot/mesh metascreen*)—satisfy **Babinet's electromagnetic complementarity relation** in free space [@munk2000; @holloway2012]:

$$Z_{\mathrm{metal}} Z_{\mathrm{slot}} = \frac{\eta_0^2}{4},$$

provided the incident polarization is rotated by $90^\circ$ ($\mathbf{E} \leftrightarrow \eta_0 \mathbf{H}$). Consequently, a bandpass slot frequency-selective surface (FSS) is dual to a bandstop patch FSS at the same resonant frequency, with $T_{\mathrm{metal}} + T_{\mathrm{slot}} = 1$. In practical designs, finite metal thickness, ohmic loss, and asymmetric dielectric substrates break exact Babinet duality—usually shifting the complementary resonance downward and altering bandwidth—so Babinet's law is best used as an analytical starting point rather than an exact final model.

### Grounded Dielectric Slabs, Salisbury Screens, and Artificial Magnetic Conductors (AMC)

Most microwave reflectarrays, absorbers, and polarization converters place a patterned impedance sheet $Y_s$ atop a grounded dielectric slab of thickness $d$, relative permittivity $\epsilon_r$, intrinsic impedance $\eta_d = \eta_0 / \sqrt{\epsilon_r}$, and wavenumber $k_d = k_0 \sqrt{\epsilon_r}$. Modeling the grounded slab as a short-circuited transmission-line stub at normal incidence gives its input impedance and admittance under $e^{+j\omega t}$ [@pozar2011; @sievenpiper1999]:

$$Z_{\mathrm{slab}} = j\eta_d \tan(k_d d), \qquad Y_{\mathrm{slab}} = -j Y_d \cot(k_d d),$$

where $Y_d = 1/\eta_d$. Because the patterned metasurface sits in parallel with the grounded slab, the total input admittance seen from free space is $Y_{\mathrm{in}} = Y_s + Y_{\mathrm{slab}}$, and the reflection coefficient is

$$\Gamma = \frac{Y_0 - Y_{\mathrm{in}}}{Y_0 + Y_{\mathrm{in}}} = \frac{Y_0 - (Y_s - jY_d \cot(k_d d))}{Y_0 + (Y_s - jY_d \cot(k_d d))}, \qquad Y_0 = \frac{1}{\eta_0}.$$

Two canonical metasurface regimes emerge immediately from this single formula:

1. **Salisbury Screen (Perfect Absorber):** Choose a quarter-wave spacer $k_d d = \pi/2$ ($d = \lambda_d/4$) so that $Y_{\mathrm{slab}} = 0$ (open circuit at the front plane), and set a purely resistive sheet $R_s = \eta_0 \approx 377\,\Omega$ ($Y_s = Y_0$). Then $Y_{\mathrm{in}} = Y_0 \implies \Gamma = 0$, achieving $A = 1 - |\Gamma|^2 = 100\%$ absorption at the center frequency. More generally, for an electrically thin absorber ($d \ll \lambda_d$), $Y_{\mathrm{slab}}$ is strongly inductive ($-jB_{\mathrm{slab}}$), which is canceled by a **capacitive-resistive metasurface** ($Y_s = Y_0 + jB_{\mathrm{slab}}$) [@costa2010].
2. **Artificial Magnetic Conductor (AMC) / High-Impedance Surface (HIS):** For a lossless capacitive patch array ($Y_s = j\omega C_{\mathrm{eff}}$) above a thin grounded slab ($Y_{\mathrm{slab}} \approx -j / (\omega L_{\mathrm{eff}})$), parallel resonance occurs when $\operatorname{Im}(Y_{\mathrm{in}}) = 0$ at $\omega_0 = 1/\sqrt{L_{\mathrm{eff}} C_{\mathrm{eff}}}$. At $\omega_0$, $Y_{\mathrm{in}} \to 0$ ($Z_{\mathrm{in}} \to \infty$), producing $\Gamma = +1$ (zero reflection phase $\phi_r = 0^\circ$, opposite to a PEC mirror's $180^\circ$ phase flip) [@sievenpiper1999]. Sweeping the capacitance smoothly across resonance sweeps the reflection phase across a broad fraction of $360^\circ$—the physical basis of grounded reflectarrays.

---

## 2.2 Equivalent-Circuit Models (ECM)

A periodic unit cell can often be interpreted as a lumped network of inductors ($L$), capacitors ($C$), resistors ($R$), and transmission-line sections [@costa2012]:

- Narrow metallic traces and loops primarily store magnetic energy and contribute **inductance** $L$.
- Narrow inter-element gaps, slots, and interdigitated fingers store electric energy and contribute **capacitance** $C$.
- Conductor skin-effect loss and dielectric damping contribute effective **resistance** $R$.
- Dielectric spacers and ground planes behave as **transmission-line segments**.

For a **series RLC** resonator representing a patch or dipole bandstop sheet,

$$Z_{\mathrm{series}}(\omega) = R + j\omega L + \frac{1}{j\omega C}, \qquad \omega_0 = \frac{1}{\sqrt{LC}}, \qquad Q_{\mathrm{series}} = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 R C}.$$

For a **parallel RLC** resonator representing an AMC surface or slot aperture,

$$Y_{\mathrm{parallel}}(\omega) = G + j\omega C + \frac{1}{j\omega L}, \qquad \omega_0 = \frac{1}{\sqrt{LC}}, \qquad Q_{\mathrm{parallel}} = \frac{R}{\omega_0 L} = \omega_0 R C \quad (R = 1/G).$$

> **Engineering Caution.** An equivalent circuit is a compact physical interpretation and rapid initial-sizing tool—not proof that the unit cell contains isolated lumped elements. Close to higher-order resonances, at steep oblique incidence, or when adjacent layers couple via evanescent near fields, frequency-independent $R, L, C$ parameters lose accuracy and must be supplemented by full-wave simulation (Chapter 6).

---

## 2.3 Coupled-Dipole and Polarizability Models

At the microscopic meta-atom level, a subwavelength scatterer responds to the **local electromagnetic field** $(\mathbf{E}_{\mathrm{loc}}, \mathbf{H}_{\mathrm{loc}})$ by developing induced electric dipole moment $\mathbf{p}$ and magnetic dipole moment $\mathbf{m}$ [@tretyakov2003; @radi2015]:

$$\mathbf{p} = \overline{\overline{\alpha}}_{ee} \mathbf{E}_{\mathrm{loc}} + \overline{\overline{\alpha}}_{em} \mathbf{H}_{\mathrm{loc}},$$

$$\mathbf{m} = \overline{\overline{\alpha}}_{me} \mathbf{E}_{\mathrm{loc}} + \overline{\overline{\alpha}}_{mm} \mathbf{H}_{\mathrm{loc}}.$$

The four $3 \times 3$ polarizability tensors ($\overline{\overline{\alpha}}_{ee}, \overline{\overline{\alpha}}_{em}, \overline{\overline{\alpha}}_{me}, \overline{\overline{\alpha}}_{mm}$) capture electric, magnetic, and magnetoelectric (bianisotropic) responses of a single isolated meta-atom.

Crucially, in a periodic lattice, the local field acting on any scatterer is **not** simply the incident field $\mathbf{E}_{\mathrm{inc}}$; it equals the incident field *plus* the fields radiated by every other scatterer in the array:

$$\mathbf{E}_{\mathrm{loc}} = \mathbf{E}_{\mathrm{inc}} + \overline{\overline{\beta}}_e \mathbf{p} + \dots$$

where the **lattice interaction constant** $\overline{\overline{\beta}}_e$ sums the dyadic Green's function over all lattice sites except the self-term. Consequently, the collective polarizability of a meta-atom inside a periodic array shifts in both resonance frequency and radiation damping compared with an isolated particle. This is why simulating an isolated split-ring resonator in free space never predicts the resonant frequency of a periodic SRR metasurface.

---

## 2.4 Generalized Sheet Transition Conditions (GSTCs) and Surface Susceptibility Tensors

When a metasurface supports **both** electric and magnetic responses—and possibly magnetoelectric coupling or normal polarization components—the single-impedance-sheet model is insufficient. The rigorous macroscopic boundary model is the **Generalized Sheet Transition Conditions (GSTCs)** [@holloway2012; @achouri2015; @achouri2021book].

For an electrically thin sheet positioned in the plane $z = 0$ with unit normal $\hat{\mathbf{n}} = \hat{\mathbf{z}}$ pointing from Region 1 ($z = 0^-$) to Region 2 ($z = 0^+$), define the tangential field jumps $\Delta\mathbf{E} = \mathbf{E}_2 - \mathbf{E}_1$ and $\Delta\mathbf{H} = \mathbf{H}_2 - \mathbf{H}_1$. Under the $e^{+j\omega t}$ convention, the GSTCs read

$$\hat{\mathbf{n}} \times \Delta \mathbf{H} = j\omega \mathbf{P}_t - \hat{\mathbf{n}} \times \nabla_t M_n,$$

$$\Delta \mathbf{E} \times \hat{\mathbf{n}} = j\omega \mu_0 \mathbf{M}_t - \nabla_t\!\left(\frac{P_n}{\epsilon_0}\right) \times \hat{\mathbf{n}},$$

where $\mathbf{P}_t, \mathbf{M}_t$ are the tangential surface electric and magnetic polarization densities, and $P_n, M_n$ are the normal surface polarization components. Notice the elegance of these equations:
- The first term on each right-hand side represents tangential electric ($\mathbf{J}_s = j\omega\mathbf{P}_t$) and magnetic ($\mathbf{M}_s = j\omega\mu_0\mathbf{M}_t$) surface currents.
- The second term ($\nabla_t M_n$, $\nabla_t P_n$) accounts for spatially varying normal dipole moments, which become critical under oblique TM/TE incidence.

The surface polarizations are linked linearly to the averaged fields across the sheet through the **$6 \times 6$ surface susceptibility tensor matrix**:

$$\begin{bmatrix} \mathbf{P} \\ \mathbf{M} \end{bmatrix} = \begin{bmatrix} \epsilon_0 \overline{\overline{\chi}}_{ee} & \frac{1}{c_0}\overline{\overline{\chi}}_{em} \\ \frac{1}{c_0}\overline{\overline{\chi}}_{me} & \overline{\overline{\chi}}_{mm} \end{bmatrix} \begin{bmatrix} \mathbf{E}_{\mathrm{av}} \\ \mathbf{H}_{\mathrm{av}} \end{bmatrix},$$

where every susceptibility block $\overline{\overline{\chi}}_{ab}$ carries uniform SI units of length ($\text{m}$) and may be complex and frequency dependent. (Note: Alternative papers fold $\epsilon_0$ or $\mu_0$ into the definition of $\overline{\overline{\chi}}$; always check units before importing numbers across papers.)

### Taxonomy of Constitutive Sheet Classes

| Constitutive Class | Dominant Susceptibility Terms | Signature Electromagnetic Behavior |
| :--- | :--- | :--- |
| **Electric-only** | $\overline{\overline{\chi}}_{ee} \neq 0$, others $0$ | Symmetric scattering ($S_{11} = S_{22}$); limited transmission phase/amplitude independence. |
| **Magnetic-only** | $\overline{\overline{\chi}}_{mm} \neq 0$, others $0$ | Symmetric magnetic dipole scattering; dual to electric sheet. |
| **Huygens** | Balanced $\overline{\overline{\chi}}_{ee}$ and $\overline{\overline{\chi}}_{mm}$ | Suppresses backscattering ($R = 0$) while sweeping transmission phase over $360^\circ$. |
| **Anisotropic** | Unequal diagonal entries ($\chi_{ee}^{xx} \neq \chi_{ee}^{yy}$) | Birefringence, linear/circular polarization conversion, waveplates. |
| **Chiral ($\kappa$)** | $\overline{\overline{\chi}}_{em} = -\overline{\overline{\chi}}_{me}^\mathsf{T}$ (symmetric/trace parts) | Distinguishes RCP vs. LCP handedness; optical activity and circular dichroism [@khaliq2023]. |
| **Omega-bianisotropic ($\Omega$)** | Antisymmetric magnetoelectric coupling ($\chi_{em}^{xy} = \chi_{me}^{yx}$) | Asymmetric reflection ($S_{11} \neq S_{22}$) while remaining reciprocal; enables power-conserving steep anomalous reflection/refraction [@asadchy2016; @epstein2016prl]. |
| **Nonreciprocal** | Violates $\overline{\overline{\chi}}_{ee} = \overline{\overline{\chi}}_{ee}^\mathsf{T}$, $\overline{\overline{\chi}}_{mm} = \overline{\overline{\chi}}_{mm}^\mathsf{T}$, or $\overline{\overline{\chi}}_{em} = -\overline{\overline{\chi}}_{me}^\mathsf{T}$ | Isolators, circulators, one-way transmission via magnetic bias, time modulation, or active/nonlinear elements [@caloz2018]. |

---

## 2.5 Huygens Metasurfaces and the Kerker Balance Condition

A **Huygens metasurface** coordinates co-located orthogonal electric and magnetic dipole responses to radiate unidirectionally in the forward direction while destructively canceling the backward-scattered wave [@pfeiffer2013; @epstein2016josab; @kerker1983].

Consider a tangential, isotropic, non-bianisotropic Huygens sheet in free space at normal incidence with electric sheet admittance $Y_e = j\omega\epsilon_0 \chi_{ee}$ and magnetic sheet impedance $Z_m = j\omega\mu_0 \chi_{mm}$. Define the dimensionless normalized parameters

$$y_e = \frac{Y_e \eta_0}{2}, \qquad z_m = \frac{Z_m}{2\eta_0}.$$

Solving the GSTCs for an incident plane wave from Region 1 yields the exact complex reflection and transmission coefficients:

$$R_{\mathrm{coeff}} = S_{11} = \frac{z_m - y_e}{(1 + y_e)(1 + z_m)}, \qquad T_{\mathrm{coeff}} = S_{21} = \frac{1 - y_e z_m}{(1 + y_e)(1 + z_m)}.$$

Inspecting $S_{11}$ reveals the **first Kerker / Huygens reflectionless condition** [@kerker1983; @pfeiffer2013]:

$$y_e = z_m \quad \Longleftrightarrow \quad Y_e \eta_0 = \frac{Z_m}{\eta_0} \quad \Longleftrightarrow \quad \chi_{ee} = \chi_{mm}.$$

When this electric–magnetic balance holds for a lossless reactive sheet ($y_e = z_m = j b$, with real $b \in (-\infty, +\infty)$):

$$S_{11} = 0, \qquad S_{21} = \frac{1 + b^2}{(1 + jb)^2} = \frac{1 - jb}{1 + jb} = e^{-j\,2\arctan(b)}.$$

As $b$ sweeps from $-\infty$ to $+\infty$ across the overlapping electric and magnetic resonances, $|S_{21}| = 1$ identically while the transmission phase $\phi_t = -2\arctan(b)$ sweeps cleanly across the **full $360^\circ$ ($2\pi$) range** with zero reflection!

> **Practical Constraints of Huygens Surfaces.** Perfect reflectionless $360^\circ$ transmission holds strictly at the matched frequency and design angle for lossless equal-$Q$ electric and magnetic modes. In real hardware, finite ohmic/dielectric loss, unequal electric and magnetic $Q$-factors, oblique-incidence detuning, substrate asymmetry, inter-cell mutual coupling, and multilayer registration tolerances erode transmission magnitude right near resonance. Therefore, never present a Huygens phase curve without plotting $|S_{21}|$, $|S_{11}|$, absorption $A$, and cross-polarization over the full operating frequency and angular band.

---

## 2.6 Local versus Nonlocal (Spatially Dispersive) Metasurfaces

A **local** constitutive model assumes that the surface polarization at coordinate $\mathbf{r}_t = (x, y)$ depends solely on the averaged field at that same point $\mathbf{r}_t$. In the spatial Fourier domain, this means the susceptibility tensor $\overline{\overline{\chi}}(\omega)$ is independent of the tangential wavevector $\mathbf{k}_t$.

In reality, electromagnetic waves couple laterally across meta-atoms via near-field interactions, substrate waveguide modes, and surface waves. When this lateral coupling is non-negligible, the sheet exhibits **spatial dispersion (nonlocality)**, written in the momentum domain as [@overvig2022; @silveirinha2007]:

$$\overline{\overline{\chi}} = \overline{\overline{\chi}}(\omega, \mathbf{k}_t).$$

Nonlocality becomes critical whenever:
- Neighboring meta-atoms are strongly coupled or share continuous metallic/dielectric waveguides;
- The lattice period $p$ is not deeply subwavelength (especially inside high-index substrates);
- The design deliberately harnesses guided waves, bound states in the continuum (BICs), or leaky modes;
- Steep phase gradients cause the **local periodic approximation (LPA)** to break down;
- The scattering response varies strongly with incidence angle $\theta_i$ beyond simple geometric $\cos\theta_i$ wave-impedance scaling.

Far from being merely a nuisance, engineered nonlocality unlocks capabilities impossible for local sheets: momentum-space ($k$-domain) optical filtering, ultra-compact spaceplates, high-$Q$ quasi-BIC sensors, and passive lossless wide-angle anomalous reflectors [@overvig2022; @reshef2021].

---

## Worked Examples

### Worked Example 2.1 — Designing a Thin Capacitive-Resistive Absorber at 10 GHz
**Problem.** A metasurface absorber at $f = 10\text{ GHz}$ ($\lambda_0 = 30\text{ mm}$) uses a grounded dielectric substrate with $\epsilon_r = 2.2$, $\tan\delta \approx 0$, and sub-quarter-wave thickness $d = 2.0\text{ mm}$. Find the required complex sheet admittance $Y_s$ and equivalent series resistance $R_s$ and capacitance $C_s$ (in a parallel $G_s + j\omega C_s$ sheet model) for perfect matching ($\Gamma = 0$) at normal incidence.

**Solution.**
1. Substrate electrical parameters:
   $$\eta_d = \frac{376.73}{\sqrt{2.2}} = 253.99\,\Omega \implies Y_d = 3.937\text{ mS},$$
   $$k_d d = \frac{2\pi \sqrt{2.2}}{30\text{ mm}} \times 2.0\text{ mm} = 0.6213\text{ rad}\;(35.6^\circ).$$
2. Grounded slab input admittance:
   $$Y_{\mathrm{slab}} = -j Y_d \cot(0.6213) = -j(3.937\text{ mS})(1.397) = -j\,5.500\text{ mS}.$$
   The thin grounded slab appears strongly **inductive** ($B_{\mathrm{slab}} = -5.50\text{ mS}$).
3. Matching condition $Y_s + Y_{\mathrm{slab}} = Y_0 = 1/376.73\,\Omega = 2.654\text{ mS}$:
   $$Y_s = G_s + jB_s = (2.654 + j\,5.500)\text{ mS}.$$
4. Equivalent parallel sheet parameters:
   - Sheet conductance $G_s = 2.654\text{ mS}$ (or parallel sheet resistance $R_p = 376.7\,\Omega$).
   - Equivalent capacitance $C_s = B_s / (2\pi f) = 5.500\times 10^{-3} / (2\pi \times 10^{10}) = 87.5\text{ fF}$.
   - Alternatively, converting $Y_s$ to series sheet impedance $Z_s = 1/Y_s = \frac{2.654 - j5.500}{2.654^2 + 5.500^2}\text{ k}\Omega = 71.2 - j\,147.5\,\Omega$, showing that a **resistive capacitive patch array** achieves $100\%$ absorption at $d = \lambda_0/15$—less than one-third the thickness of a $\lambda_d/4 = 5.06\text{ mm}$ Salisbury screen! (Chapter 3 will quantify the bandwidth penalty enforced by the Rozanov limit.)

### Worked Example 2.2 — Huygens Sheet Phase & Imbalance Sensitivity
**Problem.** A lossless Huygens unit cell is designed for a transmission phase shift of $\phi_t = -120^\circ$ at $10\text{ GHz}$.
(a) Find the ideal normalized parameters $y_e = z_m = jb$.
(b) Suppose fabrication error perturbs the magnetic resonance by $+20\%$ ($z_m = 1.2\,jb$) while $y_e = jb$ remains unchanged. Compute the resulting reflection power $R = |S_{11}|^2$ and transmission power $T = |S_{21}|^2$.

**Solution.**
(a) From $\phi_t = -2\arctan(b) = -120^\circ$, we get $\arctan(b) = 60^\circ \implies b = \sqrt{3} \approx 1.732$. Thus $y_e = z_m = j\,1.732$, yielding $S_{11} = 0$ and $S_{21} = e^{-j120^\circ}$.
(b) With $y_e = j\,1.732$ and $z_m = j\,2.078$:
$$S_{11} = \frac{j(2.078 - 1.732)}{(1 + j1.732)(1 + j2.078)} = \frac{j\,0.346}{(2.000 e^{j60^\circ})(2.306 e^{j64.3^\circ})} \implies |S_{11}| = \frac{0.346}{4.612} = 0.0750.$$
Hence $R = |S_{11}|^2 = 0.56\%$ and $T = 1 - R = 99.44\%$. Notice that near $b \sim 1.7$, the Huygens condition is remarkably tolerant to moderate parameter imbalance—whereas closer to extreme phase shifts ($|b| \gg 1$ or near high-$Q$ lossy resonances), the sensitivity increases sharply.

---

## End-of-Chapter Problems

1. **Electric-Only Sheet Constraint:** Using $S_{11} = \frac{-Y_s\eta_0}{2 + Y_s\eta_0}$ and $S_{21} = \frac{2}{2 + Y_s\eta_0}$ for a lossless purely reactive electric sheet ($Y_s = jB_s$), prove that $|S_{21}| = \cos\phi_t$ where $\phi_t = \arg(S_{21}) \in (-\pi/2, +\pi/2)$. What is the maximum achievable transmission phase span if we demand $|S_{21}| \ge 0.707$ ($-3\text{ dB}$)?
2. **Babinet Complementarity Check:** A free-standing square-patch array has an inductive–capacitive series resonance at $12\text{ GHz}$ with $Z_{\mathrm{patch}}(f) = j\omega L + 1/(j\omega C)$ where $L = 1.8\text{ nH}$ and $C = 97.7\text{ fF}$. Derive the exact impedance $Z_{\mathrm{slot}}(f)$ of its complementary slot array using Babinet's principle and prove that it forms a parallel resonator at $12\text{ GHz}$.
3. **AMC Bandwidth Estimate:** An AMC consists of a capacitive patch array ($C = 0.25\text{ pF}$) over a $1.6\text{ mm}$ grounded air spacer ($L \approx \mu_0 d$). Compute the AMC resonance frequency $f_0$ and the $\pm 90^\circ$ reflection-phase bandwidth $\Delta f / f_0$.
4. **GSTC Derivation for Omega-Bianisotropy:** Write the scalar 1D GSTCs for an omega-bianisotropic sheet with nonzero $\chi_{ee}^{xx}, \chi_{mm}^{yy}, \chi_{em}^{xy} = \chi_{me}^{yx} = -j\kappa_\Omega$, and demonstrate that $S_{11} \neq S_{22}$ even though $S_{21} = S_{12}$ (asymmetric reflection with full reciprocity).
5. **Companion Reference:** Cross-check GSTC sign conventions and Kerker multipole conditions in [MetaPedia C04, C06, C14](https://aamirrashid431-hash.github.io/metapedia/).
