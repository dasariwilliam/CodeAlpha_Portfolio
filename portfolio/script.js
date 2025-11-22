// ---------------- NAVBAR SCROLL EFFECT ----------------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");

  // Prevent errors if nav doesn't exist
  if (!nav) return;

  // Change navbar background on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });
});

// ---------------- FADE-IN ON SCROLL (OPTIONAL / BEAUTIFUL EFFECT) ----------------
const elements = document.querySelectorAll(".section, .project-card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(25px)";
  el.style.transition = "all 0.8s ease";
  observer.observe(el);
});
