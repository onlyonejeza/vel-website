/**
 * Project page: renders one project from data, based on ?p=<slug>.
 */
import { projects, findProject, typeLabel } from "../data/projects.js?v=202612012126";
import { splitLines } from "../modules/reveal.js?v=202612012126";
import { renderFooter } from "../modules/chrome.js?v=202612012126";

const { gsap } = window;

const figure = (img, alt, sizes) => `
  <figure class="frame" data-clip>
    <img src="${img.md}" srcset="${img.srcset}" sizes="${sizes}" alt="${alt}" loading="lazy" />
  </figure>`;

export function setup() {
  const slug = new URLSearchParams(location.search).get("p");
  const p = findProject(slug) || projects[0];
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  document.title = `${p.title} — Vel Interior Design`;
  document.querySelector('meta[name="description"]').setAttribute("content", p.summary);

  document.querySelector("[data-project]").innerHTML = `
    <section class="project-hero tone-dark" data-tone="dark">
      <img src="${p.cover.md}" srcset="${p.cover.srcset}" sizes="${p.cover.wide ? "(min-width: 1024px) 100vw, 200vh" : "(min-width: 1024px) 58vw, 82vh"}" alt="${p.title}" data-project-img />
      <div class="project-hero__shade"></div>
      <div class="project-hero__body shell">
        <p class="eyebrow" data-project-meta>${typeLabel[p.type]} · ${p.area}, ${p.city}</p>
        <h1 class="t-display" data-project-title>${p.title}</h1>
      </div>
    </section>

    <section class="section shell">
      <dl class="specs">
        <div data-reveal><dt>Location</dt><dd>${p.area}, ${p.city}</dd></div>
        <div data-reveal data-delay="0.06"><dt>Scope</dt><dd>${p.scope}</dd></div>
        <div data-reveal data-delay="0.12"><dt>Space</dt><dd>${p.size}</dd></div>
        <div data-reveal data-delay="0.18"><dt>Timeline</dt><dd>${p.duration} · ${p.year}</dd></div>
      </dl>
      <div class="story" style="margin-top: var(--section)">
        <div>
          <p class="eyebrow" data-reveal>The story</p>
          <h2 class="t-2xl" data-split style="margin-top: 1.25rem; max-width: 14ch">${p.summary}</h2>
        </div>
        <div class="story__body">
          ${p.story.map((s) => `<p data-reveal>${s}</p>`).join("")}
          <div data-reveal>
            <p class="eyebrow eyebrow--plain muted" style="margin-bottom: 0.9rem">Palette</p>
            <div class="chips">${p.palette.map((c) => `<span style="--c:${c}" title="${c}"></span>`).join("")}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="shell gallery" aria-label="Gallery">
      ${p.gallery.map((g, n) => figure(g, `${p.title}, view ${n + 1}`, g.wide ? "(min-width: 768px) 75vw, 225vw" : "(min-width: 768px) 33vw, 100vw")).join("")}
    </section>

    <section class="shell next-project">
      <p class="eyebrow">Next project</p>
      <a href="project.html?p=${next.slug}" data-cursor="view" data-cursor-label="Next">
        <span class="next-project__title">${next.title}</span>
        <figure class="frame"><img src="${next.cover.md}" srcset="${next.cover.srcset}" sizes="${next.cover.wide ? "(min-width: 1024px) 60vw, 225vw" : "(min-width: 1024px) 30vw, 100vw"}" alt="" loading="lazy" data-parallax="0.1" /></figure>
      </a>
    </section>

    <div data-footer></div>`;

  renderFooter(); // this page builds its own footer slot, after the shared chrome ran
  splitLines(document.querySelector("[data-project-title]"));
  gsap.set("[data-project-meta]", { opacity: 0, y: 20 });
}

export function intro() {
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .fromTo("[data-project-img]", { scale: 1.3 }, { scale: 1, duration: 2.2 })
    .to("[data-project-title] .split-line > span", { yPercent: 0, duration: 1.3, stagger: 0.08 }, 0.3)
    .to("[data-project-meta]", { opacity: 1, y: 0, duration: 1 }, 0.5);
  gsap.to("[data-project-img]", {
    yPercent: 12, ease: "none",
    scrollTrigger: { trigger: ".project-hero", start: "top top", end: "bottom top", scrub: true },
  });
}
