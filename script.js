/* =========================================================================
   EASY-UPDATE CONFIGURATION
   Edit ONLY this CONFIG object to update your entire portfolio website.
   ========================================================================= */
const CONFIG = {
  developerName: "Nitesh Kurmi",
  developerRole: "App Developer",
  heroBadge: "Independent App Developer",
  heroSubtitle:
    "I'm an independent Android and Flutter developer creating useful applications, thoughtful utilities, and engaging mobile experiences built for everyday life.",
  aboutText:
    "Hi, I'm Nitesh Kurmi, an independent app developer focused on Flutter and Android development. I enjoy turning simple ideas into clean, fast, and reliable mobile apps—putting creativity, functionality, and user experience first.",
  footerTagline: "Building a smarter, more helpful digital world.",
  contactEmail: "hello@example.com",
  contactMessage:
    "Have a question, feature suggestion, bug report, or collaboration idea? Reach out directly via email or connect with me on social media.",
  copyrightYear: "2026",
  privacyUrl: "#privacy",
  termsUrl: "#terms",

  // Core Skills displayed in the About card
  skills: ["Flutter", "Dart", "Android", "Kotlin", "UI/UX Design", "Firebase"],

  // Upcoming Projects checklist
  upcomingProjects: [
    "Advanced MBBS PYQ App",
    "More Fun Arcade Games",
    "Minimal Productivity Tools",
    "Cross-Platform Flutter Utilities"
    "much more💝"
  ],

  // Latest Updates / Changelog
  updates: [
    {
      date: "Dec 19, 2026",
      title: "Event Countdown v1.0 Released!",
      description: "Now available with a refreshed dark UI, custom reminders, and smoother animations."
    },
    {
      date: "Dec 10, 2026",
      title: "Rocket Escape Beta Testing",
      description: "Fine-tuning endless arcade physics and leaderboard support before public launch."
    }
  ],

  // Applications Showcase
  // Status options: "Published" | "In Development" | "Available Soon"
  apps: [
    {
      name: "Event Countdown",
      description: "Track important dates, exams, and milestones with clean widgets and smart alerts.",
      category: "Productivity",
      status: "Published",
      icon: "📅",
      iconBg: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.example.eventcountdown"
    },
    {
      name: "Number Recall",
      description: "Train your short-term memory, test your focus, and beat your personal high score.",
      category: "Games",
      status: "In Development",
      icon: "🧠",
      iconBg: "linear-gradient(135deg, #0ea5e9, #2563eb)",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.example.numberrecall"
    },
    {
      name: "Rocket Escape",
      description: "Fast-paced endless arcade game with crisp controls and rising challenges.",
      category: "Games",
      status: "In Development",
      icon: "🚀",
      iconBg: "linear-gradient(135deg, #f97316, #ec4899)",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.example.rocketescape"
    },
    {
      name: "MBBS PYQs",
      description: "Organized past year question papers and quick revision tools for MBBS students.",
      category: "Utilities",
      status: "Available Soon",
      icon: "🩺",
      iconBg: "linear-gradient(135deg, #ef4444, #b91c1c)",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.example.mbbspyq"
    }
  ],

  // Social Media & Community Links
  socials: [
    {
      id: "telegram",
      name: "Telegram Channel",
      handle: "@niteshapps",
      url: "https://t.me/NEETUG_UPDATEE",
      gradient: "linear-gradient(135deg, #229ED9, #0077b5)",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "@nitesh.dev",
      url: "https://instagram.com/yourhandle",
      gradient: "linear-gradient(135deg, #f58529, #dd2a7b, #8134af)",
      icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "Dev Logs & Demos",
      url: "https://youtube.com/@yourchannel",
      gradient: "linear-gradient(135deg, #ff0000, #b91c1c)",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
    },
    {
      id: "facebook",
      name: "Facebook",
      handle: "Official Page",
      url: "https://facebook.com/yourpage",
      gradient: "linear-gradient(135deg, #1877f2, #1d4ed8)",
      icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`
    }
  ]
};

/* =========================================================================
   RENDER LOGIC (No need to edit below this line)
   ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  applyTextConfig();
  renderFiltersAndApps();
  renderSkills();
  renderUpcoming();
  renderUpdates();
  renderSocials();
  setupInteractions();
});

function applyTextConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (CONFIG[key]) el.textContent = CONFIG[key];
  });

  const emailLink = document.getElementById("contactEmailLink");
  const primaryMailBtn = document.getElementById("primaryMailBtn");
  if (emailLink) {
    emailLink.textContent = CONFIG.contactEmail;
    emailLink.href = `mailto:${CONFIG.contactEmail}`;
  }
  if (primaryMailBtn) {
    primaryMailBtn.href = `mailto:${CONFIG.contactEmail}`;
  }

  const copyEl = document.getElementById("copyrightText");
  if (copyEl) {
    copyEl.textContent = `© ${CONFIG.copyrightYear} ${CONFIG.developerName}. All rights reserved.`;
  }

  const privacy = document.getElementById("privacyLink");
  const terms = document.getElementById("termsLink");
  if (privacy) privacy.href = CONFIG.privacyUrl;
  if (terms) terms.href = CONFIG.termsUrl;
}

function getStatusMeta(status) {
  const normalized = (status || "").toLowerCase();
  if (normalized.includes("published")) {
    return { cls: "status-published", label: "✓ Published" };
  }
  if (normalized.includes("soon")) {
    return { cls: "status-soon", label: "◷ Available Soon" };
  }
  return { cls: "status-development", label: "+ In Development" };
}

function renderFiltersAndApps() {
  const filterWrap = document.getElementById("categoryFilters");
  const categories = ["All", ...new Set(CONFIG.apps.map((app) => app.category))];

  filterWrap.innerHTML = categories
    .map(
      (cat, idx) =>
        `<button type="button" class="filter-btn ${idx === 0 ? "active" : ""}" data-category="${cat}">${cat}</button>`
    )
    .join("");

  renderApps("All");

  filterWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filterWrap.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderApps(btn.dataset.category);
  });
}

function renderApps(category) {
  const grid = document.getElementById("appsGrid");
  const list =
    category === "All"
      ? CONFIG.apps
      : CONFIG.apps.filter((app) => app.category === category);

  const playSvg = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z"/></svg>`;

  grid.innerHTML = list
    .map((app) => {
      const badge = getStatusMeta(app.status);
      return `
        <article class="app-card">
          <div class="app-card-top">
            <div class="app-icon" style="background: ${app.iconBg};" aria-hidden="true">
              ${app.icon}
            </div>
            <div class="app-meta">
              <div class="app-category">${app.category}</div>
              <h3 class="app-name">${app.name}</h3>
              <p class="app-desc">${app.description}</p>
            </div>
          </div>
          <div class="app-card-bottom">
            <span class="status-badge ${badge.cls}">${badge.label}</span>
            <a href="${app.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="play-btn" aria-label="View ${app.name} on Google Play">
              ${playSvg} Play Store
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSkills() {
  const el = document.getElementById("skillsList");
  if (!el) return;
  el.innerHTML = CONFIG.skills.map((s) => `<span class="skill-chip">${s}</span>`).join("");
}

function renderUpcoming() {
  const el = document.getElementById("upcomingList");
  if (!el) return;
  el.innerHTML = CONFIG.upcomingProjects
    .map((item) => `<li><span class="check-dot" aria-hidden="true">✓</span><span>${item}</span></li>`)
    .join("");
}

function renderUpdates() {
  const el = document.getElementById("updatesList");
  if (!el) return;
  el.innerHTML = CONFIG.updates
    .map(
      (u) => `
      <div class="update-item">
        <span class="update-date">${u.date}</span>
        <div class="update-title">${u.title}</div>
        <p class="update-desc">${u.description}</p>
      </div>
    `
    )
    .join("");
}

function renderSocials() {
  const socialGrid = document.getElementById("socialGrid");
  if (socialGrid) {
    socialGrid.innerHTML = CONFIG.socials
      .map(
        (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-card" aria-label="${s.name}">
          <div class="social-icon-box" style="background: ${s.gradient};">
            ${s.icon}
          </div>
          <div class="social-card-info">
            <div class="social-name">${s.name}</div>
            <div class="social-handle">${s.handle}</div>
          </div>
          <span class="social-arrow" aria-hidden="true">→</span>
        </a>
      `
      )
      .join("");
  }

  const iconMarkup = CONFIG.socials
    .map(
      (s) =>
        `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="icon-circle" aria-label="${s.name}" title="${s.name}">${s.icon}</a>`
    )
    .join("");

  ["headerSocials", "contactSocials", "footerSocials"].forEach((id) => {
    const target = document.getElementById(id);
    if (target) target.innerHTML = iconMarkup;
  });
}

function setupInteractions() {
  // Mobile menu toggle
  const toggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  if (toggle && navMenu) {
    toggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-pills .nav-link");
  window.addEventListener(
    "scroll",
    () => {
      let current = "home";
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 160) {
          current = sec.getAttribute("id");
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.contactEmail);
        showToast("Email copied to clipboard!");
      } catch {
        showToast("Email: " + CONFIG.contactEmail);
      }
    });
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }
}
