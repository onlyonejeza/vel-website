/**
 * Work page: project grid with animated filtering.
 */
import { projects, typeLabel } from "../data/projects.js?v=202612012126";

const { gsap, ScrollTrigger } = window;

const card = (p) => `
  <a class="card" href="project.html?p=${p.slug}" data-type="${p.type}" data-cursor="view">
    <figure class="card__media frame">
      <img src="${p.cover.md}" srcset="${p.cover.srcset}" sizes="${p.cover.wide ? "(min-width: 768px) 100vw, 225vw" : "(min-width: 1200px) 45vw, (min-width: 768px) 50vw, 100vw"}" alt="${p.title}: ${p.summary}" loading="lazy" />
    </figure>
    <div class="card__info">
      <h2 class="card__title">${p.title}</h2>
      <p class="card__meta">${p.area}, ${p.city}<br>${typeLabel[p.type]} · ${p.year}</p>
    </div>
  </a>`;

export function setup() {
  const grid = document.querySelector("[data-work-grid]");
  grid.innerHTML = projects.map(card).join("");

  // Counts on each filter
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    const f = btn.dataset.filter;
    const n = f === "all" ? projects.length : projects.filter((p) => p.type === f).length;
    btn.insertAdjacentHTML("beforeend", `<sup>${n}</sup>`);
  });

  const cards = [...grid.querySelectorAll(".card")];
  cards.forEach((c) => {
    gsap.from(c, { opacity: 0, y: 60, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 92%" } });
    gsap.fromTo(c.querySelector("img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
  });

  document.querySelector("[data-filters]").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    gsap.to(cards, {
      opacity: 0, y: 20, duration: 0.35, ease: "power2.in", stagger: 0.03,
      onComplete: () => {
        cards.forEach((c) => c.classList.toggle("is-hidden", f !== "all" && c.dataset.type !== f));
        ScrollTrigger.refresh();
        gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hidden")), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.07 });
      },
    });
  });
}
