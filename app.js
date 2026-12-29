const GITHUB_USER = "Hussam3471";

const PROJECTS = [
  {
    id: "production-tracker-dashboard",
    title: "Production Pipeline Tracker",
    category: "fullstack",
    categoryLabel: "Full Stack App",
    repo: "production-tracker-dashboard",
    summary: "Configurable React 19 & TypeScript delivery tracker with live KPI rings, spreadsheet-style inline workspace, actionable tasks hub, and SheetJS Excel import/export.",
    highlights: [
      "Runtime Pipeline Settings modal for custom tracks, stages, and color tokens",
      "Dual auto-persistence to browser storage and local JSON on disk",
      "Multi-sheet Excel (.xlsx) & JSON import/export with live Tasks Hub filters"
    ],
    tags: ["React 19", "TypeScript", "Tailwind 4", "Vite 6", "SheetJS"],
    images: [
      { src: "assets/screenshots/production-tracker-dashboard/dashboard.png", alt: "Executive KPI dashboard view" },
      { src: "assets/screenshots/production-tracker-dashboard/workspace.png", alt: "Structured workspace table view" },
      { src: "assets/screenshots/production-tracker-dashboard/tasks-hub.png", alt: "Actionable tasks hub with filters" }
    ]
  },
  {
    id: "unified-admin-portal",
    title: "Unified Admin Portal",
    category: "fullstack",
    categoryLabel: "Full Stack App",
    repo: "unified-admin-portal",
    summary: "Self-hosted operations platform combining configurable daily slot attendance, itemized staff achievements, and 8 template-faithful Excel admin forms.",
    highlights: [
      "Built on Node.js 22 native SQLite (node:sqlite) and Express 5 with zero native DB compile steps",
      "Generates 8 official RTL Excel forms plus a 3-sheet monthly summary workbook",
      "Password-protected Admin Portal, searchable archive, A4 printing, and LAN QR mobile access"
    ],
    tags: ["Node.js 22", "Express 5", "SQLite", "ExcelJS", "QRCode"],
    images: [
      { src: "assets/screenshots/unified-admin-portal/admin-schedule.png", alt: "Admin daily slot attendance grid" },
      { src: "assets/screenshots/unified-admin-portal/staff-portal.png", alt: "Staff daily achievement portal" },
      { src: "assets/screenshots/unified-admin-portal/admin-archive.png", alt: "Searchable administrative submissions archive" }
    ]
  },
  {
    id: "executive-scheduler",
    title: "Executive Schedule Manager",
    category: "fullstack",
    categoryLabel: "Full Stack App",
    repo: "executive-scheduler",
    summary: "Executive and secretariat appointment scheduler with Day/Week/Month/Table views, real-time interval conflict detection, A4 agendas, and LAN QR access.",
    highlights: [
      "Four synchronized calendar views with instant overlap validation on create and edit",
      "One-click phone call and WhatsApp buttons alongside printable executive A4 agendas",
      "UTF-8 BOM Excel CSV export, dark/light themes, and automatic LAN IP QR code generation"
    ],
    tags: ["Node.js 22", "Express 5", "SQLite", "Tailwind CSS", "QRCode"],
    images: [
      { src: "assets/screenshots/executive-scheduler/day-view.png", alt: "Day timeline view" },
      { src: "assets/screenshots/executive-scheduler/week-view-dark.png", alt: "Week grid in dark theme" },
      { src: "assets/screenshots/executive-scheduler/table-view.png", alt: "Filterable appointments table" }
    ]
  },
  {
    id: "attendance-tracker",
    title: "Staff Attendance & Achievement Tracker",
    category: "fullstack",
    categoryLabel: "Full Stack App",
    repo: "attendance-tracker",
    summary: "Zero-friction staff check-in/out with automatic hours calculation, itemized daily task tracking with completion % and blockers, and styled RTL Excel reports.",
    highlights: [
      "Instant one-click check-in/out, browser draft auto-save, and status/blocker logging",
      "Admin monthly attendance matrix with bulk editing and cumulative hours cards",
      "Styled RTL multi-sheet Excel export, A4 print sheets, and mobile Wi-Fi QR onboarding"
    ],
    tags: ["Node.js 22", "Express 5", "SQLite", "ExcelJS", "RTL UI"],
    images: [
      { src: "assets/screenshots/attendance-tracker/admin-schedule.png", alt: "Monthly attendance matrix" },
      { src: "assets/screenshots/attendance-tracker/staff-portal.png", alt: "Staff check-in and daily log" },
      { src: "assets/screenshots/attendance-tracker/admin-achievements.png", alt: "Filterable daily achievements log" }
    ]
  },
  {
    id: "ai-video-production-pipeline",
    title: "AI Video Production Pipeline",
    category: "ai",
    categoryLabel: "AI & Automation",
    repo: "ai-video-production-pipeline",
    summary: "Agent-orchestrated production pipeline converting a script into a finished 1080p video with broadcast EBU R128 loudness — prompts, generation, QA, and assembly automated.",
    highlights: [
      "Deterministic 26-prompt validation gate checking phonetics, safety locks, and word ceilings",
      "Isolated Chrome DevTools Protocol profiles enabling parallel multi-machine execution",
      "Automated silence/black-frame QA and one-command FFmpeg 1080p mastering (-16 LUFS)"
    ],
    tags: ["Python", "Chrome CDP", "FFmpeg", "EBU R128", "AI Agents", "PowerShell"],
    images: [
      { src: "assets/screenshots/ai-video-production-pipeline-cover.svg", alt: "AI Video Production Pipeline architecture diagram" }
    ]
  },
  {
    id: "n8n-ai-workflows",
    title: "n8n Multimodal AI Workflows",
    category: "ai",
    categoryLabel: "AI & Automation",
    repo: "n8n-ai-workflows",
    summary: "Suite of 4 production-style n8n workflows (93 nodes) chaining Gemini, Veo 3.1, ElevenLabs, Google Workspace, and Telegram into end-to-end automations.",
    highlights: [
      "PDF → Google Slides Presentation Generator (26 nodes) with AI visuals and curated videos",
      "Meeting Minutes Automation (15 nodes) & Instagram Posts/Reels Studio (30 nodes)",
      "Surgical AI Video Voice Fixer (22 nodes) with voice cloning and time-stretched lip-sync"
    ],
    tags: ["n8n", "Gemini API", "Veo 3.1", "ElevenLabs", "Google APIs", "FFmpeg"],
    images: [
      { src: "assets/screenshots/n8n-ai-workflows-cover.svg", alt: "Overview of the 4 n8n multimodal workflows" }
    ]
  },
  {
    id: "radai-chest-xray-classifier",
    title: "RadAI — Chest X-Ray Classifier",
    category: "ai",
    categoryLabel: "AI & Automation",
    repo: "radai-chest-xray-classifier",
    summary: "Full-stack Django 5 & fastai web app pairing patient record management with automated frontal chest radiograph classification, confidence scores, and CNN heatmaps.",
    highlights: [
      "Per-class confidence breakdowns with superimposed convolutional activation heatmaps",
      "Lazy ML loading and cross-platform model unpickling with graceful missing-model handling",
      "Responsive Bootstrap 5 dashboard, authentication, and 11 automated Django tests"
    ],
    tags: ["Python", "Django 5", "fastai", "PyTorch", "Bootstrap 5"],
    images: [
      { src: "assets/screenshots/radai-chest-xray-classifier/dashboard.png", alt: "RadAI analytics dashboard" },
      { src: "assets/screenshots/radai-chest-xray-classifier/analyze.png", alt: "Chest X-ray upload and analysis view" },
      { src: "assets/screenshots/radai-chest-xray-classifier/patients.png", alt: "Patient records table" }
    ]
  },
  {
    id: "pptx-to-word-extractor",
    title: "PowerPoint-to-Word Coded Extractor",
    category: "desktop",
    categoryLabel: "Desktop Utility",
    repo: "pptx-to-word-extractor",
    summary: "Native Windows C# / WPF (.NET 9) tool that parses PowerPoint decks via OpenXML, matches adjacent code/text boxes, and exports individual RTL Word files.",
    highlights: [
      "Geometry-based horizontal pairing across multi-block slides and grouped shapes",
      "Editable preview table, drag-and-drop even on open files, and duplicate-code merging",
      "Preserves rich formatting and ships with headless --self-test CI and single-file win-x64 release"
    ],
    tags: ["C#", ".NET 9", "WPF", "OpenXML", "GitHub Actions"],
    images: [
      { src: "assets/screenshots/pptx-to-word-extractor/sample-slide-1.png", alt: "Sample input slide with RTL coded text blocks" },
      { src: "assets/screenshots/pptx-to-word-extractor/sample-slide-2.png", alt: "Sample input slide with multi-column blocks" }
    ]
  },
  {
    id: "universal-video-downloader",
    title: "Universal Video Downloader",
    category: "desktop",
    categoryLabel: "Desktop Utility",
    repo: "universal-video-downloader",
    summary: "Bilingual English/Arabic desktop media downloader built with Python, CustomTkinter, and yt-dlp supporting 1,000+ platforms up to 8K video or 320 kbps MP3.",
    highlights: [
      "Live dark/light theming and fixed Windows Arabic RTL typography using Segoe UI + Unicode markers",
      "Background clipboard URL monitor, full playlist detection, and resilient stream fallbacks",
      "Automatic FFmpeg detection with one-click Windows installation and PyInstaller CI build"
    ],
    tags: ["Python", "CustomTkinter", "yt-dlp", "FFmpeg", "PyInstaller"],
    images: [
      { src: "assets/screenshots/universal-video-downloader/main-dark-en.png", alt: "English dark theme desktop interface" },
      { src: "assets/screenshots/universal-video-downloader/main-light-ar.png", alt: "Arabic RTL light theme interface" }
    ]
  },
  {
    id: "furniture-store-website",
    title: "Nordic Living — Furniture Storefront",
    category: "web",
    categoryLabel: "Website",
    repo: "furniture-store-website",
    liveDemo: true,
    summary: "Responsive Scandinavian furniture e-commerce concept featuring live catalog search, category filters, a slide-over shopping bag drawer, and showroom enquiry form.",
    highlights: [
      "Zero-dependency vanilla JS interactive shopping bag with quantities, subtotals, and demo checkout",
      "Real-time search, category filtering, wishlist toggles, and accessible Collections mega-menu",
      "Warm editorial typography, WCAG AA/AAA contrast, and GitHub Pages-ready deployment"
    ],
    tags: ["HTML5", "CSS Grid", "Vanilla JS", "Responsive UI"],
    images: [
      { src: "assets/screenshots/furniture-store-website/desktop.png", alt: "Nordic Living desktop view" },
      { src: "assets/screenshots/furniture-store-website/mobile.png", alt: "Nordic Living mobile view" }
    ]
  },
  {
    id: "interior-design-website",
    title: "Luxe Interiors — Studio Showcase",
    category: "web",
    categoryLabel: "Website",
    repo: "interior-design-website",
    liveDemo: true,
    summary: "Responsive single-page portfolio for an architectural and interior design studio featuring a 21-project filterable gallery and keyboard-accessible lightbox.",
    highlights: [
      "Category-filtered gallery with smooth keyboard-navigable lightbox modal",
      "Scroll-spy navigation, optimized imagery, and zero-dependency vanilla JavaScript",
      "Static-friendly Formspree consultation form with inline client-side validation"
    ],
    tags: ["HTML5", "CSS3", "Vanilla JS", "Lightbox"],
    images: [
      { src: "assets/screenshots/interior-design-website/desktop.png", alt: "Luxe Interiors desktop view" },
      { src: "assets/screenshots/interior-design-website/mobile.png", alt: "Luxe Interiors mobile view" }
    ]
  },
  {
    id: "car-showroom-website",
    title: "Apex Motors — Car Dealership",
    category: "web",
    categoryLabel: "Website",
    repo: "car-showroom-website",
    liveDemo: true,
    summary: "Dark-themed automotive dealership showcase combining curated vehicle cards, animated dealership statistics, and one-click test-drive booking pre-fill.",
    highlights: [
      "One-click vehicle enquiry pre-filling from model cards straight into the test-drive form",
      "IntersectionObserver animated metrics respecting prefers-reduced-motion",
      "Optimized WebP photography and responsive glassmorphic dark-mode UI"
    ],
    tags: ["HTML5", "CSS3", "Vanilla JS", "WebP"],
    images: [
      { src: "assets/screenshots/car-showroom-website/desktop.png", alt: "Apex Motors desktop view" },
      { src: "assets/screenshots/car-showroom-website/mobile.png", alt: "Apex Motors mobile view" }
    ]
  }
];

const grid = document.getElementById("projects-grid");
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalCat = document.getElementById("modal-cat");
const modalImg = document.getElementById("modal-img");
const modalThumbs = document.getElementById("modal-thumbs");
const modalDesc = document.getElementById("modal-desc");
const modalHighlights = document.getElementById("modal-highlights");
const modalTags = document.getElementById("modal-tags");
const modalActions = document.getElementById("modal-actions");

let currentFilter = "all";
let lastFocused = null;

function repoUrl(repo) {
  return `https://github.com/${GITHUB_USER}/${repo}`;
}
function liveUrl(repo) {
  return `https://${GITHUB_USER}.github.io/${repo}/`;
}

function renderProjects(filter) {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = "";
  for (const p of list) {
    const card = document.createElement("article");
    card.className = "project-card";
    const cover = p.images[0];
    card.innerHTML = `
      <div class="card-media" data-open="${p.id}">
        <img src="${cover.src}" alt="${cover.alt}" loading="lazy">
        <span class="card-badge">${p.categoryLabel}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title" data-open="${p.id}">${p.title}</h3>
        <p class="card-desc">${p.summary}</p>
        <div class="tag-cloud">${p.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}</div>
        <div class="card-footer">
          <button type="button" class="link-accent" data-open="${p.id}">Inspect details →</button>
          <div class="card-links">
            ${p.liveDemo ? `<a class="link-muted" href="${liveUrl(p.repo)}" target="_blank" rel="noopener noreferrer">Live</a>` : ""}
            <a class="link-muted" href="${repoUrl(p.repo)}" target="_blank" rel="noopener noreferrer">Code</a>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  }
}

function openModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  lastFocused = document.activeElement;
  modalCat.textContent = p.categoryLabel;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.summary;
  modalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
  modalTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");

  const setActiveImage = (idx) => {
    const img = p.images[idx];
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalThumbs.querySelectorAll(".thumb-btn").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === idx);
    });
  };

  modalThumbs.innerHTML = "";
  if (p.images.length > 1) {
    p.images.forEach((img, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.setAttribute("aria-label", `View screenshot ${idx + 1}`);
      btn.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
      btn.addEventListener("click", () => setActiveImage(idx));
      modalThumbs.appendChild(btn);
    });
  }
  setActiveImage(0);

  modalActions.innerHTML = `
    <a class="btn btn-primary btn-sm" href="${repoUrl(p.repo)}" target="_blank" rel="noopener noreferrer">View on GitHub</a>
    ${p.liveDemo ? `<a class="btn btn-outline btn-sm" href="${liveUrl(p.repo)}" target="_blank" rel="noopener noreferrer">Open Live Demo</a>` : ""}
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

grid.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open]");
  if (trigger) openModal(trigger.dataset.open);
});

document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Category filters
document.querySelectorAll(".filter-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderProjects(currentFilter);
  });
});

// Theme toggle
const root = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

// Mobile nav
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Contact form (Formspree with graceful mailto/demo fallback)
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const submitBtn = document.getElementById("contact-submit");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusEl.classList.remove("is-error");
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  if (!name || !email || !message) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Please fill in your name, email, and message.";
    return;
  }

  const endpoint = form.getAttribute("action") || "";
  if (endpoint.includes("YOUR_FORM_ID")) {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    statusEl.textContent = "Ready to send — opening your email client, or email hussam.ar.sy@gmail.com directly.";
    window.location.href = `mailto:hussam.ar.sy@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
    return;
  }

  submitBtn.disabled = true;
  statusEl.textContent = "Sending...";
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    });
    if (res.ok) {
      statusEl.textContent = "Message sent! I'll get back to you shortly.";
      form.reset();
    } else {
      throw new Error("Request failed");
    }
  } catch {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Could not send right now. Please email hussam.ar.sy@gmail.com directly.";
  } finally {
    submitBtn.disabled = false;
  }
});

renderProjects(currentFilter);
