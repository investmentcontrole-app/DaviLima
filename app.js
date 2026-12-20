(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".site-header");
  const menu = document.querySelector(".menu-button");
  const nav = document.querySelector("#nav");
  function closeMenu() {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("click", e => { if (!nav.contains(e.target) && !menu.contains(e.target)) closeMenu(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); }
  });
  window.matchMedia("(min-width: 1101px)").addEventListener("change", e => { if (e.matches) closeMenu(); });
  const progress = document.querySelector(".reading-progress");
  const scenes = [...document.querySelectorAll(".hero, .profile")];
  const portraits = [...document.querySelectorAll(".hero-art img, .profile-photo img")];
  const mobile = window.matchMedia("(max-width: 760px)");
  const bar = document.querySelector(".mobile-bar");
  let scheduled = false;
  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + "%";
    header.classList.toggle("scrolled", window.scrollY > 20);
    if (mobile.matches) {
      const viewportBottom = window.visualViewport
        ? window.visualViewport.height + window.visualViewport.offsetTop : window.innerHeight;
      const barTop = viewportBottom - bar.getBoundingClientRect().height - 4;
      const overlaps = portraits.some(image => {
        const rect = image.getBoundingClientRect();
        return rect.top < viewportBottom && rect.bottom > barTop;
      });
      document.body.classList.toggle("bar-over-portrait", overlaps);
    } else document.body.classList.remove("bar-over-portrait");
    if (!reduced.matches) {
      const bounds = scenes.map(scene => scene.getBoundingClientRect());
      scenes.forEach((scene, i) => {
        const rect = bounds[i];
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const shift = Math.max(-12, Math.min(12, (window.innerHeight / 2 - rect.top - rect.height / 2) * .025));
        scene.style.setProperty("--scene-shift", shift.toFixed(2) + "px");
      });
    }
    scheduled = false;
  }
  window.addEventListener("scroll", () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); }
  }, { passive: true });
  window.addEventListener("resize", updateScroll);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", updateScroll);
  updateScroll();
  const milestones = [...document.querySelectorAll(".milestones article")];
  milestones.forEach((item, i) => {
    const year = item.querySelector("strong");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = year.textContent;
    button.setAttribute("aria-pressed", String(i === 0));
    year.replaceWith(button);
    item.classList.toggle("active", i === 0);
    button.addEventListener("click", () => milestones.forEach(other => {
      const active = other === item;
      other.classList.toggle("active", active);
      other.querySelector("button").setAttribute("aria-pressed", String(active));
    }));
  });

  // Enhance the anchor links into an accessible tab interface.
  const tabList = document.querySelector(".solution-tabs");
  const tabs = [...tabList.querySelectorAll("a")];
  const panels = tabs.map(tab => document.querySelector(tab.getAttribute("href")));
  let current = 0;
  tabList.setAttribute("role", "tablist");
  tabs.forEach((tab, i) => {
    tab.id = "tab-" + i;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
  });
  function selectTab(index, focus, writeHash) {
    current = index;
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
      panels[i].classList.remove("enter-panel");
    });
    if (!reduced.matches) {
      void panels[index].offsetWidth;
      panels[index].classList.add("enter-panel");
    }
    if (focus) tabs[index].focus();
    if (writeHash) history.pushState(null, "", tabs[index].getAttribute("href"));
  }
  function fromHash() {
    const index = tabs.findIndex(tab => tab.getAttribute("href") === location.hash);
    if (index >= 0) selectTab(index, false, false);
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", e => { e.preventDefault(); selectTab(i, false, true); });
    tab.addEventListener("keydown", e => {
      let next;
      if (e.key === "ArrowRight") next = (current + 1) % tabs.length;
      if (e.key === "ArrowLeft") next = (current + tabs.length - 1) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      if (next !== undefined) { e.preventDefault(); selectTab(next, true, true); }
    });
  });
  selectTab(0, false, false);
  fromHash();
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("popstate", fromHash);

  // Elements remain readable if observation or JavaScript fails.
  if ("IntersectionObserver" in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const kind = el.dataset.motion;
        el.classList.add("motion-" + kind);
        observer.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
    document.querySelectorAll("[data-motion]").forEach(el => {
      const siblings = [...el.parentElement.querySelectorAll(":scope > [data-motion]")];
      el.style.setProperty("--delay", Math.min(3, siblings.indexOf(el)) * 75 + "ms");
      observer.observe(el);
    });
    const lineObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("line-visible"); lineObserver.unobserve(entry.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll(".milestones,.flow").forEach(el => lineObserver.observe(el));
  }

  // Short introduction, once per session. Deep links and reduced-motion users skip it.
  function enterHero() {
    if (!reduced.matches) document.querySelector(".hero").classList.add("hero-enter");
  }
  let seen = false;
  try { seen = sessionStorage.getItem("igreen-intro") === "1"; } catch (_) { seen = true; }
  if (!seen && !reduced.matches && !location.hash) {
    try { sessionStorage.setItem("igreen-intro", "1"); } catch (_) {}
    const screen = document.createElement("div");
    screen.className = "intro-screen";
    screen.setAttribute("aria-hidden", "true");
    screen.innerHTML = '<div class="intro-content"><img src="marca-igreen.webp" alt=""><div class="intro-line"></div></div>';
    document.body.append(screen);
    const start = performance.now();
    const resources = [
      document.querySelector(".hero-art img").decode(),
      document.fonts ? document.fonts.ready : Promise.resolve(),
      screen.querySelector("img").decode()
    ];
    let settled = 0;
    const ready = Promise.allSettled(resources.map(resource => Promise.resolve(resource).finally(() => {
      settled++;
      screen.querySelector(".intro-line").style.setProperty("--ready", String(settled / resources.length));
    })));
    let closed = false;
    function finish() {
      if (closed) return;
      closed = true;
      screen.classList.add("intro-exit");
      enterHero();
      setTimeout(() => screen.remove(), 500);
    }
    ready.then(() => setTimeout(finish, Math.max(0, 950 - (performance.now() - start))));
    setTimeout(finish, 1600);
  } else enterHero();

  const bill = document.querySelector("#bill");
  const rate = document.querySelector("#rate");
  const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function calculate() {
    const valid = bill.value !== "" && rate.value !== "" && bill.validity.valid && rate.validity.valid;
    const monthly = valid ? Number(bill.value) * Number(rate.value) / 100 : 0;
    document.querySelector("#monthly").textContent = valid ? money.format(monthly) : "—";
    document.querySelector("#yearly").textContent = valid ? money.format(monthly * 12) : "—";
    document.querySelector("#bar-fill").style.width = (valid ? Number(rate.value) : 0) + "%";
  }
  document.querySelector("#calculator-form").addEventListener("input", calculate);
  document.querySelector("#calculator-form").addEventListener("submit", e => { e.preventDefault(); calculate(); });
  calculate();

  const config = window.SITE_CONFIG || {};
  const phone = String(config.whatsapp || "").replace(/\D/g, "");
  if (/^55[1-9]\d9\d{8}$/.test(phone)) {
    document.querySelectorAll("a[data-contact]").forEach(link => {
      link.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(config.message || "");
    });
  }

})();
