/**
 * PANCHATATVA 2027 — Main Application Controller
 * Handles routing, interactive Five Elements Journey, Tatva Wallet simulator,
 * forms, FAQs, scroll progress, and optional GSAP ScrollTrigger choreography.
 */

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.PANCHATATVA_CONFIG;
  if (!cfg) return;

  function getElementSvg(id, size = 28) {
    const attrs = `width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;
    if (id === "prithvi") {
      return `<svg ${attrs}><rect x="5" y="5" width="26" height="26" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="12" y="12" width="12" height="12" stroke="currentColor" stroke-width="1.4" opacity="0.65"/></svg>`;
    }
    if (id === "jal") {
      return `<svg ${attrs}><path d="M23.5 7.5A11 11 0 1 0 28.5 23.5A9 9 0 0 1 23.5 7.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
    }
    if (id === "agni") {
      return `<svg ${attrs}><polygon points="18,5 31,29 5,29" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="18,14 24,26 12,26" fill="currentColor" opacity="0.35"/></svg>`;
    }
    if (id === "vayu") {
      return `<svg ${attrs}><circle cx="18" cy="18" r="12" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="18" r="6" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.75"/></svg>`;
    }
    return `<svg ${attrs}><circle cx="18" cy="18" r="12" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2 4" opacity="0.6"/><circle cx="18" cy="18" r="4.5" fill="currentColor"/></svg>`;
  }

  // 1. Initialize Opening Experience
  if (typeof window.initPanchatatvaIntro === "function") {
    window.initPanchatatvaIntro();
  }

  // 2. Initialize Hero Canvas & Living Elemental Emblem
  window.PanchatatvaCanvas.initHeroCanvas(document.getElementById("hero-canvas"));
  if (typeof window.initLivingPanchatatvaLogo === "function") {
    window.initLivingPanchatatvaLogo(document.getElementById("hero-living-logo"), {
      src: "assets/panchatatva-logo.jpg",
      transparentBg: true
    });
  }

  // 3. Shared Active Element Indicator Helper
  function setActiveElementIndicator(elementId) {
    const el = cfg.elements.find((item) => item.id === elementId) || cfg.elements[0];
    document.documentElement.style.setProperty("--accent", el.palette.primary);
    document.documentElement.style.setProperty("--accent-glow", el.palette.glow);

    const navLabel = document.getElementById("nav-progress-label");
    if (navLabel) navLabel.textContent = `${el.sanskrit} · ${el.english.toUpperCase()}`;

    const heroBadge = document.getElementById("hero-scroll-stage-badge");
    if (heroBadge) heroBadge.textContent = `${el.sanskrit} · ${el.english.toUpperCase()}`;

    document.querySelectorAll(".el-glyph").forEach((glyph) => {
      glyph.classList.toggle("active", glyph.dataset.el === el.id);
    });

    document.querySelectorAll(".journey-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.el === el.id);
    });
  }

  // 4. Render Home Stats & Five Elements Preview Strip
  const statsRow = document.getElementById("home-stats-row");
  if (statsRow) {
    statsRow.innerHTML = cfg.stats
      .map(
        (s) => `
        <div class="stat-card">
          <div class="big-num">${s.value}</div>
          <div style="font-weight:600; margin-top:0.35rem;">${s.label}</div>
          <span class="stat-note">${s.note}</span>
        </div>`
      )
      .join("");
  }

  const previewStrip = document.getElementById("home-elements-strip");
  if (previewStrip) {
    previewStrip.innerHTML = cfg.elements
      .map(
        (el) => `
        <article class="el-preview-card"
          data-jump-el="${el.id}"
          style="--card-accent:${el.palette.primary}; --card-glow:${el.palette.glow};"
          tabindex="0"
          role="button"
          aria-label="Explore ${el.sanskrit} — ${el.english}">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="eyebrow" style="color:${el.palette.primary};">${el.english}</span>
            <span class="el-symbol-lg" style="color:${el.palette.primary};">${getElementSvg(el.id, 30)}</span>
          </div>
          <div>
            <h3 class="display-md" style="margin-bottom:0.35rem;">${el.sanskrit}</h3>
            <p style="color:var(--text-muted); font-size:0.9rem; margin:0;">${el.shortDesc}</p>
          </div>
          <span class="eyebrow" style="color:${el.palette.primary};">Explore Stage →</span>
        </article>`
      )
      .join("");

    previewStrip.querySelectorAll("[data-jump-el]").forEach((card) => {
      const go = () => navigateTo("elements", card.dataset.jumpEl);
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  }

  // 5. Render About Philosophy Band
  const philosophyBand = document.getElementById("about-philosophy-band");
  if (philosophyBand) {
    const words = ["Foundation", "Adaptability", "Execution", "Momentum", "Synthesis"];
    philosophyBand.innerHTML = cfg.elements
      .map(
        (el, i) => `
        <div class="philosophy-word-card" style="--card-glow:${el.palette.glow}">
          <span style="color:${el.palette.primary}; display:inline-flex;">${getElementSvg(el.id, 32)}</span>
          <h3>${words[i]}</h3>
          <span class="eyebrow">${el.sanskrit}</span>
        </div>`
      )
      .join("");
  }

  // 6. Render Interactive Five Elements Journey
  const worldsContainer = document.getElementById("elements-worlds-container");
  const akashState = { litCount: 5 };

  function buildElementInteractiveLab(el) {
    if (el.id === "prithvi") {
      return `
        <div class="interactive-lab">
          <span class="eyebrow eyebrow-accent">INTERACTIVE FRAME · THE FOUNDATION BUILDER</span>
          <h3 style="margin:0.4rem 0;">Problem → Customer → Root Cause → Solution</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0;">Select each stone layer to inspect how teams validate the ground before building</p>
          <div class="foundation-nodes">
            ${el.foundationBuilder
              .map(
                (n, idx) =>
                  `<button type="button" class="foundation-btn ${idx === 0 ? "active" : ""}" data-fb-idx="${idx}">${n.label}</button>`
              )
              .join("")}
          </div>
          <div id="prithvi-fb-output" style="padding:1rem; border-radius:8px; background:rgba(255,255,255,0.03); border:1px solid var(--border-subtle);">
            <strong id="prithvi-fb-title">${el.foundationBuilder[0].title}</strong>
            <p id="prithvi-fb-desc" style="margin:0.4rem 0 0; color:var(--text-muted); font-size:0.9rem;">${el.foundationBuilder[0].desc}</p>
          </div>
          <div style="margin-top:1.1rem; font-size:0.84rem; color:var(--text-muted);">
            <strong>Deliverables:</strong> ${el.deliverables.join(" · ")}
          </div>
        </div>`;
    }

    if (el.id === "jal") {
      return `
        <div class="interactive-lab">
          <span class="eyebrow" style="color:var(--jal);">INTERACTIVE FRAME · THE BLACK SWAN CRISIS</span>
          <h3 style="margin:0.4rem 0;">WHAT IF EVERYTHING CHANGED?</h3>
          <div class="sentence-stack" style="font-size:0.82rem; color:var(--text-muted);">
            <span class="sentence-line">Illustrative interaction only</span>
            <span class="sentence-line">Actual challenge scenarios are announced during the competition</span>
          </div>
          <div class="crisis-buttons">
            ${el.crisisScenarios
              .map(
                (c, idx) => `
                <button type="button" class="crisis-btn ${idx === 0 ? "active" : ""}" data-crisis-idx="${idx}">
                  <div style="font-size:0.7rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--jal);">${c.tag}</div>
                  <strong>${c.title}</strong>
                </button>`
              )
              .join("")}
          </div>
          <div id="jal-crisis-output" style="padding:1rem; border-radius:8px; background:rgba(46,196,182,0.07); border:1px solid rgba(46,196,182,0.28);">
            <div style="font-size:0.88rem;" id="jal-crisis-prompt">${el.crisisScenarios[0].prompt}</div>
            <div style="font-size:0.86rem; color:var(--jal); margin-top:0.55rem;" id="jal-crisis-resp">${el.crisisScenarios[0].response}</div>
          </div>
        </div>`;
    }

    if (el.id === "agni") {
      return `
        <div class="interactive-lab">
          <span class="eyebrow" style="color:var(--agni);">INTERACTIVE FRAME · BUILD THE PROTOTYPE</span>
          <h3 style="margin:0.4rem 0;">Idea → Architecture → Development → Prototype</h3>
          <div class="agni-stages">
            ${el.buildStages
              .map(
                (s, idx) =>
                  `<button type="button" class="agni-step ${idx === 3 ? "active" : ""}" data-agni-idx="${idx}">${s.title}</button>`
              )
              .join("")}
          </div>
          <div style="display:grid; grid-template-columns:1fr 110px; gap:1rem; align-items:center; padding:1rem; border-radius:8px; background:rgba(255,122,47,0.08); border:1px solid rgba(255,122,47,0.3);">
            <div>
              <strong id="agni-stage-title">${el.buildStages[3].title}</strong>
              <p id="agni-stage-desc" style="margin:0.35rem 0 0; font-size:0.88rem; color:var(--text-muted);">${el.buildStages[3].desc}</p>
            </div>
            <svg id="agni-polyhedron" width="96" height="96" viewBox="0 0 100 100" fill="none" aria-hidden="true">
              <polygon points="50,10 88,36 74,84 26,84 12,36" stroke="#FF7A2F" stroke-width="1.8" fill="rgba(255,122,47,0.16)" />
              <polygon points="50,10 74,84 26,84" stroke="rgba(245,239,228,0.65)" stroke-width="1.1" fill="none" />
              <circle cx="50" cy="50" r="8" fill="#FF7A2F" />
            </svg>
          </div>
        </div>`;
    }

    if (el.id === "vayu") {
      return `
        <div class="interactive-lab">
          <span class="eyebrow" style="color:var(--vayu);">INTERACTIVE FRAME · PITCH YOUR IDEA</span>
          <h3 style="margin:0.4rem 0;">Five Pillars of Venture Momentum</h3>
          <div class="vayu-cards">
            ${el.pitchComponents
              .map(
                (p, idx) =>
                  `<button type="button" class="vayu-chip ${idx === 0 ? "active" : ""}" data-vayu-idx="${idx}">${p.label}</button>`
              )
              .join("")}
          </div>
          <div style="padding:1rem; border-radius:8px; background:rgba(165,196,212,0.08); border:1px solid rgba(165,196,212,0.28);">
            <strong id="vayu-pitch-title">${el.pitchComponents[0].label}</strong>
            <p id="vayu-pitch-desc" style="margin:0.4rem 0 0; font-size:0.9rem; color:var(--text-muted);">${el.pitchComponents[0].summary}</p>
          </div>
        </div>`;
    }

    return `
      <div class="interactive-lab">
        <span class="eyebrow" style="color:var(--akash);">INTERACTIVE FRAME · THE FINAL CONSTELLATION</span>
        <h3 style="margin:0.4rem 0;">Activate All Five Elements Into One Venture</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin:0;">Toggle nodes to watch elemental beams converge in the cosmic constellation behind this panel</p>
        <div class="constellation-controls" id="akash-node-controls">
          ${cfg.elements
            .map(
              (item, idx) =>
                `<button type="button" class="constellation-node-btn lit" data-node-index="${idx + 1}">${item.sanskrit}</button>`
            )
            .join("")}
        </div>
        <div id="akash-constellation-status" class="sentence-stack" style="padding:1rem; border-radius:8px; background:rgba(157,123,255,0.12); border:1px solid rgba(157,123,255,0.35); font-size:0.9rem;">
          <span class="sentence-line"><strong>All Five Elements Converged</strong></span>
          <span class="sentence-line">Full Venture Synthesis Active — Ready for the proposed Top 25 Grand Finale</span>
        </div>
      </div>`;
  }

  if (worldsContainer) {
    worldsContainer.innerHTML = cfg.elements
      .map(
        (el) => `
        <article id="world-${el.id}" class="element-world" data-element-world="${el.id}"
          style="--world-surface:${el.palette.surface}; --world-glow:${el.palette.glow}; --world-accent:${el.palette.primary};">
          <canvas class="element-world-canvas" data-canvas-el="${el.id}" aria-hidden="true"></canvas>
          <div class="container element-world-inner">
            <div>
              <span class="eyebrow" style="color:${el.palette.primary}; display:inline-flex; align-items:center; gap:0.5rem;">
                <span style="display:inline-flex;">${getElementSvg(el.id, 15)}</span>
                ${el.sanskrit} · ${el.english}
              </span>
              <h2 class="display-lg" style="margin-top:0.5rem;">${el.tagline}</h2>
              <p class="lead" style="margin-top:0.75rem;">${el.heroQuote}</p>

              <ul class="element-meta-list">
                ${el.focusAreas.map((f) => `<li>${f}</li>`).join("")}
              </ul>

              <div style="margin-top:1.25rem; padding:1rem; border-radius:8px; background:rgba(255,255,255,0.03); border:1px solid var(--border-subtle);">
                <span class="eyebrow">COMPETITION MECHANICS</span>
                <ul style="margin:0.5rem 0 0; padding-left:1.1rem; color:var(--text-muted); font-size:0.9rem;">
                  ${el.competitionDetails.map((d) => `<li>${d}</li>`).join("")}
                </ul>
              </div>

              <p style="margin-top:1.25rem; font-family:var(--font-display); font-size:1.35rem; font-style:italic; color:${el.palette.primary};">
                “${el.closingLine}”
              </p>
            </div>

            ${buildElementInteractiveLab(el)}
          </div>
        </article>`
      )
      .join("");

    // Attach Canvas per Element World
    worldsContainer.querySelectorAll("[data-canvas-el]").forEach((canvas) => {
      const elId = canvas.dataset.canvasEl;
      window.PanchatatvaCanvas.initElementCanvas(
        canvas,
        elId,
        elId === "akash" ? () => akashState : null
      );
    });

    // Wire Prithvi Foundation Builder
    const prithviData = cfg.elements[0].foundationBuilder;
    worldsContainer.querySelectorAll("[data-fb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        worldsContainer.querySelectorAll("[data-fb-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const item = prithviData[Number(btn.dataset.fbIdx)];
        document.getElementById("prithvi-fb-title").textContent = item.title;
        document.getElementById("prithvi-fb-desc").textContent = item.desc;
      });
    });

    // Wire Jal Black Swan Simulator
    const jalData = cfg.elements[1].crisisScenarios;
    worldsContainer.querySelectorAll("[data-crisis-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        worldsContainer.querySelectorAll("[data-crisis-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const item = jalData[Number(btn.dataset.crisisIdx)];
        document.getElementById("jal-crisis-prompt").textContent = item.prompt;
        document.getElementById("jal-crisis-resp").textContent = item.response;
      });
    });

    // Wire Agni Build Prototype Stages
    const agniData = cfg.elements[2].buildStages;
    worldsContainer.querySelectorAll("[data-agni-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.agniIdx);
        worldsContainer.querySelectorAll("[data-agni-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("agni-stage-title").textContent = agniData[idx].title;
        document.getElementById("agni-stage-desc").textContent = agniData[idx].desc;
        const poly = document.getElementById("agni-polyhedron");
        if (poly) {
          poly.style.transform = `rotate(${idx * 36}deg) scale(${0.82 + idx * 0.08})`;
          poly.style.transition = "transform 0.5s ease";
        }
      });
    });

    // Wire Vayu Pitch Components
    const vayuData = cfg.elements[3].pitchComponents;
    worldsContainer.querySelectorAll("[data-vayu-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.vayuIdx);
        worldsContainer.querySelectorAll("[data-vayu-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("vayu-pitch-title").textContent = vayuData[idx].label;
        document.getElementById("vayu-pitch-desc").textContent = vayuData[idx].summary;
      });
    });

    // Wire Akash Constellation
    const akashBtns = worldsContainer.querySelectorAll("[data-node-index]");
    akashBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const count = Number(btn.dataset.nodeIndex);
        akashState.litCount = count;
        akashBtns.forEach((b) => {
          b.classList.toggle("lit", Number(b.dataset.nodeIndex) <= count);
        });
        const status = document.getElementById("akash-constellation-status");
        if (status) {
          status.innerHTML =
            count === 5
              ? `<span class="sentence-line"><strong>All Five Elements Converged</strong></span><span class="sentence-line">Full Venture Synthesis Active — Ready for the proposed Top 25 Grand Finale</span>`
              : `<span class="sentence-line"><strong>${count} of 5 Elements Connected</strong></span><span class="sentence-line">Activate all five stages to complete the venture constellation</span>`;
        }
      });
    });

    // Deterministic scroll-based active element detection
    const syncActiveElementWorld = () => {
      if (!document.getElementById("view-elements")?.classList.contains("active")) return;
      const worlds = Array.from(worldsContainer.querySelectorAll("[data-element-world]"));
      const targetY = window.innerHeight * 0.42;
      let closestId = worlds[0]?.dataset.elementWorld;
      let minDist = Infinity;
      for (const w of worlds) {
        const rect = w.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - targetY);
        if (dist < minDist) {
          minDist = dist;
          closestId = w.dataset.elementWorld;
        }
      }
      if (closestId) setActiveElementIndicator(closestId);
    };
    window.addEventListener("scroll", syncActiveElementWorld, { passive: true });
    syncActiveElementWorld();
  }

  // 7. Render Domains
  const domainsGrid = document.getElementById("domains-grid");
  if (domainsGrid) {
    domainsGrid.innerHTML = cfg.domains
      .map(
        (d) => `
        <article class="domain-card" style="--domain-accent:${d.accent}" tabindex="0">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="eyebrow" style="color:${d.accent};">Open Innovation Domain</span>
            <span class="eyebrow">Click / Hover for inspiration</span>
          </div>
          <h3 class="display-md" style="margin-top:0.65rem;">${d.title}</h3>
          <p style="color:var(--text-muted); margin-top:0.5rem;">${d.short}</p>
          <div class="domain-inspirations">
            <span class="eyebrow">Illustrative Problem Areas (Inspiration Only)</span>
            <ul>
              ${d.inspirations.map((ins) => `<li>${ins}</li>`).join("")}
            </ul>
          </div>
        </article>`
      )
      .join("");

    domainsGrid.querySelectorAll(".domain-card").forEach((card) => {
      card.addEventListener("click", () => card.classList.toggle("expanded"));
    });
  }

  // 8. Render Challenge Timeline, Interactive Tatva Wallet Demo & Judging Scorecard
  const challengeTimeline = document.getElementById("challenge-timeline");
  if (challengeTimeline) {
    challengeTimeline.innerHTML = cfg.timeline
      .slice(0, 7)
      .map(
        (t) => `
        <div class="mission-node">
          <h4 style="margin:0 0 0.35rem; color:var(--accent);">${t.stage}</h4>
          <p style="font-size:0.82rem; color:var(--text-muted); margin:0;">${t.desc}</p>
        </div>`
      )
      .join("");
  }

  const walletDemo = document.getElementById("tatva-wallet-demo");
  if (walletDemo) {
    const selectedIds = new Set();
    const startingCredits = 1000;

    function renderWallet() {
      let spent = 0;
      cfg.tatvaWalletDemoItems.forEach((item) => {
        if (selectedIds.has(item.id)) spent += item.cost;
      });
      const remaining = startingCredits - spent;

      walletDemo.innerHTML = `
        <div>
          <span class="eyebrow eyebrow-accent">WEBSITE DEMONSTRATION · NOT LIVE LEDGER</span>
          <h2 class="display-lg" style="margin-top:0.5rem;">THE TATVA WALLET</h2>
          <div class="big-num" style="color:var(--prithvi); margin-top:1rem;">${remaining.toLocaleString()}</div>
          <div class="eyebrow" style="margin-top:0.25rem;">DEMO CREDITS REMAINING (OF 1,000 STARTING)</div>
          <div class="sentence-stack" style="color:var(--text-muted); margin-top:1rem; font-size:0.92rem;">
            <span class="sentence-line">A virtual event economy where teams make strategic choices using a common 1,000-credit starting allocation</span>
            <span class="sentence-line">Credits cannot be bought with real money or transferred outside approved event mechanisms</span>
            <span class="sentence-line">Actual auction items, prices, and penalties will be announced before the competition</span>
          </div>
        </div>
        <div>
          <span class="eyebrow" style="display:block; margin-bottom:0.85rem;">SIMULATE STRATEGIC ALLOCATIONS</span>
          ${cfg.tatvaWalletDemoItems
            .map((item) => {
              const isSelected = selectedIds.has(item.id);
              const cantAfford = !isSelected && remaining < item.cost;
              return `
                <div class="wallet-ledger-row">
                  <div>
                    <div style="font-size:0.72rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--prithvi);">${item.category} · ${item.cost} Credits</div>
                    <strong>${item.name}</strong>
                    <div style="font-size:0.78rem; color:var(--text-muted);">${item.note}</div>
                  </div>
                  <button type="button" class="wallet-toggle-btn ${isSelected ? "selected" : ""}" data-wallet-item="${item.id}" ${cantAfford ? "disabled" : ""}>
                    ${isSelected ? "Allocated ✓" : cantAfford ? "Insufficient" : "Allocate"}
                  </button>
                </div>`;
            })
            .join("")}
        </div>`;

      walletDemo.querySelectorAll("[data-wallet-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.walletItem;
          if (selectedIds.has(id)) selectedIds.delete(id);
          else selectedIds.add(id);
          renderWallet();
        });
      });
    }
    renderWallet();
  }

  const judgingBody = document.querySelector("#judging-table tbody");
  if (judgingBody) {
    judgingBody.innerHTML = cfg.judgingCriteria
      .map(
        (j) => `
        <tr>
          <td><strong>${j.criterion}</strong></td>
          <td>${j.weight}%</td>
          <td><div class="scorecard-bar"><span style="width:${j.weight * 4}%"></span></div></td>
        </tr>`
      )
      .join("");
  }

  // 9. Render Experience Vertical Timeline & Sponsors Tiers
  const expTimeline = document.getElementById("experience-vertical-timeline");
  if (expTimeline) {
    expTimeline.innerHTML = cfg.timeline
      .map(
        (t) => `
        <div class="v-timeline-item">
          <h3 style="margin:0 0 0.3rem; color:var(--accent);">${t.stage}</h3>
          <p style="color:var(--text-muted); margin:0;">${t.desc}</p>
        </div>`
      )
      .join("");
  }

  const spList = document.getElementById("sponsor-categories-list");
  if (spList) {
    spList.innerHTML = cfg.sponsorCategories
      .map(
        (s) => `
        <div class="sponsor-tier-row">
          <span class="eyebrow eyebrow-accent">TIER</span>
          <h3 class="display-md" style="font-size:1.5rem;">${s.title}</h3>
          <p style="color:var(--text-muted); margin:0;">${s.desc}</p>
        </div>`
      )
      .join("");
  }

  const spEnables = document.getElementById("sponsorship-enables-grid");
  if (spEnables && cfg.sponsorshipEnables) {
    spEnables.innerHTML = cfg.sponsorshipEnables
      .map(
        (item) => `
        <div class="info-card">
          <h4 style="margin:0 0 0.35rem; color:var(--accent);">${item.title}</h4>
          <p style="color:var(--text-muted); font-size:0.88rem; margin:0;">${item.desc}</p>
        </div>`
      )
      .join("");
  }

  // 10. Render Searchable FAQ Accordion (each sentence on its own line)
  const faqAccordion = document.getElementById("faq-accordion");
  const faqSearch = document.getElementById("faq-search-input");

  function renderFaqs(query = "") {
    if (!faqAccordion) return;
    const q = query.trim().toLowerCase();
    const filtered = cfg.faqs.filter((item) => {
      const answerText = Array.isArray(item.a) ? item.a.join(" ") : item.a;
      return item.q.toLowerCase().includes(q) || answerText.toLowerCase().includes(q);
    });
    faqAccordion.innerHTML = filtered.length
      ? filtered
          .map((item, idx) => {
            const lines = Array.isArray(item.a) ? item.a : [item.a];
            return `
            <div class="faq-item ${idx === 0 && !q ? "open" : ""}">
              <button type="button" class="faq-trigger">
                <span>${item.q}</span>
                <span>+</span>
              </button>
              <div class="faq-body">
                <div class="sentence-stack">
                  ${lines.map((line) => `<p class="sentence-line">${line}</p>`).join("")}
                </div>
              </div>
            </div>`;
          })
          .join("")
      : `<p style="color:var(--text-dark-muted);">No matching questions found</p>`;

    faqAccordion.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("open");
      });
    });
  }
  renderFaqs();
  faqSearch?.addEventListener("input", (e) => renderFaqs(e.target.value));

  // Helper for Supabase REST calls using the publishable key (apikey header only)
  async function supabaseRest(path, payload, { returnBody = false } = {}) {
    const sb = cfg.supabase;
    if (!sb?.url || !sb?.publishableKey) {
      throw new Error("Supabase configuration is missing");
    }
    const res = await fetch(`${sb.url}/rest/v1/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: sb.publishableKey,
        Prefer: returnBody ? "return=representation" : "return=minimal"
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      let msg = "Request could not be completed";
      try {
        const errJson = await res.json();
        if (errJson?.code === "23505") {
          msg = "A team with this team name or Team Lead email is already registered";
        } else if (errJson?.message) {
          msg = errJson.message;
        }
      } catch (_) {}
      throw new Error(msg);
    }
    return returnBody ? res.json() : null;
  }

  // 11. Multi-step Team Registration Form (wired to Supabase register_team RPC)
  const regForm = document.getElementById("registration-form");
  if (regForm) {
    const regErrorBox = document.getElementById("reg-error-box");
    const regCodeBadge = document.getElementById("reg-code-badge");
    const regCodeText = document.getElementById("reg-code-text");

    const showStep = (stepNum) => {
      if (regErrorBox) regErrorBox.style.display = "none";
      regForm.querySelectorAll(".reg-step").forEach((panel) => {
        panel.style.display = Number(panel.dataset.step) === stepNum ? "block" : "none";
      });
      document.querySelectorAll("#reg-step-pills .step-pill").forEach((pill) => {
        const s = Number(pill.dataset.step);
        pill.classList.toggle("active", s === stepNum);
        pill.classList.toggle("done", s < stepNum);
      });
    };

    const validateVisibleInputs = (stepPanel) => {
      const inputs = stepPanel.querySelectorAll("input[required], select[required], textarea[required]");
      for (const inp of inputs) {
        if (!inp.reportValidity()) return false;
      }
      return true;
    };

    regForm.querySelectorAll("[data-next-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const currentPanel = btn.closest(".reg-step");
        if (validateVisibleInputs(currentPanel)) {
          showStep(Number(btn.dataset.nextStep));
        }
      });
    });

    regForm.querySelectorAll("[data-prev-step]").forEach((btn) => {
      btn.addEventListener("click", () => showStep(Number(btn.dataset.prevStep)));
    });

    regForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (regErrorBox) regErrorBox.style.display = "none";
      const submitBtn = regForm.querySelector('button[type="submit"]');
      const originalLabel = submitBtn?.textContent || "Submit Team Registration ↗";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }

      try {
        const parseMember = (nameId, comboId) => {
          const fullName = document.getElementById(nameId)?.value.trim() || "";
          const rawCombo = document.getElementById(comboId)?.value.trim() || "";
          const [emailPart, deptPart] = rawCombo.split(/[·,|]/).map((s) => s.trim());
          return {
            full_name: fullName,
            email: emailPart || rawCombo,
            department: deptPart || document.getElementById("reg-dept")?.value.trim() || ""
          };
        };

        const members = [
          parseMember("m2-name", "m2-email"),
          parseMember("m3-name", "m3-email"),
          parseMember("m4-name", "m4-email")
        ].filter((m) => m.full_name);

        const result = await supabaseRest(
          "rpc/register_team",
          {
            p_team_name: document.getElementById("reg-team")?.value.trim(),
            p_lead_name: document.getElementById("reg-lead")?.value.trim(),
            p_lead_email: document.getElementById("reg-email")?.value.trim(),
            p_lead_phone: document.getElementById("reg-phone")?.value.trim(),
            p_institution: document.getElementById("reg-inst")?.value.trim(),
            p_department: document.getElementById("reg-dept")?.value.trim(),
            p_preferred_domain: document.getElementById("reg-domain")?.value.trim(),
            p_problem_area: document.getElementById("reg-problem")?.value.trim(),
            p_accepted_rules: true,
            p_members: members
          },
          { returnBody: true }
        );

        if (regCodeBadge && regCodeText && result?.registration_code) {
          regCodeText.textContent = `Registration ID: ${result.registration_code}`;
          regCodeBadge.style.display = "inline-flex";
        } else if (regCodeBadge) {
          regCodeBadge.style.display = "none";
        }
        showStep(4);
      } catch (err) {
        if (regErrorBox) {
          regErrorBox.textContent = err instanceof Error ? err.message : "Unable to submit registration";
          regErrorBox.style.display = "block";
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });

    document.getElementById("reg-reset-btn")?.addEventListener("click", () => {
      regForm.reset();
      if (regCodeBadge) regCodeBadge.style.display = "none";
      showStep(1);
    });
  }

  // Sponsor & Contact Submissions (wired to Supabase REST API)
  document.getElementById("sponsor-enquiry-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const box = document.getElementById("sponsor-feedback");
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    try {
      await supabaseRest("sponsor_enquiries", {
        organisation_name: document.getElementById("sp-org")?.value.trim(),
        contact_person: document.getElementById("sp-person")?.value.trim(),
        work_email: document.getElementById("sp-email")?.value.trim(),
        phone: document.getElementById("sp-phone")?.value.trim(),
        partnership_category: document.getElementById("sp-tier")?.value.trim(),
        support_type: document.getElementById("sp-support")?.value.trim() || null,
        message: document.getElementById("sp-msg")?.value.trim() || null,
        status: "new"
      });
      if (box) {
        box.style.display = "block";
        box.innerHTML = `<div class="sentence-stack"><p class="sentence-line">Your partnership enquiry has been recorded</p><p class="sentence-line">Our organising team will respond through official EDC HITAM channels</p></div>`;
      }
      form.reset();
    } catch (err) {
      if (box) {
        box.style.display = "block";
        box.textContent = err instanceof Error ? err.message : "Unable to submit partnership enquiry";
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  document.getElementById("contact-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const box = document.getElementById("contact-feedback");
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    try {
      await supabaseRest("contact_messages", {
        sender_name: document.getElementById("ct-name")?.value.trim(),
        sender_email: document.getElementById("ct-email")?.value.trim(),
        subject: document.getElementById("ct-subj")?.value.trim(),
        message: document.getElementById("ct-msg")?.value.trim(),
        status: "unread"
      });
      if (box) {
        box.style.display = "block";
        box.innerHTML = `<div class="sentence-stack"><p class="sentence-line">Your message has been received</p><p class="sentence-line">Our organising team will connect with you shortly</p></div>`;
      }
      form.reset();
    } catch (err) {
      if (box) {
        box.style.display = "block";
        box.textContent = err instanceof Error ? err.message : "Unable to send message";
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  // 12. Full-Screen Menu & Hash Routing
  const fsMenu = document.getElementById("fullscreen-menu");
  const openMenuBtn = document.getElementById("menu-open-btn");

  function setMenuOpen(open) {
    fsMenu?.classList.toggle("open", open);
    fsMenu?.setAttribute("aria-hidden", String(!open));
    openMenuBtn?.setAttribute("aria-expanded", String(open));
  }

  openMenuBtn?.addEventListener("click", () => {
    const isOpen = fsMenu?.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  fsMenu?.addEventListener("click", (e) => {
    if (e.target === fsMenu) setMenuOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && fsMenu?.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  const mobileDock = document.querySelector(".mobile-register-dock");
  const updateScrollEffects = () => {
    const y = window.scrollY;
    if (document.getElementById("view-home")?.classList.contains("active")) {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(0.99, Math.max(0, y / docH));
      const elIdx = Math.min(4, Math.floor(ratio * 5));
      if (cfg.elements[elIdx]) {
        setActiveElementIndicator(cfg.elements[elIdx].id);
      }
    }
    if (mobileDock) {
      const onRegister = document.getElementById("view-register")?.classList.contains("active");
      const nearFooter = y + window.innerHeight >= document.documentElement.scrollHeight - 150;
      mobileDock.classList.toggle("visible", y > 120 && !onRegister && !nearFooter);
    }
  };
  window.addEventListener("scroll", updateScrollEffects, { passive: true });

  let isRoutingSync = false;

  function navigateTo(viewName, subTarget = null) {
    const valid = Array.from(document.querySelectorAll(".page-view")).map((v) => v.dataset.view);
    const targetView = valid.includes(viewName) ? viewName : "home";

    document.querySelectorAll(".page-view").forEach((section) => {
      section.classList.toggle("active", section.dataset.view === targetView);
    });

    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.classList.toggle("active", a.dataset.route === targetView);
    });

    setMenuOpen(false);
    const desiredHash = "#" + (subTarget ? `${targetView}/${subTarget}` : targetView);
    if (window.location.hash !== desiredHash) {
      isRoutingSync = true;
      window.location.hash = desiredHash;
      setTimeout(() => {
        isRoutingSync = false;
      }, 0);
    }

    if (targetView === "elements" && subTarget) {
      setActiveElementIndicator(subTarget);
      setTimeout(() => {
        document.getElementById(`world-${subTarget}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => window.scrollTo(0, 0));
    }
    updateScrollEffects();
  }

  document.querySelectorAll("[data-route]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(link.dataset.route);
    });
  });

  document.querySelectorAll("[data-el-jump]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("elements", link.dataset.elJump);
    });
  });

  function syncFromHash() {
    if (isRoutingSync) return;
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw || raw === "intro") {
      navigateTo("home");
      return;
    }
    const [view, sub] = raw.split("/");
    navigateTo(view, sub || null);
  }

  window.addEventListener("hashchange", syncFromHash);
  if (window.location.hash) {
    syncFromHash();
  }

  // 13. Initial Scroll State & GSAP Entrance
  updateScrollEffects();

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.from(".hero-copy > *", {
      y: 22,
      opacity: 0,
      duration: 0.9,
      stagger: 0.09,
      ease: "power3.out"
    });
  }
});
