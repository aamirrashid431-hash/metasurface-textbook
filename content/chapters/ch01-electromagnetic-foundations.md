---
id: ch01
part: I
number: 1
slug: electromagnetic-foundations
title: "Electromagnetic Foundations & Wave Representations"
subtitle: "Maxwell's equations under e^{+jωt}, constitutive loss, electrical size, polarization bases, and scattering, Jones, and Mueller matrices"
reading_time: "35 min"
prerequisites: ["Undergraduate Electromagnetics", "Complex Phasor Calculus", "Linear Algebra"]
learning_objectives:
  - "Formulate time-harmonic Maxwell's equations, complex permittivity, and interface boundary conditions consistently under the e^{+jωt} convention."
  - "Evaluate electrical size (p/λ) across both free space and high-index dielectric substrates before assuming homogenization."
  - "Distinguish global (x, y), local (TE/TM), and circular (RCP/LCP) polarization bases at oblique incidence."
  - "Represent linear metasurface scattering using power-normalized scattering matrices, Jones matrices, and Mueller–Stokes operators, and verify passivity and reciprocity."
metapedia_links: ["C01", "C22", "C34", "C35", "C41", "L09"]
status: complete
---

# Chapter 1: Electromagnetic Foundations & Wave Representations

## Learning Objectives

By the end of this chapter, you should be able to:
1. Write Maxwell's equations, constitutive relations, and effective dielectric/conductive loss tangents consistently under the $e^{+j\omega t}$ time-harmonic convention.
2. Explain why standard continuous interface boundary conditions must be generalized to describe electrically thin patterned metasurfaces.
3. Assess electrical size $p/\lambda$ in every surrounding medium—not just free space—to determine whether subwavelength homogenization is plausible.
4. Translate between scattering-matrix ($S$-parameter), Jones-matrix, and Mueller–Stokes descriptions, and check power conservation, passivity, and reciprocity without falling into normalization traps.

---

## 1.1 Maxwell's Equations and the $e^{+j\omega t}$ Convention

In linear, macroscopic media, the time-domain differential Maxwell equations are [@harrington2001; @balanis2012]

$$\nabla \cdot \mathbf{D} = \rho, \qquad \nabla \cdot \mathbf{B} = 0,$$

$$\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}, \qquad \nabla \times \mathbf{H} = \mathbf{J} + \frac{\partial \mathbf{D}}{\partial t}.$$

Throughout this textbook we adopt the engineering **time-harmonic convention $e^{+j\omega t}$**, so that $\frac{\partial}{\partial t} \to +j\omega$ and every physical field is reconstructed as $\mathcal{E}(\mathbf{r},t) = \operatorname{Re}\{\mathbf{E}(\mathbf{r})e^{+j\omega t}\}$. Maxwell's curl equations in the frequency domain become

$$\nabla \times \mathbf{E} = -j\omega \mathbf{B}, \qquad \nabla \times \mathbf{H} = \mathbf{J} + j\omega \mathbf{D}.$$

> **Convention Warning ($e^{+j\omega t}$ vs. $e^{-j\omega t}$).** Many optical physics journals and certain solvers adopt $e^{-i\omega t}$ (equivalently $e^{-j\omega t}$). Changing the time convention conjugates every complex phasor, flipping the signs of imaginary parts of permittivity, impedance, admittance, susceptibility, and phase gradients. Every paper, code script, and retrieval routine must declare its time convention explicitly before quoting complex material or sheet parameters.

For linear isotropic media,

$$\mathbf{D} = \epsilon \mathbf{E}, \qquad \mathbf{B} = \mu \mathbf{H},$$

where $\epsilon = \epsilon_0 \epsilon_r$ and $\mu = \mu_0 \mu_r$. Dielectric relaxation loss is represented by a complex permittivity $\epsilon = \epsilon' - j\epsilon''$ (with $\epsilon'' \ge 0$ for passive media under $e^{+j\omega t}$), while finite electrical conductivity $\sigma \ge 0$ contributes $\mathbf{J} = \sigma \mathbf{E}$. Substituting both into Ampère–Maxwell's law unifies all electric dissipation into a single **effective complex permittivity**:

$$\nabla \times \mathbf{H} = j\omega \left(\epsilon' - j\epsilon'' - j\frac{\sigma}{\omega}\right)\mathbf{E} \equiv j\omega \epsilon_c \mathbf{E},$$

with the **effective loss tangent**

$$\tan\delta_{\mathrm{eff}} = \frac{\omega \epsilon'' + \sigma}{\omega \epsilon'}.$$

For a low-loss microwave dielectric substrate where bound dielectric damping dominates ($\sigma \approx 0$), this reduces to $\tan\delta = \epsilon''/\epsilon'$. For a good conductor at RF/microwave frequencies ($\sigma \gg \omega\epsilon'$), $\epsilon_c \approx -j\sigma/\omega$.

In a homogeneous unbounded medium, the **intrinsic wave impedance** and **complex propagation wavenumber** are

$$\eta = \sqrt{\frac{\mu}{\epsilon_c}}, \qquad k = \omega \sqrt{\mu \epsilon_c} = \beta - j\alpha,$$

where $\beta > 0$ is the phase constant and $\alpha \ge 0$ is the attenuation constant so that a forward wave $e^{-jkz} = e^{-\alpha z} e^{-j\beta z}$ decays passively along $+z$.

> **Common Pitfall.** Never substitute the lossless wavelength $\lambda = \lambda_0 / \sqrt{\epsilon'_r}$ into a strongly dispersive, plasmonic, or high-loss substrate without checking both $\beta$ and $\alpha$. Near a material absorption band or plasma frequency, $\operatorname{Im}(\epsilon_c)$ modifies both the guided wavelength and the surface impedance.

---

## 1.2 Standard Interface Boundary Conditions and the Metasurface Leap

At an ordinary, passive boundary separating Medium 1 and Medium 2 with unit normal $\hat{\mathbf{n}}$ directed from Medium 1 into Medium 2, Maxwell's integral equations enforce

$$\hat{\mathbf{n}} \times (\mathbf{E}_2 - \mathbf{E}_1) = 0, \qquad \hat{\mathbf{n}} \times (\mathbf{H}_2 - \mathbf{H}_1) = \mathbf{J}_s,$$

$$\hat{\mathbf{n}} \cdot (\mathbf{D}_2 - \mathbf{D}_1) = \rho_s, \qquad \hat{\mathbf{n}} \cdot (\mathbf{B}_2 - \mathbf{B}_1) = 0.$$

At a dielectric-to-dielectric boundary with no free surface current ($\mathbf{J}_s = 0$), tangential $\mathbf{E}$ and tangential $\mathbf{H}$ are strictly continuous, leaving only Snell's law and Fresnel's equations—which offer limited control over phase, amplitude, and polarization unless bulk thickness is accumulated over many wavelengths.

An electromagnetic **metasurface** breaks this limitation intentionally. By populating the interface with subwavelength resonant or waveguiding scatterers, it supports controllable **effective electric surface current** $\mathbf{J}_s$ *and* **effective magnetic surface current** $\mathbf{M}_s$ (equivalently, surface electric and magnetic polarizations $\mathbf{P}, \mathbf{M}$). Consequently, **both tangential $\mathbf{H}$ and tangential $\mathbf{E}$ become deliberately discontinuous across the sheet** [@holloway2012; @achouri2015]. This discontinuity is the mathematical foundation of Generalized Sheet Transition Conditions (Chapter 2) and is what enables arbitrary wavefront shaping within an electrically thin layer.

---

## 1.3 Wavelength, Electrical Size, and Medium-Aware Subwavelength Checks

The free-space wavelength is

$$\lambda_0 = \frac{c_0}{f}, \qquad k_0 = \frac{2\pi}{\lambda_0}.$$

A periodic metasurface with lattice period $p$ is often called *deeply subwavelength* when $p \ll \lambda_0$. However, there is **no universal numerical cutoff** (such as $p < \lambda_0/10$) that guarantees an accurate effective-medium or local-sheet description. Whether a structure can be homogenized depends on:

1. **All surrounding refractive indices:** Inside a substrate of relative permittivity $\epsilon_r$, the wavelength contracts to $\lambda_d = \lambda_0 / \sqrt{\epsilon_r}$. A lattice period $p = 0.4\,\lambda_0$ that is safely below the first diffraction threshold in air at normal incidence supports propagating Floquet diffraction orders inside a silicon ($\epsilon_r \approx 11.7$) or alumina ($\epsilon_r \approx 9.8$) substrate.
2. **Incidence angle $\theta_i$:** Oblique incidence lowers the grating-lobe onset from $p/\lambda = 1$ down to $p/\lambda = (1 + \sin\theta_i)^{-1}$ (derived rigorously in Chapter 5).
3. **Strong inter-cell coupling and spatial dispersion:** Even at $p \approx \lambda_0/6$, high-$Q$ collective resonances or steep phase gradients can produce strong nonlocal coupling between adjacent meta-atoms.

Therefore, the mandatory first engineering check for any unit cell is to compute $p/\lambda$ **in every adjacent medium** and verify all propagating Floquet orders over the full operating frequency and angular range.

---

## 1.4 Polarization Bases: Global, Local (TE/TM), and Circular

For a plane wave propagating along unit wavevector $\hat{\mathbf{k}}$, the electric field is strictly transverse ($\hat{\mathbf{k}} \cdot \mathbf{E} = 0$) and can be decomposed onto any pair of orthogonal transverse unit vectors $(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2)$:

$$\mathbf{E} = E_1 \hat{\mathbf{e}}_1 + E_2 \hat{\mathbf{e}}_2.$$

Three bases are standard in metasurface engineering:

1. **Cartesian linear basis $(\hat{\mathbf{x}}, \hat{\mathbf{y}})$:** Convenient for normal incidence ($\hat{\mathbf{k}} = \pm\hat{\mathbf{z}}$).
2. **Plane-of-incidence basis (TE / TM, also called $s$ / $p$):** Essential for oblique incidence ($\theta_i \neq 0$). In **TE ($s$) polarization**, $\mathbf{E}$ is strictly parallel to the metasurface plane and perpendicular to the plane of incidence; in **TM ($p$) polarization**, $\mathbf{H}$ is parallel to the surface plane while $\mathbf{E}$ acquires a normal component $E_z \propto \sin\theta_i$. Global $(x, y)$ components and local (TE, TM) components are **not interchangeable** at oblique incidence.
3. **Circular polarization basis (RCP / LCP):** Under the IEEE convention looking along the direction of wave propagation ($+\hat{\mathbf{z}}$ with $e^{+j\omega t}$):
   $$\hat{\mathbf{e}}_R = \frac{\hat{\mathbf{x}} - j\hat{\mathbf{y}}}{\sqrt{2}}, \qquad \hat{\mathbf{e}}_L = \frac{\hat{\mathbf{x}} + j\hat{\mathbf{y}}}{\sqrt{2}}.$$
   Because $\mathbf{E}(t) = \operatorname{Re}\{(\hat{\mathbf{x}} - j\hat{\mathbf{y}})e^{+j\omega t}\} = \hat{\mathbf{x}}\cos\omega t + \hat{\mathbf{y}}\sin\omega t$, the electric field vector rotates clockwise when viewed from behind (looking toward $+\hat{\mathbf{z}}$), matching the right-hand thumb rule of IEEE Std 145 [@ieee145]. Note that reflection reverses the propagation direction ($+\hat{\mathbf{z}} \to -\hat{\mathbf{z}}$), so an ideal PEC mirror flips incident RCP into reflected LCP!

---

## 1.5 Scattering-Matrix ($S$-Parameter) Description

The most general black-box representation of a linear metasurface is the **power-normalized scattering matrix** [@pozar2011]. For a two-port sheet supporting one propagating mode per side, incident modal amplitudes $(a_1, a_2)$ and outgoing amplitudes $(b_1, b_2)$—normalized such that $\frac{1}{2}|a_i|^2$ and $\frac{1}{2}|b_i|^2$ carry physical power—satisfy

$$\begin{bmatrix} b_1 \\ b_2 \end{bmatrix} = \begin{bmatrix} S_{11} & S_{12} \\ S_{21} & S_{22} \end{bmatrix} \begin{bmatrix} a_1 \\ a_2 \end{bmatrix}.$$

Here $S_{11}$ and $S_{22}$ are the reflection coefficients from Port 1 and Port 2, while $S_{21}$ and $S_{12}$ are the forward and reverse transmission coefficients. When two orthogonal polarizations and $M$ propagating Floquet diffraction orders exist on each side, the matrix expands to dimension $2 \times 2M$ (or block form with $2 \times 2$ polarization sub-blocks per diffraction order).

Two fundamental physical constraints govern any correctly power-normalized scattering matrix $\mathbf{S}$:

1. **Passivity and Losslessness:** A passive metasurface cannot generate net electromagnetic power, requiring the matrix $\mathbf{I} - \mathbf{S}^\dagger \mathbf{S}$ to be positive semidefinite ($\mathbf{I} - \mathbf{S}^\dagger \mathbf{S} \succeq 0$), where $\mathbf{S}^\dagger = (\mathbf{S}^*)^\mathsf{T}$ is the conjugate transpose. For a **lossless** structure with *all* propagating modes included, $\mathbf{S}$ is **unitary**:
   $$\mathbf{S}^\dagger \mathbf{S} = \mathbf{I} \quad \Longrightarrow \quad \sum_{m} |S_{mi}|^2 = 1 \;\;\text{for each input channel } i.$$
   Apparent non-unitarity ($\sum |S_{mi}|^2 < 1$) in a nominally lossless simulation is a classic diagnostic indicator that either power is escaping into unmonitored higher-order Floquet modes or modal impedances were not properly normalized.
2. **Lorentz Reciprocity:** For a reciprocal medium (symmetric $\overline{\overline{\epsilon}}$, $\overline{\overline{\mu}}$, and $\overline{\overline{\xi}} = -\overline{\overline{\zeta}}^\mathsf{T}$, with no magnetic bias, time modulation, or nonlinearity), the scattering matrix under consistently oriented port modes satisfies [@caloz2018; @jalas2013]
   $$\mathbf{S} = \mathbf{S}^\mathsf{T} \quad \text{(in linear bases; with sign/handedness conjugation in circular bases)}.$$

---

## 1.6 Jones-Matrix Calculus (Coherent Polarized Fields)

For a monochromatic, fully coherent plane wave (typically at normal incidence) propagating between two specified transverse bases, the **Jones matrix** $\mathbf{J}$ maps input to output complex electric-field amplitudes [@achouri2021book]:

$$\begin{bmatrix} E_x^{\mathrm{out}} \\ E_y^{\mathrm{out}} \end{bmatrix} = \mathbf{J} \begin{bmatrix} E_x^{\mathrm{in}} \\ E_y^{\mathrm{in}} \end{bmatrix}, \qquad \mathbf{J} = \begin{bmatrix} J_{xx} & J_{xy} \\ J_{yx} & J_{yy} \end{bmatrix}.$$

- $J_{xx}, J_{yy}$ are the **co-polarized** transmission or reflection coefficients.
- $J_{xy}, J_{yx}$ are the **cross-polarized** coupling terms.

A linear-basis Jones matrix $\mathbf{J}_{\mathrm{lin}}$ transforms into the circular polarization basis $(\text{RCP}, \text{LCP})$ via the unitary change-of-basis matrix $\mathbf{\Lambda} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -j & j \end{bmatrix}$:

$$\mathbf{J}_{\mathrm{circ}} = \mathbf{\Lambda}^{-1} \mathbf{J}_{\mathrm{lin}} \mathbf{\Lambda} = \frac{1}{2}\begin{bmatrix} J_{xx} + J_{yy} + j(J_{xy} - J_{yx}) & J_{xx} - J_{yy} - j(J_{xy} + J_{yx}) \\ J_{xx} - J_{yy} + j(J_{xy} + J_{yx}) & J_{xx} + J_{yy} - j(J_{xy} - J_{yx}) \end{bmatrix}.$$

*(Note: For reflection, reverse propagation flips the sign of $\hat{\mathbf{z}}$ and therefore swaps the outgoing circular basis convention; always state whether reflection matrices use the fixed laboratory basis or the wave-propagation IEEE basis.)*

> **Critical Distinction (Field Amplitude vs. Power).** A Jones matrix relates **electric-field amplitudes**, not automatically **power waves**. If the metasurface separates two different media with wave impedances $\eta_1 \neq \eta_2$ (e.g., air to glass or silicon), the transmitted power fraction is $T = \frac{\eta_1}{\eta_2} |J|^2$ at normal incidence (and includes $\cos\theta_t / \cos\theta_i$ at oblique incidence), **not** $|J|^2$.

---

## 1.7 Stokes Vectors and Mueller Matrices (Partially Polarized & Incoherent Waves)

When dealing with broadband incoherent light, thermal emission, rough-surface scattering, or depolarizing optical metasurfaces, a deterministic $2 \times 2$ Jones matrix is insufficient. Instead, polarization state is described by the real four-element **Stokes vector** $\mathbf{S}_{\mathrm{st}} = [I, Q, U, V]^\mathsf{T}$:

$$I = \langle |E_x|^2 + |E_y|^2 \rangle, \qquad Q = \langle |E_x|^2 - |E_y|^2 \rangle,$$

$$U = 2\operatorname{Re}\langle E_x E_y^* \rangle, \qquad V = 2\operatorname{Im}\langle E_x E_y^* \rangle,$$

where $I$ is total intensity, $Q$ is horizontal/vertical linear preference, $U$ is $\pm 45^\circ$ linear preference, and $V$ is circular-polarization preference. The **degree of polarization** satisfies $\mathrm{DoP} = \sqrt{Q^2 + U^2 + V^2}/I \le 1$, with equality for fully coherent light (which maps onto the surface of the **Poincaré sphere**).

A $4 \times 4$ real **Mueller matrix** $\mathbf{M}$ transforms input to output Stokes vectors:

$$\mathbf{S}_{\mathrm{st}}^{\mathrm{out}} = \mathbf{M} \, \mathbf{S}_{\mathrm{st}}^{\mathrm{in}}.$$

Every non-depolarizing Jones matrix $\mathbf{J}$ has a unique corresponding Mueller–Jones matrix $\mathbf{M} = \mathbf{A}(\mathbf{J} \otimes \mathbf{J}^*)\mathbf{A}^{-1}$, whereas a general depolarizing Mueller matrix cannot be reduced to a single Jones matrix. Mueller polarimetry is therefore essential for optical imaging metasurfaces, rough-surface radar polarimetry, and metasurface polarimeters.

---

## Worked Examples

### Worked Example 1.1 — Medium-Aware Subwavelength Check at 28 GHz
**Problem.** A 28 GHz millimeter-wave metasurface has square lattice period $p = 4.5\text{ mm}$ printed on an alumina substrate ($\epsilon_r = 9.8$, $\tan\delta = 0.0005$) in free space. Assess whether the lattice is subwavelength in both air and the substrate at normal incidence ($\theta_i = 0^\circ$) and oblique incidence ($\theta_i = 45^\circ$).

**Solution.**
1. Free-space wavelength:
   $$\lambda_0 = \frac{c_0}{f} = \frac{3.0 \times 10^8}{28 \times 10^9} = 10.71\text{ mm}.$$
   In air, $p/\lambda_0 = 4.5 / 10.71 = 0.420$. At normal incidence, $p < \lambda_0$, so no higher-order grating lobes propagate in air. Even at $\theta_i = 45^\circ$, the air grating-lobe threshold is $p_{\max,\mathrm{air}} = \lambda_0 / (1 + \sin 45^\circ) = 10.71 / 1.707 = 6.27\text{ mm} > 4.5\text{ mm}$, so air remains single-mode.
2. Substrate wavelength:
   $$\lambda_d = \frac{\lambda_0}{\sqrt{\epsilon_r}} = \frac{10.71}{\sqrt{9.8}} = \frac{10.71}{3.130} = 3.42\text{ mm}.$$
   Inside the alumina substrate, $p/\lambda_d = 4.5 / 3.42 = 1.315 > 1$!
3. **Physical conclusion:** Even at normal incidence, higher-order Floquet harmonics ($|m|=1$) **propagate inside the alumina substrate** as substrate/guided modes, causing unexpected resonances and breaking single-mode local homogenization unless the substrate is thin enough or the period is reduced below $\lambda_d / (1 + \sin\theta_i)$ (or accounted for with full multimodal modeling).

### Worked Example 1.2 — Power Normalization Across Dissimilar Media
**Problem.** A lossless optical dielectric metasurface sits on a fused silica glass substrate ($n_2 = 1.50$, $\eta_2 = \eta_0 / 1.50$) illuminated from air ($n_1 = 1.00$, $\eta_1 = \eta_0$) at normal incidence. A full-wave solver reports electric-field amplitude ratios $E_r / E_i = 0.20 e^{j40^\circ}$ and $E_t / E_i = 0.80 e^{-j110^\circ}$. Check whether the simulation conserves power.

**Solution.**
1. Reflected power fraction (in air, impedance $\eta_1$):
   $$R = \left|\frac{E_r}{E_i}\right|^2 = 0.20^2 = 0.040 \;(4.0\%).$$
2. Transmitted power fraction (into glass, impedance $\eta_2 = \eta_1 / n_2$):
   $$T = \frac{\eta_1}{\eta_2}\left|\frac{E_t}{E_i}\right|^2 = n_2 \left|\frac{E_t}{E_i}\right|^2 = 1.50 \times 0.80^2 = 1.50 \times 0.64 = 0.960 \;(96.0\%).$$
3. Total power balance: $R + T = 0.040 + 0.960 = 1.000$ ($100\%$). Notice that naively computing $|E_r/E_i|^2 + |E_t/E_i|^2 = 0.04 + 0.64 = 0.68$ would falsely suggest $32\%$ absorption in a completely lossless structure!

---

## End-of-Chapter Problems

1. **Sign-Convention Translation:** Suppose an optics paper using $e^{-i\omega t}$ reports an extracted permittivity $\epsilon_r = 4.2 + i\,0.15$ and a sheet impedance $Z_s = 120 - i\,85\,\Omega$. Convert both quantities into the $e^{+j\omega t}$ convention of this textbook and verify whether the sheet is inductive or capacitive.
2. **Effective Loss Tangent:** A doped silicon wafer at $f = 1\text{ THz}$ has $\epsilon'_r = 11.7$, $\epsilon''_r = 0.02$, and $\sigma = 50\text{ S/m}$. Calculate $\epsilon_c$, $\tan\delta_{\mathrm{eff}}$, $\beta$, and $\alpha$ under $e^{+j\omega t}$, and determine the $1/e$ power penetration depth $(2\alpha)^{-1}$.
3. **Jones-to-Circular Conversion:** A diagonal anisotropic transmission metasurface has $J_{xx} = e^{j0}$ and $J_{yy} = e^{j\pi}$ ($J_{xy} = J_{yx} = 0$). Compute $\mathbf{J}_{\mathrm{circ}}$ and show that it acts as an ideal half-wave plate converting RCP completely into LCP.
4. **Unitarity Check:** A two-port single-mode lossless reciprocal metasurface has $S_{11} = 0.6 e^{j30^\circ}$ and $S_{21} = 0.8 e^{j\phi_{21}}$. Use $\mathbf{S}^\dagger \mathbf{S} = \mathbf{I}$ and $\mathbf{S} = \mathbf{S}^\mathsf{T}$ to determine all permissible values of $|S_{22}|$, $\phi_{22}$, and $\phi_{21}$.
5. **Companion Lab:** Explore the polarization states on the Poincaré sphere and verify Jones-to-Mueller conversion using [MetaPedia C34–C35](https://aamirrashid431-hash.github.io/metapedia/) and [MetaLab](https://aamirrashid431-hash.github.io/metalab/).
