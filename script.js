// Smooth scroll when clicking "Start Learning" button
document.getElementById("explore-btn").addEventListener("click", () => {
  document.getElementById("web").scrollIntoView({ behavior: "smooth" });
});

// Optional: smooth scroll for navbar links
document.querySelectorAll('.navbar nav a').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
