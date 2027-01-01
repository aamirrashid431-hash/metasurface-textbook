/* ==========================================================================
   Electromagnetic Metasurfaces Web Textbook — Client Interactivity
   - Two-state color-scheme toggle (synced across tabs)
   - Native <dialog> full-text search with keyboard nav & closedby fallback
   - Reading progress bar, TOC scroll-spy, and chapter completion tracking
   - Persistent Appendix A checklists with Markdown export
   - Live filter for Master Glossary & Verified Bibliography
   ========================================================================== */

(() => {
  const ROOT_PREFIX = document.documentElement.dataset.root || "./";
  const STORAGE_READ_KEY = "ms-textbook-read-v1";
  const STORAGE_CHECK_KEY = "ms-textbook-checklist-v1";

  /* ------------------------------------------------------------------------
     1. Dark / Light Color-Scheme Toggle (follows Modern Web Guidance)
     ------------------------------------------------------------------------ */
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const getSystemScheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  function applyColorScheme(val) {
    if (metaScheme) metaScheme.content = val || "light dark";
  }

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      let stored = null;
      try {
        stored = localStorage.getItem("color-scheme");
      } catch {}
      const rendered = stored || getSystemScheme();
      const target = rendered === "dark" ? "light" : "dark";
      const sys = getSystemScheme();
      try {
        if (target === sys) {
          localStorage.removeItem("color-scheme");
          applyColorScheme("light dark");
        } else {
          localStorage.setItem("color-scheme", target);
          applyColorScheme(target);
        }
      } catch {
        applyColorScheme(target);
      }
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applyColorScheme(e.newValue || "light dark");
    }
  });

  /* ------------------------------------------------------------------------
     2. Mobile Sidebar Drawer Toggle
     ------------------------------------------------------------------------ */
  const sidebarToggle = document.getElementById("sidebar-toggle-btn");
  const sidebar = document.getElementById("book-sidebar");
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      const open = sidebar.classList.toggle("is-open");
      sidebarToggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (
        sidebar.classList.contains("is-open") &&
        !sidebar.contains(e.target) &&
        !sidebarToggle.contains(e.target)
      ) {
        sidebar.classList.remove("is-open");
        sidebarToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Native <dialog> Full-Text Search
     ------------------------------------------------------------------------ */
  const searchDialog = document.getElementById("search-dialog");
  const searchInput = document.getElementById("search-dialog-input");
  const searchResults = document.getElementById("search-results");
  const searchTriggers = document.querySelectorAll("[data-open-search]");
  let searchIndex = null;
  let selectedIdx = -1;

  // Light-dismiss fallback when <dialog closedby="any"> is unsupported
  if (searchDialog && !("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = searchDialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    searchDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    searchDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) searchDialog.close();
    });
  }

  async function ensureIndex() {
    if (searchIndex) return searchIndex;
    if (Array.isArray(window.__BOOK_SEARCH_INDEX__)) {
      searchIndex = window.__BOOK_SEARCH_INDEX__;
      return searchIndex;
    }
    try {
      const res = await fetch(`${ROOT_PREFIX}search-index.json`);
      if (res.ok) searchIndex = await res.json();
      else searchIndex = [];
    } catch {
      searchIndex = [];
    }
    return searchIndex;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSearch(query) {
    if (!searchResults || !searchIndex) return;
    const q = query.trim().toLowerCase();
    selectedIdx = -1;

    if (!q) {
      searchResults.innerHTML = `<div class="search-empty">Type a keyword, equation name, or concept (e.g., <em>Rozanov</em>, <em>GSTC</em>, <em>Floquet</em>, <em>Pancharatnam</em>, <em>RIS</em>, <em>VNA</em>)...</div>`;
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const doc of searchIndex) {
      const titleL = doc.title.toLowerCase();
      const subL = (doc.subtitle || "").toLowerCase();
      const textL = (doc.text || "").toLowerCase();
      const headingsL = (doc.headings || []).join(" ").toLowerCase();

      let score = 0;
      let matchedAll = true;
      for (const t of terms) {
        let hit = false;
        if (titleL.includes(t)) { score += 12; hit = true; }
        if (headingsL.includes(t)) { score += 6; hit = true; }
        if (subL.includes(t)) { score += 4; hit = true; }
        if (textL.includes(t)) { score += 2; hit = true; }
        if (!hit) { matchedAll = false; break; }
      }
      if (matchedAll && score > 0) {
        const pos = textL.indexOf(terms[0]);
        const start = Math.max(0, pos - 65);
        const snippet = pos >= 0
          ? (start > 0 ? "…" : "") + doc.text.slice(start, start + 185).trim() + "…"
          : doc.subtitle || "";
        scored.push({ doc, score, snippet });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 12);

    if (!top.length) {
      searchResults.innerHTML = `<div class="search-empty">No matching sections found for “${escapeHtml(query)}”.</div>`;
      return;
    }

    searchResults.innerHTML = top
      .map(
        ({ doc, snippet }, i) => `
        <a class="search-result-item${i === 0 ? " is-selected" : ""}" href="${ROOT_PREFIX}${doc.url}" data-result-idx="${i}">
          <div class="search-result-meta">${escapeHtml(doc.section)}</div>
          <div class="search-result-title">${escapeHtml(doc.title)}</div>
          <div class="search-result-snippet">${escapeHtml(snippet)}</div>
        </a>`
      )
      .join("");
    selectedIdx = 0;
  }

  async function openSearch() {
    if (!searchDialog) return;
    if (!searchDialog.open) searchDialog.showModal();
    await ensureIndex();
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
      renderSearch(searchInput.value);
    }
  }

  searchTriggers.forEach((btn) => btn.addEventListener("click", openSearch));

  if (searchInput) {
    searchInput.addEventListener("input", () => renderSearch(searchInput.value));
    searchInput.addEventListener("keydown", (e) => {
      const items = searchResults ? [...searchResults.querySelectorAll(".search-result-item")] : [];
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % items.length;
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
      } else if (e.key === "Enter" && selectedIdx >= 0) {
        e.preventDefault();
        items[selectedIdx].click();
        return;
      } else {
        return;
      }
      items.forEach((el, idx) => el.classList.toggle("is-selected", idx === selectedIdx));
      items[selectedIdx].scrollIntoView({ block: "nearest" });
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const inField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (!inField && e.key === "/") {
      e.preventDefault();
      openSearch();
    }
  });

  /* ------------------------------------------------------------------------
     4. Reading Progress Bar & Right-Hand TOC Scroll-Spy
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("reading-progress");
  const tocLinks = [...document.querySelectorAll(".page-toc a[href^='#']")];
  const headings = tocLinks
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);

  function updateScrollUi() {
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
    if (headings.length) {
      let currentId = headings[0].id;
      const offset = 120;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= offset) currentId = h.id;
      }
      tocLinks.forEach((a) =>
        a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`)
      );
    }
  }
  window.addEventListener("scroll", updateScrollUi, { passive: true });
  updateScrollUi();

  /* ------------------------------------------------------------------------
     5. Chapter Completion Tracking (localStorage)
     ------------------------------------------------------------------------ */
  function loadReadSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_READ_KEY) || "[]"));
    } catch {
      return new Set();
    }
  }
  function saveReadSet(set) {
    try {
      localStorage.setItem(STORAGE_READ_KEY, JSON.stringify([...set]));
    } catch {}
  }

  function syncReadBadges() {
    const readSet = loadReadSet();
    document.querySelectorAll("[data-chapter-id]").forEach((el) => {
      const id = el.dataset.chapterId;
      el.classList.toggle("is-read", readSet.has(id));
    });

    const markBtn = document.getElementById("mark-read-btn");
    if (markBtn) {
      const chId = markBtn.dataset.markChapter;
      const isDone = readSet.has(chId);
      markBtn.setAttribute("aria-pressed", String(isDone));
      markBtn.textContent = isDone ? "✓ Chapter Completed" : "○ Mark Chapter Completed";
    }

    const progCount = document.getElementById("portal-read-count");
    const progFill = document.getElementById("portal-read-fill");
    if (progCount && progFill) {
      const total = 16;
      const completed = [...readSet].filter((id) => /^ch\d{2}$/.test(id)).length;
      progCount.textContent = `${completed} / ${total} chapters completed`;
      progFill.style.width = `${Math.round((completed / total) * 100)}%`;
    }
  }

  const markBtn = document.getElementById("mark-read-btn");
  if (markBtn) {
    markBtn.addEventListener("click", () => {
      const chId = markBtn.dataset.markChapter;
      const set = loadReadSet();
      if (set.has(chId)) set.delete(chId);
      else set.add(chId);
      saveReadSet(set);
      syncReadBadges();
    });
  }
  syncReadBadges();

  /* ------------------------------------------------------------------------
     6. Persistent Interactive Checklists (Appendix A)
     ------------------------------------------------------------------------ */
  const checklistBoxes = [...document.querySelectorAll(".checklist-item input[type='checkbox']")];
  if (checklistBoxes.length) {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_CHECK_KEY) || "{}");
    } catch {}

    const countEl = document.getElementById("checklist-progress-text");
    const updateChecklistSummary = () => {
      const checked = checklistBoxes.filter((b) => b.checked).length;
      if (countEl) {
        countEl.textContent = `${checked} / ${checklistBoxes.length} verified (${Math.round(
          (checked / checklistBoxes.length) * 100
        )}%)`;
      }
    };

    checklistBoxes.forEach((box) => {
      const id = box.id;
      if (saved[id]) {
        box.checked = true;
        box.closest(".checklist-item")?.classList.add("is-checked");
      }
      box.addEventListener("change", () => {
        saved[id] = box.checked;
        box.closest(".checklist-item")?.classList.toggle("is-checked", box.checked);
        try {
          localStorage.setItem(STORAGE_CHECK_KEY, JSON.stringify(saved));
        } catch {}
        updateChecklistSummary();
      });
    });

    const resetBtn = document.getElementById("checklist-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        saved = {};
        checklistBoxes.forEach((b) => {
          b.checked = false;
          b.closest(".checklist-item")?.classList.remove("is-checked");
        });
        try {
          localStorage.removeItem(STORAGE_CHECK_KEY);
        } catch {}
        updateChecklistSummary();
      });
    }

    const exportBtn = document.getElementById("checklist-export-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const lines = ["# Metasurface Design & Validation Audit Report", ""];
        document.querySelectorAll(".prose h2").forEach((h2) => {
          lines.push(`## ${h2.textContent.trim()}`);
          let sib = h2.nextElementSibling;
          while (sib && sib.tagName !== "H2") {
            sib.querySelectorAll(".checklist-item").forEach((li) => {
              const cb = li.querySelector("input[type='checkbox']");
              const lbl = li.querySelector("label");
              lines.push(`- [${cb?.checked ? "x" : " "}] ${lbl?.textContent.trim() || ""}`);
            });
            sib = sib.nextElementSibling;
          }
          lines.push("");
        });
        const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "metasurface-validation-checklist.md";
        a.click();
        URL.revokeObjectURL(url);
      });
    }
    updateChecklistSummary();
  }

  /* ------------------------------------------------------------------------
     7. Live Filter for Master Glossary & Verified Bibliography
     ------------------------------------------------------------------------ */
  const filterInput = document.getElementById("list-filter-input");
  const filterCount = document.getElementById("list-filter-count");
  if (filterInput) {
    const items = [...document.querySelectorAll(".prose > ul > li, .prose > ol > li")];
    const applyFilter = () => {
      const q = filterInput.value.trim().toLowerCase();
      let shown = 0;
      items.forEach((li) => {
        const match = !q || li.textContent.toLowerCase().includes(q);
        li.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (filterCount) filterCount.textContent = `${shown} / ${items.length} entries`;
    };
    filterInput.addEventListener("input", applyFilter);
    applyFilter();
  }
})();
