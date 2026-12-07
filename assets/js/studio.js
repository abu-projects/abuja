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

// Both the footer and the consent field open the same native dialog.
function showLegal(dialog, trigger) {
  if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
  dialog.addEventListener(
    "close",
    () => {
      document.documentElement.classList.remove("modal-open");
      trigger?.focus({ preventScroll: true });
    },
    { once: true },
  );
  dialog.showModal();
  document.documentElement.classList.add("modal-open");
  dialog.querySelector(".legal-copy").scrollTop = 0;
}

document.querySelectorAll("a[data-legal]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showLegal(document.getElementById(link.hash.slice(1)), link);
  });
});

document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

function openLegalBookmark() {
  const dialog = document.getElementById(location.hash.slice(1));
  if (dialog instanceof HTMLDialogElement && dialog.classList.contains("legal-dialog")) {
    showLegal(dialog, document.querySelector('.site-footer a[href="#' + dialog.id + '"]'));
  }
}
window.addEventListener("hashchange", openLegalBookmark);
openLegalBookmark();
