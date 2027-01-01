---
id: ch14
part: IV
number: 14
slug: optimization-inverse-design-and-robustness
title: "Optimization, Inverse Design, Machine Learning & Tolerance Engineering"
subtitle: "Constrained multi-objective Pareto optimization, adjoint and topology optimization, neural surrogates and tandem inverse design, first-order covariance propagation, and Monte Carlo yield analysis"
reading_time: "45 min"
prerequisites: ["Chapter 3", "Chapter 4", "Chapter 6", "Chapter 13"]
learning_objectives:
  - "Formulate constrained single- and multi-objective metasurface optimization problems with proper metric scaling and Pareto-front trade-off reporting."
  - "Select appropriately among parameter sweeps, local gradient/adjoint methods, global metaheuristics (GA, PSO, DE), Bayesian optimization, and topology optimization."
  - "Build and validate forward surrogate models and inverse neural networks while handling one-to-many inverse non-uniqueness and avoiding data-leakage evaluation errors."
  - "Quantify manufacturing robustness via normalized sensitivity, first-order covariance propagation, erosion/dilation robust optimization, and process-grounded Monte Carlo yield."
metapedia_links: ["C77", "C78", "C79", "C80", "C82", "L15"]
status: complete
---

# Chapter 14: Optimization, Inverse Design, Machine Learning & Tolerance Engineering

## Learning Objectives

By the end of this chapter, you should be able to:
1. Formulate physically constrained optimization objectives aligned with finite-system performance rather than fragile single-frequency unit-cell proxies.
2. Contrast sweep, gradient, evolutionary, Bayesian, adjoint, and topology optimization methods across dimensionality and computational cost.
3. Diagnose the one-to-many non-uniqueness trap in neural inverse design and enforce strict out-of-distribution full-wave validation.
4. Compute analytical sensitivity, covariance-based variance propagation, and Monte Carlo manufacturing yield $Y = P(M \ge M_{\min})$.

---

## 14.1 Mathematical Formulation and Multi-Objective Pareto Optimization

A general constrained metasurface design problem seeks the vector of geometric, material, and circuit parameters $\mathbf{x} \in \mathbb{R}^d$ that optimizes an objective $F(\mathbf{x})$:

$$\max_{\mathbf{x}} F(\mathbf{x}) \qquad \text{subject to} \qquad g_i(\mathbf{x}) \le 0, \quad h_j(\mathbf{x}) = 0, \quad \mathbf{x}_{\min} \le \mathbf{x} \le \mathbf{x}_{\max},$$

where $g_i(\mathbf{x}) \le 0$ enforce fabrication constraints (minimum trace width, gap, aspect ratio, thickness ceiling) and electromagnetic constraints (sidelobe cap, cross-polarization limit, return-loss floor).

> **Objective Alignment Rule.** Always align $F(\mathbf{x})$ with the true system goal over the **entire operating frequency band and angular cone**. Optimizing a single-frequency objective routinely produces an ultra-sharp, fragile resonance that collapses under a $1\%$ permittivity shift.

When combining heterogeneous metrics (e.g., efficiency in $\%$, bandwidth in GHz, thickness in mm), scalarize only after explicit normalization:

$$F(\mathbf{x}) = \sum_i w_i \widetilde{M}_i(\mathbf{x}).$$

Better still, solve the **multi-objective problem** directly to uncover the **Pareto front**—the set of non-dominated designs where no metric can improve further without degrading at least one competing metric (Section 3.6). Reporting the Pareto front lets engineers select an informed operating point rather than concealing trade-offs inside arbitrary scalar weights.

---

## 14.2 Optimization Algorithms: From Sweeps to Adjoint Topology

| Method | Best Dimensionality | Core Strength | Principal Limitation |
| :--- | :---: | :--- | :--- |
| **Parameter sweep / DoE** | $1\text{–}3$ vars | Fully transparent; builds reusable cell libraries | Exponential curse of dimensionality |
| **Local gradient (BFGS/SQP)** | $5\text{–}50$ vars | Fast quadratic/superlinear convergence near optima | Trapped in local minima; struggles with noisy meshes |
| **Adjoint optimization** | $10^2\text{–}10^6$ vars | Exact gradient w.r.t. *all* pixels in just **2 solves** (1 forward + 1 adjoint) [@molesky2018] | Requires solver access to internal field gradients |
| **Genetic algorithm (GA) / DE** | $5\text{–}50$ vars | Handles discrete/mixed variables (e.g., coding matrices) & non-convex landscapes | Requires hundreds to thousands of full-wave evaluations |
| **Particle swarm (PSO)** | $5\text{–}30$ vars | Simple implementation, parallelizable | Prone to premature stagnation; hyperparameter sensitive |
| **Bayesian optimization (GP)** | $3\text{–}15$ vars | Maximizes sample efficiency for costly 3D full-wave runs | Kernel scaling degrades above ~20 variables |
| **Topology optimization** | $10^3\text{–}10^6$ voxels | Discovers non-intuitive high-efficiency geometries [@wang2011robust] | Must embed minimum-feature filtering & binarization *during* optimization |

### Adjoint Variable Method and Manufacturable Topology Optimization
In density-based or level-set **topology optimization**, material permittivity $\epsilon(\mathbf{r})$ varies continuously across a pixelated design region. Using Lorentz reciprocity, the **adjoint method** computes $\nabla_{\epsilon} F$ across thousands of voxels with only one forward simulation and one adjoint simulation (excited by the objective residual) [@molesky2018; @pestourie2018].

To prevent intricate "checkerboard" islands that cannot be etched or printed, apply spatial density filtering (convolving with a minimum-feature radius $R_{\min}$), smooth Heaviside projection toward binary metal/dielectric states, and **erosion–nominal–dilation robust optimization**—simultaneously optimizing the nominal geometry alongside over-etched (eroded) and under-etched (dilated) copies [@wang2011robust].

---

## 14.3 Surrogate Models and Machine-Learning Inverse Design

A **surrogate model** $\hat{f}(\mathbf{x}) \approx f(\mathbf{x})$ maps geometry/material/excitation vectors $\mathbf{x}$ to complex scattering spectra $\mathbf{y}$ in milliseconds, accelerating sweeps and global searches by $10^4\text{–}10^6\times$ [@li2022inv; @ji2023; @so2023]. Common architectures include Gaussian processes, polynomial response surfaces, random forests, and deep neural networks (including **Physics-Informed Neural Networks [PINNs]** embedding Maxwell PDE residuals [@raissi2019; @chen2020pinn]).

### The One-to-Many Inverse Non-Uniqueness Trap
A forward mapping $\mathbf{x} \mapsto \mathbf{y}$ is unique (one geometry yields one exact electromagnetic response). The **inverse mapping** $\mathbf{y}_{\mathrm{target}} \mapsto \mathbf{x}$ is fundamentally **non-unique**: multiple distinct geometries can produce nearly identical $S$-parameters. Training a naive direct inverse neural network with standard MSE loss causes the network to **average incompatible candidate geometries**, outputting a blended hybrid geometry whose actual electromagnetic response fails completely!

Effective inverse-design architectures resolve non-uniqueness via:
- **Tandem networks:** Pre-train an accurate frozen forward network $\hat{f}_{\mathrm{fwd}}$, then train the inverse generator to minimize the *spectral* loss $\|\hat{f}_{\mathrm{fwd}}(g_{\mathrm{inv}}(\mathbf{y})) - \mathbf{y}\|^2$ rather than geometric MSE;
- **Conditional generative models (cVAE, cGAN, Diffusion):** Model the full conditional distribution $p(\mathbf{x} \mid \mathbf{y})$ so multiple valid, distinct candidate geometries can be sampled;
- **Differentiable surrogate optimization:** Backpropagate target spectral loss directly through a trained forward surrogate into input geometry $\mathbf{x}$ subject to fabrication box bounds.

### Mandatory ML Validation Discipline
1. **Prevent data leakage:** Hold out entire geometric regions or parameter families—not just random interstitial points drawn $0.05\text{ mm}$ away from training samples.
2. **Audit resonance accuracy, not just global RMSE:** A surrogate with $1\%$ average error across a flat band can still miss a sharp high-$Q$ resonance dip by $30\%$.
3. **Always re-simulate final candidates in a trusted full-wave solver:** A low neural-network loss is **never** proof of electromagnetic validity.

### Reproducible 10-Step Optimization Workflow
1. Define physical objective, bandwidth, angle cone, and fabrication bounds.
2. Establish a verified, mesh-converged baseline full-wave model.
3. Select parameter bounds matching foundry PDK rules.
4. Generate Design-of-Experiments (Latin hypercube) data if training a surrogate; save complex $S$-parameters, not scalar metrics alone.
5. Run optimization with fixed random seeds, explicit stopping criteria, and logged hyperparameters.
6. Plot convergence history and (for multi-objective problems) the Pareto front.
7. Re-simulate top candidate designs at higher mesh/harmonic fidelity.
8. Verify supercell and finite-array performance (edge effects, coupling, feed taper).
9. Perform sensitivity and Monte Carlo tolerance yield analysis (Section 14.4).
10. Fabricate, measure, and archive scripts, seeds, and verification files.

---

## 14.4 Sensitivity, Uncertainty Propagation, and Manufacturing Yield

A nominally optimal design whose performance collapses under $\pm 20\,\mu\text{m}$ etch error is inferior to a slightly lower nominal design with $99\%$ production yield.

### Local Sensitivity Analysis
For performance metric $M(\mathbf{x})$ and design variable $x_i$, the absolute and dimensionless normalized sensitivities are

$$S_i = \frac{\partial M}{\partial x_i}, \qquad S_{i,\mathrm{norm}} = \frac{x_i}{M}\frac{\partial M}{\partial x_i} \quad (M \neq 0).$$

Ranking $|S_{i,\mathrm{norm}}|$ immediately identifies which critical dimensions (typically narrow capacitive gaps, dielectric thickness, and $\epsilon_r$) demand tighter foundry control.

### First-Order Uncertainty Propagation
For small zero-mean random manufacturing perturbations $\Delta\mathbf{x}$ with covariance matrix $\mathbf{C}_x$ (capturing correlated tolerances, such as uniform over-etching across every trace on a PCB panel!), linearizing $\Delta M \approx \nabla M^\mathsf{T} \Delta\mathbf{x}$ yields the first-order output variance:

$$u_M^2 = \operatorname{Var}(M) \approx \nabla M^\mathsf{T} \mathbf{C}_x \nabla M.$$

For uncorrelated Gaussian tolerances with standard deviations $\sigma_{x_i}$, this simplifies to the root-sum-square formula $u_M = \sqrt{\sum_i (S_i \sigma_{x_i})^2}$.

### Monte Carlo Yield Analysis
Near sharp resonances or when tolerances are large or non-Gaussian, first-order linearization breaks down. Instead, draw $N_{\mathrm{MC}}$ random realizations from **process-justified** probability distributions (including realistic spatial correlations across a panel) and compute the **production yield** for meeting specification $M \ge M_{\min}$:

$$Y = P(M \ge M_{\min}) \approx \frac{1}{N_{\mathrm{MC}}} \sum_{k=1}^{N_{\mathrm{MC}}} \mathbb{I}\!\left[M(\mathbf{x}^{(k)}) \ge M_{\min}\right].$$

Always report sample count $N_{\mathrm{MC}}$, assumed parameter distributions, correlation structure, and statistical confidence interval of $Y$. Key tolerance sources to include: trace width/gap/etch bias, substrate thickness, $\epsilon_r$, $\tan\delta$, copper roughness, via position, multilayer registration, SMD diode/resistor tolerances, ambient temperature, humidity, mechanical warping, and high-power thermal drift.

---

## Worked Examples

### Worked Example 14.1 — First-Order Uncertainty Propagation & Tolerance Bottleneck
**Problem.** A $10.00\text{ GHz}$ bandpass FSS center frequency $f_0$ has sensitivities to slot length $L$, slot gap $g$, and substrate permittivity $\epsilon_r$ given by $\partial f_0/\partial L = -0.80\text{ GHz/mm}$, $\partial f_0/\partial g = +1.50\text{ GHz/mm}$, and $\partial f_0/\partial \epsilon_r = -1.10\text{ GHz}$. Process tolerances ($1\sigma$, independent) are $\sigma_L = 0.025\text{ mm}$, $\sigma_g = 0.025\text{ mm}$, and $\sigma_{\epsilon_r} = 0.05$.
(a) Compute the $1\sigma$ frequency uncertainty $u_{f_0}$ and $3\sigma$ tolerance band.
(b) Identify the dominant error source.

**Solution.**
(a) Individual variance contributions:
- Length: $(S_L \sigma_L)^2 = (-0.80 \times 0.025)^2 = (-0.020)^2 = 4.00 \times 10^{-4}\text{ GHz}^2$
- Gap: $(S_g \sigma_g)^2 = (1.50 \times 0.025)^2 = (0.0375)^2 = 1.406 \times 10^{-3}\text{ GHz}^2$
- Permittivity: $(S_{\epsilon_r} \sigma_{\epsilon_r})^2 = (-1.10 \times 0.05)^2 = (-0.055)^2 = 3.025 \times 10^{-3}\text{ GHz}^2$
Total variance: $u_{f_0}^2 = (0.400 + 1.406 + 3.025) \times 10^{-3} = 4.831 \times 10^{-3}\text{ GHz}^2 \implies u_{f_0} = 0.0695\text{ GHz} = 69.5\text{ MHz}$.
The $\pm 3\sigma$ manufacturing spread is $\pm 208.5\text{ MHz}$ ($4.17\%$ total spread!).
(b) **Dominant bottleneck:** Permittivity tolerance accounts for $3.025 / 4.831 = 62.6\%$ of the total variance, followed by gap etch tolerance ($29.1\%$). Tightening PCB etching alone without switching to a tighter-$\epsilon_r$ microwave laminate cannot dramatically shrink frequency drift.

### Worked Example 14.2 — Correlated Etch Bias on Coupled Dimensions
**Problem.** In Worked Example 14.1, suppose PCB over-etching reduces metallic trace width while simultaneously widening the slot gap by the exact same amount ($\Delta L = +\Delta e$, $\Delta g = +\Delta e$, correlation $\rho_{Lg} = +1$ with $\sigma_e = 0.025\text{ mm}$). Recompute the combined geometric contribution to $u_{f_0}$.

**Solution.**
Because $\Delta L$ and $\Delta g$ are perfectly correlated ($\rho = +1$), their sensitivities add **algebraically** rather than in quadrature:
$$\Delta f_{0,\mathrm{etch}} = \left(\frac{\partial f_0}{\partial L} + \frac{\partial f_0}{\partial g}\right)\Delta e = (-0.80 + 1.50)(0.025) = +0.0175\text{ GHz}\;(17.5\text{ MHz}).$$
Compared with uncorrelated quadrature ($\sqrt{20^2 + 37.5^2} = 42.5\text{ MHz}$), the opposing signs of $S_L$ and $S_g$ partially **self-compensate** uniform PCB etch bias! Ignoring parameter correlation can misestimate manufacturing yield dramatically.

---

## End-of-Chapter Problems

1. **Multi-Objective Pareto Formulation:** Formulate a constrained 3-objective optimization problem for a $24\text{ GHz}$ dual-polarized broadband grounded absorber (objectives: maximize $90\%$ fractional bandwidth, minimize thickness $d$, minimize worst-case oblique reflectance at $45^\circ$ TE/TM) including explicit PCB fabrication constraints.
2. **Adjoint Scaling Advantage:** Compare the number of full-wave electromagnetic solves per iteration required to compute gradients for a $50 \times 50$ pixel ($2500$-variable) metasurface unit cell using (a) forward finite differences versus (b) the adjoint variable method.
3. **Tandem Network Diagnosis:** Suppose a colleague trains a direct inverse MLP mapping target absorption spectra $A(f)$ to 4 patch dimensions $(w_1, w_2, g, d)$, reports a $0.002$ training MSE, yet every predicted geometry gives $A < 40\%$ in HFSS. Explain the exact mathematical reason this occurred and redesign the training architecture.
4. **Monte Carlo Confidence Interval:** You evaluate $N_{\mathrm{MC}} = 100$ Monte Carlo realizations of a reflectarray cell and find $92$ pass specifications ($\hat{Y} = 92\%$). Compute the standard error $\sqrt{\hat{Y}(1-\hat{Y})/N_{\mathrm{MC}}}$ and determine how many samples are needed to narrow the $95\%$ confidence half-width below $\pm 2\%$.
5. **Companion Reference:** Explore adjoint topology optimization, tandem/generative inverse design, and erosion–dilation robust optimization in [MetaPedia C77–C82, L15](https://aamirrashid431-hash.github.io/metapedia/).
