/**
 * Site-wide settings. Update contact details here: every page reads from this file.
 * Values marked TODO are placeholders to replace before launch.
 */
export const site = {
  name: "Vel",
  descriptor: "Interior Design Studio",
  founded: 2023,
  email: "hello@vel.studio",            // TODO: real studio email
  phoneDisplay: "+234 800 000 0000",     // TODO: real phone number
  whatsapp: "2348000000000",             // TODO: WhatsApp number, digits only, country code first
  instagram: "https://instagram.com/",   // TODO: Instagram profile URL
  pinterest: "https://pinterest.com/",   // TODO: Pinterest profile URL
  linkedin: "https://linkedin.com/",     // TODO: LinkedIn page URL
  studios: [
    { city: "Lagos", area: "Lekki Phase 1", note: "Head studio" },      // TODO: confirm address
    { city: "Abuja", area: "Wuse 2", note: "By appointment" },         // TODO: confirm address
  ],
};

export const nav = [
  { label: "Home", href: "index.html", page: "home", image: "assets/img/rooms/living-oak.jpg" },
  { label: "Studio", href: "studio.html", page: "studio", image: "assets/img/rooms/maitama-lounge.jpg" },
  { label: "Services", href: "services.html", page: "services", image: "assets/img/services/walls.jpg" },
  { label: "Work", href: "work.html", page: "work", image: "assets/img/rooms/ikoyi-dining.jpg" },
  { label: "Contact", href: "contact.html", page: "contact", image: "assets/img/rooms/reception-olive.jpg" },
];
