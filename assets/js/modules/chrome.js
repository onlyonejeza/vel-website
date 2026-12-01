/**
 * Chrome: the parts shared by every page.
 * - Side rail (desktop) and floating dock (mobile)
 * - Louvre menu overlay
 * - Footer
 * Rendering here keeps a single source of truth for navigation and contact details.
 */
import { site, nav } from "../data/site.js?v=202612012126";

const SLATS_DESKTOP = 12;
const SLATS_MOBILE = 6;

/** The Vel mark. Two leaves cut from an equilateral triangle. */
export function markSVG(className = "mark") {
  return `
  <svg class="${className}" viewBox="-6 -6 112 99" aria-hidden="true" focusable="false">
    <g class="mark__big"><path d="M0 0 L50 86.6 A57.735 57.735 0 0 0 0 0 Z"/></g>
    <g class="mark__small"><path d="M100 0 L69.5 52.83 A31.7 31.7 0 0 1 100 0 Z"/></g>
  </svg>`;
}

const currentPage = () => document.body.dataset.page || "home";
const waLink = (text = "Hello Vel, I'd like to talk about a space.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

function slats(count, cls) {
  return Array.from({ length: count }, (_, i) => `<span class="${cls}" style="--i:${i}"></span>`).join("");
}

function railHTML() {
  return `
  <header class="rail" aria-label="Site">
    <a class="rail__mark" href="index.html" aria-label="Vel — home">${markSVG()}</a>
    <button class="rail__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
      <span class="grooves" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="rail__label" data-menu-label>Menu</span>
    </button>
    <div class="rail__foot">
      <span class="rail__progress" aria-hidden="true"><i data-progress></i></span>
      <span class="rail__clock"><span>LOS</span> <time data-clock>--:--</time></span>
    </div>
  </header>

  <nav class="dock" aria-label="Quick">
    <a class="dock__mark" href="index.html" aria-label="Vel — home">${markSVG()}<span>Vel</span></a>
    <a class="dock__cta" href="contact.html">Book a visit</a>
    <button class="dock__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
      <span class="grooves" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="visually-hidden" data-menu-label>Menu</span>
    </button>
  </nav>`;
}

function menuHTML() {
  const page = currentPage();
  const items = nav
    .map(
      (item, i) => `
      <li>
        <a class="menu__link${item.page === page ? " is-current" : ""}" href="${item.href}" data-preview="${item.image}">
          <span class="menu__num">0${i + 1}</span>
          <span class="menu__text"><span>${item.label}</span></span>
        </a>
      </li>`
    )
    .join("");

  const count = window.matchMedia("(min-width: 768px)").matches ? SLATS_DESKTOP : SLATS_MOBILE;

  return `
  <div class="menu" id="menu" aria-hidden="true" inert>
    <div class="menu__slats" aria-hidden="true">${slats(count, "menu__slat")}</div>
    <div class="menu__inner shell">
      <ul class="menu__list">${items}</ul>
      <figure class="menu__preview frame" aria-hidden="true">
        <img src="${nav[0].image}" alt="" data-menu-img />
        <span class="menu__flutes"></span>
      </figure>
      <div class="menu__meta">
        <div>
          <p class="eyebrow eyebrow--plain muted-light">Talk to us</p>
          <a href="mailto:${site.email}">${site.email}</a>
          <a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ${site.phoneDisplay}</a>
        </div>
        <div>
          <p class="eyebrow eyebrow--plain muted-light">Studios</p>
          ${site.studios.map((s) => `<span>${s.city} — ${s.area}</span>`).join("")}
        </div>
        <div>
          <p class="eyebrow eyebrow--plain muted-light">Follow</p>
          <a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a>
          <a href="${site.pinterest}" target="_blank" rel="noopener">Pinterest</a>
        </div>
      </div>
    </div>
  </div>`;
}

function transitionHTML() {
  const count = window.matchMedia("(min-width: 768px)").matches ? SLATS_DESKTOP : SLATS_MOBILE;
  return `
  <div class="pt" aria-hidden="true">
    <div class="pt__slats">${slats(count, "pt__slat")}</div>
    <div class="pt__mark">${markSVG("mark is-looping")}</div>
  </div>`;
}

function footerHTML() {
  const year = new Date().getFullYear();
  return `
  <footer class="footer tone-dark" data-tone="dark">
    <div class="shell footer__top">
      <p class="eyebrow">Start a project</p>
      <a class="footer__cta" href="contact.html" data-cursor="link">
        <span class="t-3xl">Have a space <em>in mind?</em></span>
        <span class="footer__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 19 19 5M8 5h11v11"/></svg>
        </span>
      </a>
    </div>
    <div class="shell footer__cols">
      <div>
        <p class="footer__label">Studios</p>
        ${site.studios.map((s) => `<p>${s.city}<br><span class="muted">${s.area} · ${s.note}</span></p>`).join("")}
      </div>
      <div>
        <p class="footer__label">Contact</p>
        <a href="mailto:${site.email}">${site.email}</a>
        <a href="${waLink()}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="tel:+${site.whatsapp}">${site.phoneDisplay}</a>
      </div>
      <div>
        <p class="footer__label">Explore</p>
        ${nav.filter((n) => n.page !== "home").map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
      </div>
      <div>
        <p class="footer__label">Follow</p>
        <a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a>
        <a href="${site.pinterest}" target="_blank" rel="noopener">Pinterest</a>
        <a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div>
    <div class="footer__word" aria-hidden="true">
      <span>vel</span>${markSVG("mark footer__mark")}
    </div>
    <div class="shell footer__base">
      <span>© ${year} ${site.name} ${site.descriptor}</span>
      <span>Homes &amp; workplaces — Lagos · Abuja · beyond</span>
      <button type="button" data-to-top>Back to top ↑</button>
    </div>
  </footer>`;
}

/* ---------- Behaviour ---------- */

function initMenu(lenis) {
  const menu = document.getElementById("menu");
  const toggles = document.querySelectorAll("[data-menu-toggle]");
  const labels = document.querySelectorAll("[data-menu-label]");
  const slatEls = menu.querySelectorAll(".menu__slat");
  const links = menu.querySelectorAll(".menu__text > span");
  const nums = menu.querySelectorAll(".menu__num");
  const meta = menu.querySelectorAll(".menu__meta > div, .menu__preview");
  const img = menu.querySelector("[data-menu-img]");
  const { gsap } = window;
  let open = false;

  const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } });
  tl.set(menu, { visibility: "visible" })
    .fromTo(slatEls, { scaleY: 0 }, { scaleY: 1, duration: 0.9, stagger: { each: 0.04, from: "start" } })
    .fromTo(links, { yPercent: 140 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.06 }, "-=0.35")
    .fromTo(nums, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.06 }, "<0.2")
    .fromTo(meta, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 }, "<");

  const setOpen = (state) => {
    open = state;
    document.documentElement.classList.toggle("menu-open", open);
    toggles.forEach((t) => t.setAttribute("aria-expanded", String(open)));
    labels.forEach((l) => (l.textContent = open ? "Close" : "Menu"));
    menu.setAttribute("aria-hidden", String(!open));
    menu.toggleAttribute("inert", !open);
    if (open) {
      lenis?.stop();
      tl.timeScale(1).play();
    } else {
      lenis?.start();
      tl.timeScale(1.6).reverse();
    }
  };

  toggles.forEach((t) => t.addEventListener("click", () => setOpen(!open)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && open && setOpen(false));

  // Image preview swaps with a soft clip reveal
  menu.querySelectorAll(".menu__link").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      const src = link.dataset.preview;
      if (!src || img.getAttribute("src") === src) return;
      gsap.fromTo(img, { clipPath: "inset(0 0 100% 0)", scale: 1.15 }, {
        clipPath: "inset(0 0 0% 0)", scale: 1, duration: 0.9, ease: "expo.out",
        onStart: () => img.setAttribute("src", src),
      });
    });
  });

  return { close: () => open && setOpen(false), isOpen: () => open };
}

function initClock() {
  const els = document.querySelectorAll("[data-clock]");
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
  const tick = () => els.forEach((el) => (el.textContent = fmt.format(new Date())));
  tick();
  setInterval(tick, 15000);
}

/** Switch the rail/dock to light text while a dark section passes behind it. */
function initTone() {
  const { ScrollTrigger } = window;
  const root = document.documentElement;
  const update = () => {
    const mid = window.innerHeight / 2;
    // Queried live, so sections rendered later by page scripts are included
    const onDark = [...document.querySelectorAll('[data-tone="dark"]')].some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= mid && r.bottom >= mid;
    });
    root.classList.toggle("on-dark", onDark);
  };
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: update });
  window.addEventListener("resize", update);
  update();
}

function initProgress() {
  const bar = document.querySelector("[data-progress]");
  if (!bar) return;
  window.ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => (bar.style.transform = `scaleY(${self.progress})`),
  });
}

/** Replace a [data-footer] placeholder with the footer (pages can call this after building their DOM). */
export function renderFooter() {
  const slot = document.querySelector("[data-footer]");
  if (slot) slot.outerHTML = footerHTML();
}

export function renderChrome() {
  document.body.insertAdjacentHTML("afterbegin", railHTML() + menuHTML() + transitionHTML() + '<div class="grain" aria-hidden="true"></div>');
  renderFooter();
}

export function initChrome(lenis) {
  const menu = initMenu(lenis);
  initClock();
  initTone();
  initProgress();
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-to-top]")) return;
    lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: "smooth" });
  });
  // Logo spins on hover, like the brand animation
  document.querySelectorAll(".rail__mark, .dock__mark").forEach((el) => {
    const mark = el.querySelector(".mark");
    el.addEventListener("mouseenter", () => {
      mark.classList.remove("is-spinning");
      void mark.getBoundingClientRect();
      mark.classList.add("is-spinning");
    });
  });
  return menu;
}

export { waLink };
