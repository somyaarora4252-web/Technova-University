
// ======================================
// TECHNOVA UNIVERSITY - JAVASCRIPT
// ======================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuToggle.textContent =
    navLinks.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();

// ANIMATED PLACEMENT COUNTERS

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const duration = 1600;
      const startTime = performance.now();

      function updateCounter(currentTime) {

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.floor(
          easedProgress * target
        );

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);

      observer.unobserve(counter);
    }
  });

}, {
  threshold: 0.5
});

counters.forEach(counter => {
  observer.observe(counter);
});
