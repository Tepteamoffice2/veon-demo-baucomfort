// «Копіювати»: the label changes only after the clipboard really took the value; otherwise the number is selected.
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  let timer = 0;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? "");
      btn.classList.add("is-done");
      const live = btn.parentElement?.querySelector("[role=status]");
      if (live) live.textContent = "Скопійовано";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.classList.remove("is-done");
        if (live) live.textContent = "";
      }, 2400);
    } catch {
      const value = document.getElementById(btn.dataset.copyFrom ?? "");
      if (value) window.getSelection()?.selectAllChildren(value);
    }
  });
});
export {};
