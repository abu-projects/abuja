import "../../assets/js/contact-form.js";

const dialog = document.getElementById("contact-dialog");
const form = document.getElementById("contact-form");

if (typeof dialog?.showModal === "function" && form) {
  const inline = !dialog.contains(form);
  const close = dialog.querySelector("[data-contact-close]");
  const placeholder = document.createComment("Inline contact form");
  if (inline) form.before(placeholder);
  let trigger;

  for (const link of document.querySelectorAll("a[data-contact]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-controls", dialog.id);
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (dialog.open) return;
      trigger = link;
      if (link.dataset.topic) form.elements.interest.value = link.dataset.topic;
      if (inline) dialog.append(form);
      dialog.showModal();
      document.documentElement.classList.add("modal-open");
      dialog.scrollTop = 0;
      close.focus({ preventScroll: true });
    });
  }

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    document.documentElement.classList.remove("modal-open");
    if (inline) placeholder.after(form);
    const target = trigger?.getClientRects().length ? trigger : document.querySelector(".menu-toggle");
    target?.focus({ preventScroll: true });
  });
}
