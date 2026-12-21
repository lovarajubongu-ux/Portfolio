"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const backToTop = document.querySelector(".floating-top");
const themeToggle = document.querySelector(".theme-toggle");
const themeToggleLabel = themeToggle?.querySelector(".theme-toggle-label");
const sunIcon = themeToggle?.querySelector(".theme-icon-sun");
const moonIcon = themeToggle?.querySelector(".theme-icon-moon");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  themeToggle?.setAttribute("aria-pressed", String(isLight));
  themeToggle?.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);
  if (themeToggleLabel) themeToggleLabel.textContent = isLight ? "Dark mode" : "Light mode";
  if (sunIcon) sunIcon.hidden = isLight;
  if (moonIcon) moonIcon.hidden = !isLight;
  if (themeColor) themeColor.content = isLight ? "#f4f7fb" : "#080b14";
}

let savedTheme = "dark";
try {
  savedTheme = window.localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
  console.warn("Unable to read the saved theme preference.", error);
}
applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(nextTheme);
  try {
    window.localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    console.warn("Unable to save the theme preference.", error);
  }
});

document.querySelectorAll(".skills-grid, .projects-grid").forEach((group) => {
  [...group.children].forEach((card, index) => {
    card.style.setProperty("--reveal-delay", `${index * 85}ms`);
  });
});

function setMenuOpen(isOpen) {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navMenu.classList.toggle("is-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (!navMenu?.classList.contains("is-open")) return;
  if (!navMenu.contains(event.target) && !menuToggle?.contains(event.target)) setMenuOpen(false);
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--pointer-x");
      card.style.removeProperty("--pointer-y");
    });
  });
}

const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));
}

function updateScrollControls() {
  backToTop?.classList.toggle("is-visible", window.scrollY > 560);
}
window.addEventListener("scroll", updateScrollControls, { passive: true });
updateScrollControls();

const titleElement = document.querySelector("#typing-title");
const titles = ["Aspiring Software Developer", "Computer Science Student", "Building Practical Projects"];
if (titleElement && reducedMotion) {
  titleElement.textContent = titles[0];
} else if (titleElement) {
  let titleIndex = 0;
  let characterIndex = titles[0].length;
  let deleting = true;

  function typeNextCharacter() {
    const currentTitle = titles[titleIndex];
    if (deleting) {
      characterIndex -= 1;
      titleElement.textContent = currentTitle.slice(0, characterIndex);
      if (characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
      }
      window.setTimeout(typeNextCharacter, characterIndex === 0 ? 350 : 35);
      return;
    }

    const nextTitle = titles[titleIndex];
    characterIndex += 1;
    titleElement.textContent = nextTitle.slice(0, characterIndex);
    if (characterIndex === nextTitle.length) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1800);
      return;
    }
    window.setTimeout(typeNextCharacter, 65);
  }

  window.setTimeout(typeNextCharacter, 1700);
}

const emailVisible = true;
const phoneVisible = true;
if (!emailVisible) document.querySelector("#email-contact")?.setAttribute("hidden", "");
if (!phoneVisible) document.querySelector("#phone-contact")?.setAttribute("hidden", "");

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const formFields = [
  { input: document.querySelector("#contact-name"), error: document.querySelector("#name-error"), message: "Please enter your name (at least 2 characters)." },
  { input: document.querySelector("#contact-email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  { input: document.querySelector("#contact-subject"), error: document.querySelector("#subject-error"), message: "Please enter a subject (at least 2 characters)." },
  { input: document.querySelector("#contact-message"), error: document.querySelector("#message-error"), message: "Please enter a message of at least 10 characters." }
];

function validateField(field) {
  const { input, error, message } = field;
  if (!input || !error) return true;
  const isValid = input.checkValidity() && input.value.trim().length > 0;
  input.setAttribute("aria-invalid", String(!isValid));
  error.textContent = isValid ? "" : message;
  return isValid;
}

formFields.forEach((field) => {
  field.input?.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = formFields.map(validateField).every(Boolean);
  if (!isValid) {
    formStatus.textContent = "Please correct the highlighted fields before continuing.";
    formStatus.className = "form-status is-error";
    formFields.find((field) => field.input?.getAttribute("aria-invalid") === "true")?.input?.focus();
    return;
  }

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const subject = String(formData.get("subject")).trim();
  const message = String(formData.get("message")).trim();
  const body = `From: ${name}\nReply-to: ${email}\n\n${message}`;
  const mailto = `mailto:lovarajubongu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = "Your email app should open with a draft. This website does not send or store messages.";
  formStatus.className = "form-status is-success";
  window.location.href = mailto;
});

const canvas = document.querySelector(".particle-canvas");
const context = canvas?.getContext("2d");
if (canvas && context) {
  let particles = [];
  let animationFrame = 0;
  const particleCount = 34;
  const particleColor = "0, 212, 255";

  function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * pixelRatio);
    canvas.height = Math.floor(window.innerHeight * pixelRatio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.3 + 0.4,
      speed: Math.random() * 0.13 + 0.035,
      opacity: Math.random() * 0.34 + 0.1
    }));
    drawParticles(!reducedMotion);
  }

  function drawParticles(animate) {
    if (!context) return;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((particle) => {
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(${particleColor}, ${particle.opacity})`;
      context.fill();
      if (animate) {
        particle.y -= particle.speed;
        if (particle.y < -3) particle.y = window.innerHeight + 3;
      }
    });
    if (animate && !document.hidden) animationFrame = window.requestAnimationFrame(() => drawParticles(true));
  }

  function startParticles() {
    if (reducedMotion || document.hidden || animationFrame) return;
    animationFrame = window.requestAnimationFrame(() => {
      animationFrame = 0;
      drawParticles(true);
    });
  }

  window.addEventListener("resize", resizeCanvas, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    } else {
      startParticles();
    }
  });
  resizeCanvas();
}
