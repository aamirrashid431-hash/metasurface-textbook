---
id: appendix-b
label: "Appendix B"
title: "Performance Evaluation Templates & Recommended Plots"
subtitle: "Standardized reporting tables for unit cells, finite apertures, absorbers, and RIS hardware, paired with the twelve canonical engineering plots"
status: complete
---

# Appendix B: Performance Evaluation Templates & Recommended Plots

## B.1 Unit-Cell Characterization Template

| Field | Required Disclosure |
| :--- | :--- |
| **Geometry** | Lattice period $(p_x, p_y)$, all trace/gap/resonator dimensions, layer stack, total thickness $t$ and $t/\lambda_0$ |
| **Materials** | Substrate grade, $\epsilon_r$, $\tan\delta$, conductor conductivity $\sigma$, copper thickness & roughness $R_q$, data source |
| **Excitation** | Frequency range $(f_L, f_H)$, incidence angle cone $(\theta_i, \phi_i)$, and polarization basis |
| **Boundaries & Ports** | Periodic / Bloch–Floquet BCs, Floquet port mode count, reference-plane de-embedding location |
| **Complex Outputs** | Co- and cross-polarized reflection and transmission ($S_{11}, S_{21}, S_{22}, S_{12}$ magnitude and phase) |
| **Usable Phase** | Continuous phase span evaluated strictly above a stated amplitude floor (e.g., $\ge -1.5\text{ dB}$) |
| **Power Accounting** | Total reflected, transmitted, and absorbed fractions across all propagating diffraction orders |
| **Robustness** | Frequency, oblique-angle (TE/TM), and foundry geometric tolerance sweep results |
| **Convergence** | Quantitative mesh/harmonic refinement error on $f_r$, $|S_{ij}|$, and $\arg(S_{ij})$ |

## B.2 Finite-Aperture Characterization Template

| Field | Required Disclosure |
| :--- | :--- |
| **Aperture** | Physical outer dimensions, area $A_{\mathrm{phys}}$, total element count $N$, and lattice arrangement |
| **Feed / Illumination** | Feed horn model, phase-center position $\mathbf{r}_f$, $f/D$ ratio, edge taper, and polarization |
| **Array Model** | Full-wave solver (MoM/FEM/FDTD) or multiscale/DDM/SCT method, edge and coupling treatment |
| **Radiation / Scattering Patterns** | 2D contour maps and E-/H-plane co- and cross-polarized cuts |
| **Gain Metrics** | Directivity $D$, gain $G$, and realized gain $G_{\mathrm{real}}$ (dBi) clearly distinguished |
| **Efficiency Budget** | Aperture efficiency $\eta_{\mathrm{ap}}$ with explicit numerator, denominator, and sub-efficiency breakdown |
| **Beam Quality** | Pointing angle & error $\Delta\theta$, HPBW, sidelobe level (SLL), front-to-back ratio, and XPD |
| **Simultaneous Bandwidth** | Contiguous band satisfying gain, return-loss, SLL, and polarization criteria jointly |
| **Robustness** | Sensitivity to feed-position error, scan loss vs. $\theta_s$, and fabrication tolerance yield |

## B.3 Metasurface Absorber Reporting Template

| Field | Required Disclosure |
| :--- | :--- |
| **Peak Absorptance** | Value ($\%$) and exact frequency $f_0$ |
| **Threshold Bandwidth** | Explicit threshold $A_{\mathrm{th}}$ (e.g., $90\%$), band edges $(f_L, f_H)$, and $\mathrm{FBW}$ |
| **Electrical Thickness & Bound** | Physical thickness $d$, normalized $d/\lambda_{\max}$, Rozanov minimum $d_{\min}$, and $\eta_{\mathrm{Roz}} = d_{\min}/d$ |
| **Polarization** | Defined TE/TM or linear/circular basis; cross-polarized reflection included in $R_{\mathrm{tot}}$ |
| **Angular Stability** | Contiguous incidence range $\theta_i \in [0^\circ, \theta_{\max}]$ across azimuths for both TE and TM |
| **Transmission Check** | Measured or verified $T_{\mathrm{tot}} \approx 0$ (ground thickness $\gg \delta$, no leakage slots) |
| **Physical Mechanism** | Supported by retrieved input impedance $Z_{\mathrm{in}}(\omega)$, surface currents, and volume loss-density maps |
| **Experimental Validation** | Free-space VNA setup, equal-sized PEC reference plate, time-gating disclosure, and uncertainty |

## B.4 Reconfigurable Intelligent Surface (RIS) Template

| Field | Required Disclosure |
| :--- | :--- |
| **Operating Band** | Center frequency $f_0$, usable band $(f_L, f_H)$, and coding resolution ($B$-bit, $2^B$ states) |
| **Complex State Library** | Measured reflection/transmission magnitude and phase for **every** digital state across frequency |
| **Phase & Amplitude Quality** | RMS & worst-case phase error ($\sigma_\phi$), inter-state amplitude spread, and quantization loss $L_q$ |
| **Switching Dynamics** | Explicit $10\%\text{–}90\%$ transition time, settling time, and maximum frame update rate |
| **Control & DC Power** | Addressing architecture (FPGA/MCU/row-column), bias-line loss, total DC power (W), and latency |
| **Unit-Cell Robustness** | Oblique-incidence and polarization stability across all switching states |
| **Finite-Array Performance** | Measured 2D beam-steering patterns, realized gain, sidelobes, and scan loss vs. angle |
| **System Link Proof** | Measured received-power / SNR / rate gain over a baseline (metal plate or no-RIS) with exact $(d_t, d_r)$ |
| **Reliability** | Switching-cycle endurance, state repeatability, and thermal drift characterization |

---

## B.5 Twelve Recommended Engineering Plots

Select the plots directly matching the target application and ensure every axis carries explicit units, conventions, and threshold reference lines:

1. **Complex $S$-parameters vs. frequency:** Both magnitude (dB or linear) and unwrapped phase (deg) for co-polarized reflection and transmission.
2. **Co- and cross-polarized response:** Overlay co-pol and cross-pol curves on the same dB scale (essential for polarization converters, antennas, and absorbers).
3. **Complete power balance / diffraction-order spectrum:** Stacked or overlaid curves of desired order $\eta_m$, specular order, parasitic orders, and absorptance $A$ verifying $\sum = 1$.
4. **2D angular–frequency stability maps:** Color maps of $A(f, \theta_i)$, $|S_{21}(f, \theta_i)|$, or $\mathrm{PCR}(f, \theta_i)$ separately for TE and TM polarizations.
5. **2D radiation or bistatic scattering patterns:** Full $(u, v)$ or $(\theta, \phi)$ hemisphere maps exposing off-principal-plane sidelobes and redirected RCS lobes.
6. **Beam direction and realized gain vs. frequency:** Quantifies beam squint and simultaneous $3\text{ dB}$ gain bandwidth.
7. **Focal-plane intensity maps & line cuts (metalenses):** 2D focal spot plus 1D cross-section overlaid against the ideal Airy diffraction limit, plus longitudinal $xz$ focal-shift map across wavelength.
8. **Retrieved effective parameters / impedance matching:** $\operatorname{Re}(Z_{\mathrm{in}}/\eta_0)$ and $\operatorname{Im}(Z_{\mathrm{in}}/\eta_0)$ (or $\chi_{ee}, \chi_{mm}$) verifying physical passivity and critical coupling.
9. **Sensitivity & Monte Carlo yield distributions:** Histograms or cumulative distribution functions of performance metrics under realistic process tolerances.
10. **Simulation-vs.-measurement complex comparison:** Direct overlay of simulated and measured magnitude **and** phase at matched reference planes, annotated with $\epsilon_S(f)$.
11. **Measurement repeatability & uncertainty bands:** Shaded $\pm 1\sigma$ or $\pm 2\sigma$ envelopes across repeated mounting/calibration trials.
12. **State-by-state complex constellation (RIS):** Polar Smith/complex-plane plot showing amplitude and phase of all $2^B$ switching states simultaneously across the operating band.
