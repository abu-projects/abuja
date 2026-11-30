const menu = document.getElementById("mobile-nav");
const toggle = document.querySelector(".menu-toggle");

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") === "false"));
menu.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

// Bookmarks and the consent link can point directly at a closed legal disclosure.
function openDisclosure() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener("hashchange", openDisclosure);
openDisclosure();

const form = document.getElementById("contact-form");
const isStaticPreview =
  location.protocol === "file:" ||
  ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) ||
  location.hostname.endsWith(".github.io");

if (isStaticPreview) {
  // Static hosts have no mail endpoint. The visitor reviews and sends a draft.
  const english = document.documentElement.lang === "en";
  form.dataset.delivery = "draft";
  form.querySelector(".btn-text").textContent = english ? "Open email draft" : "E-Mail-Entwurf öffnen";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = english ? "Project enquiry" : "Projektanfrage";
    const body =
      data.get("message") +
      "\n\n" +
      data.get("vorname") +
      " " +
      data.get("nachname") +
      "\n" +
      data.get("email");
    const recipient = document.querySelector('a[href^="mailto:"]').href;
    location.href =
      recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
}
