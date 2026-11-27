// Page behaviour (progressive enhancement; without it every control is a plain link or stays visible).

// Mobile menu (<details>): close after choosing a section or on Escape.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  });
}

// Progress tabs: one month visible, arrow keys move between tabs.
const tablist = document.querySelector<HTMLElement>("[data-tabs]");
if (tablist) {
  tablist.hidden = false;
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const select = (tab: HTMLButtonElement, focus = false): void => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
      if (panel) { panel.setAttribute("aria-hidden", String(!on)); panel.inert = !on; }
    }
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  if (tabs[0]) select(tabs[0]);
}

// Plan lightbox.
const lb = document.querySelector<HTMLDialogElement>("[data-lb]");
const lbImg = lb?.querySelector<HTMLImageElement>("[data-lb-img]");
const lbCap = lb?.querySelector<HTMLElement>("[data-lb-cap]");
if (lb && lbImg && lbCap && typeof lb.showModal === "function") {
  let opener: HTMLElement | null = null;
  document.querySelectorAll<HTMLAnchorElement>("[data-lightbox]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      opener = a;
      lbImg.src = a.getAttribute("href") ?? "";
      lbImg.alt = a.dataset.caption ?? "";
      lbCap.textContent = a.dataset.caption ?? "";
      lb.showModal();
    });
  });
  lb.querySelector("[data-lb-close]")?.addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", () => opener?.focus());
}

// Mobile action bar: slides in once the first screen has left the viewport.
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const hero = document.getElementById("hero");
if (bar && hero) {
  document.documentElement.classList.add("mbar-ready");
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("hero-watch");
    new IntersectionObserver(([e]) => {
      bar.classList.toggle("is-on", !e.isIntersecting);
      document.documentElement.classList.toggle("past-hero", !e.isIntersecting);
    }).observe(hero);
  } else {
    bar.classList.add("is-on");
  }
}

// FutureLink and inactive buttons: Enter/Space do nothing, but must not scroll the page.
document.querySelectorAll<HTMLElement>('[aria-disabled="true"]').forEach((el) => {
  el.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") e.preventDefault(); });
});
