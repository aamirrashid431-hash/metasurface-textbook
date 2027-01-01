/* ==========================================================================
   Electromagnetic Metasurfaces — Interactive Engineering Labs (e^{+jωt})
   Five live physics calculators embedded inside Chapters 2, 3, 5, 7, 10 & /labs/
   ========================================================================== */

(() => {
  const C0 = 299792458; // m/s
  const ETA0 = 376.730313668; // Ohm

  /* Complex arithmetic helpers */
  const cAdd = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const cSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const cDiv = (a, b) => {
    const d = b[0] * b[0] + b[1] * b[1] || 1e-18;
    return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
  };
  const cAbs = (a) => Math.hypot(a[0], a[1]);
  const cArgDeg = (a) => (Math.atan2(a[1], a[0]) * 180) / Math.PI;

  /* ------------------------------------------------------------------------
     Lab 1: Huygens & GSTC Sheet Explorer (Chapter 2)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-lab='huygens']").forEach((root) => {
    const q = (s) => root.querySelector(s);
    const be = q("[data-in='be']");
    const bm = q("[data-in='bm']");
    const loss = q("[data-in='loss']");

    const update = () => {
      const b_e = parseFloat(be.value);
      const b_m = parseFloat(bm.value);
      const g = parseFloat(loss.value);
      q("[data-out='be-val']").textContent = b_e.toFixed(2);
      q("[data-out='bm-val']").textContent = b_m.toFixed(2);
      q("[data-out='loss-val']").textContent = g.toFixed(2);

      // y_e = g + j b_e, z_m = g + j b_m
      const ye = [g, b_e];
      const zm = [g, b_m];
      const denom = cMul(cAdd([1, 0], ye), cAdd([1, 0], zm));
      const S11 = cDiv(cSub(zm, ye), denom);
      const S21 = cDiv(cSub([1, 0], cMul(ye, zm)), denom);

      const R = cAbs(S11) ** 2;
      const T = cAbs(S21) ** 2;
      const A = Math.max(0, 1 - R - T);
      const phiT = cArgDeg(S21);

      q("[data-out='s11']").textContent = `${(R * 100).toFixed(1)}% (${(10 * Math.log10(Math.max(R, 1e-6))).toFixed(1)} dB)`;
      q("[data-out='s21']").textContent = `${(T * 100).toFixed(1)}% (${(10 * Math.log10(Math.max(T, 1e-6))).toFixed(1)} dB)`;
      q("[data-out='phit']").textContent = `${phiT.toFixed(1)}°`;
      q("[data-out='abs']").textContent = `${(A * 100).toFixed(1)}%`;

      const status = q("[data-out='status']");
      const imb = Math.abs(b_e - b_m);
      if (g >= 0.95 && imb < 0.08 && Math.abs(b_e) < 0.1) {
        status.className = "lab-status is-pass";
        status.textContent = "Huygens Perfect Absorber (y_e ≈ z_m ≈ 1): R ≈ 0, T ≈ 0, A → 100% (beats 50% single electric-sheet limit!).";
      } else if (imb < 0.08 && g < 0.05) {
        status.className = "lab-status is-pass";
        status.textContent = `1st Kerker Balance Achieved (y_e = z_m): Zero backscattering (R < 0.2%) with ${phiT.toFixed(1)}° transmission phase.`;
      } else if (R > 0.15) {
        status.className = "lab-status is-warn";
        status.textContent = `Electric–Magnetic Imbalance (|b_e − b_m| = ${imb.toFixed(2)}): ${(R * 100).toFixed(1)}% reflected back to Port 1.`;
      } else {
        status.className = "lab-status is-pass";
        status.textContent = `Near-Huygens regime: ${(T * 100).toFixed(1)}% transmitted, ${(A * 100).toFixed(1)}% dissipated, ${(R * 100).toFixed(1)}% reflected.`;
      }
    };

    [be, bm, loss].forEach((el) => el.addEventListener("input", update));
    update();
  });

  /* ------------------------------------------------------------------------
     Lab 2: Rozanov Causal Absorber Bound Auditor (Chapter 3)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-lab='rozanov']").forEach((root) => {
    const q = (s) => root.querySelector(s);
    const flEl = q("[data-in='fl']");
    const fhEl = q("[data-in='fh']");
    const athEl = q("[data-in='ath']");
    const dEl = q("[data-in='d']");
    const muEl = q("[data-in='mu']");

    const update = () => {
      let fL = parseFloat(flEl.value);
      let fH = parseFloat(fhEl.value);
      if (fH <= fL + 0.5) {
        fH = fL + 0.5;
        fhEl.value = fH;
      }
      const athPct = parseFloat(athEl.value);
      const dMm = parseFloat(dEl.value);
      const mu = parseFloat(muEl.value);

      q("[data-out='fl-val']").textContent = `${fL.toFixed(1)} GHz`;
      q("[data-out='fh-val']").textContent = `${fH.toFixed(1)} GHz`;
      q("[data-out='ath-val']").textContent = `${athPct.toFixed(0)}% (${(10 * Math.log10(1 - athPct / 100)).toFixed(1)} dB)`;
      q("[data-out='d-val']").textContent = `${dMm.toFixed(2)} mm`;
      q("[data-out='mu-val']").textContent = `${mu.toFixed(1)}`;

      const lamMax = (C0 / (fL * 1e9)) * 1e3; // mm
      const lamMin = (C0 / (fH * 1e9)) * 1e3; // mm
      const dLam = lamMax - lamMin;
      const r0 = Math.sqrt(Math.max(1e-6, 1 - athPct / 100));
      const dMin = (Math.abs(Math.log(r0)) * dLam) / (2 * Math.PI * Math.PI * mu);
      const etaRoz = dMin / dMm;
      const fbw = ((fH - fL) / ((fH + fL) / 2)) * 100;

      q("[data-out='dmin']").textContent = `${dMin.toFixed(2)} mm`;
      q("[data-out='etaroz']").textContent = `${(etaRoz * 100).toFixed(1)}% (η_Roz = ${etaRoz.toFixed(2)})`;
      q("[data-out='elec-d']").textContent = `${(dMm / lamMax).toFixed(3)} λ_max`;
      q("[data-out='fbw']").textContent = `${fbw.toFixed(1)}% (Δλ = ${dLam.toFixed(1)} mm)`;

      const status = q("[data-out='status']");
      if (etaRoz > 1.0) {
        status.className = "lab-status is-fail";
        status.textContent = `CAUSAL VIOLATION (η_Roz = ${etaRoz.toFixed(2)} > 1): Impossible for a passive LTI absorber! Minimum thickness is ${dMin.toFixed(2)} mm. Check unreported transmission, cross-pol, or diffraction.`;
      } else if (etaRoz > 0.85) {
        status.className = "lab-status is-warn";
        status.textContent = `Aggressive Near-Limit Design (η_Roz = ${etaRoz.toFixed(2)}): Requires multilayer graded/circuit-analog stack; very sensitive to oblique angle & tolerances.`;
      } else {
        status.className = "lab-status is-pass";
        status.textContent = `Physically Admissible (η_Roz = ${etaRoz.toFixed(2)} ≤ 1): Achievable with single- or multi-layer resistive metasurface (${(dMm - dMin).toFixed(2)} mm causal margin).`;
      }
    };

    [flEl, fhEl, athEl, dEl, muEl].forEach((el) => el.addEventListener("input", update));
    update();
  });

  /* ------------------------------------------------------------------------
     Lab 3: Floquet Grating-Lobe & Generalized Snell Calculator (Chapter 5)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-lab='floquet']").forEach((root) => {
    const q = (s) => root.querySelector(s);
    const fEl = q("[data-in='f']");
    const pEl = q("[data-in='p']");
    const erEl = q("[data-in='er']");
    const tiEl = q("[data-in='ti']");
    const trEl = q("[data-in='tr']");

    const update = () => {
      const f = parseFloat(fEl.value);
      const p = parseFloat(pEl.value);
      const er = parseFloat(erEl.value);
      const ti = parseFloat(tiEl.value);
      const tr = parseFloat(trEl.value);

      q("[data-out='f-val']").textContent = `${f.toFixed(1)} GHz`;
      q("[data-out='p-val']").textContent = `${p.toFixed(2)} mm`;
      q("[data-out='er-val']").textContent = `${er.toFixed(1)}`;
      q("[data-out='ti-val']").textContent = `${ti.toFixed(0)}°`;
      q("[data-out='tr-val']").textContent = `${tr.toFixed(0)}°`;

      const lam0 = (C0 / (f * 1e9)) * 1e3; // mm
      const nSub = Math.sqrt(er);
      const lamD = lam0 / nSub;
      const sinTi = Math.sin((ti * Math.PI) / 180);
      const sinTr = Math.sin((tr * Math.PI) / 180);
      const cosTi = Math.cos((ti * Math.PI) / 180);
      const cosTr = Math.cos((tr * Math.PI) / 180);

      const pMaxAir = lam0 / (1 + Math.abs(sinTi));
      const pMaxSub = lamD / (1 + Math.abs(sinTi) / nSub);

      // Propagating 1D orders in air & substrate
      const airOrders = [];
      const subOrders = [];
      for (let m = -4; m <= 4; m++) {
        const uAir = sinTi + (m * lam0) / p;
        if (Math.abs(uAir) <= 1) airOrders.push(m);
        const uSub = sinTi / nSub + (m * lamD) / p;
        if (Math.abs(uSub) <= 1) subOrders.push(m);
      }

      // Generalized Snell under e^{+jωt}: dPhi/dx = -k0 (sin tr - sin ti)
      const k0Mm = (2 * Math.PI) / lam0;
      const dPhiDxDeg = (-(sinTr - sinTi) * 360) / lam0;
      const superD = Math.abs(sinTr - sinTi) > 1e-4 ? lam0 / Math.abs(sinTr - sinTi) : Infinity;
      const etaLocal = (4 * cosTi * cosTr) / ((cosTi + cosTr) ** 2);

      q("[data-out='p-air']").textContent = `${(p / lam0).toFixed(3)} λ₀ (cutoff ${pMaxAir.toFixed(2)} mm)`;
      q("[data-out='p-sub']").textContent = `${(p / lamD).toFixed(3)} λ_d (cutoff ${pMaxSub.toFixed(2)} mm)`;
      q("[data-out='grad']").textContent = `${dPhiDxDeg.toFixed(2)}°/mm (D = ${Number.isFinite(superD) ? superD.toFixed(1) + " mm" : "∞"})`;
      q("[data-out='eta-local']").textContent = `${(etaLocal * 100).toFixed(1)}% max (local passive)`;

      const status = q("[data-out='status']");
      if (airOrders.length > 1) {
        status.className = "lab-status is-fail";
        status.textContent = `Grating Lobes in Air! Propagating air orders m ∈ {${airOrders.join(", ")}}; substrate orders m ∈ {${subOrders.join(", ")}}. Reduce pitch below ${pMaxAir.toFixed(2)} mm.`;
      } else if (subOrders.length > 1) {
        status.className = "lab-status is-warn";
        status.textContent = `Single-mode in air (m=0), BUT substrate supports trapped orders m ∈ {${subOrders.join(", ")}}! Risk of slab-mode anomalies unless p < ${pMaxSub.toFixed(2)} mm.`;
      } else {
        status.className = "lab-status is-pass";
        status.textContent = `Strictly Subwavelength in Both Air & Substrate (m = 0 only). For θ_r = ${tr}°, local passive reflection ceiling is ${(etaLocal * 100).toFixed(1)}%.`;
      }
    };

    [fEl, pEl, erEl, tiEl, trEl].forEach((el) => el.addEventListener("input", update));
    update();
  });

  /* ------------------------------------------------------------------------
     Lab 4: Polarization Conversion (PCR vs. Absolute Efficiency & AR) (Ch. 7)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-lab='polarization']").forEach((root) => {
    const q = (s) => root.querySelector(s);
    const rxxEl = q("[data-in='rxx']");
    const ryxEl = q("[data-in='ryx']");
    const dphiEl = q("[data-in='dphi']");

    const update = () => {
      const rxx = parseFloat(rxxEl.value);
      let ryx = parseFloat(ryxEl.value);
      if (rxx * rxx + ryx * ryx > 1.0) {
        ryx = Math.sqrt(Math.max(0, 1 - rxx * rxx));
        ryxEl.value = ryx.toFixed(2);
      }
      const dphiDeg = parseFloat(dphiEl.value);
      const dphi = (dphiDeg * Math.PI) / 180;

      q("[data-out='rxx-val']").textContent = rxx.toFixed(2);
      q("[data-out='ryx-val']").textContent = ryx.toFixed(2);
      q("[data-out='dphi-val']").textContent = `${dphiDeg.toFixed(0)}°`;

      const pCo = rxx * rxx;
      const pCross = ryx * ryx;
      const pcr = pCross / Math.max(1e-9, pCo + pCross);
      const absLoss = Math.max(0, 1 - pCo - pCross);

      // Quarter-wave / circular quality for equal-amplitude waveplate with phase diff dphi
      // E_R = (1 + j e^{j dphi})/2, E_L = (1 - j e^{j dphi})/2
      const eR = cAdd([0.5, 0], cMul([0, 0.5], [Math.cos(dphi), Math.sin(dphi)]));
      const eL = cSub([0.5, 0], cMul([0, 0.5], [Math.cos(dphi), Math.sin(dphi)]));
      const mR = cAbs(eR);
      const mL = cAbs(eL);
      const arLin = (Math.max(mR, mL) + Math.min(mR, mL)) / Math.max(1e-6, Math.abs(mR - mL));
      const arDb = arLin > 1000 ? Infinity : 20 * Math.log10(arLin);

      // PB conversion efficiency for ideal lossless amplitudes = sin^2(dphi/2)
      const etaPb = Math.sin(dphi / 2) ** 2;

      q("[data-out='pcr']").textContent = `${(pcr * 100).toFixed(1)}%`;
      q("[data-out='eta-conv']").textContent = `${(pCross * 100).toFixed(1)}%`;
      q("[data-out='loss']").textContent = `${(absLoss * 100).toFixed(1)}%`;
      q("[data-out='ar-pb']").textContent = `AR = ${Number.isFinite(arDb) ? arDb.toFixed(2) + " dB" : "∞ (Linear)"} · PB η = ${(etaPb * 100).toFixed(1)}%`;

      const status = q("[data-out='status']");
      if (pcr > 0.9 && pCross < 0.65) {
        status.className = "lab-status is-fail";
        status.textContent = `PCR Trap Detected! Relative PCR = ${(pcr * 100).toFixed(1)}% looks impressive, yet only ${(pCross * 100).toFixed(1)}% of power converts (${(absLoss * 100).toFixed(1)}% burned as loss!).`;
      } else if (pCross >= 0.8) {
        status.className = "lab-status is-pass";
        status.textContent = `High-Efficiency Converter: Both PCR (${(pcr * 100).toFixed(1)}%) and absolute conversion (${(pCross * 100).toFixed(1)}%) are strong with low dissipation (${(absLoss * 100).toFixed(1)}%).`;
      } else {
        status.className = "lab-status is-warn";
        status.textContent = `Moderate Conversion: Co-pol = ${(pCo * 100).toFixed(1)}%, Cross-pol = ${(pCross * 100).toFixed(1)}%, Loss = ${(absLoss * 100).toFixed(1)}%.`;
      }
    };

    [rxxEl, ryxEl, dphiEl].forEach((el) => el.addEventListener("input", update));
    update();
  });

  /* ------------------------------------------------------------------------
     Lab 5: B-Bit RIS Quantization & Cascaded Far-Field Link Budget (Ch. 10)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-lab='ris']").forEach((root) => {
    const q = (s) => root.querySelector(s);
    const fEl = q("[data-in='f']");
    const sideEl = q("[data-in='side']");
    const bitsEl = q("[data-in='bits']");
    const dtEl = q("[data-in='dt']");
    const drEl = q("[data-in='dr']");
    const ilEl = q("[data-in='il']");

    const update = () => {
      const f = parseFloat(fEl.value);
      const side = parseInt(sideEl.value, 10);
      const B = parseInt(bitsEl.value, 10);
      const dt = parseFloat(dtEl.value);
      const dr = parseFloat(drEl.value);
      const ilDb = parseFloat(ilEl.value);

      const N = side * side;
      q("[data-out='f-val']").textContent = `${f.toFixed(1)} GHz`;
      q("[data-out='side-val']").textContent = `${side}×${side} (${N} cells)`;
      q("[data-out='bits-val']").textContent = `${B}-bit (${1 << B} states)`;
      q("[data-out='dt-val']").textContent = `${dt.toFixed(0)} m`;
      q("[data-out='dr-val']").textContent = `${dr.toFixed(0)} m`;
      q("[data-out='il-val']").textContent = `${ilDb.toFixed(1)} dB`;

      const lam0 = C0 / (f * 1e9);
      const pitch = lam0 / 2;
      const area = N * pitch * pitch;
      const diag = Math.sqrt(2) * side * pitch;
      const rFF = (2 * diag * diag) / lam0;

      const xq = Math.PI / (1 << B);
      const etaQ = (Math.sin(xq) / xq) ** 2;
      const lqDb = -10 * Math.log10(etaQ);

      // Fixed reference TX/RX: Pt = 20 dBm (0.1 W), Gt = 15 dBi, Gr = 10 dBi, F = 0.75
      const Pt = 0.1;
      const Gt = 10 ** 1.5;
      const Gr = 10 ** 1.0;
      const gamma2 = 10 ** (-ilDb / 10);
      const F = 0.75;
      const Pr =
        (Pt * Gt * Gr * lam0 * lam0 * area * area * gamma2 * etaQ * F) /
        ((4 * Math.PI) ** 3 * dt * dt * dr * dr);
      const PrDbm = 10 * Math.log10(Pr * 1e3);

      // Compare against midpoint placement at same total path d_t + d_r
      const dMid = (dt + dr) / 2;
      const asymGainDb = 20 * Math.log10((dMid * dMid) / (dt * dr));

      // Estimated PIN diode DC power (B diodes/cell, 50% ON, 10 mW/diode)
      const pDc = N * B * 0.5 * 0.01;

      q("[data-out='lq']").textContent = `${lqDb.toFixed(2)} dB (η_q = ${(etaQ * 100).toFixed(1)}%)`;
      q("[data-out='rff']").textContent = `${rFF.toFixed(2)} m (D = ${(diag * 100).toFixed(1)} cm)`;
      q("[data-out='pr']").textContent = `${PrDbm.toFixed(1)} dBm (+${asymGainDb.toFixed(1)} dB vs midpoint)`;
      q("[data-out='pdc']").textContent = `~${pDc.toFixed(1)} W (PIN, 50% duty)`;

      const status = q("[data-out='status']");
      if (dt < rFF || dr < rFF) {
        status.className = "lab-status is-warn";
        status.textContent = `Radiative Near-Field Regime (min(d_t, d_r) < R_FF = ${rFF.toFixed(1)} m): Spherical wavefront curvature enables 3D beamfocusing; far-field product formula overestimates path loss.`;
      } else {
        status.className = "lab-status is-pass";
        status.textContent = `Far-Field Regime Valid (d_t, d_r ≥ ${rFF.toFixed(1)} m): Received power scales as N²/(d_t² d_r²). Asymmetric placement gains +${asymGainDb.toFixed(1)} dB over midpoint.`;
      }
    };

    [fEl, sideEl, bitsEl, dtEl, drEl, ilEl].forEach((el) => el.addEventListener("input", update));
    update();
  });
})();
