// Menu mobile
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", links.classList.toggle("open"));
});

// Skill bar terisi saat kelihatan di layar
document.querySelectorAll(".bar-fill").forEach((bar) => {
  // bar masih selebar 0, jadi yang diamati wadahnya
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { bar.style.width = bar.dataset.level + "%"; obs.disconnect(); }
  }).observe(bar.parentElement);
});

// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();
