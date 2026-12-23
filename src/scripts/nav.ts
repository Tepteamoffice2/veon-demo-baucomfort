// Header: marks the section in view and runs the phone menu (native <dialog>: focus stays inside, Esc closes).
const links = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLElement>("[data-nav]").forEach((a) => links.set(a.dataset.nav ?? "", a));

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = links.get(e.target.id);
      if (!link) continue;
      if (e.isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-40% 0px -59% 0px" });
  document.querySelectorAll("main > section[id]").forEach((s) => spy.observe(s));
}

const menu = document.querySelector<HTMLDialogElement>("#menu");
const opener = document.querySelector<HTMLButtonElement>("[data-menu-open]");
if (menu && opener) {
  opener.addEventListener("click", () => {
    menu.showModal();
    opener.setAttribute("aria-expanded", "true");
  });
  menu.addEventListener("close", () => opener.setAttribute("aria-expanded", "false"));
  menu.querySelectorAll("[data-menu-close], a").forEach((el) => el.addEventListener("click", () => menu.close()));
  window.matchMedia("(min-width: 64rem)").addEventListener("change", (e) => { if (e.matches && menu.open) menu.close(); });
}
export {};
