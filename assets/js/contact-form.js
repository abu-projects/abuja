import { trackContactResult } from "../../src/analytics/entry.js";

const confirmationDuration = 5000;

(async function initialiseContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const english = document.documentElement.lang.startsWith("en");
  const copy = (de, en) => (english ? en : de);
  const button = form.querySelector('[type="submit"]');
  const note = document.getElementById("delivery-note");
  const status = document.getElementById("form-status");
  const formFields = form.querySelector(".contact-form-fields");
  const formHeading = document.getElementById("contact-form-heading");
  const confirmation = form.querySelector(".contact-confirmation");
  const confirmationContent = confirmation.querySelector(".contact-confirmation-content");
  const confirmationMessage = document.getElementById("contact-confirmation-message");
  const messages = {
    name: copy("Wie heisst du?", "Please enter your name."),
    email: copy("Gib eine gültige E-Mail-Adresse ein.", "Enter a valid email address."),
    message: copy(
      "Beschreibe dein Projekt mit mindestens 10 Zeichen.",
      "Describe your project in at least 10 characters.",
    ),
    privacy: copy("Bitte akzeptiere die Datenschutzerklärung.", "Please agree to the privacy policy."),
  };
  const fields = Array.from(form.querySelectorAll("[required]"));
  function validate(field) {
    field.setCustomValidity("");
    const shortMessage = field.name === "message" && field.value.trim().length < 10;
    if (!field.validity.valid || !field.value.trim() || shortMessage)
      field.setCustomValidity(messages[field.name]);
    field.setAttribute("aria-invalid", String(!field.validity.valid));
    return field.validity.valid;
  }

  form.noValidate = true;
  for (const field of fields) {
    field.addEventListener("input", () => {
      validate(field);
      status.textContent = "";
    });
  }

  const endpoint = form.action;
  let testMode = false;
  let captchaEnabled = false;
  const sendLabel = copy("Anfrage senden", "Send enquiry");
  const unavailableMessage = copy(
    "Das Kontaktformular ist momentan nicht verfügbar. Bitte schreib uns an info@abuja.ch.",
    "The contact form is temporarily unavailable. Please email us at info@abuja.ch.",
  );
  let captchaReady;
  let available = false;
  try {
    const check = await fetch(endpoint, {
      method: "OPTIONS",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    available = check.ok && check.headers.get("X-Marknate-Delivery") === "server";
    testMode = check.headers.get("X-Marknate-Test") === "yes";
    captchaEnabled = check.headers.get("X-Marknate-Captcha") === "recaptcha";
  } catch {
    // Leave the submit control disabled if the contact service is unreachable.
  }
  form.dataset.delivery = available ? "server" : "unavailable";
  button.disabled = !available;
  if (!available) {
    button.textContent = copy("Momentan nicht verfügbar", "Temporarily unavailable");
    note.textContent = unavailableMessage;
  } else if (testMode) {
    note.textContent = copy("Testmodus: Deine Anfrage geht an das Test-Postfach.", "Test mode: your enquiry goes to the test mailbox.");
  }

  function loadCaptcha(key) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://www.google.com/recaptcha/api.js?render=" + encodeURIComponent(key);
      script.referrerPolicy = "origin";
      script.onload = () => window.grecaptcha?.ready(() => resolve(true));
      script.onerror = () => resolve(false);
      document.head.append(script);
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!available) {
      status.textContent = unavailableMessage;
      trackContactResult("unavailable");
      return;
    }
    if (button.disabled) return;
    const firstError = fields.filter((field) => !validate(field))[0];
    if (firstError) {
      status.textContent = firstError.validationMessage;
      firstError.focus();
      trackContactResult("validation");
      return;
    }
    const data = new FormData(form);
    const submissionDialog = form.closest("dialog");
    button.disabled = true;
    button.textContent = copy("Wird gesendet…", "Sending…");
    status.textContent = "";
    try {
      if (captchaEnabled) {
        const key = form.dataset.recaptchaSiteKey;
        if (!key) throw new Error("Captcha configuration missing");
        captchaReady ??= loadCaptcha(key);
        const token = await Promise.race([
          captchaReady.then(
            (ready) =>
              ready &&
              window.grecaptcha.execute(form.dataset.recaptchaSiteKey, { action: "kontaktformular" }),
          ),
          new Promise((resolve) => setTimeout(() => resolve(false), 10000)),
        ]);
        if (!token) {
          captchaReady = undefined;
          throw new Error("Captcha unavailable");
        }
        data.set("recaptchaToken", token);
      }
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error("Delivery failed");
      if (!testMode && response.headers.get("X-Marknate-Test") === "no" && !data.get("website")) {
        trackContactResult("received");
      }
      form.reset();
      for (const field of fields) field.removeAttribute("aria-invalid");
      const activeElement = document.activeElement;
      const shouldFocus = form.contains(activeElement) || (
        activeElement === document.body && form.closest("dialog") === submissionDialog &&
        (!submissionDialog || submissionDialog.open)
      );
      formFields.inert = true;
      confirmation.hidden = false;
      confirmationMessage.textContent = copy(
        "Danke, deine Anfrage ist bei uns eingegangen.",
        "Thank you. We have received your enquiry.",
      );
      if (shouldFocus) {
        confirmation.focus({ preventScroll: true });
        confirmationContent.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
      window.setTimeout(() => {
        const restoreFocus = document.activeElement === confirmation;
        confirmation.hidden = true;
        confirmationMessage.textContent = "";
        formFields.inert = false;
        button.disabled = false;
        if (restoreFocus) formHeading.focus();
      }, confirmationDuration);
    } catch {
      if (!testMode) trackContactResult("delivery");
      status.textContent = copy(
        "Der Versand hat nicht geklappt. Bitte versuche es später erneut.",
        "We could not send your enquiry. Please try again later.",
      );
    } finally {
      button.disabled = !confirmation.hidden;
      button.textContent = sendLabel;
    }
  });
})();
