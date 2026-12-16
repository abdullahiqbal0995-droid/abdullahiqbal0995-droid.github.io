/**
 * Muhammad Abdullah Iqbal — Interactive Portfolio Script
 * Vanilla ES6+ JavaScript for animations, terminal, pipeline, filters, and modal.
 */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Dynamic Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Toast Helper
  const toastEl = document.getElementById("toast");
  let toastTimeout;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 3200);
  };

  // =========================================================================
  // 0. Appearance, Accent Palette & Export Options
  // =========================================================================
  const optionsMenuBtn = document.getElementById("optionsMenuBtn");
  const optionsPanel = document.getElementById("optionsPanel");
  const paletteBtns = document.querySelectorAll(".palette-btn");
  const contrastBtns = [
    document.getElementById("contrastToggle"),
    document.getElementById("mobileContrastToggle"),
  ].filter(Boolean);
  const motionBtns = [
    document.getElementById("motionToggle"),
    document.getElementById("mobileMotionToggle"),
  ].filter(Boolean);
  const contrastStateBadge = document.getElementById("contrastState");
  const motionStateBadge = document.getElementById("motionState");
  const printBtns = [
    document.getElementById("printPortfolioBtn"),
    document.getElementById("mobilePrintBtn"),
  ].filter(Boolean);
  const exportJsonBtn = document.getElementById("exportJsonBtn");

  let isHighContrast = false;
  let isMotionReduced = prefersReducedMotion;
  let currentTheme = "cyan";

  try {
    isHighContrast = localStorage.getItem("portfolio_high_contrast") === "true";
    const savedMotion = localStorage.getItem("portfolio_reduce_motion");
    if (savedMotion !== null) {
      isMotionReduced = savedMotion === "true";
    }
    const savedTheme = localStorage.getItem("portfolio_accent_theme");
    if (savedTheme && ["cyan", "emerald", "cobalt"].includes(savedTheme)) {
      currentTheme = savedTheme;
    }
  } catch {
    // Ignore storage access errors
  }

  let toggleCanvasAnimation = () => {};

  const setOptionsPanelOpen = (open) => {
    if (!optionsMenuBtn || !optionsPanel) return;
    optionsPanel.classList.toggle("open", open);
    optionsMenuBtn.setAttribute("aria-expanded", String(open));
    optionsPanel.setAttribute("aria-hidden", String(!open));
  };

  optionsMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = optionsPanel?.classList.contains("open");
    setOptionsPanelOpen(!isOpen);
  });

  document.addEventListener("click", (e) => {
    if (
      optionsPanel?.classList.contains("open") &&
      !optionsPanel.contains(e.target) &&
      !optionsMenuBtn?.contains(e.target)
    ) {
      setOptionsPanelOpen(false);
    }
  });

  const applyTheme = (theme) => {
    currentTheme = theme;
    if (theme === "cyan") {
      document.body.removeAttribute("data-theme");
    } else {
      document.body.setAttribute("data-theme", theme);
    }
    paletteBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-theme") === theme);
    });
    try {
      localStorage.setItem("portfolio_accent_theme", theme);
    } catch {
      // Ignore storage access errors
    }
  };

  const applyContrastMode = (enabled) => {
    isHighContrast = enabled;
    document.body.classList.toggle("high-contrast", enabled);
    contrastBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(enabled));
      if (btn.id === "mobileContrastToggle") {
        btn.textContent = `High Contrast: ${enabled ? "On" : "Off"}`;
      }
    });
    if (contrastStateBadge) {
      contrastStateBadge.textContent = enabled ? "On" : "Off";
    }
    try {
      localStorage.setItem("portfolio_high_contrast", String(enabled));
    } catch {
      // Ignore storage access errors
    }
  };

  const applyMotionMode = (reduced) => {
    isMotionReduced = reduced;
    document.body.classList.toggle("reduce-motion", reduced);
    motionBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(reduced));
      if (btn.id === "mobileMotionToggle") {
        btn.textContent = `Motion: ${reduced ? "Off" : "On"}`;
      }
    });
    if (motionStateBadge) {
      motionStateBadge.textContent = reduced ? "Off" : "On";
    }
    toggleCanvasAnimation(!reduced);
    try {
      localStorage.setItem("portfolio_reduce_motion", String(reduced));
    } catch {
      // Ignore storage access errors
    }
  };

  applyTheme(currentTheme);
  applyContrastMode(isHighContrast);
  applyMotionMode(isMotionReduced);

  paletteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.getAttribute("data-theme") || "cyan";
      applyTheme(theme);
      showToast(`Accent palette switched to ${theme}`);
    });
  });

  contrastBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyContrastMode(!isHighContrast);
      showToast(isHighContrast ? "High Contrast mode enabled" : "Standard Midnight Navy theme restored");
    });
  });

  motionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyMotionMode(!isMotionReduced);
      showToast(isMotionReduced ? "Background animations paused" : "Animations enabled");
    });
  });

  printBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setOptionsPanelOpen(false);
      window.print();
    });
  });

  exportJsonBtn?.addEventListener("click", () => {
    const profileData = {
      name: "Muhammad Abdullah Iqbal",
      education: "BSCS Student, University of Karachi",
      goal: "Aspiring DevOps Engineer",
      skills: ["Linux", "Bash", "Docker", "Docker Compose", "Git", "GitHub Actions", "Terraform", "AWS", "Python", "JavaScript", "C++", "SQL"],
      links: {
        website: "https://abdullahiqbal0995-droid.github.io/",
        linkedin: "https://www.linkedin.com/in/muhammadabdullahiqbal/",
        github: "https://github.com/abdullahiqbal0995-droid",
      },
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(profileData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "muhammad-abdullah-iqbal-profile.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setOptionsPanelOpen(false);
    showToast("Downloaded profile.json!");
  });

  // =========================================================================
  // 1. Scroll Progress, Navbar Glass & Active Link Scroll-Spy
  // =========================================================================
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const floatingTopBtn = document.getElementById("floatingTopBtn");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 24);
    }

    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle("visible", scrollTop > 420);
    }

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (scrollTop >= top && scrollTop < top + height) {
        currentId = sec.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", href === currentId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // =========================================================================
  // 2. Mobile Drawer Navigation
  // =========================================================================
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const setDrawerState = (open) => {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.classList.toggle("open", open);
    mobileDrawer.classList.toggle("open", open);
    hamburgerBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  };

  hamburgerBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.contains("open");
    setDrawerState(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerState(false));
  });

  // =========================================================================
  // 3. IntersectionObserver Scroll Reveal
  // =========================================================================
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // =========================================================================
  // 4. Role Typing Effect
  // =========================================================================
  const typedRoleEl = document.getElementById("typedRole");
  const roles = [
    "Aspiring DevOps Engineer",
    "University of Karachi BSCS Student",
    "Linux & Docker Enthusiast",
    "CI/CD & Cloud Automation Learner",
  ];

  if (typedRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const tickRole = () => {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        charIndex--;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tickRole, 350);
          return;
        }
        setTimeout(tickRole, 38);
      } else {
        charIndex++;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(tickRole, 2100);
          return;
        }
        setTimeout(tickRole, 68);
      }
    };

    setTimeout(tickRole, 2000);
  }

  // =========================================================================
  // 5. Interactive DevOps Terminal
  // =========================================================================
  const terminalBody = document.getElementById("terminalBody");
  const terminalForm = document.getElementById("terminalForm");
  const terminalInput = document.getElementById("terminalInput");
  const terminalReset = document.getElementById("terminalReset");
  const quickCmdBtns = document.querySelectorAll(".quick-cmd");

  const initialTerminalHTML = terminalBody ? terminalBody.innerHTML : "";

  const escapeHTML = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const terminalCommands = {
    help: () =>
      `Available commands: <code>whoami</code>, <code>education</code>, <code>skills</code>, <code>projects</code>, <code>socials</code>, <code>contrast</code>, <code>ping</code>, <code>clear</code>`,
    whoami: () =>
      `Muhammad Abdullah Iqbal &mdash; BSCS Student at University of Karachi | Aspiring DevOps Engineer.`,
    education: () =>
      `B.S. in Computer Science (BSCS) &mdash; University of Karachi. Focus: OS, Networking, Software Engineering &amp; Cloud Automation.`,
    skills: () =>
      `Linux &amp; Bash &bull; Docker &amp; Compose &bull; Git &amp; GitHub Actions &bull; Terraform &amp; AWS (growing) &bull; Python, C++, JavaScript`,
    projects: () =>
      `1) Automated Docker CI/CD Pipeline<br>2) Containerized Multi-Tier Web Stack<br>3) Linux Server Health &amp; Backup CLI<br><span style="color:#94a3b8">Scroll to #projects for architecture diagrams.</span>`,
    socials: () =>
      `Website: <a href="https://abdullahiqbal0995-droid.github.io/" target="_blank" rel="noopener noreferrer" style="color:#22d3ee;text-decoration:underline;">abdullahiqbal0995-droid.github.io</a><br>LinkedIn: <a href="https://www.linkedin.com/in/muhammadabdullahiqbal/" target="_blank" rel="noopener noreferrer" style="color:#22d3ee;text-decoration:underline;">linkedin.com/in/muhammadabdullahiqbal</a><br>GitHub: <a href="https://github.com/abdullahiqbal0995-droid" target="_blank" rel="noopener noreferrer" style="color:#22d3ee;text-decoration:underline;">github.com/abdullahiqbal0995-droid</a>`,
    contrast: () => {
      applyContrastMode(!isHighContrast);
      return `Display contrast switched to <strong>${isHighContrast ? "HIGH CONTRAST" : "MIDNIGHT NAVY"}</strong>.`;
    },
    ping: () =>
      `PING devops-mindset (127.0.0.1): 56 bytes &mdash; status=UP, latency=0.42ms, readiness=100%`,
  };

  const commandHistory = [];
  let historyIndex = -1;

  const runTerminalCommand = (rawCmd) => {
    if (!terminalBody) return;
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (commandHistory[commandHistory.length - 1] !== cmd) {
      commandHistory.push(cmd);
    }
    historyIndex = commandHistory.length;

    if (cmd === "clear") {
      terminalBody.innerHTML = `<div class="term-hint">Terminal cleared. Type <code>help</code> for commands.</div>`;
      return;
    }

    const line = document.createElement("div");
    line.className = "term-line";
    line.innerHTML = `<span class="term-prompt">abdullah@uok:~$</span> <span class="term-cmd">${escapeHTML(cmd)}</span>`;
    terminalBody.appendChild(line);

    const out = document.createElement("div");
    out.className = "term-output";
    if (terminalCommands[cmd]) {
      out.innerHTML = terminalCommands[cmd]();
    } else {
      out.innerHTML = `bash: ${escapeHTML(cmd)}: command not found. Try <code>help</code>.`;
    }
    terminalBody.appendChild(out);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  };

  terminalForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!terminalInput) return;
    runTerminalCommand(terminalInput.value);
    terminalInput.value = "";
  });

  terminalInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      if (commandHistory.length === 0) return;
      e.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      terminalInput.value = commandHistory[historyIndex] || "";
    } else if (e.key === "ArrowDown") {
      if (commandHistory.length === 0) return;
      e.preventDefault();
      historyIndex = Math.min(commandHistory.length, historyIndex + 1);
      terminalInput.value = commandHistory[historyIndex] || "";
    } else if (e.key === "Tab") {
      const partial = terminalInput.value.trim().toLowerCase();
      if (!partial) return;
      const allCmds = [...Object.keys(terminalCommands), "clear"];
      const match = allCmds.find((c) => c.startsWith(partial));
      if (match) {
        e.preventDefault();
        terminalInput.value = match;
      }
    }
  });

  quickCmdBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-cmd") || "";
      runTerminalCommand(cmd);
      terminalInput?.focus();
    });
  });

  terminalReset?.addEventListener("click", () => {
    if (terminalBody) {
      terminalBody.innerHTML = initialTerminalHTML;
      terminalBody.scrollTop = 0;
    }
  });

  // =========================================================================
  // 6. Interactive CI/CD Pipeline Stage Selector
  // =========================================================================
  const stageButtons = document.querySelectorAll(".pipeline-stage");
  const stageBadge = document.getElementById("stageBadge");
  const stageTitle = document.getElementById("stageTitle");
  const stageDesc = document.getElementById("stageDesc");
  const stageTools = document.getElementById("stageTools");

  const stageData = {
    code: {
      badge: "Stage 01 • Source Control",
      title: "Version Control & Clean Commits",
      desc: "Structured branching workflows, meaningful commit history, environment variable hygiene (.env separation), and pre-merge automated linting to catch issues before code enters CI.",
      tools: ["Git", "GitHub", "ShellCheck", "Branch Protection"],
    },
    build: {
      badge: "Stage 02 • Continuous Integration",
      title: "Automated Testing & Verification",
      desc: "Every push triggers GitHub Actions workflows to install dependencies cleanly, run unit and integration checks, validate YAML/Dockerfiles, and produce reproducible build artifacts.",
      tools: ["GitHub Actions", "YAML Workflows", "Unit Tests", "Build Cache"],
    },
    container: {
      badge: "Stage 03 • Packaging",
      title: "Slim Multi-Stage Container Images",
      desc: "Packaging applications inside minimal, non-root Docker images with multi-stage builds, deterministic tags, and isolated Compose networks for parity across dev and production.",
      tools: ["Docker", "Multi-stage Builds", "Docker Compose", "Container Registry"],
    },
    deploy: {
      badge: "Stage 04 • Delivery & Observability",
      title: "Automated Rollouts & Health Monitoring",
      desc: "Serving traffic behind Nginx reverse proxies on hardened Linux hosts, verifying container health endpoints, and tracking system metrics and logs for rapid troubleshooting.",
      tools: ["Linux / Ubuntu", "Nginx", "systemd", "Prometheus & Grafana"],
    },
  };

  const activatePipelineStage = (btn) => {
    const key = btn.getAttribute("data-stage");
    const info = key ? stageData[key] : null;
    if (!info) return;

    stageButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    if (stageBadge) stageBadge.textContent = info.badge;
    if (stageTitle) stageTitle.textContent = info.title;
    if (stageDesc) stageDesc.textContent = info.desc;
    if (stageTools) {
      stageTools.innerHTML = info.tools
        .map((tool) => `<span class="tech-tag">${escapeHTML(tool)}</span>`)
        .join("");
    }
  };

  stageButtons.forEach((btn) => {
    btn.addEventListener("click", () => activatePipelineStage(btn));
  });

  const simulatePipelineBtn = document.getElementById("simulatePipelineBtn");
  const pipelineRunStatus = document.getElementById("pipelineRunStatus");
  let pipelineTimer = null;

  simulatePipelineBtn?.addEventListener("click", () => {
    if (pipelineTimer) {
      clearInterval(pipelineTimer);
      pipelineTimer = null;
    }

    const stages = Array.from(stageButtons);
    let idx = 0;
    simulatePipelineBtn.disabled = true;

    const stepStage = () => {
      const btn = stages[idx];
      if (!btn) return;
      activatePipelineStage(btn);
      const name = btn.querySelector(".stage-name")?.textContent || `Stage ${idx + 1}`;
      if (pipelineRunStatus) {
        pipelineRunStatus.textContent = `Running: ${name}...`;
      }
      idx++;
      if (idx >= stages.length) {
        clearInterval(pipelineTimer);
        pipelineTimer = null;
        setTimeout(() => {
          if (pipelineRunStatus) pipelineRunStatus.textContent = "Passed (4/4 stages)";
          simulatePipelineBtn.disabled = false;
          showToast("CI/CD pipeline simulation passed!");
        }, 700);
      }
    };

    stepStage();
    pipelineTimer = setInterval(stepStage, 950);
  });

  // =========================================================================
  // 7. Skills (Category + Search) & Projects Filtering
  // =========================================================================
  const skillFilterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  const skillSearchInput = document.getElementById("skillSearch");
  const skillsEmptyMsg = document.getElementById("skillsEmptyMsg");
  let activeSkillCategory = "all";

  const applySkillFilters = () => {
    const query = (skillSearchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    skillCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      const text = (card.textContent || "").toLowerCase();
      const matchCat = activeSkillCategory === "all" || cat === activeSkillCategory;
      const matchQuery = !query || text.includes(query);
      const show = matchCat && matchQuery;

      card.classList.toggle("hidden", !show);
      if (show) {
        card.classList.add("visible");
        visibleCount++;
      }
    });

    if (skillsEmptyMsg) {
      skillsEmptyMsg.classList.toggle("hidden", visibleCount > 0);
    }
  };

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSkillCategory = btn.getAttribute("data-filter") || "all";
      skillFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applySkillFilters();
    });
  });

  skillSearchInput?.addEventListener("input", applySkillFilters);

  const projFilterBtns = document.querySelectorAll(".proj-filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  projFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-proj-filter");
      projFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-proj-category");
        const match = filter === "all" || category === filter;
        card.classList.toggle("hidden", !match);
        if (match) card.classList.add("visible");
      });
    });
  });

  // =========================================================================
  // 8. Project Architecture & Snippet Modal
  // =========================================================================
  const archModal = document.getElementById("archModal");
  const modalClose = document.getElementById("modalClose");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalFlow = document.getElementById("modalFlow");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTabs = document.querySelectorAll(".modal-tab");
  const modalOverviewPane = document.getElementById("modalOverviewPane");
  const modalSnippetPane = document.getElementById("modalSnippetPane");
  const modalSnippetFile = document.getElementById("modalSnippetFile");
  const modalSnippetCode = document.getElementById("modalSnippetCode");
  const copySnippetBtn = document.getElementById("copySnippetBtn");
  const viewArchBtns = document.querySelectorAll(".view-arch-btn");

  const projectArchitectures = {
    "cicd-pipeline": {
      badge: "CI/CD Workflow • GitHub Actions",
      title: "Automated Docker CI/CD Pipeline",
      summary:
        "Designed to eliminate manual server builds by automating linting, testing, image tagging, and container registry publishing on every push to main.",
      flow: ["Git Push", "Lint & Tests", "Multi-stage Docker Build", "Registry Push", "Server Pull & Restart"],
      highlights: [
        "Separates build dependencies from the final runtime image to shrink image size.",
        "Tags images with both commit SHA and latest for fast rollbacks.",
        "Uses encrypted repository secrets for registry authentication.",
      ],
      filename: ".github/workflows/docker-ci.yml",
      snippet: `name: Build & Push Docker Image
on:
  push:
    branches: [ "main" ]

jobs:
  build-and-push:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Tests & Lint
        run: npm ci && npm test
      - name: Build & Tag Image
        run: |
          docker build -t ghcr.io/\${{ github.repository }}:\${{ github.sha }} .
          docker tag ghcr.io/\${{ github.repository }}:\${{ github.sha }} ghcr.io/\${{ github.repository }}:latest`,
    },
    "multi-tier": {
      badge: "Container Stack • Docker Compose",
      title: "Containerized Multi-Tier Web Stack",
      summary:
        "Reproducible local and staging environment isolating web proxy, application tier, and persistent database services behind a private Docker bridge network.",
      flow: ["Client HTTPS", "Nginx Reverse Proxy", "App Container", "PostgreSQL Volume"],
      highlights: [
        "Only Nginx exposes host ports; API and database remain on internal bridge network.",
        "Named volumes ensure database state survives container rebuilds.",
        "Service startup order guarded via Docker Compose healthchecks.",
      ],
      filename: "docker-compose.yml",
      snippet: `services:
  proxy:
    image: nginx:alpine
    ports: ["80:80"]
    depends_on:
      app:
        condition: service_healthy
    networks: [app-net]

  app:
    build: .
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost:3000/health"]
      interval: 15s
    networks: [app-net]

networks:
  app-net:
    driver: bridge`,
    },
    "server-health": {
      badge: "Linux Automation • Bash & Python",
      title: "Linux Server Health & Backup CLI",
      summary:
        "Scheduled operational script for monitoring host utilization, compressing critical directories, rotating old archives, and writing clean audit logs.",
      flow: ["systemd Timer", "Collect CPU/RAM/Disk", "Threshold Check", "Tar/Gzip Backup", "Log Rotation"],
      highlights: [
        "Strict Bash error handling (set -euo pipefail) to fail loudly on partial backups.",
        "Configurable retention policy prevents backup storage exhaustion.",
        "Runs non-interactively on a predictable systemd timer schedule.",
      ],
      filename: "scripts/health-backup.sh",
      snippet: `#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="/var/backups/app"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
DISK_PCT="$(df -P / | awk 'NR==2 {gsub("%",""); print $5}')"

echo "[\${TIMESTAMP}] Root disk usage: \${DISK_PCT}%"
mkdir -p "\${BACKUP_DIR}"
tar -czf "\${BACKUP_DIR}/etc_\${TIMESTAMP}.tar.gz" /etc/nginx
find "\${BACKUP_DIR}" -type f -mtime +7 -delete`,
    },
  };

  const setModalTab = (tabName) => {
    modalTabs.forEach((t) => {
      const active = t.getAttribute("data-modal-tab") === tabName;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    modalOverviewPane?.classList.toggle("hidden", tabName !== "overview");
    modalSnippetPane?.classList.toggle("hidden", tabName !== "snippet");
  };

  modalTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setModalTab(tab.getAttribute("data-modal-tab") || "overview");
    });
  });

  const toggleModal = (open) => {
    if (!archModal) return;
    archModal.classList.toggle("open", open);
    archModal.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  viewArchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const data = key ? projectArchitectures[key] : null;
      if (!data) return;

      if (modalBadge) modalBadge.textContent = data.badge;
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalSummary) modalSummary.textContent = data.summary;
      if (modalFlow) {
        modalFlow.innerHTML = data.flow
          .map((node, i) =>
            i < data.flow.length - 1
              ? `<span class="arch-node">${escapeHTML(node)}</span><span class="arch-arrow">&rarr;</span>`
              : `<span class="arch-node">${escapeHTML(node)}</span>`
          )
          .join("");
      }
      if (modalHighlights) {
        modalHighlights.innerHTML = data.highlights
          .map((item) => `<li>${escapeHTML(item)}</li>`)
          .join("");
      }
      if (modalSnippetFile) modalSnippetFile.textContent = data.filename;
      if (modalSnippetCode) modalSnippetCode.textContent = data.snippet;

      setModalTab("overview");
      toggleModal(true);
    });
  });

  copySnippetBtn?.addEventListener("click", async () => {
    const code = modalSnippetCode?.textContent || "";
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      showToast("Config snippet copied!");
    } catch {
      showToast("Select and copy the snippet manually.");
    }
  });

  // Quick Copy URL buttons in Contact cards
  document.querySelectorAll(".copy-link-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast("URL copied to clipboard!");
      } catch {
        showToast(text);
      }
    });
  });

  // Glass Card Radial Spotlight Effect
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (isMotionReduced) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  modalClose?.addEventListener("click", () => toggleModal(false));
  modalCloseBtn?.addEventListener("click", () => toggleModal(false));
  archModal?.addEventListener("click", (e) => {
    if (e.target === archModal) toggleModal(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleModal(false);
      setDrawerState(false);
      setOptionsPanelOpen(false);
    }
  });

  // =========================================================================
  // 9. Contact Form
  // =========================================================================
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("senderName");
    const topicSelect = document.getElementById("inquiryTopic");
    const emailInput = document.getElementById("senderEmail");
    const msgInput = document.getElementById("senderMessage");

    const name = nameInput?.value.trim() || "";
    const topic = topicSelect?.value || "General Inquiry";
    const email = emailInput?.value.trim() || "";
    const message = msgInput?.value.trim() || "";

    if (!name || !email || !message) {
      if (formStatus) formStatus.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      if (formStatus) formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    const formatted = `Hi Muhammad Abdullah Iqbal,\n\nTopic: ${topic}\nFrom: ${name} (${email})\n\n${message}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(formatted);
        if (formStatus) {
          formStatus.textContent =
            `Message copied (${topic})! Click "Message on LinkedIn" to paste and send.`;
        }
        showToast("Message copied to clipboard!");
      } else {
        if (formStatus) {
          formStatus.textContent =
            `Message validated (${topic})! Click "Message on LinkedIn" to send it directly.`;
        }
        showToast("Message ready — connect via LinkedIn!");
      }
      contactForm.reset();
    } catch {
      if (formStatus) {
        formStatus.textContent =
          "Message ready! Click 'Message on LinkedIn' to reach Muhammad Abdullah Iqbal.";
      }
      showToast("Message validated!");
    }
  });

  // =========================================================================
  // 10. Ambient Midnight Navy Constellation Canvas
  // =========================================================================
  const canvas = document.getElementById("bgCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(Math.floor((width * height) / 26000), 48);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        cyan: Math.random() > 0.5,
      }));
    };

    const draw = () => {
      if (!ctx || isMotionReduced) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan ? "rgba(34, 211, 238, 0.55)" : "rgba(59, 130, 246, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / 135) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    toggleCanvasAnimation = (active) => {
      if (!active) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (ctx) ctx.clearRect(0, 0, width, height);
      } else if (!rafId) {
        resizeCanvas();
        draw();
      }
    };

    resizeCanvas();
    if (!isMotionReduced) {
      draw();
    }

    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId && !isMotionReduced) {
        draw();
      }
    });
  }
});
