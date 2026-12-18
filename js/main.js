/**
 * Muhammad Abdullah Iqbal — Editorial DevOps Portfolio Script
 * Scroll-driven blueprint-to-infrastructure sequence, curtain reveals, and interactions.
 */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // =========================================================================
  // 1. Toast Notification
  // =========================================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  };

  // =========================================================================
  // 2. Editorial Mobile Menu
  // =========================================================================
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
    const labelSpan = menuToggle.querySelector("span");
    if (labelSpan) labelSpan.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = mobileMenu?.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // =========================================================================
  // 3. IntersectionObserver Curtain & Editorial Reveals
  // =========================================================================
  const revealTargets = document.querySelectorAll(".reveal-on-scroll, .reveal-curtain");
  const heroCurtain = document.querySelector(".hero-photo-frame.reveal-curtain");
  if (heroCurtain) {
    requestAnimationFrame(() => heroCurtain.classList.add("in-view"));
  }

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("in-view"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // =========================================================================
  // 4. Signature Scroll-Driven Blueprint-to-Infrastructure Sequence
  // =========================================================================
  const sigSection = document.getElementById("signature-scroll");
  const blueprintPaths = document.querySelectorAll(".bp-draw");
  const realityReveal = document.getElementById("realityReveal");
  const wipeRule = document.getElementById("wipeRule");
  const scrubFill = document.getElementById("scrubFill");
  const scrubPct = document.getElementById("scrubPct");
  const scrollStepNum = document.getElementById("scrollStepNum");
  const scrollHeading = document.getElementById("scrollHeading");
  const scrollCopy = document.getElementById("scrollCopy");
  const chapterRows = document.querySelectorAll(".chapter-row");

  const chapterData = [
    {
      num: "01",
      heading: "From architectural schematic to resilient runtime.",
      copy: "Every reliable deployment starts like a structural drawing: clear boundaries, deterministic dependencies, and versioned intent before a single server spins up.",
    },
    {
      num: "02",
      heading: "Continuous verification before anything ships.",
      copy: "Automated GitHub Actions workflows inspect syntax, validate tests, and prevent brittle manual changes from ever reaching production infrastructure.",
    },
    {
      num: "03",
      heading: "Modular containers shaped with precision.",
      copy: "Multi-stage Docker builds strip away build weight, isolating application services and databases inside clean, portable runtime layers.",
    },
    {
      num: "04",
      heading: "Measured, observable, and ready to scale.",
      copy: "Hardened Linux hosts, Nginx ingress, and structured health telemetry bridge source code into calm, predictable cloud operations.",
    },
  ];

  // Prepare SVG path lengths for scroll scrubbing
  const pathMeta = [];
  blueprintPaths.forEach((el) => {
    if (typeof el.getTotalLength === "function") {
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = prefersReducedMotion ? "0" : `${len}`;
      pathMeta.push({ el, len });
    }
  });

  let currentChapter = 0;
  const setActiveChapter = (idx) => {
    if (idx === currentChapter && scrollHeading?.dataset.init === "1") return;
    currentChapter = idx;
    const data = chapterData[idx] || chapterData[0];

    chapterRows.forEach((row, i) => {
      const active = i === idx;
      row.classList.toggle("active", active);
      row.setAttribute("aria-selected", String(active));
    });

    if (scrollStepNum) scrollStepNum.textContent = data.num;
    if (scrollHeading) {
      scrollHeading.textContent = data.heading;
      scrollHeading.dataset.init = "1";
    }
    if (scrollCopy) scrollCopy.textContent = data.copy;
  };

  const applyScrollSequence = (progress) => {
    const clamped = Math.max(0, Math.min(1, progress));
    const pct = Math.round(clamped * 100);

    if (scrubFill) scrubFill.style.width = `${pct}%`;
    if (scrubPct) scrubPct.textContent = `${String(pct).padStart(2, "0")}%`;

    // Phase A (0 -> 0.42): Draw blueprint SVG paths
    const drawProgress = Math.max(0, Math.min(1, clamped / 0.42));
    pathMeta.forEach(({ el, len }) => {
      el.style.strokeDashoffset = `${len * (1 - drawProgress)}`;
    });

    // Phase B (0.28 -> 0.94): Wipe physical infrastructure photograph from bottom up
    const wipeProgress = Math.max(0, Math.min(1, (clamped - 0.28) / 0.66));
    const topInset = (1 - wipeProgress) * 100;
    if (realityReveal) {
      realityReveal.style.clipPath = `inset(${topInset.toFixed(2)}% 0 0 0)`;
    }
    if (wipeRule) {
      wipeRule.style.top = `${topInset.toFixed(2)}%`;
      wipeRule.style.opacity = wipeProgress > 0.02 && wipeProgress < 0.99 ? "1" : "0";
    }

    const chapterIndex = Math.min(3, Math.floor(clamped * 3.999));
    setActiveChapter(chapterIndex);
  };

  // Allow clicking any chapter row to jump/preview that layer
  chapterRows.forEach((row) => {
    row.addEventListener("click", () => {
      const idx = Number(row.getAttribute("data-step") || "0");
      setActiveChapter(idx);
      if (sigSection && window.innerWidth > 980 && !prefersReducedMotion) {
        const rect = sigSection.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrollable = Math.max(1, sigSection.offsetHeight - window.innerHeight);
        const targetProgress = (idx + 0.5) / 4;
        window.scrollTo({
          top: sectionTop + scrollable * targetProgress,
          behavior: "smooth",
        });
      } else {
        applyScrollSequence((idx + 0.5) / 4);
      }
    });
  });

  // =========================================================================
  // 5. Unified Scroll Loop (Progress Bar, Header, Active Nav, Hero Parallax)
  // =========================================================================
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const navItems = document.querySelectorAll(".nav-item");
  const trackedSections = document.querySelectorAll("main section[id]");
  const heroPhoto = document.getElementById("heroPhoto");

  let ticking = false;
  const updateOnScroll = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const docProgress = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;

    if (scrollProgress) scrollProgress.style.width = `${docProgress}%`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollY > 24);

    // Subtle Hero Photograph Parallax
    if (heroPhoto && !prefersReducedMotion && window.innerWidth > 980) {
      const offset = Math.min(scrollY * 0.08, 48);
      heroPhoto.style.transform = `translateY(${offset.toFixed(1)}px)`;
    } else if (heroPhoto) {
      heroPhoto.style.transform = "";
    }

    // Active Nav Highlight
    let activeId = "";
    trackedSections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        activeId = sec.getAttribute("id") || "";
      }
    });

    navItems.forEach((item) => {
      const target = item.getAttribute("href")?.replace("#", "");
      item.classList.toggle("active", target === activeId);
    });

    // Signature Scroll Scrubbing
    if (sigSection) {
      if (prefersReducedMotion) {
        applyScrollSequence(0.65);
      } else if (window.innerWidth <= 980) {
        const rect = sigSection.getBoundingClientRect();
        const mobileProgress = Math.max(
          0,
          Math.min(1, (window.innerHeight - rect.top) / (rect.height * 0.85))
        );
        applyScrollSequence(mobileProgress);
      } else {
        const rect = sigSection.getBoundingClientRect();
        const scrollable = Math.max(1, sigSection.offsetHeight - window.innerHeight);
        const progress = -rect.top / scrollable;
        applyScrollSequence(progress);
      }
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();

  // =========================================================================
  // 6. Editorial Project Filtering
  // =========================================================================
  const filterLinks = document.querySelectorAll(".filter-link");
  const projectRows = document.querySelectorAll(".project-row");

  filterLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterLinks.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectRows.forEach((row) => {
        const cat = row.getAttribute("data-category");
        const match = filter === "all" || cat === filter;
        row.classList.toggle("hidden", !match);
        if (match) {
          row.classList.add("in-view");
          row.querySelector(".reveal-curtain")?.classList.add("in-view");
        }
      });
    });
  });

  // =========================================================================
  // 7. Editorial Case Study Modal
  // =========================================================================
  const caseModal = document.getElementById("caseModal");
  const caseClose = document.getElementById("caseClose");
  const caseCloseBtn = document.getElementById("caseCloseBtn");
  const caseIndex = document.getElementById("caseIndex");
  const caseTitle = document.getElementById("caseTitle");
  const caseSummary = document.getElementById("caseSummary");
  const caseFlow = document.getElementById("caseFlow");
  const caseFilename = document.getElementById("caseFilename");
  const caseCode = document.getElementById("caseCode");
  const copyCaseSnippet = document.getElementById("copyCaseSnippet");

  const escapeHTML = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const caseStudies = {
    cicd: {
      index: "01 / CI/CD ARCHITECTURE",
      title: "Automated Docker CI/CD Pipeline",
      summary:
        "Automates code verification, multi-stage Docker packaging, and immutable commit-SHA tagging on every push to main.",
      flow: ["Git Push", "Lint & Tests", "Multi-Stage Build", "Registry Tagging", "Deploy"],
      filename: ".github/workflows/docker-ci.yml",
      code: `name: Build & Tag Container
on:
  push:
    branches: [ "main" ]

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Verify Application
        run: npm ci && npm test
      - name: Build Multi-Stage Image
        run: docker build -t ghcr.io/abdullah/app:\${{ github.sha }} .`,
    },
    compose: {
      index: "02 / CONTAINER TOPOLOGY",
      title: "Containerized Multi-Tier Web Stack",
      summary:
        "Isolates reverse proxy ingress, application runtime, and PostgreSQL persistence inside a private bridge network governed by healthchecks.",
      flow: ["HTTPS Request", "Nginx Proxy", "App Service", "PostgreSQL Volume"],
      filename: "docker-compose.yml",
      code: `services:
  proxy:
    image: nginx:alpine
    ports: ["80:80"]
    depends_on:
      app:
        condition: service_healthy
    networks: [internal]

  app:
    build: .
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost:3000/health"]
    networks: [internal]

networks:
  internal:
    driver: bridge`,
    },
    health: {
      index: "03 / LINUX AUTOMATION",
      title: "Linux Server Health & Backup CLI",
      summary:
        "Scheduled Bash and Python tooling for checking host utilization thresholds, rotating compressed backups, and logging clean operational audits.",
      flow: ["systemd Timer", "Metrics Check", "Archive Creation", "7-Day Retention"],
      filename: "scripts/health-backup.sh",
      code: `#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="/var/backups/system"
STAMP="$(date +%Y%m%d_%H%M%S)"
DISK_PCT="$(df -P / | awk 'NR==2 {gsub("%",""); print $5}')"

echo "[\${STAMP}] Root disk usage: \${DISK_PCT}%"
mkdir -p "\${BACKUP_DIR}"
tar -czf "\${BACKUP_DIR}/nginx_\${STAMP}.tar.gz" /etc/nginx
find "\${BACKUP_DIR}" -type f -mtime +7 -delete`,
    },
  };

  const setModalOpen = (open) => {
    if (!caseModal) return;
    caseModal.classList.toggle("open", open);
    caseModal.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  document.querySelectorAll(".open-case-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-case");
      const item = key ? caseStudies[key] : null;
      if (!item) return;

      if (caseIndex) caseIndex.textContent = item.index;
      if (caseTitle) caseTitle.textContent = item.title;
      if (caseSummary) caseSummary.textContent = item.summary;
      if (caseFilename) caseFilename.textContent = item.filename;
      if (caseCode) caseCode.textContent = item.code;
      if (caseFlow) {
        caseFlow.innerHTML = item.flow
          .map((node, i) =>
            i < item.flow.length - 1
              ? `<span class="case-node">${escapeHTML(node)}</span><span>&rarr;</span>`
              : `<span class="case-node">${escapeHTML(node)}</span>`
          )
          .join("");
      }

      setModalOpen(true);
    });
  });

  caseClose?.addEventListener("click", () => setModalOpen(false));
  caseCloseBtn?.addEventListener("click", () => setModalOpen(false));
  caseModal?.addEventListener("click", (e) => {
    if (e.target === caseModal) setModalOpen(false);
  });

  copyCaseSnippet?.addEventListener("click", async () => {
    const code = caseCode?.textContent || "";
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      showToast("CONFIGURATION COPIED");
    } catch {
      showToast("SELECT AND COPY SNIPPET");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setModalOpen(false);
      setMenuOpen(false);
    }
  });

  // =========================================================================
  // 8. Quick-Copy Links & Correspondence Form
  // =========================================================================
  document.querySelectorAll(".copy-quiet[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy") || "";
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast("LINK COPIED TO CLIPBOARD");
      } catch {
        showToast(val);
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const topic = document.getElementById("inquiryTopic")?.value || "General Correspondence";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    if (!name || !email || !message) {
      if (formStatus) formStatus.textContent = "Please complete your name, email, and message.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      if (formStatus) formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    const formatted = `Hi Muhammad Abdullah Iqbal,\n\nSubject: ${topic}\nFrom: ${name} (${email})\n\n${message}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(formatted);
        if (formStatus) {
          formStatus.textContent =
            `Inquiry formatted and copied (${topic}). Click "Message on LinkedIn" to send.`;
        }
        showToast("INQUIRY COPIED");
      } else {
        if (formStatus) {
          formStatus.textContent =
            `Inquiry validated (${topic}). Use the LinkedIn link to reach out directly.`;
        }
        showToast("INQUIRY READY");
      }
      contactForm.reset();
    } catch {
      if (formStatus) {
        formStatus.textContent =
          "Inquiry validated. Please connect via LinkedIn to send your message.";
      }
      showToast("INQUIRY VALIDATED");
    }
  });
});
