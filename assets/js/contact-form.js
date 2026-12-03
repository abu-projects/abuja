(async function initialiseContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const english = document.documentElement.lang === "en";
  const copy = (de, en) => (english ? en : de);
  const button = form.querySelector('[type="submit"]');
  const note = document.getElementById("delivery-note");
  const status = document.getElementById("form-status");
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

  let endpoint;
  if (location.protocol !== "file:" && !location.hostname.endsWith(".github.io")) {
    for (const path of ["/submit", "/api/contact"]) {
      try {
        const check = await fetch(path, {
          method: "OPTIONS",
          cache: "no-store",
          signal: AbortSignal.timeout(2000),
        });
        if (check.headers.get("X-Marknate-Delivery") === "draft") break;
        if (check.ok && check.headers.get("X-Marknate-Delivery") === "server") {
          endpoint = path;
          break;
        }
      } catch {
        /* File servers and offline previews use the email draft. */
      }
    }
  }
  const sendLabel = copy("Anfrage senden", "Send enquiry");
  let captchaReady;
  if (endpoint) {
    form.action = endpoint;
    button.textContent = sendLabel;
    note.textContent = copy("Deine Anfrage geht direkt an Tanja.", "Your enquiry goes directly to Tanja.");
    const key = form.dataset.recaptchaSiteKey;
    if (key) {
      captchaReady = new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://www.google.com/recaptcha/api.js?render=" + encodeURIComponent(key);
        script.onload = () => window.grecaptcha?.ready(() => resolve(true));
        script.onerror = () => resolve(false);
        document.head.append(script);
      });
    }
  }
  form.dataset.delivery = endpoint ? "server" : "draft";
  button.disabled = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const firstError = fields.filter((field) => !validate(field))[0];
    if (firstError) {
      status.textContent = firstError.validationMessage;
      firstError.focus();
      return;
    }
    const data = new FormData(form);
    if (!endpoint) {
      const body = [
        data.get("message"), "", data.get("name"), data.get("email"),
        data.get("company") ? copy("Firma: ", "Company: ") + data.get("company") : "",
        data.get("interest") ? copy("Thema: ", "Service: ") + data.get("interest") : "",
      ].filter((line) => line !== null).join("\n");
      const subject = copy("Projektanfrage", "Project enquiry");
      location.href =
        "mailto:" +
        form.dataset.recipient +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      status.textContent = copy(
        "Sende den Entwurf in deinem E-Mail-Programm.",
        "Send the draft from your email app.",
      );
      return;
    }
    button.disabled = true;
    button.textContent = copy("Wird gesendet…", "Sending…");
    status.textContent = "";
    try {
      if (captchaReady) {
        const token = await Promise.race([
          captchaReady.then(
            (ready) =>
              ready &&
              window.grecaptcha.execute(form.dataset.recaptchaSiteKey, { action: "kontaktformular" }),
          ),
          new Promise((resolve) => setTimeout(() => resolve(false), 10000)),
        ]);
        if (!token) throw new Error("Captcha unavailable");
        data.set("recaptchaToken", token);
      }
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error("Delivery failed");
      status.textContent = copy(
        "Danke, deine Anfrage ist bei uns eingegangen.",
        "Thank you. We have received your enquiry.",
      );
      form.reset();
    } catch {
      status.textContent = copy(
        "Der Versand hat nicht geklappt. Versuch es erneut oder schreib an tanja@marknate.ch.",
        "We could not send your enquiry. Try again or email tanja@marknate.ch.",
      );
    } finally {
      button.disabled = false;
      button.textContent = sendLabel;
    }
  });
})();
