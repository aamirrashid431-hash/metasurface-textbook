---
id: ch05
part: II
number: 5
slug: periodic-structures-and-floquet-analysis
title: "Periodic Structures, Bloch–Floquet Analysis & Diffraction"
subtitle: "Bloch's theorem under e^{+jωt}, reciprocal lattices, Floquet harmonics, grating-lobe cutoffs, Wood–Rayleigh anomalies, generalized Snell's law, and supercell diffraction accounting"
reading_time: "40 min"
prerequisites: ["Chapter 1", "Chapter 3", "Chapter 4"]
learning_objectives:
  - "Formulate Bloch–Floquet periodic boundary conditions consistently under the e^{+jωt} convention for 1D and 2D lattices."
  - "Compute all propagating and evanescent Floquet diffraction orders in every surrounding medium and predict grating-lobe onset and Wood–Rayleigh anomalies."
  - "Apply generalized reflection and refraction laws rigorously under e^{+jωt} and convert safely between IEEE (e^{+jωt}) and optics (e^{-iωt}) sign conventions."
  - "Configure periodic unit-cell and supercell full-wave simulations and audit complete multi-order power conservation."
metapedia_links: ["C17", "C18", "C23", "C28", "C31", "C74", "L04"]
status: complete
---

# Chapter 5: Periodic Structures, Bloch–Floquet Analysis & Diffraction

## Learning Objectives

By the end of this chapter, you should be able to:
1. Distinguish Bloch's periodic field theorem from Floquet modal expansions and apply master–slave phase shifts accurately at oblique incidence.
2. Calculate tangential wavevectors $\mathbf{k}_{t,mn}$ and propagation thresholds for arbitrary 2D periodic lattices in air and dielectric substrates.
3. Identify Wood–Rayleigh diffraction anomalies and prevent unintended grating lobes over the desired scan and frequency range.
4. Derive and apply the generalized law of reflection and refraction under $e^{+j\omega t}$ without sign errors, and recognize when supercell modeling replaces single-cell modeling.

---

## 5.1 Periodic Boundary Conditions and Bloch's Theorem

Consider a planar metasurface that is strictly periodic in the $xy$-plane with lattice translation vectors $\mathbf{a}_1$ and $\mathbf{a}_2$ (for a rectangular lattice, $\mathbf{a}_1 = p_x \hat{\mathbf{x}}$ and $\mathbf{a}_2 = p_y \hat{\mathbf{y}}$), illuminated by a plane wave with incident tangential wavevector $\mathbf{k}_{t,\mathrm{inc}}$.

By **Bloch's theorem**, any time-harmonic electromagnetic field component $\mathbf{F}(\mathbf{r})$ ($\mathbf{E}$ or $\mathbf{H}$) in a periodic medium takes the form of a lattice-periodic envelope $\mathbf{u}_{\mathbf{k}}(\mathbf{r})$ modulated by a phase progression factor [@balanis2012; @munk2000]:

$$\mathbf{F}(\mathbf{r}) = \mathbf{u}_{\mathbf{k}}(\mathbf{r})\,e^{-j\mathbf{k}_{t,\mathrm{inc}} \cdot \mathbf{r}_t}, \qquad \mathbf{u}_{\mathbf{k}}(\mathbf{r} + \mathbf{a}_i) = \mathbf{u}_{\mathbf{k}}(\mathbf{r}).$$

Equivalently, translating by one lattice vector $\mathbf{a}$ imposes the **Bloch–Floquet periodic boundary condition** (under $e^{+j\omega t}$):

$$\mathbf{F}(\mathbf{r} + \mathbf{a}) = \mathbf{F}(\mathbf{r})\,e^{-j\mathbf{k}_{t,\mathrm{inc}} \cdot \mathbf{a}}.$$

For a rectangular unit cell of period $(p_x, p_y)$ illuminated at elevation angle $\theta_i$ and azimuth angle $\phi_i$ in free space,

$$k_{x,\mathrm{inc}} = k_0 \sin\theta_i \cos\phi_i, \qquad k_{y,\mathrm{inc}} = k_0 \sin\theta_i \sin\phi_i,$$

so the lateral boundary phase shifts are $\Delta\psi_x = -k_{x,\mathrm{inc}} p_x$ and $\Delta\psi_y = -k_{y,\mathrm{inc}} p_y$. At normal incidence ($\theta_i = 0^\circ$), the phase shift vanishes ($\Delta\psi_x = \Delta\psi_y = 0$), reducing to simple periodic continuity.

> **Terminology Clarification (Bloch vs. Floquet).** *Bloch boundary conditions* describe the phase-shifted periodicity of total fields across unit-cell walls. *Floquet harmonics (modes)* describe the discrete plane-wave Fourier spectrum into which those fields expand in the homogeneous regions above and below the sheet. Commercial EM solvers often blend the terms ("Floquet port," "Unit Cell / Master–Slave BC"), so always check the solver's sign convention and elevation-angle reference (measured from surface normal $\hat{\mathbf{z}}$ vs. grazing plane).

---

## 5.2 Spatial Fourier Spectrum and Floquet Harmonics

Because $\mathbf{u}_{\mathbf{k}}(\mathbf{r})$ is periodic on the 2D lattice, it expands into a discrete 2D Fourier series of spatial harmonics indexed by integers $(m, n) \in \mathbb{Z}^2$:

$$\mathbf{F}(\mathbf{r}_t, z) = \sum_{m=-\infty}^{\infty} \sum_{n=-\infty}^{\infty} \mathbf{F}_{mn}(z)\,e^{-j\mathbf{k}_{t,mn} \cdot \mathbf{r}_t},$$

where the tangential wavevector of the $(m, n)$-th **Floquet diffraction order** is

$$\mathbf{k}_{t,mn} = \mathbf{k}_{t,\mathrm{inc}} + m\mathbf{G}_1 + n\mathbf{G}_2.$$

For a rectangular lattice, $\mathbf{G}_1 = \frac{2\pi}{p_x}\hat{\mathbf{x}}$ and $\mathbf{G}_2 = \frac{2\pi}{p_y}\hat{\mathbf{y}}$, giving

$$k_{x,m} = k_{x,\mathrm{inc}} + \frac{2\pi m}{p_x}, \qquad k_{y,n} = k_{y,\mathrm{inc}} + \frac{2\pi n}{p_y}.$$

Inside any homogeneous surrounding medium $\ell$ with wavenumber $k_\ell = k_0 \sqrt{\epsilon_{r,\ell}\mu_{r,\ell}}$, the normal propagation constant $k_{z,mn}^{(\ell)}$ satisfies the dispersion relation

$$k_{z,mn}^{(\ell)} = \sqrt{k_\ell^2 - |\mathbf{k}_{t,mn}|^2} = \begin{cases} \text{real } (> 0), & |\mathbf{k}_{t,mn}| < k_\ell \quad (\textbf{propagating diffraction order}), \\[4pt] -j\sqrt{|\mathbf{k}_{t,mn}|^2 - k_\ell^2}, & |\mathbf{k}_{t,mn}| > k_\ell \quad (\textbf{evanescent near-field mode}). \end{cases}$$

For every propagating order in free space ($k_\ell = k_0$), its radiation angle $(\theta_{mn}, \phi_{mn})$ obeys $\sin\theta_{mn} = |\mathbf{k}_{t,mn}|/k_0$. Each propagating $(m, n)$ order carries **two independent orthogonal polarizations** (TE and TM), so every new propagating order opens two new power-carrying ports in the scattering matrix.

---

## 5.3 Grating-Lobe Onset and Wood–Rayleigh Anomalies

A metasurface is **non-diffractive** (single-mode specular reflection and direct transmission only, $m = n = 0$) in medium $\ell$ if and only if every higher-order harmonic $(m, n) \neq (0, 0)$ satisfies $|\mathbf{k}_{t,mn}| > k_\ell$.

For a 1D periodic cut in the plane of incidence ($\phi_i = 0^\circ$) with period $p$, the first higher-order diffraction lobe ($m = -1$) crosses into propagation when $k_{x,-1} = -k_\ell$, i.e.,

$$k_\ell \sin\theta_i - \frac{2\pi}{p} = -k_\ell \quad \Longrightarrow \quad \frac{p}{\lambda_\ell} = \frac{1}{1 + \sin\theta_i}.$$

This defines the classic **Floquet grating-lobe bound**:
- At normal incidence ($\theta_i = 0^\circ$): $p < \lambda_\ell$.
- At $\theta_i = 30^\circ$: $p < \frac{2}{3}\lambda_\ell \approx 0.667\,\lambda_\ell$.
- At grazing incidence ($\theta_i \to 90^\circ$): $p < \frac{1}{2}\lambda_\ell$ (the spatial Nyquist limit).

When a Floquet order transitions precisely from evanescent to propagating ($|\mathbf{k}_{t,mn}| = k_\ell$, meaning $k_{z,mn}^{(\ell)} = 0$ and the diffracted wave skims parallel to the surface at $\theta_{mn} = 90^\circ$), the scattering spectrum exhibits a sharp cusp or abrupt drop in efficiency known as a **Rayleigh–Wood anomaly** [@wood1902; @rayleigh1907; @hessel1965]. A second, distinct type of Wood anomaly arises when an evanescent Floquet order phase-matches to a guided surface wave or substrate slab mode ($|\mathbf{k}_{t,mn}| = \beta_{\mathrm{sw}}$), causing **scan blindness** in phased arrays and reflectarrays!

> **Critical Diagnostic Rule.** Always compute the grating-lobe cutoff separately in **both** the superstrate (air) and the substrate ($\lambda_d = \lambda_0/\sqrt{\epsilon_r}$), and across the **highest operating frequency** $f_H$ and **largest incidence angle** $\theta_{i,\max}$.

---

## 5.4 Generalized Law of Reflection and Refraction ($e^{+j\omega t}$ Convention)

Consider a metasurface along $z = 0$ imposing a continuous spatial phase profile $\Phi(x)$ onto an incident wave—meaning the local complex reflection or transmission factor carries the phase factor $e^{+j\Phi(x)}$ under our global $e^{+j\omega t}$ convention.

For an incident plane wave arriving from Medium 1 (index $n_1$) at angle $\theta_i$, its tangential field along $z = 0^-$ varies as $e^{-j k_0 n_1 x \sin\theta_i}$. Multiplying by the metasurface phase factor $e^{+j\Phi(x)}$ yields the outgoing tangential phase variation

$$e^{-j k_0 n_1 x \sin\theta_i}\, e^{+j\Phi(x)} = \exp\!\left[-j\left(k_0 n_1 \sin\theta_i - \frac{d\Phi}{dx}\right)x\right].$$

Matching this tangential phase progression to the reflected wave ($e^{-j k_0 n_1 x \sin\theta_r}$) and refracted wave in Medium 2 ($e^{-j k_0 n_2 x \sin\theta_t}$) produces the **generalized Snell's laws under $e^{+j\omega t}$** [@yu2011; @achouri2021book]:

$$k_0 n_1 (\sin\theta_r - \sin\theta_i) = -\frac{d\Phi}{dx}, \qquad k_0 (n_2 \sin\theta_t - n_1 \sin\theta_i) = -\frac{d\Phi}{dx},$$

or in 2D vector form:

$$\mathbf{k}_{t,\mathrm{out}} - \mathbf{k}_{t,\mathrm{in}} = -\nabla_t \Phi(x, y).$$

> **Sign-Convention Reconciliation Box ($e^{+j\omega t}$ vs. $e^{-i\omega t}$).** In the seminal optics paper by Yu et al. [@yu2011], which adopts the physics convention $e^{-i\omega t}$ (where a forward plane wave is $e^{+i k_0 x \sin\theta}$), the exact same physical phase advance $e^{+i\Phi(x)}$ yields $n_1(\sin\theta_r - \sin\theta_i) = +\frac{1}{k_0}\frac{d\Phi}{dx}$. Both formulas describe the identical physical wave: **an outgoing beam always tilts toward the direction of increasing phase lag** (the direction where the wave is delayed more). Under $e^{+j\omega t}$, increasing phase lag means $\frac{d\Phi}{dx} < 0$, which correctly yields $\sin\theta_r > \sin\theta_i$ in our equation above!

When a continuous $2\pi$-wrapping phase ramp is realized by a repeating **supercell** of $M$ discrete meta-atoms spanning period $D = M p$, the slope is $|\frac{d\Phi}{dx}| = \frac{2\pi}{D}$. Notice that this is mathematically identical to the $m = \pm 1$ Floquet diffraction grating equation $k_{x,\pm 1} = k_{x,\mathrm{inc}} \pm \frac{2\pi}{D}$!

> **Physical Reminder (From Chapter 3).** Generalized Snell's law predicts *only* the kinematic direction of the $m = \pm 1$ order. It does **not** guarantee high diffraction efficiency, wave-impedance matching, suppression of the specular ($m=0$) and conjugate ($m=-1$) orders, or passivity.

---

## 5.5 Unit-Cell vs. Supercell Simulation Setup and Multi-Order Power Accounting

### Boundary Conditions Summary for Full-Wave Solvers

| Boundary / Port Type | Physical Role in Metasurface Simulation |
| :--- | :--- |
| **Periodic (0° phase)** | Models an infinite periodic array under normal incidence only. |
| **Bloch–Floquet / Master–Slave** | Models an infinite periodic array under arbitrary oblique incidence $(\theta_i, \phi_i)$. |
| **Floquet Port** | Excites and absorbs discrete plane-wave diffraction modes $(m, n, \text{TE/TM})$ with exact modal impedance normalization. |
| **PEC / PMC Symmetry** | Reduces computational domain by $2\times$ or $4\times$ when *both* geometry and excitation polarization share mirror symmetry (valid at normal incidence; breaks for oblique incidence or chiral/rotated cells!). |
| **PML / Radiation / Open** | Absorbs outgoing spherical/scattered waves in finite-array or antenna-fed simulations. |
| **Waveguide Port** | Excites guided or waveguide-simulator modes (e.g., WR-90 fixture validation). |
| **Impedance / GSTC Sheet** | Replaces detailed subwavelength geometry with homogenized surface tensors for rapid array-level modeling. |

### Unit-Cell Setup Checklist
A clean periodic unit-cell simulation includes:
1. One complete geometric cell with its true substrate, bonding, and ground stack.
2. Bloch–Floquet periodic boundaries on all four lateral faces with phase shifts matching $(\theta_i, \phi_i)$.
3. Floquet ports placed sufficiently far from the patterned surface (typically $\ge \lambda_0/2$ or at least $1\text{–}2\,p$ away so evanescent higher-order modes decay below $-40\text{ dB}$ before hitting the port), with **de-embedding** to the physical surface reference plane.
4. Enough retained Floquet modes on every port to capture **all** propagating orders plus several evanescent margin modes.
5. Mesh refinement resolving narrow gaps, sharp metallic edges, vias, and dielectric interfaces.

### Supercell Modeling and Complete Power Balance
Whenever adjacent cells differ in geometry, orientation, or bias state—such as phase-gradient deflectors, coding sequences, or metagratings—a single-cell periodic boundary invokes the **Local Periodic Approximation (LPA)**, which neglects non-identical neighbor coupling. To capture actual inter-cell coupling and diffraction efficiency, construct a **supercell** containing the entire repeated sequence of period $D$ and apply Bloch–Floquet boundaries to the supercell outer walls.

Because a supercell has a large electrical period ($D > \lambda_0$), **multiple Floquet orders propagate simultaneously**. For every propagating order $m$ and both polarizations $p \in \{\text{TE}, \text{TM}\}$, define its **diffraction efficiency**:

$$\eta_{m,p} = \frac{P_{m,p}}{P_{\mathrm{inc}}} = |S_{(m,p),\,\mathrm{inc}}|^2 \qquad (\text{using power-normalized Floquet S-parameters}).$$

Total reflectance, transmittance, and absorptance must sum over **all** propagating channels:

$$R_{\mathrm{tot}} = \sum_{(m,n)\in\mathcal{P}_r} \sum_{p} |R_{mn,p}|^2, \qquad T_{\mathrm{tot}} = \sum_{(m,n)\in\mathcal{P}_t} \sum_{p} |T_{mn,p}|^2, \qquad A = 1 - R_{\mathrm{tot}} - T_{\mathrm{tot}}.$$

A supercell still models an infinite repetition of the supercell—it captures non-identical neighbor coupling and diffraction orders, but does not capture finite-aperture truncation or non-uniform feed illumination (Chapter 6 & Chapter 9).

---

## Worked Examples

### Worked Example 5.1 — Grating-Lobe Audit and Supercell Orders at 10 GHz
**Problem.** A reflective phase-gradient metasurface at $f = 10\text{ GHz}$ ($\lambda_0 = 30\text{ mm}$) is designed to deflect a normally incident plane wave ($\theta_i = 0^\circ$) to $\theta_r = +35^\circ$ using a 6-element periodic supercell ($M = 6$).
(a) Calculate the required phase gradient $d\Phi/dx$ (under $e^{+j\omega t}$), the supercell period $D$, and the individual element pitch $p$.
(b) List every propagating Floquet order $(m)$ of the supercell in air and its scattering angle $\theta_m$.

**Solution.**
(a) Under $e^{+j\omega t}$, $k_0(\sin\theta_r - \sin\theta_i) = -d\Phi/dx$, so:
$$\frac{d\Phi}{dx} = -k_0 \sin 35^\circ = -\frac{2\pi}{30\text{ mm}}(0.5736) = -0.1201\text{ rad/mm} \;(-6.88^\circ/\text{mm}).$$
The phase decreases by $2\pi$ ($360^\circ$) across one supercell period $D$:
$$D = \frac{\lambda_0}{\sin 35^\circ} = \frac{30\text{ mm}}{0.5736} = 52.30\text{ mm}.$$
With $M = 6$ elements per supercell, the element pitch is $p = D / 6 = 8.72\text{ mm}$ ($0.291\,\lambda_0$), with a step of $-60^\circ$ between adjacent elements.
(b) Propagating supercell Floquet orders satisfy $|\sin\theta_m| = |m \lambda_0 / D| = |m \sin 35^\circ| = |0.5736\,m| \le 1$:
- $m = 0$: $\sin\theta_0 = 0 \implies \theta_0 = 0^\circ$ (unwanted specular reflection)
- $m = +1$: $\sin\theta_{+1} = +0.5736 \implies \theta_{+1} = +35.0^\circ$ (**desired anomalous beam**)
- $m = -1$: $\sin\theta_{-1} = -0.5736 \implies \theta_{-1} = -35.0^\circ$ (unwanted conjugate diffraction order)
- $|m| \ge 2$: $|2 \times 0.5736| = 1.147 > 1 \implies$ evanescent.

Thus the Floquet port must include at least $m \in \{-1, 0, +1\}$ (6 scalar modes across TE and TM) plus evanescent margin modes to verify true power conservation $R_{-1} + R_0 + R_{+1} + A = 1$.

### Worked Example 5.2 — Oblique-Incidence Grating-Lobe Cutoff in a Reflectarray
**Problem.** A 28 GHz reflectarray ($\lambda_0 = 10.71\text{ mm}$) must scan without grating lobes up to $\theta_{\max} = 50^\circ$ in free space. What is the maximum permissible square unit-cell period $p$?

**Solution.**
Using the grating-lobe cutoff $p_{\max} = \frac{\lambda_0}{1 + \sin\theta_{\max}}$:
$$p_{\max} = \frac{10.71\text{ mm}}{1 + \sin 50^\circ} = \frac{10.71}{1.7660} = 6.06\text{ mm} \;(0.566\,\lambda_0).$$
Choosing $p = 5.0\text{ mm}$ ($0.467\,\lambda_0$) gives comfortable margin against Rayleigh–Wood anomalies across a $10\%$ operating bandwidth (up to $29.4\text{ GHz}$, where $p_{\max} = 5.77\text{ mm}$).

---

## End-of-Chapter Problems

1. **Hexagonal vs. Square Lattice Advantage:** Derive the reciprocal lattice vectors $\mathbf{G}_1, \mathbf{G}_2$ for an equilateral triangular (hexagonal) lattice of nearest-neighbor spacing $p$, and show that a hexagonal lattice permits a $\approx 15.5\%$ larger spacing ($2/\sqrt{3}$) than a square lattice before the first grating lobe appears at normal incidence, reducing total unit-cell count per unit aperture area.
2. **Sign Verification:** A metasurface operating at $15\text{ GHz}$ imposes the reflection phase profile $\Phi(x) = +\frac{\pi}{20\text{ mm}} x$ (in radians, under $e^{+j\omega t}$). For an incident wave arriving at $\theta_i = +20^\circ$, compute the anomalous reflection angle $\theta_r$. Repeat if the wave arrives at $\theta_i = -20^\circ$.
3. **Substrate-Induced Wood Anomaly:** A free-space bandpass FSS with square period $p = 12\text{ mm}$ is printed on a $1.5\text{ mm}$ thick substrate with $\epsilon_r = 4.4$. Calculate the lowest frequency at which a Rayleigh–Wood anomaly can occur (a) in air at normal incidence, (b) in the substrate at normal incidence, and (c) in air at $\theta_i = 45^\circ$.
4. **Supercell Power Balance Audit:** A lossless supercell reflector ($T = 0$) has three propagating reflected orders ($m = -1, 0, +1$) with co-polarized power-normalized $S$-parameters $|S_{(-1,0)}| = 0.22$, $|S_{(0,0)}| = 0.30$, and $|S_{(+1,0)}| = 0.90$, and negligible cross-polarization. Compute the desired diffraction efficiency $\eta_{+1}$ and check whether total power is conserved. What might explain any discrepancy?
5. **Companion Lab:** Compute 2D Floquet cones and grating-lobe diagrams interactively using [MetaPedia C17–C18, L04](https://aamirrashid431-hash.github.io/metapedia/) and [MetaLab](https://aamirrashid431-hash.github.io/metalab/).
