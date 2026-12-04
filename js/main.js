// Marks the menu item for the section on screen (left rail and top bar share data-nav).
// The styles key off aria-current, so the script does not need to know any class names.
(() => {
  const links = document.querySelectorAll("[data-nav]");
  const sections = [...new Set([...links].map((link) => link.dataset.nav))]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        if (link.dataset.nav === entry.target.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach((section) => observer.observe(section));
})();
