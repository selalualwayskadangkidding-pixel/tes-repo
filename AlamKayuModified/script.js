// ===== DARK MODE TOGGLE =====
const darkModeToggle = document.getElementById("darkModeToggle");
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem("theme") || "light";
htmlElement.setAttribute("data-theme", savedTheme);
updateDarkModeButton(savedTheme);

if (darkModeToggle) {
  darkModeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateDarkModeButton(newTheme);
  });
}

function updateDarkModeButton(theme) {
  if (!darkModeToggle) return;
  darkModeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

// ===== MOBILE NAVIGATION TOGGLE =====
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("active");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    });
  });

  document.addEventListener("click", (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    }
  });
}

// ===== SCROLL ANIMATION =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("animate");
      }, index * 100);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
  const keunggulanCards = document.querySelectorAll(".keunggulan-card");
  const produkCards = document.querySelectorAll(".produk-card");
  const testimoniCards = document.querySelectorAll(".testimoni-card");
  keunggulanCards.forEach((card) => observer.observe(card));
  produkCards.forEach((card) => observer.observe(card));
  testimoniCards.forEach((card) => observer.observe(card));
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== ARTIKEL: FILTER & MODAL =====
const searchInput = document.getElementById("searchInput");
const categoryChips = document.querySelectorAll(".chip[data-category]");
const articleCards = document.querySelectorAll(".article-card");
const modal = document.getElementById("articleModal");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

function applyFilter() {
  const keyword = (searchInput?.value || "").toLowerCase();
  const activeChip = Array.from(categoryChips).find((c) => c.classList.contains("active"));
  const cat = activeChip ? activeChip.dataset.category : "all";

  articleCards.forEach((card) => {
    const title = card.dataset.title.toLowerCase();
    const category = card.dataset.category;
    const matchText = title.includes(keyword);
    const matchCat = cat === "all" || cat === category;
    card.style.display = matchText && matchCat ? "grid" : "none";
  });
}

categoryChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    categoryChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    applyFilter();
  });
});

searchInput?.addEventListener("input", applyFilter);

document.querySelectorAll("[data-modal-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".article-card");
    if (!card || !modal) return;
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalMeta.textContent = `${card.dataset.category} • ${card.querySelector(".article-meta span:last-child").textContent}`;
    modalBody.textContent = btn.getAttribute("data-content");
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

function hideModal() {
  modal?.classList.remove("active");
  document.body.style.overflow = "";
}

closeModal?.addEventListener("click", hideModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) hideModal();
});
