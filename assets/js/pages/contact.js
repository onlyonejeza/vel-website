/**
 * Contact page: enquiry form (WhatsApp or email hand-off), studio details and FAQ.
 * GitHub Pages has no server, so the form composes a message and opens WhatsApp or the
 * visitor's email app. To collect submissions instead, point the form at a service such
 * as Formspree and replace the submit handler in form() with a fetch call.
 */
import { site } from "../data/site.js?v=202612012126";
import { faqs } from "../data/faqs.js?v=202612012126";
import { waLink } from "../modules/chrome.js?v=202612012126";

const { gsap } = window;

function details() {
  const dl = document.querySelector("[data-contact-details]");
  dl.innerHTML = `
    <div data-reveal><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
    <div data-reveal><dt>WhatsApp &amp; phone</dt><dd><a href="${waLink()}" target="_blank" rel="noopener">${site.phoneDisplay}</a></dd></div>
    ${site.studios.map((s) => `<div data-reveal><dt>${s.city} studio</dt><dd>${s.area} <span class="muted">· ${s.note}</span></dd></div>`).join("")}
    <div data-reveal><dt>Hours</dt><dd>Mon–Fri, 9am–6pm WAT <span class="muted">· Sat by appointment</span></dd></div>`;
}

function form() {
  const el = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");
  let channel = "whatsapp";
  el.querySelectorAll("[data-send]").forEach((b) => b.addEventListener("click", () => (channel = b.dataset.send)));

  el.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(el));
    if (!data.name?.trim() || !el.querySelector("#f-email").checkValidity() || !data.email) {
      status.textContent = "Please add your name and a valid email so we can reply.";
      el.querySelector(!data.name?.trim() ? "#f-name" : "#f-email").focus();
      return;
    }
    const lines = [
      `Hello Vel, I'm ${data.name}.`,
      `Project: ${data.type} in ${data.location}`,
      `Budget: ${data.budget}`,
      `Timing: ${data.timing}`,
      data.message ? `\n${data.message}` : "",
      `\nEmail: ${data.email}${data.phone ? ` · Phone: ${data.phone}` : ""}`,
    ].filter(Boolean).join("\n");

    if (channel === "email") {
      location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${data.type}, ${data.location}`)}&body=${encodeURIComponent(lines)}`;
    } else {
      window.open(waLink(lines), "_blank", "noopener");
    }
    status.textContent = "Thank you. Your message is ready to send in the app that just opened.";
  });
}

function faq() {
  const list = document.querySelector("[data-faq]");
  list.innerHTML = faqs
    .map(
      (f, i) => `
      <div class="faq__item" data-reveal>
        <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-${i}" id="faq-q-${i}">
          <span>${f.q}</span><span class="faq__icon" aria-hidden="true"></span>
        </button>
        <div class="faq__a" id="faq-${i}" role="region" aria-labelledby="faq-q-${i}"><p>${f.a}</p></div>
      </div>`
    )
    .join("");

  list.addEventListener("click", (e) => {
    const q = e.target.closest(".faq__q");
    if (!q) return;
    const item = q.parentElement;
    const panel = item.querySelector(".faq__a");
    const open = !item.classList.contains("is-open");
    item.classList.toggle("is-open", open);
    q.setAttribute("aria-expanded", String(open));
    gsap.to(panel, {
      height: open ? "auto" : 0, duration: 0.7, ease: "expo.out",
      onComplete: () => window.ScrollTrigger.refresh(),
    });
  });
}

export function setup() {
  details();
  form();
  faq();
}
