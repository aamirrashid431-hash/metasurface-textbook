---
id: ch06
part: II
number: 6
slug: numerical-simulation-and-parameter-retrieval
title: "Numerical Simulation Methodologies & Parameter Retrieval"
subtitle: "MoM, FEM, FDTD, RCWA, FDFD, network models, physical optics, multiscale domain decomposition (SCT), and rigorous sheet-impedance, GSTC, and bulk homogenization retrieval"
reading_time: "50 min"
prerequisites: ["Chapter 2", "Chapter 4", "Chapter 5"]
learning_objectives:
  - "Compare MoM, FEM, FDTD, RCWA, FDFD, transmission-line, physical optics, and multiscale domain-decomposition / Scale-Changing Technique (SCT) solvers and choose the right tool for each problem."
  - "Execute a disciplined, convergence-verified simulation workflow from analytical sizing to finite-array validation."
  - "Derive and apply explicit parameter retrieval equations for electric sheet impedance/admittance (Z_s, Y_s), GSTC surface susceptibilities, and bulk NRW effective parameters."
  - "Identify non-uniqueness, reference-plane offset, branch ambiguity, and homogenization breakdown when extracting effective parameters."
metapedia_links: ["C07", "C73", "C74", "C75", "C76"]
status: complete
---

# Chapter 6: Numerical Simulation Methodologies & Parameter Retrieval

## Learning Objectives

By the end of this chapter, you should be able to:
1. Explain the mathematical formulation, strengths, and computational bottlenecks of every major computational electromagnetics (CEM) solver used in metasurface design.
2. Select an appropriate multi-fidelity solver stack (e.g., RCWA/FEM for periodic cells, MoM or multiscale domain decomposition for electrically large finite arrays).
3. Invert simulated complex $S$-parameters into effective surface admittance $Y_s$, surface impedance $Z_s$, and GSTC susceptibility tensors $(\chi_{ee}, \chi_{mm}, \chi_{em}, \chi_{me})$ under $e^{+j\omega t}$.
4. Audit retrieved effective parameters for reference-plane errors, branch-cut jumps, passivity violations, and homogenization breakdown.

---

## 6.1 Full-Wave and Multiscale Numerical Solvers

No single electromagnetic solver is optimal for every metasurface problem. Choosing a solver requires matching the mathematical discretization to the structure's dimensionality, material contrast, bandwidth, and electrical size.

### Method of Moments (MoM)
Integral-equation formulations express scattered fields via equivalent surface currents $\mathbf{J}_s, \mathbf{M}_s$ and analytical Green's functions [@harrington1968]. Discretizing the operator equation $\mathcal{L}(\mathbf{J}) = \mathbf{E}^{\mathrm{inc}}$ with basis functions (e.g., Rao–Wilton–Glisson [RWG] triangles) and Galerkin testing produces the dense linear system

$$\mathbf{Z}\mathbf{I} = \mathbf{V},$$

where $\mathbf{Z}$ encodes self- and mutual-impedance interactions.
- **Strengths:** Radiation conditions at infinity are satisfied *exactly* by the Green's function (no air box or PML required); exceptionally efficient for thin planar metallic arrays and open-region scattering; naturally supports periodic Green's functions (with Ewald acceleration) and fast large-array solvers (MLFMM, FFT-accelerated MoM, macro-basis functions).
- **Limitations:** Dense matrix fill and $O(N^3)$ direct solve cost without acceleration; inhomogeneous 3D dielectrics require volume-integral or PMCHWT surface-equivalence formulations; accuracy hinges on careful singularity extraction and mesh quality.

### Finite Element Method (FEM)
FEM partitions a bounded 3D computational volume into tetrahedral or hexahedral elements and solves the weak form of the vector Helmholtz equation using curl-conforming edge basis functions [@jin2014].
- **Strengths:** Unmatched geometric and material flexibility (arbitrary 3D metallization, vias, anisotropic substrates, dispersive dielectrics), automated adaptive $h$/$p$-refinement, accurate Floquet ports, and straightforward multiphysics coupling (thermal/mechanical).
- **Limitations:** Requires artificial absorbing boundaries (PML/ABC) to truncate open space; meshing electrically large finite arrays ($>20\lambda_0$) rapidly exhausts RAM; under-resolved meshes near narrow capacitive gaps cause artificial resonance shifts.

### Finite-Difference Time-Domain (FDTD)
FDTD marches Maxwell's time-domain curl equations explicitly on a staggered Cartesian Yee lattice [@yee1966; @taflove2005].
- **Strengths:** A single wideband pulse run yields the entire broadband frequency spectrum via FFT; intuitive transient visualization; natural support for nonlinear, dispersive (Drude–Lorentz), and time-modulated media.
- **Limitations:** Courant–Friedrichs–Lewy (CFL) stability ties the time step $\Delta t$ to the *smallest* spatial cell, making fine metallic gaps or thin films expensive; Cartesian staircasing distorts curved or rotated meta-atoms unless subcell conformal models are applied; high-$Q$ resonances ring for tens of thousands of time steps, risking truncation artifacts.

### Rigorous Coupled-Wave Analysis (RCWA / Fourier Modal Method)
RCWA slices a periodic layered structure along $z$, expands the periodic permittivity $\epsilon(x,y)$ and fields in 2D Fourier harmonics, solves an eigenvalue problem in each layer, and cascades layers using an unconditionally stable enhanced scattering-matrix ($S$-matrix) algorithm [@moharam1981; @li1997].
- **Strengths:** Extremely fast for layered periodic optical/THz gratings, all-dielectric nanopillar libraries, and massive parameter sweeps; exact diffraction-order outputs.
- **Limitations:** Convergence slows for high-contrast metallic patterns unless Li's Fourier factorization rules are enforced [@li1997]; strictly limited to periodic infinite lattices (no direct finite-aperture capability).

### Finite-Difference Frequency-Domain (FDFD)
FDFD discretizes time-harmonic Maxwell's equations on a spatial grid into a large sparse linear system $\mathbf{A}(\omega)\mathbf{x} = \mathbf{b}$. It handles arbitrary dispersive materials directly without time marching and is widely used in 2D/3D adjoint topology optimization, though 3D direct factorization is memory-intensive and iterative solvers require careful preconditioning.

### Transmission-Line, Transfer-Matrix (TMM) & Scattering-Matrix (SMM) Models
Homogeneous dielectric slabs and cascaded impedance sheets are represented by $2 \times 2$ (or multimodal) transfer or scattering matrices. For a homogeneous dielectric layer of thickness $d$, wave impedance $\eta_d$, and normal wavenumber $k_z$, the propagation phase thickness is $k_z d$. Network models execute in microseconds and provide clear physical intuition for multilayer FSSs and absorbers, provided evanescent higher-order inter-layer coupling is weak (or explicitly retained in a multimodal GSM).

### Physical Optics (PO) and Uniform Theory of Diffraction (UTD)
PO approximates induced currents on electrically large, smoothly curved apertures as $\mathbf{J}_s \approx 2\hat{\mathbf{n}} \times \mathbf{H}^{\mathrm{inc}}$, while UTD adds asymptotic edge-diffraction rays. Both scale effortlessly to huge apertures ($>100\lambda_0$), but miss strong local resonances, subwavelength mutual coupling, and surface-wave transport.

### Domain Decomposition and Multiscale Methods (Scale-Changing Technique)
Large practical metasurfaces combine fine subwavelength resonant gaps ($\sim \lambda_0/100$) with large radiating apertures ($10\text{–}50\lambda_0$). Meshing every subwavelength detail inside a single monolithic finite-array solve is computationally prohibitive.

**Domain-decomposition methods (DDM)**, **Characteristic Basis Function Methods (CBFM)**, and the **Scale-Changing Technique (SCT)** overcome this multiscale bottleneck by decomposing the geometry across hierarchical scales or subdomains [@rashid2023]:
1. Solve representative local meta-atoms or fine geometric motifs at full numerical resolution.
2. Extract compact **scale-changing network operators** (generalized scattering/transition matrices or macro-basis functions) linking fine-scale ports to coarser modal interfaces.
3. Cascade or assemble the full finite array—including non-identical neighbors, fractal sub-scales, and edge cells—at a fraction of full-wave memory and runtime.
4. Cross-validate critical designs against a monolithic full-wave solver on a representative subarray.

---

## 6.2 Solver Selection Matrix and Simulation Workflow

| Method | Natural Domain | Primary Advantage | Main Caution | Typical Metasurface Role |
| :--- | :--- | :--- | :--- | :--- |
| **MoM** | Open-region integral eq. | No air box; ideal for thin metal | Dense matrix fill; dielectric cost | Conducting FSS, finite reflectarrays, RCS |
| **FEM** | Complex 3D volumes | Arbitrary geometry & adaptive mesh | High memory on large arrays | Resonant unit cells, vias, active bias lines |
| **FDTD** | Time-domain grid | Single-run broadband & nonlinear | CFL step on fine gaps; high-$Q$ ringing | Broadband optical/THz sweeps, space-time |
| **RCWA** | Layered periodic media | Rapid harmonic sweeps | Metallic Fourier convergence | Dielectric metalens libraries, gratings |
| **FDFD** | Frequency-domain grid | Easy adjoint gradients | Sparse-matrix conditioning in 3D | 2D/3D inverse design & topology opt. |
| **Network / TMM** | Stratified / cascaded sheets | Microsecond evaluation | Misses strong near-field coupling | Multilayer FSS, Jaumann/CA absorbers |
| **PO / UTD** | Electrically large objects | Scales to $>100\lambda_0$ | Misses local resonance & coupling | Large-aperture RCS & radome estimates |
| **DDM / SCT** | Multiscale & large arrays | Reuses fine-scale operators | Interface modal truncation accuracy | Fractal/multiscale & large finite arrays |

### Disciplined 10-Step Simulation Workflow
1. Define application metrics, frequency band, incidence angles, and polarization basis.
2. Check fundamental physical bounds (Chapter 3) and grating-lobe cutoffs (Chapter 5).
3. Build an analytical or equivalent-circuit estimate to size initial geometry.
4. Simulate a periodic unit cell with proper Bloch–Floquet boundaries and de-embedded Floquet ports.
5. **Prove convergence** by refining mesh density (or RCWA harmonic order) until resonance frequency, $|S_{ij}|$, and $\arg(S_{ij})$ stabilize within strict engineering tolerances—never trust a solver's default pass alone.
6. Verify full power balance ($\sum |R_{mn}|^2 + \sum |T_{mn}|^2 + A = 1$) across all propagating orders and both polarizations.
7. Sweep frequency, oblique incidence $(\theta_i, \phi_i)$, and geometric tolerances.
8. Escalate to **supercell** simulations for gradient/coding surfaces to capture non-identical neighbor coupling.
9. Escalate to **finite-array** modeling (MoM, FEM, FDTD, or DDM/SCT) incorporating realistic feed illumination, amplitude taper, blockage, bias lines, and edge truncation.
10. Correlate complex $S$-parameters and far-field patterns with prototype measurements (Chapter 15).

---

## 6.3 Parameter Extraction and Homogenization

Extracting macroscopic sheet or bulk parameters from full-wave $S$-parameters connects numerical simulation back to the analytical models of Chapter 2 [@holloway2012; @achouri2015; @smith2005].

### Why Retrieval Is Inherently Non-Unique
Identical $S$-parameters over a narrow frequency and angular window can be reproduced by multiple equivalent models. Retrieved values depend explicitly on:
- **De-embedding reference-plane placement** (shifting a reference plane by $\Delta z$ rotates $S$-parameter phase by $e^{+j 2 k_0 \Delta z}$ in reflection and alters apparent surface reactance dramatically!);
- **Branch choice** in complex logarithms ($\ln(e^{j\phi}) = j(\phi + 2\pi m)$);
- **Field-averaging convention** and **assumed slab thickness** $d_{\mathrm{eff}}$;
- **Port impedance normalization** and inclusion of higher-order modes;
- **Local vs. spatially dispersive** model assumptions.

Always state the exact reference plane, assumed thickness, time convention ($e^{+j\omega t}$), and inversion equations when publishing retrieved parameters.

### Explicit Sheet Impedance & Admittance Retrieval (Electric Sheet)
For a thin, symmetric, isotropic electric metasurface suspended in free space ($\eta_0$) at normal incidence, de-embedded to the mid-plane $z = 0$ so that $S_{11} = S_{22}$ and $S_{21} = S_{12}$ with $1 + S_{11} \approx S_{21}$, inverting Section 2.1 gives the exact complex sheet admittance and impedance:

$$Y_s = \frac{2}{\eta_0}\frac{1 - S_{21}}{S_{21}} = \frac{2}{\eta_0}\frac{-S_{11}}{1 + S_{11}} = \frac{2}{\eta_0}\frac{1 - S_{21} - S_{11}}{1 + S_{21} + S_{11}}, \qquad Z_s = \frac{1}{Y_s}.$$

For a **grounded metasurface** printed atop a dielectric slab of thickness $d$, permittivity $\epsilon_r$, and stub admittance $Y_{\mathrm{slab}} = -j Y_d \cot(k_d d)$ (Section 2.1), de-embedding $S_{11}$ to the front patterned plane gives the total input admittance $Y_{\mathrm{in}} = Y_0 \frac{1 - S_{11}}{1 + S_{11}}$, from which the intrinsic sheet admittance is obtained directly by parallel subtraction:

$$Y_s = Y_0 \frac{1 - S_{11}}{1 + S_{11}} + j Y_d \cot(k_d d).$$

> **Common Retrieval Pitfall.** Never apply the free-standing sheet retrieval formula to a grounded metasurface or a thick dielectric-backed structure without subtracting the substrate transmission-line network!

### Explicit GSTC Susceptibility Retrieval (Electric + Magnetic + Bianisotropic)
For a tangential, isotropic, non-bianisotropic Huygens sheet in free space ($S_{11} = S_{22} = R$, $S_{21} = S_{12} = T$) de-embedded to $z = 0$, solving the GSTC relations of Section 2.5 ($y_e = \frac{j k_0 \chi_{ee}}{2}$ and $z_m = \frac{j k_0 \chi_{mm}}{2}$) yields closed-form normal-incidence susceptibilities under $e^{+j\omega t}$ [@achouri2015; @holloway2012]:

$$\chi_{ee} = -\frac{2j}{k_0} \frac{1 - T - R}{1 + T + R}, \qquad \chi_{mm} = -\frac{2j}{k_0} \frac{1 - T + R}{1 + T - R}.$$

Verify passivity immediately: for a passive resistive electric sheet ($y_e = g > 0$), $\chi_{ee} = -j(2g/k_0)$, so **passive loss requires $\operatorname{Im}(\chi_{ee}) \le 0$ and $\operatorname{Im}(\chi_{mm}) \le 0$ under $e^{+j\omega t}$**, while $\operatorname{Re}(\chi)$ can be either positive (below resonance) or negative (above resonance).

For a general reciprocal **bianisotropic** sheet ($S_{11} \neq S_{22}$), forward illumination (Port 1) and backward illumination (Port 2) are *both* required to invert the four scalar susceptibility components $(\chi_{ee}, \chi_{mm}, \chi_{em}, \chi_{me})$:

$$\Delta_S = (1 + S_{11})(1 + S_{22}) - S_{21} S_{12},$$

$$\chi_{ee} = -\frac{2j}{k_0}\frac{(1 - S_{11})(1 - S_{22}) - S_{21} S_{12}}{\Delta_S} \quad \text{(with corresponding two-sided expressions for } \chi_{mm}, \chi_{em}, \chi_{me}\text{)}.$$

To extract a full anisotropic/bianisotropic $6 \times 6$ tensor including normal susceptibilities ($\chi_{ee}^{zz}, \chi_{mm}^{zz}$), excite the unit cell with multiple linearly independent polarizations, both propagation directions, and at least one oblique incidence angle. Fitting a full bianisotropic tensor to a single normal-incidence excitation is mathematically underdetermined.

### Bulk Effective-Parameter Retrieval (Nicolson–Ross–Weir) and Its Limits
For a finite-thickness metamaterial slab of physical thickness $d$ in free space, the classic Nicolson–Ross–Weir (NRW) / Smith inversion retrieves effective bulk impedance $z_{\mathrm{eff}}$ and refractive index $n_{\mathrm{eff}}$ [@chen2004nrw; @smith2005]:

$$z_{\mathrm{eff}} = \pm\sqrt{\frac{(1 + S_{11})^2 - S_{21}^2}{(1 - S_{11})^2 - S_{21}^2}}, \qquad e^{-j n_{\mathrm{eff}} k_0 d} = \frac{S_{21}}{1 - S_{11}\frac{z_{\mathrm{eff}} - 1}{z_{\mathrm{eff}} + 1}},$$

with passive sign selection $\operatorname{Re}(z_{\mathrm{eff}}) \ge 0$ and $\operatorname{Im}(n_{\mathrm{eff}}) \le 0$ (under $e^{+j\omega t}$), and real index

$$\operatorname{Re}(n_{\mathrm{eff}}) = \frac{1}{k_0 d}\left[-\arg\!\left(e^{-j n_{\mathrm{eff}} k_0 d}\right) + 2\pi m\right], \qquad m \in \mathbb{Z}.$$

While useful for thick volumetric metamaterial slabs, bulk NRW retrieval is **physically ill-posed for electrically thin metasurfaces** ($d \ll \lambda_0$) because $n_{\mathrm{eff}}$ diverges arbitrarily with the chosen thickness $d$ and suffers branch-number ($m$) discontinuities near resonances. For planar metasurfaces, **surface impedance $Z_s$ and GSTC susceptibility $\overline{\overline{\chi}}$ retrieval are always preferred** [@holloway2012].

### Homogenization Validity Checks
A retrieved surface model is physically credible only when:
1. The lattice period is subwavelength in *all* surrounding media and all higher diffraction orders are evanescent.
2. Retrieved parameters satisfy passivity ($\operatorname{Re}(Z_s) \ge 0$, $\operatorname{Im}(\chi) \le 0$ under $e^{+j\omega t}$) and Foster's reactance slope away from lossy resonances.
3. The **same** extracted sheet tensor accurately predicts scattering across multiple incidence angles and polarizations without re-fitting.
4. When substituted as an idealized boundary sheet in a full-wave solver, it reproduces both complex reflection *and* complex transmission of the physical unit cell.

---

## Worked Examples

### Worked Example 6.1 — GSTC Susceptibility Extraction for a Huygens Cell
**Problem.** A symmetric free-standing Huygens metasurface at $f = 10\text{ GHz}$ ($k_0 = 209.44\text{ rad/m}$) is simulated with Floquet ports de-embedded to $z = 0$, giving $S_{11} = S_{22} = 0$ and $S_{21} = S_{12} = e^{-j90^\circ} = -j$. Extract $\chi_{ee}$ and $\chi_{mm}$ under $e^{+j\omega t}$ and verify passivity and the first Kerker condition.

**Solution.**
1. Substituting $R = 0$ and $T = -j$ into the closed-form GSTC inversion equations:
   $$\chi_{ee} = -\frac{2j}{k_0}\frac{1 - (-j)}{1 + (-j)} = -\frac{2j}{k_0}\frac{1 + j}{1 - j} = -\frac{2j}{k_0}(+j) = +\frac{2}{k_0} = +9.55\text{ mm},$$
   $$\chi_{mm} = -\frac{2j}{k_0}\frac{1 - (-j)}{1 + (-j)} = +\frac{2}{k_0} = +9.55\text{ mm}.$$
2. **Checks:**
   - $\chi_{ee} = \chi_{mm}$ identically, confirming the exact first Kerker reflectionless balance.
   - $\operatorname{Im}(\chi_{ee}) = \operatorname{Im}(\chi_{mm}) = 0$, confirming a passive lossless response.
   - Forward check: $y_e = z_m = j k_0 \chi_{ee}/2 = +j \implies S_{21} = \frac{1 - j^2}{(1 + j)^2} = \frac{2}{2j} = -j = e^{-j90^\circ}$. Exact match!

### Worked Example 6.2 — Reference-Plane Offset Artifact in Sheet Retrieval
**Problem.** A purely capacitive lossless electric sheet ($Z_s = -j\,188.4\,\Omega$, so $y_e = j\,1.0$ and true $S_{11} = \frac{-j}{1 + j} = 0.707 e^{-j135^\circ}$, $S_{21} = \frac{1}{1 + j} = 0.707 e^{-j45^\circ}$) is simulated at $10\text{ GHz}$ ($\lambda_0 = 30\text{ mm}$), but the engineer forgets to de-embed the Floquet ports by $\Delta z = 1.5\text{ mm}$ on each side ($2 k_0 \Delta z = 0.628\text{ rad} = 36^\circ$). Compute the apparent retrieved sheet admittance $Y_{s,\mathrm{app}}$ and diagnose the resulting passivity/Foster error.

**Solution.**
1. Un-de-embedded $S$-parameters acquire phase lag $e^{-j 2 k_0 \Delta z} = e^{-j36^\circ}$:
   $$S_{11,\mathrm{raw}} = 0.707 e^{-j171^\circ} = -0.698 - j\,0.111, \qquad S_{21,\mathrm{raw}} = 0.707 e^{-j81^\circ} = 0.111 - j\,0.698.$$
2. Notice immediately that $1 + S_{11,\mathrm{raw}} = 0.302 - j\,0.111 \neq S_{21,\mathrm{raw}}$—violating the thin electric-sheet identity!
3. Plugging $S_{21,\mathrm{raw}}$ blindly into $Y_{s,\mathrm{app}} = \frac{2}{\eta_0}\frac{1 - S_{21,\mathrm{raw}}}{S_{21,\mathrm{raw}}}$ yields:
   $$Y_{s,\mathrm{app}} = \frac{2}{376.73}\frac{0.889 + j\,0.698}{0.111 - j\,0.698} = \frac{2}{376.73}(-0.777 + j\,1.396) = (-4.13 + j\,7.41)\text{ mS}.$$
4. **Diagnosis:** The negative real part $\operatorname{Re}(Y_{s,\mathrm{app}}) = -4.13\text{ mS} < 0$ makes a completely passive lossless capacitive sheet appear **active**! Whenever retrieved $\operatorname{Re}(Y_s)$ or $\operatorname{Re}(Z_s)$ turns negative, check port de-embedding planes before questioning the physics.

---

## End-of-Chapter Problems

1. **Solver Selection Matrix:** For each of the following three projects, recommend the optimal primary solver and secondary cross-validation solver, justifying your choices: (a) a $40\times 40$ element $28\text{ GHz}$ printed metallic reflectarray with horn feed; (b) a $1000$-entry periodic $\text{TiO}_2$ nanopillar phase library at $\lambda_0 = 532\text{ nm}$; (c) a 3-layer microwave absorber with lumped SMD resistors and vertical via interconnects across $2\text{–}18\text{ GHz}$.
2. **Grounded-Cell Retrieval:** At $10\text{ GHz}$, a grounded metasurface on a $1.5\text{ mm}$ substrate ($\epsilon_r = 3.0$, lossless) yields de-embedded $S_{11} = 0.96 e^{+j45^\circ}$. Compute the intrinsic sheet admittance $Y_s = G_s + jB_s$ and verify whether the sheet is capacitive or inductive.
3. **GSTC Loss Check:** A symmetric lossy metasurface at $10\text{ GHz}$ has $S_{11} = 0$ and $S_{21} = 0$ (perfect two-sided Huygens absorber). Apply the GSTC retrieval formulas to obtain $\chi_{ee}$ and $\chi_{mm}$, and show that both are purely negative imaginary under $e^{+j\omega t}$.
4. **Multiscale Acceleration Concept:** Explain why meshing a $20\lambda_0 \times 20\lambda_0$ Sierpinski-fractal metasurface (smallest gap $\lambda_0/200$) directly in FEM or MoM is computationally intractable, and outline the four steps by which a domain-decomposition or Scale-Changing Technique (SCT) solver reduces degrees of freedom.
5. **Companion Reference:** Review full-wave solver trade-offs, Floquet de-embedding, and SCT multiscale modeling in [MetaPedia C73–C76](https://aamirrashid431-hash.github.io/metapedia/).
