const revealTargets = [
  ".section-heading",
  ".timeline-item",
  ".project-card",
  ".stack-chips",
  ".skill-box",
  ".footer",
];

for (const selector of revealTargets) {
  document.querySelectorAll(selector).forEach((el) => el.classList.add("reveal"));
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}
