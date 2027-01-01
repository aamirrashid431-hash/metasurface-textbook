---
id: glossary
label: "Glossary"
title: "Master Glossary of Metasurface Theory, Design & Measurement Terms"
subtitle: "Unified alphabetical technical reference standardized under the e^{+jωt} convention and US English (IEEE style)"
status: complete
---

# Master Glossary

- **Absorptance ($A$):** Fraction of total incident power dissipated inside a structure, $A = 1 - R_{\mathrm{tot}} - T_{\mathrm{tot}}$, with all propagating reflected and transmitted modes summed.
- **Admittance ($Y_s$):** Complex surface parameter relating tangential electric current density to averaged tangential electric field, $\mathbf{J}_s = \overline{\overline{\mathbf{Y}}}_s \mathbf{E}_{\mathrm{av},t}$ (units: S).
- **Anapole mode:** Non-radiating localized resonant state formed by far-field destructive interference between an electric dipole and a toroidal dipole ($\mathbf{p} = -j k_0 \mathbf{T}$).
- **Anisotropy:** Direction-dependent electromagnetic response along orthogonal axes of a unit cell ($\chi_{ee}^{xx} \neq \chi_{ee}^{yy}$).
- **Aperture efficiency ($\eta_{\mathrm{ap}}$):** Ratio of effective receiving aperture $A_e = \lambda_0^2 G/(4\pi)$ to physical aperture area $A_{\mathrm{phys}}$.
- **Artificial Magnetic Conductor (AMC):** High-impedance resonant grounded metasurface exhibiting a $0^\circ$ reflection phase ($\Gamma = +1$) over its operating band, opposite to a PEC's $180^\circ$ phase flip.
- **Axial ratio (AR):** Ratio of major to minor axes of the polarization ellipse ($\mathrm{AR} \ge 1$; $\mathrm{AR}_{\mathrm{dB}} = 20\log_{10}\mathrm{AR}$, equal to $0\text{ dB}$ for pure circular polarization).
- **Babinet's principle:** Complementary duality relating the surface impedances of an infinitely thin conducting patch sheet and its complementary slot aperture in free space ($Z_{\mathrm{metal}} Z_{\mathrm{slot}} = \eta_0^2/4$).
- **Bandwidth (FBW):** Contiguous frequency interval $[f_L, f_H]$ satisfying all stated threshold criteria simultaneously; fractional bandwidth $\mathrm{FBW} = (f_H - f_L)/f_0 \times 100\%$.
- **Beam squint:** Undesired frequency-dependent shift in radiated or steered beam angle caused by dispersive phase progression across an aperture.
- **Bianisotropy:** Linear magnetoelectric coupling whereby an electric field induces magnetic polarization and a magnetic field induces electric polarization ($\overline{\overline{\chi}}_{em}, \overline{\overline{\chi}}_{me} \neq 0$); includes chiral ($\kappa$) and omega ($\Omega$) classes.
- **Bloch wavevector ($\mathbf{k}$):** Wavevector governing cell-to-cell phase progression $\mathbf{F}(\mathbf{r}+\mathbf{a}) = \mathbf{F}(\mathbf{r})e^{-j\mathbf{k}\cdot\mathbf{a}}$ across an infinite periodic lattice.
- **Bode–Fano limit:** Fundamental causal integral ceiling constraining the maximum broadband impedance-matching bandwidth achievable for a given reactive load and reflection threshold.
- **Bound State in the Continuum (BIC):** Eigenmode lying inside the radiation continuum yet possessing infinite radiative $Q$ due to symmetry or parameter-tuned destructive interference; slight perturbation produces a finite high-$Q$ *quasi-BIC*.
- **Chu–Harrington limit:** Fundamental lower bound on the radiation quality factor $Q \ge (ka)^{-3} + (ka)^{-1}$ of an electrically small resonator enclosed in a sphere of radius $a$.
- **Critical coupling:** Condition in which a resonator's external radiative coupling rate equals its internal dissipative loss rate ($\gamma_{\mathrm{rad}} = \gamma_{\mathrm{loss}}$), producing zero reflection and maximum absorption at resonance.
- **Cross-polarization:** Field component orthogonal to the defined co-polarized reference component under a stated coordinate basis (Cartesian, TE/TM, circular, or IEEE Ludwig-3).
- **De-embedding:** Shifting simulated or measured scattering-parameter reference planes mathematically along port transmission lines to the physical plane of the metasurface sheet.
- **Diffraction efficiency ($\eta_m$):** Fraction of incident power redirected into a specified propagating Floquet diffraction order $m$.
- **Directivity ($D$):** Ratio of maximum radiation intensity to average radiation intensity over all directions ($4\pi U_{\max}/P_{\mathrm{rad}}$); excludes ohmic and mismatch losses.
- **Floquet harmonic / port:** Discrete plane-wave spatial harmonic $\mathbf{k}_{t,mn} = \mathbf{k}_{t,\mathrm{inc}} + m\mathbf{G}_1 + n\mathbf{G}_2$ associated with a periodic structure, excited and absorbed in full-wave solvers via a Floquet port.
- **Foster's reactance theorem:** Causality constraint requiring $\frac{dX}{d\omega} > 0$ and $\frac{dB}{d\omega} > 0$ everywhere away from poles for any passive, lossless LTI reactive sheet.
- **Fraunhofer far-field distance:** Distance $R \ge 2D^2/\lambda_0$ beyond which wavefront phase error across an aperture of largest dimension $D$ is $\le 22.5^\circ$ ($\lambda_0/16$).
- **Full Width at Half Maximum (FWHM):** Width of a resonance peak or focal intensity spot measured between its half-power ($-3\text{ dB}$) points.
- **Generalized Sheet Transition Conditions (GSTCs):** Macroscopic electromagnetic boundary conditions relating discontinuities in tangential $\mathbf{E}$ and $\mathbf{H}$ across an electrically thin metasurface to effective surface electric and magnetic polarizations $\mathbf{P}, \mathbf{M}$.
- **Group delay ($\tau_g$):** Negative frequency derivative of unwrapped transfer phase under $e^{+j\omega t}$, $\tau_g = -d\phi/d\omega$; governs pulse delay and achromatic broadband focusing.
- **Homogenization:** Representing a discrete subwavelength periodic array of meta-atoms by continuous macroscopic effective surface tensors ($\overline{\overline{\mathbf{Z}}}_s$ or $\overline{\overline{\chi}}$).
- **Huygens metasurface:** Metasurface combining balanced electric and magnetic dipole responses ($\chi_{ee} = \chi_{mm}$, first Kerker condition) to eliminate backscattering while sweeping transmission phase over $360^\circ$.
- **Impedance sheet ($Z_s$):** Thin surface boundary characterized by $\mathbf{E}_{\mathrm{av},t} = \overline{\overline{\mathbf{Z}}}_s \mathbf{J}_s$ (units: $\Omega$).
- **Insertion loss (IL):** Attenuation of transmitted power through a structure relative to a reference, $\mathrm{IL}_{\mathrm{dB}} = -20\log_{10}|S_{21}|$ for matched single-mode ports.
- **Jones matrix ($\mathbf{J}$):** Complex $2 \times 2$ amplitude transfer matrix mapping incident to outgoing coherent transverse polarization components.
- **Limit of Detection (LOD):** Smallest reliably detectable change in a sensor's measurand given noise floor $\sigma_y$ and sensitivity $S$, approximated as $\mathrm{LOD} \approx k\sigma_y/|S|$.
- **Local Periodic Approximation (LPA):** Design approximation treating each meta-atom in a spatially varying aperture as if it resided in an infinite periodic array of identical neighbors.
- **Lorentz reciprocity:** Symmetry property of linear, time-invariant media with symmetric constitutive tensors ($\mathbf{S} = \mathbf{S}^\mathsf{T}$); prohibits one-way isolation without magnetic bias, time modulation, active components, or nonlinearity.
- **Meta-atom:** Individual engineered subwavelength or wavelength-scale scattering element forming the building block of a metasurface.
- **Metagrating:** Periodic array of sparse, carefully engineered scatterers per supercell period designed to channel power into a single desired Floquet diffraction order with near-unity efficiency, bypassing local phase-gradient limits.
- **Method of Moments (MoM):** Integral-equation full-wave solver discretizing equivalent surface or volume currents into a matrix system $\mathbf{Z}\mathbf{I} = \mathbf{V}$ using analytical Green's functions.
- **Monostatic vs. Bistatic RCS:** Radar cross section measured back toward the illuminating source (monostatic) versus at an arbitrary distinct observation angle (bistatic), reported in $\text{m}^2$ or $\text{dBsm} = 10\log_{10}(\sigma/1\text{ m}^2)$.
- **Mueller matrix ($\mathbf{M}$):** Real $4 \times 4$ matrix mapping input to output Stokes vectors $[I, Q, U, V]^\mathsf{T}$, accommodating partially polarized and depolarizing waves.
- **Nonlocality (spatial dispersion):** Dependence of a metasurface's constitutive susceptibility on tangential wavevector $\overline{\overline{\chi}}(\omega, \mathbf{k}_t)$ due to lateral near-field or guided-wave coupling between cells.
- **NRMSE:** Normalized root-mean-square error between a reconstructed and reference image or signal, $\|I_{\mathrm{rec}} - I_{\mathrm{ref}}\|_2 / \|I_{\mathrm{ref}}\|_2$.
- **Pancharatnam–Berry (PB) geometric phase:** Dispersionless phase shift $\Phi_{\mathrm{PB}} = \pm 2\alpha$ imparted to the cross-polarized circular component when an anisotropic meta-atom is rotated in-plane by angle $\alpha$.
- **Pareto front:** Set of non-dominated multi-objective solutions where improving any single metric necessarily degrades at least one competing metric.
- **Polarizability ($\overline{\overline{\alpha}}$):** Microscopic tensor linking local electromagnetic fields to induced electric and magnetic dipole moments $(\mathbf{p}, \mathbf{m})$ of a scatterer.
- **Polarization Conversion Ratio (PCR):** Relative fraction of output power converted to the orthogonal polarization, $|E_{\mathrm{cross}}|^2 / (|E_{\mathrm{co}}|^2 + |E_{\mathrm{cross}}|^2)$; must always be reported alongside absolute conversion efficiency.
- **Point-Spread Function (PSF):** Spatial intensity response of an imaging system or metalens to an ideal point source.
- **Quality factor ($Q$):** Ratio of resonant frequency to $-3\text{ dB}$ linewidth ($Q = f_0/\Delta f$); distinguish intrinsic unloaded $Q_u$, external radiative $Q_e$, and total loaded $Q_L$.
- **Realized gain ($G_{\mathrm{real}}$):** Antenna gain multiplied by input impedance-matching efficiency $(1 - |\Gamma_{\mathrm{in}}|^2)$.
- **Reconfigurable Intelligent Surface (RIS):** Programmable planar array of tunable meta-atoms dynamically shaping wireless propagation channels in real time.
- **Retrieval:** Mathematical inversion of simulated or measured complex $S$-parameters to extract effective surface impedance $Z_s$, admittance $Y_s$, GSTC susceptibilities $\overline{\overline{\chi}}$, or bulk parameters.
- **Return loss (RL):** Reflection suppression expressed positively in decibels, $\mathrm{RL}_{\mathrm{dB}} = -20\log_{10}|S_{11}|$.
- **Rigorous Coupled-Wave Analysis (RCWA):** Frequency-domain Fourier modal method solving layered periodic structures by expanding permittivity and fields in Floquet spatial harmonics.
- **Rozanov limit:** Causal thickness–bandwidth ceiling for grounded non-magnetic absorbers, $|\int_0^\infty \ln|R(\lambda)|\,d\lambda| \le 2\pi^2 d$.
- **Scale-Changing Technique (SCT):** Multiscale computational electromagnetics domain-decomposition method coupling fine-scale subwavelength scattering operators across hierarchical geometric scales.
- **Sidelobe Level (SLL):** Ratio of maximum sidelobe peak to main-beam peak, $\mathrm{SLL}_{\mathrm{dB}} = 20\log_{10}(|E_{\mathrm{side,max}}|/|E_{\mathrm{main,max}}|)$.
- **Skin depth ($\delta$):** Characteristic $1/e$ penetration depth of electromagnetic fields into a good conductor, $\delta = \sqrt{2/(\omega\mu\sigma)}$.
- **Space-Time-Coding (STC) metasurface:** 4D metasurface modulated periodically in both space and time, generating programmable frequency harmonics $\omega_m = \omega_0 + m\omega_M$ and magnetless nonreciprocity.
- **Supercell:** Repeating macro-cell composed of multiple non-identical or differently biased meta-atoms whose outer period $D$ defines the Floquet diffraction spectrum of a gradient or coding surface.
- **Unit cell:** Fundamental repeating geometric building block of a periodic metasurface lattice.
- **Wood–Rayleigh anomaly:** Abrupt spectral cusp or efficiency drop occurring when a Floquet diffraction order transitions to grazing propagation ($|\mathbf{k}_{t,mn}| = k_\ell$) or phase-matches to a guided surface wave.
- **XPD (Cross-Polar Discrimination):** Ratio of co-polarized to cross-polarized received power in decibels, $\mathrm{XPD}_{\mathrm{dB}} = 10\log_{10}(P_{\mathrm{co}}/P_{\mathrm{cross}})$.
