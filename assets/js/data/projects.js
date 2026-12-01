/**
 * Portfolio data. Each entry powers the work grid, the homepage list and project.html?p=<slug>.
 * NOTE: these are sample projects illustrated with concept imagery.
 * Replace titles, copy, facts and photos with Vel's real projects before launch.
 */
/** Wide (16:9) images are 2720px at full size; tall ones are about 1800px. */
const WIDE = ["rooms/living-oak", "rooms/bedroom-walnut", "rooms/reception-olive", "rooms/shell-before", "rooms/shell-after", "ui/material-board"];

/** "rooms/ikoyi-dining" → full, medium (1400w) and small (800w) versions, plus a srcset. */
const img = (path) => {
  const full = WIDE.includes(path) ? 2720 : path.startsWith("services/") ? 1760 : 1824;
  const b = `assets/img/${path}`;
  return { wide: WIDE.includes(path), src: `${b}.jpg`, md: `${b}-md.jpg`, sm: `${b}-sm.jpg`, srcset: `${b}-sm.jpg 800w, ${b}-md.jpg 1400w, ${b}.jpg ${full}w` };
};

export const projects = [
  {
    slug: "ikoyi-residence",
    title: "Ikoyi Residence",
    city: "Lagos",
    area: "Ikoyi",
    type: "home",
    year: 2025,
    scope: "Full interior — design, sourcing & styling",
    duration: "14 weeks",
    size: "4-bed apartment",
    cover: img("rooms/ikoyi-dining"),
    summary: "A family apartment warmed with iroko floors, sculptural chairs and a collector's eye for Nigerian art.",
    story: [
      "The brief was simple: make a new-build apartment feel like it had always belonged to the family. We began with the floor, laying warm iroko through the living and dining spaces, then softened the concrete walls with a pale limewash.",
      "Furniture was sourced from a mix of Lagos makers and European suppliers, with the dining chairs deliberately mismatched in timber and tone. The family's art collection set the colour story: ochre, rust and deep indigo.",
    ],
    palette: ["#8a4b2a", "#e9e1d3", "#c58b4c", "#2b2a2a"],
    gallery: [img("rooms/ikoyi-dining"), img("services/decor"), img("services/lighting")],
  },
  {
    slug: "maitama-duplex",
    title: "Maitama Duplex",
    city: "Abuja",
    area: "Maitama",
    type: "home",
    year: 2025,
    scope: "Living spaces & feature walls",
    duration: "10 weeks",
    size: "5-bed duplex",
    cover: img("rooms/maitama-lounge"),
    summary: "A double-height lounge built around a single slab of veined marble and two walls of lit walnut flutes.",
    story: [
      "Double-height rooms can feel like hotel lobbies. Here we gave the space a centre: a book-matched marble panel framed by walnut slats, each edge washed with hidden warm light.",
      "Low, rounded seating and a jute rug bring the scale back down to human size, while an olive tree in stone softens the corner by the stair.",
    ],
    palette: ["#5b3c29", "#ece3d4", "#c9b79c", "#6d6a46"],
    gallery: [img("rooms/maitama-lounge"), img("services/furniture"), img("rooms/living-oak")],
  },
  {
    slug: "victoria-island-office",
    title: "Victoria Island Office",
    city: "Lagos",
    area: "Victoria Island",
    type: "office",
    year: 2024,
    scope: "Executive suite fit-out",
    duration: "8 weeks",
    size: "220 m²",
    cover: img("rooms/vi-office"),
    summary: "An executive suite where a wall of walnut shelving, a sculpted desk and a ribbon of light do the talking.",
    story: [
      "Our client wanted a private office that could double as a library and a meeting room. Floor-to-ceiling walnut shelving with integrated LED gives the room its depth, and a glass partition with bronze fins keeps it connected to the team.",
      "The lighting plan runs on a dedicated inverter circuit, so the room stays warm and usable through outages.",
    ],
    palette: ["#5b3c29", "#f1ece2", "#b89b6a", "#7c7f80"],
    gallery: [img("rooms/vi-office"), img("services/walls"), img("rooms/reception-olive")],
  },
  {
    slug: "lekki-terrace",
    title: "Lekki Terrace",
    city: "Lagos",
    area: "Lekki Phase 1",
    type: "home",
    year: 2024,
    scope: "Kitchen, dining & living",
    duration: "9 weeks",
    size: "4-bed terrace",
    cover: img("rooms/lekki-kitchen"),
    summary: "A kitchen designed for big family Sundays: travertine, warm oak and a lot of room to gather.",
    story: [
      "We opened the kitchen to the dining space and anchored it with a travertine island on a fluted oak base, long enough for prep, homework and plates of jollof all at once.",
      "Handleless oak cabinetry keeps the room calm, while humidity-resistant finishes were specified throughout for the coastal air.",
    ],
    palette: ["#d8c7a8", "#f3efe6", "#a57a4c", "#b4643f"],
    gallery: [img("rooms/lekki-kitchen"), img("services/fixtures"), img("services/lighting")],
  },
  {
    slug: "lekki-short-let",
    title: "Short-let Suites",
    city: "Lagos",
    area: "Lekki",
    type: "shortlet",
    year: 2025,
    scope: "Furnish & style, three units",
    duration: "6 weeks",
    size: "3 × 2-bed apartments",
    cover: img("rooms/shortlet-bedroom"),
    summary: "Three short-let apartments styled to photograph beautifully, sleep well and survive a busy December.",
    story: [
      "Short-let guests decide in a scroll. We designed each unit around one strong photograph: a grooved micro-cement wall, a single globe pendant and a bed that looks as good as it feels.",
      "Everything was chosen for durability and fast turnover: washable covers, scratch-resistant surfaces and lighting that runs efficiently on backup power.",
    ],
    palette: ["#b7a690", "#efe9df", "#8a5a3c", "#2d2c2a"],
    gallery: [img("rooms/shortlet-bedroom"), img("rooms/bedroom-walnut"), img("services/fixtures")],
  },
  {
    slug: "wuse-reception",
    title: "Wuse Reception",
    city: "Abuja",
    area: "Wuse 2",
    type: "office",
    year: 2026,
    scope: "Reception & client lounge",
    duration: "7 weeks",
    size: "140 m²",
    cover: img("rooms/reception-olive"),
    summary: "A reception that greets clients with olive flutes, glowing travertine and chairs you don't want to leave.",
    story: [
      "First impressions are a brand's handshake. We built this reception around a backlit travertine wall flanked by olive fluted panels, with a monolithic desk that glows softly from beneath.",
      "Curved velvet lounge chairs and a stone coffee table turn the waiting area into somewhere clients are happy to be early.",
    ],
    palette: ["#6d6a46", "#efe6d6", "#cbb89b", "#5b3c29"],
    gallery: [img("rooms/reception-olive"), img("services/walls"), img("rooms/vi-office")],
  },
];

export const typeLabel = { home: "Home", office: "Office", shortlet: "Short-let" };

export const findProject = (slug) => projects.find((p) => p.slug === slug);
