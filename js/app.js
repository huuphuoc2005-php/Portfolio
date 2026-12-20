/**
 * ============================================================================
 * PHP // POV — Interactive Client Application (Reader-Only Public Edition)
 * Pure vanilla JS · Works via file:// or HTTP · Reads directly from js/content.js
 * ============================================================================
 */
(function () {
  "use strict";

  const DATA = window.POV_DATA;
  if (!DATA) {
    console.error("POV_DATA not found. Make sure js/content.js loads before js/app.js.");
    return;
  }

  const STORAGE_LANG_KEY = "pov_lang_v1";
  const STORAGE_DELETED_KEY = "pov_deleted_ids_v1";

  const SECTION_TYPES = {
    perspective: ["essay", "note", "curated", "moment"],
    project: ["professional", "personal", "experiment"]
  };

  const SECTION_I18N = {
    perspective: "secPerspective",
    project: "secProject"
  };

  const TYPE_I18N = {
    all: "typeAll",
    essay: "typeEssay",
    note: "typeNote",
    curated: "typeCurated",
    moment: "typeMoment",
    professional: "typeProfessional",
    personal: "typePersonal",
    experiment: "typeExperiment"
  };

  const TYPE_ICONS = {
    all: "✦",
    essay: "¶",
    note: "✎",
    curated: "◈",
    moment: "❝",
    professional: "◆",
    personal: "⚙",
    experiment: "⚗"
  };

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (_err) {
      return false;
    }
  }

  function inferSectionFromType(type) {
    if (SECTION_TYPES.project.includes(type) || type === "project") return "project";
    return "perspective";
  }

  function normalizeEntry(entry) {
    if (!entry || typeof entry !== "object") return null;
    const copy = Object.assign({}, entry);
    if (!copy.section) {
      copy.section = inferSectionFromType(copy.type);
    }
    if (copy.section === "project" && copy.type === "project") {
      copy.type = "personal";
    }
    return copy;
  }

  function loadDeletedIds() {
    const raw = readStorage(STORAGE_DELETED_KEY);
    if (!raw) return new Set();
    try {
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch (_err) {
      return new Set();
    }
  }

  function saveDeletedIds(set) {
    writeStorage(STORAGE_DELETED_KEY, JSON.stringify([...set]));
  }

  function getActiveEntries(deletedIds) {
    return (DATA.INITIAL_ENTRIES || [])
      .map(normalizeEntry)
      .filter((item) => item && !deletedIds.has(item.id));
  }

  const savedLang = readStorage(STORAGE_LANG_KEY);
  const deletedIds = loadDeletedIds();
  const state = {
    lang: savedLang === "en" || savedLang === "vi" ? savedLang : "vi",
    mascotIndex: 0,
    perspectives: { type: "all", query: "", sort: "newest" },
    projects: { type: "all", query: "" },
    deletedIds,
    entries: getActiveEntries(deletedIds),
    galleryPhotos: [],
    lightboxIndex: 0,
    activeReaderId: null
  };

  const els = {
    brandMark: document.getElementById("brand-mark"),
    brandIssue: document.getElementById("brand-issue"),
    langToggle: document.getElementById("lang-toggle"),
    langLabelVi: document.getElementById("lang-label-vi"),
    langLabelEn: document.getElementById("lang-label-en"),
    footerLangBtn: document.getElementById("footer-lang-btn"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileNav: document.getElementById("mobile-nav"),

    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    mascotHint: document.getElementById("mascot-hint"),
    mascotSpeech: document.getElementById("mascot-speech"),
    mascotStage: document.getElementById("mascot-stage"),

    // Section 1: Perspectives
    perspectivesFilters: document.getElementById("perspectives-filters"),
    perspectivesSearch: document.getElementById("perspectives-search"),
    perspectivesSort: document.getElementById("perspectives-sort"),
    perspectivesGrid: document.getElementById("perspectives-grid"),
    perspectivesEmpty: document.getElementById("perspectives-empty"),
    resetPerspectivesBtn: document.getElementById("reset-perspectives-btn"),

    // Section 2: Projects
    projectsFilters: document.getElementById("projects-filters"),
    projectsSearch: document.getElementById("projects-search"),
    projectsGrid: document.getElementById("projects-grid"),
    projectsEmpty: document.getElementById("projects-empty"),
    resetProjectsBtn: document.getElementById("reset-projects-btn"),

    // Section 3: Fitness Showcase (inside About)
    filmRollTrack: document.getElementById("film-roll-track"),
    fitnessEyebrow: document.getElementById("fitness-eyebrow"),
    fitnessHeadline: document.getElementById("fitness-headline"),
    fitnessLead: document.getElementById("fitness-lead"),
    fitnessTease: document.getElementById("fitness-tease"),
    fitnessAppCta: document.getElementById("fitness-app-cta"),
    fitnessAppStatus: document.getElementById("fitness-app-status"),

    // Lightbox Modal
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
    lightboxClose: document.getElementById("lightbox-close"),

    // About & Footer
    authorName: document.getElementById("author-name"),
    authorRole: document.getElementById("author-role"),
    authorBio: document.getElementById("author-bio"),
    authorTags: document.getElementById("author-tags"),
    socialLinks: document.getElementById("social-links"),
    footerYear: document.getElementById("footer-year"),
    footerAuthor: document.getElementById("footer-author"),

    // Reader Modal
    readerModal: document.getElementById("reader-modal"),
    readerProgress: document.getElementById("reader-progress"),
    readerBodyScroll: document.getElementById("reader-body-scroll"),
    readerSectionBadge: document.getElementById("reader-section-badge"),
    readerTypeBadge: document.getElementById("reader-type-badge"),
    readerDate: document.getElementById("reader-date"),
    readerReadtime: document.getElementById("reader-readtime"),
    readerLangBtn: document.getElementById("reader-lang-btn"),
    readerCopyBtn: document.getElementById("reader-copy-btn"),
    readerDeleteBtn: document.getElementById("reader-delete-btn"),
    readerClose: document.getElementById("reader-close"),
    readerCover: document.getElementById("reader-cover"),
    readerSubtitle: document.getElementById("reader-subtitle"),
    readerTitle: document.getElementById("reader-title"),
    readerExcerpt: document.getElementById("reader-excerpt"),
    readerTags: document.getElementById("reader-tags"),
    readerContent: document.getElementById("reader-content"),
    readerExternalWrap: document.getElementById("reader-external-wrap"),
    readerExternalLink: document.getElementById("reader-external-link"),

    toastContainer: document.getElementById("toast-container")
  };

  // ========================================================================
  // Translation & Formatting Helpers
  // ========================================================================

  function t(key) {
    const dict = DATA.UI_STRINGS[state.lang] || DATA.UI_STRINGS.vi;
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    return DATA.UI_STRINGS.vi[key] || key;
  }

  function pickLang(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[state.lang] || value.vi || value.en || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const [y, m, d] = parts;
    return state.lang === "vi" ? `${d}/${m}/${y}` : `${y}-${m}-${d}`;
  }

  function estimateReadMinutes(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 180));
  }

  function showToast(message, action) {
    const toast = document.createElement("div");
    toast.className = "toast";

    const textSpan = document.createElement("span");
    textSpan.textContent = message;
    toast.appendChild(textSpan);

    if (action && action.label && typeof action.onClick === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast-undo-btn";
      btn.textContent = action.label;
      btn.addEventListener("click", () => {
        action.onClick();
        toast.remove();
      });
      toast.appendChild(btn);
    }

    els.toastContainer.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, action ? 6000 : 3200);
  }

  // ========================================================================
  // Deterministic Geometric SVG Cover Art & Rich Text
  // ========================================================================

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function buildCoverArt(seedStr, theme) {
    const h = hashSeed(seedStr || "pov");
    const palettes = {
      paper: ["#F6F2E9", "#FF4522", "#D9F94D", "#2248FF"],
      vermilion: ["#FF4522", "#FFFDF8", "#141414", "#D9F94D"],
      volt: ["#D9F94D", "#141414", "#2248FF", "#FF4522"],
      cobalt: ["#2248FF", "#D9F94D", "#FFFDF8", "#FF4522"],
      ink: ["#16151A", "#D9F94D", "#FF4522", "#2248FF"]
    };
    const [bg, c1, c2, c3] = palettes[theme] || palettes.paper;
    const cx1 = 90 + (h % 260);
    const cy1 = 45 + ((h >> 3) % 120);
    const r1 = 42 + ((h >> 5) % 45);
    const rx2 = 340 + ((h >> 7) % 240);
    const ry2 = 25 + ((h >> 9) % 85);

    return `
      <svg viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="260" fill="${bg}" />
        <g stroke="#141414" stroke-width="3">
          <path d="M0 190 Q 220 ${60 + (h % 90)} 460 170 T 800 110 L 800 260 L 0 260 Z" fill="${c3}" opacity="0.88" />
          <circle cx="${cx1}" cy="${cy1}" r="${r1}" fill="${c1}" />
          <rect x="${rx2}" y="${ry2}" width="150" height="150" rx="14" transform="rotate(${(h % 28) - 14} ${rx2 + 75} ${ry2 + 75})" fill="${c2}" />
          <circle cx="${640 + (h % 70)}" cy="${75 + ((h >> 4) % 90)}" r="34" fill="${c1}" />
        </g>
        <g stroke="#141414" stroke-width="1.5" opacity="0.28">
          <line x1="0" y1="65" x2="800" y2="65" />
          <line x1="0" y1="130" x2="800" y2="130" />
          <line x1="0" y1="195" x2="800" y2="195" />
        </g>
      </svg>
    `;
  }

  function renderSafeCoverInto(container, entry) {
    container.innerHTML = "";
    const url = (entry.imageUrl || "").trim();
    if (url && /^https?:\/\//i.test(url)) {
      const img = document.createElement("img");
      img.src = url;
      img.alt = pickLang(entry.title);
      img.loading = "lazy";
      img.addEventListener("error", () => {
        container.innerHTML = buildCoverArt(entry.id, entry.theme);
      });
      container.appendChild(img);
    } else {
      container.innerHTML = buildCoverArt(entry.id, entry.theme);
    }
  }

  function renderRichText(container, rawText) {
    container.innerHTML = "";
    const text = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!text) return;

    const blocks = text.split(/\n\s*\n/);
    blocks.forEach((block) => {
      const lines = block.split("\n").map((l) => l.trimEnd());
      const firstTrimmed = lines[0].trim();

      if (lines.every((l) => l.trim().startsWith("- "))) {
        const ul = document.createElement("ul");
        lines.forEach((line) => {
          const li = document.createElement("li");
          li.textContent = line.trim().slice(2);
          ul.appendChild(li);
        });
        container.appendChild(ul);
        return;
      }

      if (firstTrimmed.startsWith("## ")) {
        const h3 = document.createElement("h3");
        h3.textContent = firstTrimmed.slice(3);
        container.appendChild(h3);
        if (lines.length > 1) {
          const p = document.createElement("p");
          p.textContent = lines.slice(1).join(" ");
          container.appendChild(p);
        }
        return;
      }

      if (firstTrimmed.startsWith("> ")) {
        const bq = document.createElement("blockquote");
        bq.textContent = lines.map((l) => l.trim().replace(/^>\s?/, "")).join(" ");
        container.appendChild(bq);
        return;
      }

      const p = document.createElement("p");
      p.textContent = lines.join(" ");
      container.appendChild(p);
    });
  }

  // ========================================================================
  // Static Config, Mascot & Seamless Marquee
  // ========================================================================

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) {
        node.textContent = t(key);
      }
    });

    els.perspectivesSearch.placeholder = t("searchPlaceholder");
    els.projectsSearch.placeholder = t("searchPlaceholder");

    if (state.lang === "vi") {
      els.langLabelVi.classList.add("lang-pill-active");
      els.langLabelEn.classList.remove("lang-pill-active");
    } else {
      els.langLabelEn.classList.add("lang-pill-active");
      els.langLabelVi.classList.remove("lang-pill-active");
    }
  }

  function renderMascot() {
    const mascot = DATA.SITE_CONFIG.mascot;
    if (!mascot) return;
    els.mascotHint.textContent = pickLang(mascot.hint);
    const list = mascot.greetings || [];
    if (list.length > 0) {
      const item = list[state.mascotIndex % list.length];
      els.mascotSpeech.textContent = pickLang(item);
    }
  }

  function triggerMascotGreeting() {
    const list = (DATA.SITE_CONFIG.mascot && DATA.SITE_CONFIG.mascot.greetings) || [];
    if (list.length > 0) {
      state.mascotIndex = (state.mascotIndex + 1) % list.length;
    }
    renderMascot();
    els.mascotStage.classList.remove("is-happy");
    void els.mascotStage.offsetWidth;
    els.mascotStage.classList.add("is-happy");
  }

  function renderSiteConfig() {
    const cfg = DATA.SITE_CONFIG;
    if (els.brandMark) els.brandMark.textContent = cfg.brandMark;
    if (els.brandIssue) els.brandIssue.textContent = pickLang(cfg.issue);
    if (els.heroEyebrow) els.heroEyebrow.textContent = pickLang(cfg.hero.eyebrow);

    const parts = cfg.hero.titleParts[state.lang] || cfg.hero.titleParts.vi;
    if (els.heroTitle) {
      els.heroTitle.innerHTML = `${escapeHtml(parts.before)}<span class="serif-accent">${escapeHtml(parts.accent)}</span>${escapeHtml(parts.after)}`;
    }
    if (els.heroSubtitle) els.heroSubtitle.textContent = pickLang(cfg.hero.subtitle);

    renderMascot();

    // Author profile
    if (els.authorName) els.authorName.textContent = cfg.author.name;
    if (els.authorRole) els.authorRole.textContent = pickLang(cfg.author.role);
    if (els.authorBio) els.authorBio.textContent = pickLang(cfg.author.bio);
    if (els.footerAuthor) els.footerAuthor.textContent = cfg.author.name;
    if (els.footerYear) els.footerYear.textContent = String(new Date().getFullYear());

    els.authorTags.innerHTML = "";
    const focusTags = cfg.author.focusTags[state.lang] || cfg.author.focusTags.vi;
    focusTags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "profile-tag";
      span.textContent = `#${tag}`;
      els.authorTags.appendChild(span);
    });

    els.socialLinks.innerHTML = "";
    cfg.author.socialLinks.forEach((link) => {
      const a = document.createElement("a");
      a.className = "btn btn-outline btn-xs";
      a.href = link.url;
      a.textContent = `${link.label} ↗`;
      if (/^https?:/i.test(link.url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      els.socialLinks.appendChild(a);
    });
  }

  // ========================================================================
  // Shared Card & Filter Pill Builders
  // ========================================================================

  function renderFilterPillGroup(container, sectionEntries, types, activeType, onSelect) {
    const counts = { all: sectionEntries.length };
    types.forEach((type) => {
      counts[type] = sectionEntries.filter((e) => e.type === type).length;
    });

    container.innerHTML = "";
    ["all"].concat(types).forEach((type) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${activeType === type ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activeType === type));

      const icon = document.createElement("span");
      icon.textContent = TYPE_ICONS[type] || "•";
      const label = document.createElement("span");
      label.textContent = t(TYPE_I18N[type] || "typeNote");
      const count = document.createElement("span");
      count.className = "filter-count";
      count.textContent = `(${counts[type] || 0})`;

      btn.appendChild(icon);
      btn.appendChild(label);
      btn.appendChild(count);
      btn.addEventListener("click", () => onSelect(type));

      container.appendChild(btn);
    });
  }

  function buildEntryCard(entry, spanClass) {
    const card = document.createElement("article");
    const theme = entry.theme || "paper";
    card.className = `entry-card ${spanClass} theme-${theme} type-${entry.type}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", pickLang(entry.title));

    if (entry.featured || (entry.imageUrl && entry.imageUrl.trim())) {
      const cover = document.createElement("div");
      cover.className = "card-cover";
      renderSafeCoverInto(cover, entry);
      if (entry.featured) {
        const ribbon = document.createElement("span");
        ribbon.className = "card-featured-ribbon";
        ribbon.textContent = `★ ${t("featuredBadge")}`;
        cover.appendChild(ribbon);
      }
      card.appendChild(cover);
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const topMeta = document.createElement("div");
    topMeta.className = "card-top-meta";

    const badge = document.createElement("span");
    badge.className = "type-badge";
    badge.textContent = `${TYPE_ICONS[entry.type] || "•"} ${t(TYPE_I18N[entry.type] || "typeNote")}`;

    const dateEl = document.createElement("span");
    dateEl.className = "card-date";
    dateEl.textContent = formatDate(entry.date);

    topMeta.appendChild(badge);
    topMeta.appendChild(dateEl);
    body.appendChild(topMeta);

    if (entry.meta) {
      const metaText = pickLang(entry.meta);
      if (metaText) {
        const metaEl = document.createElement("p");
        metaEl.className = "card-subtitle-meta";
        metaEl.textContent = metaText;
        body.appendChild(metaEl);
      }
    }

    const titleEl = document.createElement("h3");
    titleEl.className = "card-title";
    titleEl.textContent = pickLang(entry.title);
    body.appendChild(titleEl);

    const excerptEl = document.createElement("p");
    excerptEl.className = "card-excerpt";
    excerptEl.textContent = pickLang(entry.excerpt);
    body.appendChild(excerptEl);

    card.appendChild(body);

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const tagsWrap = document.createElement("div");
    tagsWrap.className = "card-tags";
    (entry.tags || []).slice(0, 3).forEach((tag) => {
      const tagEl = document.createElement("span");
      tagEl.className = "tag-chip";
      tagEl.textContent = `#${tag}`;
      tagsWrap.appendChild(tagEl);
    });

    const readCta = document.createElement("span");
    readCta.className = "card-read-cta";
    readCta.textContent = t("readMore");

    footer.appendChild(tagsWrap);
    if (entry.section === "project" && entry.externalUrl && entry.externalUrl.trim()) {
      const extBtn = document.createElement("a");
      extBtn.className = "btn btn-volt btn-xs";
      extBtn.href = entry.externalUrl.trim();
      extBtn.textContent = t("btnOpenProject");
      if (/^https?:/i.test(extBtn.href)) {
        extBtn.target = "_blank";
        extBtn.rel = "noopener noreferrer";
      }
      extBtn.addEventListener("click", (ev) => ev.stopPropagation());
      footer.appendChild(extBtn);
    }
    footer.appendChild(readCta);
    card.appendChild(footer);

    const openHandler = () => openReader(entry.id);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        openHandler();
      }
    });

    return card;
  }

  function matchesSearch(entry, query) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      pickLang(entry.title),
      pickLang(entry.excerpt),
      pickLang(entry.body),
      pickLang(entry.meta),
      (entry.tags || []).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function sortList(list, sortBy) {
    return list.slice().sort((a, b) => {
      if (sortBy === "featured") {
        if (Boolean(a.featured) !== Boolean(b.featured)) {
          return a.featured ? -1 : 1;
        }
        return (b.date || "").localeCompare(a.date || "");
      }
      if (sortBy === "oldest") {
        return (a.date || "").localeCompare(b.date || "");
      }
      return (b.date || "").localeCompare(a.date || "");
    });
  }

  // ========================================================================
  // Section 1: Perspectives
  // ========================================================================

  function renderPerspectives() {
    const all = state.entries.filter((e) => e.section === "perspective");
    renderFilterPillGroup(
      els.perspectivesFilters,
      all,
      SECTION_TYPES.perspective,
      state.perspectives.type,
      (type) => {
        state.perspectives.type = type;
        renderPerspectives();
      }
    );

    const filtered = sortList(
      all.filter((e) => {
        if (state.perspectives.type !== "all" && e.type !== state.perspectives.type) return false;
        return matchesSearch(e, state.perspectives.query);
      }),
      state.perspectives.sort
    );

    els.perspectivesGrid.innerHTML = "";
    if (filtered.length === 0) {
      els.perspectivesEmpty.hidden = false;
      return;
    }
    els.perspectivesEmpty.hidden = true;

    filtered.forEach((entry, index) => {
      let span = "span-4";
      if (entry.featured) span = "span-8";
      else if (entry.type === "essay" || index % 5 === 0) span = "span-6";
      els.perspectivesGrid.appendChild(buildEntryCard(entry, span));
    });
  }

  // ========================================================================
  // Section 2: Personal & Professional Projects
  // ========================================================================

  function renderProjects() {
    const all = state.entries.filter((e) => e.section === "project");
    renderFilterPillGroup(
      els.projectsFilters,
      all,
      SECTION_TYPES.project,
      state.projects.type,
      (type) => {
        state.projects.type = type;
        renderProjects();
      }
    );

    const filtered = sortList(
      all.filter((e) => {
        if (state.projects.type !== "all" && e.type !== state.projects.type) return false;
        return matchesSearch(e, state.projects.query);
      }),
      "featured"
    );

    els.projectsGrid.innerHTML = "";
    if (filtered.length === 0) {
      els.projectsEmpty.hidden = false;
      return;
    }
    els.projectsEmpty.hidden = true;

    filtered.forEach((entry) => {
      const span = entry.featured ? "span-12" : "span-6";
      els.projectsGrid.appendChild(buildEntryCard(entry, span));
    });
  }

  // ========================================================================
  // Section 3: Fitness Photo + Workout at Home App Teaser Showcase
  // ========================================================================

  function renderFitnessShowcase() {
    const f = DATA.SITE_CONFIG.fitnessShowcase;
    if (!f) return;

    const fromGallery = Array.isArray(window.POV_GALLERY)
      ? window.POV_GALLERY.filter((item) => item && item.src)
      : [];
    const fromConfig = Array.isArray(f.photos)
      ? f.photos.filter((item) => item && item.src && item.src.trim())
      : [];
    const photos = fromGallery.length > 0 ? fromGallery : fromConfig;
    state.galleryPhotos = photos;

    els.filmRollTrack.innerHTML = "";
    if (photos.length > 0) {
      // Repeat small photo sets inside each group so a group is always taller than the viewport
      const repeatCount = Math.max(1, Math.ceil(16 / photos.length));
      const groupItems = [];
      for (let r = 0; r < repeatCount; r += 1) {
        photos.forEach((p, idx) => groupItems.push({ photo: p, realIndex: idx }));
      }

      // Scale film scroll duration smoothly with number of 4-col rows
      const rowsPerGroup = Math.ceil(groupItems.length / 4);
      const durationSec = Math.max(18, Math.min(90, rowsPerGroup * 5.5));
      els.filmRollTrack.style.setProperty("--film-duration", `${durationSec}s`);

      for (let g = 0; g < 2; g += 1) {
        const group = document.createElement("div");
        group.className = "film-roll-group";
        groupItems.forEach(({ photo, realIndex }) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "film-frame";
          btn.setAttribute("aria-label", pickLang(photo.alt) || `Photo ${realIndex + 1}`);

          const img = document.createElement("img");
          img.src = photo.src;
          img.alt = pickLang(photo.alt) || `Photo ${realIndex + 1}`;
          img.decoding = "async";
          btn.appendChild(img);

          btn.addEventListener("click", () => openLightbox(realIndex));
          group.appendChild(btn);
        });
        els.filmRollTrack.appendChild(group);
      }
    }

    els.fitnessEyebrow.textContent = pickLang(f.eyebrow);

    const hp = (f.headlineParts && (f.headlineParts[state.lang] || f.headlineParts.vi)) || {
      before: "",
      accent: "",
      after: ""
    };
    els.fitnessHeadline.innerHTML = `${escapeHtml(hp.before)}<span class="serif-accent">${escapeHtml(hp.accent)}</span>${escapeHtml(hp.after)}`;
    els.fitnessLead.textContent = pickLang(f.lead);
    els.fitnessTease.textContent = pickLang(f.teaseQuote);

    els.fitnessAppCta.textContent = pickLang(f.ctaLabel);
    const appUrl = (f.appUrl || "#projects").trim();
    els.fitnessAppCta.href = appUrl;
    if (/^https?:/i.test(appUrl)) {
      els.fitnessAppCta.target = "_blank";
      els.fitnessAppCta.rel = "noopener noreferrer";
    } else {
      els.fitnessAppCta.removeAttribute("target");
      els.fitnessAppCta.removeAttribute("rel");
    }

    els.fitnessAppStatus.textContent = pickLang(f.statusBadge);
  }

  function renderAll() {
    applyStaticTranslations();
    renderSiteConfig();
    renderPerspectives();
    renderProjects();
    renderFitnessShowcase();
    if (state.activeReaderId) {
      populateReader(state.activeReaderId);
    }
  }

  // ========================================================================
  // Reader Modal
  // ========================================================================

  function populateReader(entryId) {
    const entry = state.entries.find((e) => e.id === entryId);
    if (!entry) return false;

    const fullBody = pickLang(entry.body);
    const mins = estimateReadMinutes(fullBody);

    els.readerSectionBadge.textContent = t(SECTION_I18N[entry.section] || "secPerspective");
    els.readerTypeBadge.textContent = `${TYPE_ICONS[entry.type] || "•"} ${t(TYPE_I18N[entry.type] || "typeNote")}`;
    els.readerDate.textContent = formatDate(entry.date);
    els.readerReadtime.textContent = `· ${mins} ${t("minRead")}`;
    els.readerLangBtn.textContent = state.lang === "vi" ? "EN" : "VI";

    if (entry.featured || (entry.imageUrl && entry.imageUrl.trim())) {
      renderSafeCoverInto(els.readerCover, entry);
    } else {
      els.readerCover.innerHTML = "";
    }

    if (entry.meta) {
      const metaText = pickLang(entry.meta);
      if (metaText) {
        els.readerSubtitle.hidden = false;
        els.readerSubtitle.textContent = metaText;
      } else {
        els.readerSubtitle.hidden = true;
      }
    } else {
      els.readerSubtitle.hidden = true;
    }

    els.readerTitle.textContent = pickLang(entry.title);
    els.readerExcerpt.textContent = pickLang(entry.excerpt);

    els.readerTags.innerHTML = "";
    (entry.tags || []).forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = "tag-chip";
      chip.textContent = `#${tag}`;
      els.readerTags.appendChild(chip);
    });

    renderRichText(els.readerContent, fullBody || pickLang(entry.excerpt));

    if (entry.externalUrl && entry.externalUrl.trim()) {
      els.readerExternalWrap.hidden = false;
      els.readerExternalLink.href = entry.externalUrl.trim();
    } else {
      els.readerExternalWrap.hidden = true;
    }

    return true;
  }

  function openReader(entryId) {
    if (!populateReader(entryId)) return;
    state.activeReaderId = entryId;
    els.readerModal.hidden = false;
    els.readerBodyScroll.scrollTop = 0;
    els.readerProgress.style.width = "0%";
    document.body.style.overflow = "hidden";
    window.history.replaceState(null, "", `#entry-${encodeURIComponent(entryId)}`);
    els.readerClose.focus();
  }

  function closeReader() {
    state.activeReaderId = null;
    els.readerModal.hidden = true;
    document.body.style.overflow = "";
    if (window.location.hash.startsWith("#entry-")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  // ========================================================================
  // Event Binding & Initialization
  // ========================================================================

  function toggleLanguage() {
    state.lang = state.lang === "vi" ? "en" : "vi";
    writeStorage(STORAGE_LANG_KEY, state.lang);
    renderAll();
  }

  function bindEvents() {
    els.langToggle.addEventListener("click", toggleLanguage);
    els.footerLangBtn.addEventListener("click", toggleLanguage);
    els.readerLangBtn.addEventListener("click", toggleLanguage);

    els.mascotStage.addEventListener("click", triggerMascotGreeting);
    els.mascotSpeech.addEventListener("click", triggerMascotGreeting);

    els.mobileMenuBtn.addEventListener("click", () => {
      const nextHidden = !els.mobileNav.hidden;
      els.mobileNav.hidden = nextHidden;
      els.mobileMenuBtn.setAttribute("aria-expanded", String(!nextHidden));
    });

    els.mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Section 1: Perspectives
    els.perspectivesSearch.addEventListener("input", (ev) => {
      state.perspectives.query = ev.target.value;
      renderPerspectives();
    });
    els.perspectivesSort.addEventListener("change", (ev) => {
      state.perspectives.sort = ev.target.value;
      renderPerspectives();
    });
    els.resetPerspectivesBtn.addEventListener("click", () => {
      state.perspectives = { type: "all", query: "", sort: "newest" };
      els.perspectivesSearch.value = "";
      els.perspectivesSort.value = "newest";
      renderPerspectives();
    });

    // Section 2: Projects
    els.projectsSearch.addEventListener("input", (ev) => {
      state.projects.query = ev.target.value;
      renderProjects();
    });
    els.resetProjectsBtn.addEventListener("click", () => {
      state.projects = { type: "all", query: "" };
      els.projectsSearch.value = "";
      renderProjects();
    });

    // Reader modal controls
    els.readerClose.addEventListener("click", closeReader);
    els.readerModal.addEventListener("click", (ev) => {
      if (ev.target === els.readerModal) closeReader();
    });
    els.readerBodyScroll.addEventListener("scroll", () => {
      const el = els.readerBodyScroll;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 100;
      els.readerProgress.style.width = `${pct}%`;
    });

    els.readerCopyBtn.addEventListener("click", () => {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => showToast(t("toastCopied"))).catch(() => showToast(t("toastCopied")));
      } else {
        showToast(t("toastCopied"));
      }
    });

    els.readerDeleteBtn.addEventListener("click", () => {
      const targetId = state.activeReaderId;
      if (!targetId) return;
      if (!window.confirm(t("confirmDelete"))) return;

      state.deletedIds.add(targetId);
      saveDeletedIds(state.deletedIds);
      state.entries = getActiveEntries(state.deletedIds);
      closeReader();
      renderAll();

      showToast(t("toastDeleted"), {
        label: t("btnUndo"),
        onClick: () => {
          state.deletedIds.delete(targetId);
          saveDeletedIds(state.deletedIds);
          state.entries = getActiveEntries(state.deletedIds);
          renderAll();
          showToast(t("toastRestored"));
        }
      });
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (!els.readerModal.hidden) closeReader();
        if (!els.lightboxModal.hidden) closeLightbox();
      } else if (!els.lightboxModal.hidden) {
        if (ev.key === "ArrowLeft") stepLightbox(-1);
        if (ev.key === "ArrowRight") stepLightbox(1);
      }
    });

    els.lightboxClose.addEventListener("click", closeLightbox);
    els.lightboxModal.addEventListener("click", (ev) => {
      if (ev.target === els.lightboxModal) closeLightbox();
    });
    els.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    els.lightboxNext.addEventListener("click", () => stepLightbox(1));
  }

  function renderLightbox() {
    const photos = state.galleryPhotos;
    if (!photos || photos.length === 0) return;
    const idx = ((state.lightboxIndex % photos.length) + photos.length) % photos.length;
    state.lightboxIndex = idx;
    const item = photos[idx];
    els.lightboxImg.src = item.src;
    els.lightboxImg.alt = pickLang(item.alt) || "";
    els.lightboxCaption.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
  }

  function openLightbox(index) {
    if (!state.galleryPhotos || state.galleryPhotos.length === 0) return;
    state.lightboxIndex = index;
    renderLightbox();
    els.lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.lightboxClose.focus();
  }

  function closeLightbox() {
    els.lightboxModal.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    state.lightboxIndex += delta;
    renderLightbox();
  }

  function openFromHashIfPresent() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#entry-")) {
      const id = decodeURIComponent(hash.slice("#entry-".length));
      openReader(id);
    }
  }

  bindEvents();
  renderAll();
  openFromHashIfPresent();
})();
