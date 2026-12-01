# Vel — Interior Design Studio

The website for **Vel**, a Lagos interior design studio creating warm, quietly luxurious homes and workplaces across Lagos, Abuja and beyond, from wall grooves and lighting to sourced furniture, fixtures and decor.

**Live site:** https://onlyonejeza.github.io/vel-website/

A static site with no build step. It is plain HTML, CSS and JavaScript modules, hosted on GitHub Pages.

---

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Cinematic hero, manifesto, the six layers of a room, before/after slider, selected work, palette, "designed for here", process, cities |
| Studio | `studio.html` | Story, the "curated, not custom" approach, values, Lagos and Abuja, promise |
| Services | `services.html` | Homes, workplaces, every layer, and four ways to work with Vel |
| Work | `work.html` | Filterable project grid (Homes / Workplaces / Short-lets) |
| Project | `project.html?p=<slug>` | One template renders every project from data |
| Contact | `contact.html` | Enquiry form (WhatsApp or email hand-off), studio details, FAQ |
| 404 | `404.html` | Not-found page with the animated mark |

## File structure

```
vel-website/
├── index.html · studio.html · services.html · work.html · project.html · contact.html · 404.html
├── assets/
│   ├── css/
│   │   ├── base.css         Design tokens, reset, typography, utilities
│   │   ├── components.css   Mark, rail, dock, menu, loader, transitions, cursor, buttons, footer
│   │   └── pages.css        Section and page layouts
│   ├── js/
│   │   ├── main.js          Entry point: chrome, smooth scroll, transitions, page modules
│   │   ├── data/
│   │   │   ├── site.js      Contact details, studios, navigation  ← edit me
│   │   │   ├── projects.js  Portfolio content                     ← edit me
│   │   │   └── faqs.js      Contact-page FAQ                       ← edit me
│   │   ├── modules/
│   │   │   ├── chrome.js     Side rail, mobile dock, louvre menu, footer
│   │   │   ├── transition.js First-visit loader and page-to-page slat transitions
│   │   │   ├── reveal.js     Scroll reveals: split lines, clips, parallax, word scrub
│   │   │   ├── cursor.js     Custom cursor and magnetic buttons (desktop only)
│   │   │   └── compare.js    Before/after slider
│   │   ├── pages/            One module per page (home, studio, services, work, project, contact)
│   │   └── vendor/           GSAP 3.12.5, ScrollTrigger, Lenis 1.1.13 (self-hosted)
│   └── img/
│       ├── rooms/            Room photography (full, "-md" 1400px and "-sm" 800px versions)
│       ├── services/         Detail shots for each layer
│       └── ui/               Logo mark, favicon, material board
└── scripts/
    └── optimise-image.sh     Resize a new photo into the two sizes the site uses
```

## Design system

**Colours** (in `assets/css/base.css`)

| Token | Hex | Use |
| --- | --- | --- |
| `--teal-900` | `#0f3337` | Brand teal, from the logo ground |
| `--ivory` | `#f5f3ec` | Brand ivory, from the logo mark, and the main background |
| `--bone` / `--sand` / `--taupe` | `#ece7dc` / `#dcd2c1` / `#a99a86` | Warm neutrals |
| `--clay` | `#b4643f` | Terracotta accent (hovers, highlights) |
| `--olive` / `--walnut` | `#6d6a46` / `#5b3c29` | Supporting naturals |

**Type**
- [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) for everything: clean, modern and naturally narrow.
- [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) italic for single accent words.
- Headlines are tightly tracked (down to −0.055em for display text). Body copy is −0.3px. Uppercase labels stay close to 0, never wide.

**The mark** is rebuilt as a precise SVG (`assets/img/ui/vel-mark.svg`): two leaves cut from an equilateral triangle. Its animation (the leaves trading corners) is pure CSS and runs in the loader, page transitions, the 404 page and on hover.

## Signature interactions

- **Side rail navigation** (desktop): logo, a vertical "grooves" menu button, a scroll-progress groove and a live Lagos clock. It switches between light and dark as sections pass behind it.
- **Floating dock** (mobile): mark, "Book a visit" and the menu, within thumb reach.
- **Louvre menu**: the screen closes like fluted wall panels and the links rise in, with an arched image preview.
- **Page transitions**: the same slats close and reopen between pages, with the mark spinning in between.
- **Hero**: rooms open through 12 vertical slats, with slow camera drift and a moving band of window light.
- **Horizontal "layers" scroll**, a **before/after** drag slider, a **cursor-following project preview**, **expanding palette swatches**, a **sticky process dial** and a **velocity-reactive city marquee**.

All motion respects `prefers-reduced-motion`. The custom cursor only appears on precise pointers, and touch devices get native scrolling.

## Run locally

Any static server works. ES modules need `http://`, not `file://`.

```bash
cd vel-website
python3 -m http.server 8000
# open http://localhost:8000
```

## Editing content

- **Contact details, studios, socials:** `assets/js/data/site.js`. Every page and the footer read from here.
- **Projects:** `assets/js/data/projects.js`. Add an object with a new `slug`, and it appears on Home (first five), Work and at `project.html?p=<slug>`.
- **FAQ:** `assets/js/data/faqs.js`.
- **New photos:** `scripts/optimise-image.sh ~/Downloads/photo.jpg assets/img/rooms/my-room` creates `my-room.jpg` (full size), `my-room-md.jpg` (1400px) and `my-room-sm.jpg` (800px). Pages pick the right one per screen through `srcset`, so images are never enlarged. Use photos at least 1800px wide.

## Before launch: checklist

The site ships with placeholder content that must be replaced:

- [ ] Real email, phone/WhatsApp number, social links and studio addresses in `site.js` (marked `TODO`)
- [ ] Real projects, photos and facts in `projects.js`. **The six projects are samples illustrated with AI-generated concept images.**
- [ ] Confirm the FAQ policies (consultation fee, aftercare, timelines) in `faqs.js`
- [ ] Replace the AI-generated imagery with Vel's own photography where possible
- [ ] Optional: a custom domain (add a `CNAME` file and set it in the repo's Pages settings)
- [ ] Optional: send the contact form to a form service (Formspree, Basin) instead of the WhatsApp or email hand-off

## Images

Every image on the site was generated for Vel with Canva's AI image tool, guided by the studio's mood references: warm oak and walnut, fluted walls, travertine, cove lighting, and Lagos and Abuja light. None are photographs of real projects.

## Credits

- [GSAP](https://gsap.com) and ScrollTrigger: animation
- [Lenis](https://github.com/darkroomengineering/lenis): smooth scrolling
- Google Fonts: Inter Tight and Instrument Serif
