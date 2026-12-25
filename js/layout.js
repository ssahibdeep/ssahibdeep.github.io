/* ==========================================================================
   Shared Site Configuration, Navigation, Footer & Theme Comparison Switcher
   Edit SITE_CONFIG below to update links and defaults across all pages.
   ========================================================================== */

const SITE_CONFIG = {
  name: "Sahibdeep Singh",
  githubUsername: "ssahibdeep",
  email: "sahib@unc.edu",
  linkedinUrl: "https://www.linkedin.com/in/sahibdeep-singh-7ba7912a5", // Replace when ready
  cvPath: "assets/docs/Sahibdeep_Singh_CV.pdf",

  // Theme Preview Settings
  // Options: "swiss" | "bauhaus" | "obsidian" | "midnight" | "plum"
  defaultTheme: "swiss",
  enableThemePreview: true, // Set to false once you finalize your preferred theme

  navItems: [
    { label: "About", href: "index.html", page: "about" },
    { label: "Research", href: "research.html", page: "research" },
    { label: "Projects", href: "projects.html", page: "projects" },
    { label: "Interests", href: "interests.html", page: "interests" }
  ]
};

const THEMES = [
  { id: "swiss", label: "Swiss", bg: "#F8F9FA", accent: "#1D3557" },
  { id: "bauhaus", label: "Bauhaus", bg: "#FFFFFF", accent: "#C42B23" },
  { id: "obsidian", label: "Obsidian", bg: "#111214", accent: "#E0A346" },
  { id: "midnight", label: "Midnight", bg: "#0B111B", accent: "#38BDF8" },
  { id: "plum", label: "Plum", bg: "#FCFBFC", accent: "#7C2253" }
];

const THEME_STORAGE_KEY = "ssahibdeep_theme_preview_v2";

function getActiveTheme() {
  if (!SITE_CONFIG.enableThemePreview) {
    return SITE_CONFIG.defaultTheme;
  }
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  const validIds = THEMES.map((t) => t.id);
  return validIds.includes(saved) ? saved : SITE_CONFIG.defaultTheme;
}

function applyTheme(themeId) {
  document.documentElement.setAttribute("data-theme", themeId);
  if (SITE_CONFIG.enableThemePreview) {
    localStorage.setItem(THEME_STORAGE_KEY, themeId);
  }
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    const isActive = btn.dataset.themeOption === themeId;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function renderHeader() {
  const headerSlot = document.getElementById("site-header");
  if (!headerSlot) return;

  const currentPage = document.body.dataset.page || "about";

  const navLinksMarkup = SITE_CONFIG.navItems
    .map((item) => {
      const isActive = item.page === currentPage;
      return `<li><a href="${item.href}" class="${isActive ? "active" : ""}"${isActive ? ' aria-current="page"' : ""}>${item.label}</a></li>`;
    })
    .join("");

  headerSlot.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header class="site-header">
      <div class="container nav-inner">
        <a class="site-brand" href="index.html">${SITE_CONFIG.name}</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
          Menu
        </button>
        <nav aria-label="Primary navigation">
          <ul class="nav-links" id="primary-nav">
            ${navLinksMarkup}
            <li class="nav-cv-item"><a class="nav-cv" href="${SITE_CONFIG.cvPath}" target="_blank" rel="noopener">CV ↗</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;

  const toggleBtn = headerSlot.querySelector(".nav-toggle");
  const navList = headerSlot.querySelector("#primary-nav");

  if (toggleBtn && navList) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "Close" : "Menu";
    });
  }
}

function renderFooter() {
  const footerSlot = document.getElementById("site-footer");
  if (!footerSlot) return;

  const year = new Date().getFullYear();
  const githubUrl = `https://github.com/${SITE_CONFIG.githubUsername}`;

  footerSlot.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-inner">
        <span>© ${year} ${SITE_CONFIG.name}</span>
        <div class="footer-links">
          <a href="mailto:${SITE_CONFIG.email}">Email</a>
          <a href="${githubUrl}" target="_blank" rel="noopener">GitHub</a>
          <a href="${SITE_CONFIG.linkedinUrl}" target="_blank" rel="noopener">LinkedIn</a>
          <a href="${SITE_CONFIG.cvPath}" target="_blank" rel="noopener">CV</a>
        </div>
      </div>
    </footer>
  `;
}

function renderThemeSwitcher() {
  if (!SITE_CONFIG.enableThemePreview) return;

  const switcher = document.createElement("aside");
  switcher.className = "theme-switcher";
  switcher.setAttribute("aria-label", "Theme comparison switcher");

  const buttonsMarkup = THEMES.map(
    (theme) => `
      <button type="button" class="theme-btn" data-theme-option="${theme.id}" aria-pressed="false">
        <span class="theme-swatch" style="background:linear-gradient(135deg, ${theme.bg} 50%, ${theme.accent} 50%);"></span>
        <span>${theme.label}</span>
      </button>
    `
  ).join("");

  switcher.innerHTML = `
    <span class="theme-switcher-label">Theme</span>
    ${buttonsMarkup}
  `;

  document.body.appendChild(switcher);

  switcher.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeOption));
  });
}

function wireDynamicLinks() {
  const githubUrl = `https://github.com/${SITE_CONFIG.githubUsername}`;

  document.querySelectorAll("[data-github-profile]").forEach((el) => {
    el.href = githubUrl;
  });

  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.href = `mailto:${SITE_CONFIG.email}`;
  });

  document.querySelectorAll("[data-linkedin-link]").forEach((el) => {
    el.href = SITE_CONFIG.linkedinUrl;
  });

  document.querySelectorAll("[data-cv-link]").forEach((el) => {
    el.href = SITE_CONFIG.cvPath;
  });
}

function wireProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll("[data-category]");
  if (!filterButtons.length || !projectItems.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));
      projectItems.forEach((item) => {
        const categories = item.dataset.category.split(" ");
        const show = selected === "all" || categories.includes(selected);
        item.style.display = show ? "" : "none";
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  renderThemeSwitcher();
  wireDynamicLinks();
  wireProjectFilters();
  applyTheme(getActiveTheme());
});
