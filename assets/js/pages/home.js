/**
 * Home page interactions.
 */
import { projects, typeLabel } from "../data/projects.js?v=202612012126";
import { splitLines } from "../modules/reveal.js?v=202612012126";
import { initCompare } from "../modules/compare.js?v=202612012126";

const { gsap, ScrollTrigger } = window;
const mm = gsap.matchMedia();
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Hero slideshow: rooms open through fluted slats ---------- */
function heroSlideshow() {
  const slides = [...document.querySelectorAll(".hero__slide")];
  const caption = document.querySelector("[data-hero-caption]");
  const num = document.querySelector("[data-hero-num]");
  const bar = document.querySelector("[data-hero-bar]");
  const HOLD = 6.5;
  let index = 0;
  let timer;

  const drift = (slide) =>
    gsap.fromTo(slide.querySelector("img"), { scale: 1.12 }, { scale: 1, duration: HOLD + 2, ease: "power1.out" });

  const setCaption = (i) => {
    gsap.to(caption, {
      yPercent: -100, opacity: 0, duration: 0.4, ease: "power2.in",
      onComplete: () => {
        caption.innerHTML = slides[i].dataset.caption;
        num.textContent = String(i + 1).padStart(2, "0");
        gsap.fromTo(caption, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "expo.out" });
      },
    });
  };

  const next = () => {
    const current = slides[index];
    index = (index + 1) % slides.length;
    const incoming = slides[index];
    incoming.classList.add("is-next");
    setCaption(index);
    gsap.timeline({
      onComplete: () => {
        current.classList.remove("is-active");
        incoming.classList.replace("is-next", "is-active");
        gsap.set(incoming, { clearProps: "--open" });
      },
    })
      .fromTo(incoming, { "--open": "0%" }, { "--open": "100%", duration: 1.7, ease: "expo.inOut" })
      .add(() => drift(incoming), 0);
    run();
  };

  const run = () => {
    clearTimeout(timer);
    gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: HOLD, ease: "none" });
    timer = setTimeout(next, HOLD * 1000);
  };

  // Pause when the hero is off screen or the tab is hidden
  let playing = false;
  let allowed = false; // stays false until the intro has finished
  const play = () => { if (allowed && !playing && !reduced) { playing = true; run(); } };
  const pause = () => { playing = false; clearTimeout(timer); gsap.killTweensOf(bar); };
  ScrollTrigger.create({ trigger: ".hero", start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? play() : pause()) });
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : play()));

  return {
    start() {
      allowed = true;
      drift(slides[0]);
      play();
    },
  };
}

function heroScroll() {
  gsap.to("[data-hero-media]", {
    yPercent: 18, scale: 1.05, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero__body", {
    yPercent: -12, opacity: 0.2, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true },
  });
}

/* ---------- Layers: horizontal travel on desktop, swipe on mobile ---------- */
function layers() {
  const track = document.querySelector("[data-layers-track]");
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    const distance = () => track.scrollWidth - window.innerWidth + 32;
    const tween = gsap.to(track, {
      x: () => -distance(), ease: "none",
      scrollTrigger: {
        trigger: ".layers", start: "top top", end: () => `+=${distance()}`,
        pin: ".layers__pin", scrub: 0.8, invalidateOnRefresh: true,
      },
    });
    track.querySelectorAll(".layer__img img").forEach((img) => {
      gsap.fromTo(img, { xPercent: -8, scale: 1.15 }, {
        xPercent: 8, ease: "none",
        scrollTrigger: { trigger: img.closest(".layer"), containerAnimation: tween, start: "left right", end: "right left", scrub: true },
      });
    });
  });
}

/* ---------- Selected work list ---------- */
function workRows() {
  const list = document.querySelector("[data-work-rows]");
  const featured = projects.slice(0, 5);
  list.innerHTML = featured
    .map(
      (p, i) => `
      <li>
        <a class="row" href="project.html?p=${p.slug}" data-img="${p.cover.md}" data-cursor="view">
          <span class="row__num">${String(i + 1).padStart(2, "0")}</span>
          <span class="row__thumb frame"><img src="${p.cover.md}" srcset="${p.cover.srcset}" sizes="100vw" alt="" loading="lazy" /></span>
          <span class="row__title"><span>${p.title}</span></span>
          <span class="row__meta">${p.area}, ${p.city}<br><span class="muted">${typeLabel[p.type]} · ${p.year}</span></span>
          <span class="row__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
        </a>
      </li>`
    )
    .join("");

  gsap.from(list.querySelectorAll("li"), {
    opacity: 0, y: 40, duration: 1, ease: "expo.out", stagger: 0.08,
    scrollTrigger: { trigger: list, start: "top 85%" },
  });

  if (!fine) return;
  const float = document.querySelector("[data-work-float]");
  const fimg = float.querySelector("img");
  const xTo = gsap.quickTo(float, "x", { duration: 0.6, ease: "power3" });
  const yTo = gsap.quickTo(float, "y", { duration: 0.6, ease: "power3" });
  const rTo = gsap.quickTo(float, "rotation", { duration: 0.8, ease: "power3" });
  let lastX = 0;

  list.addEventListener("pointermove", (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
    lastX = e.clientX;
  });
  list.querySelectorAll(".row").forEach((row) => {
    row.addEventListener("pointerenter", () => {
      fimg.src = row.dataset.img;
      gsap.to(float, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out" });
    });
  });
  list.addEventListener("pointerleave", () => gsap.to(float, { scale: 0.6, opacity: 0, duration: 0.5, ease: "expo.out" }));
}

/* ---------- Palette swatches ---------- */
function swatches() {
  const items = document.querySelectorAll("[data-swatches] .swatch");
  const open = (el) => items.forEach((s) => s.classList.toggle("is-open", s === el));
  items.forEach((s) => {
    s.addEventListener("click", () => open(s));
    if (fine) s.addEventListener("mouseenter", () => open(s));
  });
  gsap.from(items, {
    yPercent: 30, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.07,
    scrollTrigger: { trigger: "[data-swatches]", start: "top 85%" },
  });
}

/* ---------- Process ---------- */
function process() {
  const steps = document.querySelectorAll("[data-steps] .step");
  const dial = document.querySelector("[data-step-num]");
  steps.forEach((step, i) => {
    ScrollTrigger.create({
      trigger: step, start: "top 60%", end: "bottom 60%",
      onToggle: (self) => {
        if (!self.isActive) return;
        steps.forEach((s) => s.classList.toggle("is-active", s === step));
        dial.textContent = String(i + 1).padStart(2, "0");
      },
    });
  });
}

/* ---------- Marquee: speed follows scroll velocity ---------- */
function marquees() {
  document.querySelectorAll("[data-marquee]").forEach((el) => {
    const row = el.querySelector(".marquee__row");
    el.append(row.cloneNode(true));
    const dir = el.classList.contains("marquee--reverse") ? 1 : -1;
    const rows = el.querySelectorAll(".marquee__row");
    const tween = gsap.fromTo(rows, { xPercent: dir === -1 ? 0 : -100 }, { xPercent: dir === -1 ? -100 : 0, duration: 38, ease: "none", repeat: -1 });
    ScrollTrigger.create({
      trigger: el, start: "top bottom", end: "bottom top",
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
        gsap.to(tween, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
        gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.3 });
      },
    });
    if (reduced) tween.pause();
  });
}

let hero;

export function setup() {
  hero = heroSlideshow();
  heroScroll();
  layers();
  workRows();
  initCompare(document.querySelector("[data-compare]"));
  swatches();
  process();
  marquees();
  // Hero title is split now so the intro can animate its lines
  splitLines(document.querySelector(".hero__title"));
  gsap.set("[data-hero-meta]", { opacity: 0, y: 24 });
  // Start the hero as a small arch now, so it is already in that shape when the
  // loader lifts. The intro then expands it to full screen.
  gsap.set("[data-hero-media]", { clipPath: HERO_ARCH });
  gsap.set(".hero__slide.is-active img", { scale: 1.35 });
}

const HERO_ARCH = "inset(14% 32% 14% 32% round 999px 999px 0px 0px)";

export function intro() {
  const lines = document.querySelectorAll(".hero__title .split-line > span");
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  // Explicit start value: the browser normalises the stored inset() string,
  // which would otherwise leave GSAP interpolating mismatched shapes.
  tl.fromTo("[data-hero-media]", { clipPath: HERO_ARCH }, { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", duration: 1.8, ease: "expo.inOut", delay: 0.25 })
    .to(".hero__slide.is-active img", { scale: 1.12, duration: 2.2, ease: "expo.inOut" }, 0.25)
    .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.1 }, 1.0)
    .to("[data-hero-meta]", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 1.3)
    .add(() => hero.start(), 1.9);
}
