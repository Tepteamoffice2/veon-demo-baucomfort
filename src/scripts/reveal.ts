// Marks [data-reveal] groups with .is-visible once, so the pillars inside grow from the ground line.
// Without JS or with prefers-reduced-motion the pillars are simply at full height (global.css).
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (!("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -15% 0px", threshold: 0.15 });
  items.forEach((el) => io.observe(el));
}
export {};
