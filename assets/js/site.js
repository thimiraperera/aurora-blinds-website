/* Scripts used on every page */

// Website root folder, worked out from this file's address
const siteRoot = new URL("../../", document.currentScript.src);

// True when the visitor asked their device for less motion
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Blocks that fade in while scrolling
const fadeBlocks = `
  .section-title, .section-intro, .intro-title, .step, .product-card,
  .photo-story-text, .project-photo, .gallery-photo, .testimonial-slider,
  .question, .image-text > *, .info-card, .stats-grid > *, .contact-card,
  .contact-form > *, .contact-banner-content, .post-card, .guide-step,
  .guide-box, .guide-card
`;

// Pages shown in the search box
const searchPages = [
  { title: "Home", path: "", words: "blinds calgary shades" },
  { title: "Products", path: "products/", words: "shop order price sample" },
  { title: "Roller Blinds", path: "roller-blinds/", words: "shades blockout light filtering" },
  { title: "Zebra Blinds", path: "zebra-blinds/", words: "shades blackout light filter" },
  { title: "Gallery", path: "gallery/", words: "photos projects" },
  { title: "DIY Guides", path: "guides/", words: "installation help" },
  { title: "How to Measure", path: "how-to-measure/", words: "width height window size" },
  { title: "How to Install", path: "how-to-install/", words: "brackets chain tools" },
  { title: "About Us", path: "about/", words: "company vision mission shipping" },
  { title: "Contact", path: "contact/", words: "phone email address location map" },
  { title: "Blog", path: "blog/", words: "news posts" },
  { title: "Day-Night Cellular Shade", path: "day-night-cellular-shade/", words: "blog" },
  { title: "Zebra Blind split for window use", path: "zebra-blind-split-for-window-use/", words: "blog" },
  { title: "Stylish Roller Blind", path: "window-blind-trends-winter/", words: "blog" },
  { title: "Motorized Zebra Blind", path: "what-curtains-study/", words: "blog" },
  { title: "Cordless Duo-Roller Shades", path: "clever-storage-solutions/", words: "blog" },
  { title: "Crowfoot Library – Motorized", path: "timber-shutters-investment-home/", words: "blog" }
];


// Open and close the menu on tablet and mobile
function setupMenu() {
  const menu = document.querySelector(".main-menu");
  const menuButton = document.querySelector(".menu-button");

  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });

  menu.querySelectorAll(".submenu-button").forEach((button) => {
    button.addEventListener("click", () => {
      const isOpen = button.parentElement.classList.toggle("is-open");
      button.setAttribute("aria-expanded", isOpen);
    });
  });

  function closeMenus() {
    menu.classList.remove("is-open");
    menu.querySelectorAll(".is-open").forEach((item) => item.classList.remove("is-open"));
    document.querySelectorAll(".menu-button, .submenu-button").forEach((button) => {
      button.setAttribute("aria-expanded", false);
    });
  }

  // Close with the Escape key, and keep the keyboard position on a visible button
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openItem = document.activeElement.closest(".menu-item.is-open");
    const isMobileMenu = menu.classList.contains("is-open");
    closeMenus();
    if (isMobileMenu) menuButton.focus();
    else if (openItem) openItem.querySelector(".submenu-button").focus();
  });

  // Close with a click outside the header
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenus();
  });

  // Close a submenu when the Tab key moves out of it
  document.addEventListener("keyup", (event) => {
    if (event.key !== "Tab") return;
    menu.querySelectorAll(".menu-item.is-open").forEach((item) => {
      if (item.contains(document.activeElement)) return;
      item.classList.remove("is-open");
      item.querySelector(".submenu-button").setAttribute("aria-expanded", false);
    });
  });

  // Some browsers keep the page as it was, so the Back button would show an open menu
  window.addEventListener("pagehide", closeMenus);
}


// Highlight the current page in the menu
function markCurrentPage() {
  const currentAddress = location.origin + location.pathname.replace("index.html", "");

  document.querySelectorAll(".main-menu a").forEach((link) => {
    if (link.href !== currentAddress) return;
    link.setAttribute("aria-current", "page");
    link.closest(".menu-item").classList.add("is-active");
  });
}


// Search box: filters the page list while typing
function setupSearch() {
  const searchBox = document.querySelector(".search-box");
  const input = searchBox.querySelector(".search-input");
  const results = searchBox.querySelector(".search-results");

  function showResults() {
    const text = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!text) return;

    const matches = searchPages.filter((page) => {
      return (page.title + " " + page.words).toLowerCase().includes(text);
    });

    matches.forEach((page) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = new URL(page.path, siteRoot);
      link.textContent = page.title;
      item.append(link);
      results.append(item);
    });

    if (matches.length === 0) {
      const item = document.createElement("li");
      item.textContent = "No pages found.";
      results.append(item);
    }
  }

  document.querySelector(".search-button").addEventListener("click", () => searchBox.showModal());
  searchBox.querySelector(".search-close").addEventListener("click", () => searchBox.close());
  input.addEventListener("input", showResults);

  // Enter key opens the first result
  input.addEventListener("keydown", (event) => {
    const firstResult = results.querySelector("a");
    if (event.key === "Enter" && firstResult) firstResult.click();
  });
}


// Back to top button
function setupBackToTop() {
  const button = document.querySelector(".back-to-top");

  window.addEventListener("scroll", () => {
    button.classList.toggle("is-visible", window.scrollY > 400);
  }, { passive: true });

  button.addEventListener("click", () => window.scrollTo({ top: 0 }));
}


// Run an action once, when an element appears on the screen.
// Elements that appear together are numbered 0, 1, 2...
function onFirstView(elements, action) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
      action(entry.target, index);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -60px" });

  elements.forEach((element) => observer.observe(element));
}


// Fade in blocks one after another. Blocks already on the screen stay as they are.
function setupFadeIn() {
  if (lessMotion) return;

  const blocks = [...document.querySelectorAll(fadeBlocks)].filter((block) => {
    return block.getBoundingClientRect().top > window.innerHeight;
  });

  blocks.forEach((block) => block.classList.add("fade-ready"));
  onFirstView(blocks, (block, index) => {
    block.style.animationDelay = `${index * 0.08}s`;
    block.classList.add("is-visible");
  });
}


// Count up the numbers marked with data-count
function setupCounters() {
  if (lessMotion) return;
  const duration = 1500;

  onFirstView(document.querySelectorAll("[data-count]"), (number) => {
    const target = Number(number.dataset.count);
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const slowEnd = 1 - (1 - progress) ** 3;
      number.textContent = Math.round(target * slowEnd);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
}


// Keep the year in the footer up to date
function updateYear() {
  document.querySelector(".current-year").textContent = new Date().getFullYear();
}


setupMenu();
markCurrentPage();
setupSearch();
setupBackToTop();
setupFadeIn();
setupCounters();
updateYear();
