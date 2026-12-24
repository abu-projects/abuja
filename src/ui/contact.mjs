import { escape, getPage, href } from "../seo/site.mjs";
import { solarIcon } from "./solar-icons.mjs";

const copy = {
  de: {
    heading: "Projektanfrage", intro: "Erzähl uns kurz von deinem Vorhaben.", name: "Dein Name",
    email: "E-Mail", company: "Firma (optional)", interest: "Worum geht es?",
    choose: "Bitte auswählen (optional)", topics: ["Neue Website", "Onlineshop", "App", "Marketing & Branding", "Prozessautomatisierung", "Individuelles CRM", "Ich weiss es noch nicht"],
    message: "Deine Nachricht", placeholder: "Was möchtest du erreichen?",
    consent: "Ich akzeptiere die", privacy: "Datenschutzerklärung",
    delivery: "Deine Anfrage geht direkt an ABUJA.", send: "Anfrage senden",
    successHeading: "Anfrage gesendet",
    fallback: "Schreib uns per E-Mail", close: "Schliessen",
  },
  en: {
    heading: "Project enquiry", intro: "Tell us a little about what you have in mind.", name: "Your name",
    email: "Email", company: "Company (optional)", interest: "What do you have in mind?",
    choose: "Choose an option (optional)", topics: ["New website", "Online shop", "App", "Marketing & branding", "Workflow Automation", "Custom CRM", "I am not sure yet"],
    message: "Your message", placeholder: "What would you like to achieve?",
    consent: "I agree to the", privacy: "Privacy Policy",
    delivery: "Your enquiry goes directly to ABUJA.", send: "Send enquiry",
    successHeading: "Enquiry sent",
    fallback: "Email the studio", close: "Close",
  },
};

export function renderContactForm(locale, base, interest) {
  const t = copy[locale];
  const topics = interest && !t.topics.includes(interest) ? [interest, ...t.topics] : t.topics;
  return `<form id="contact-form" aria-labelledby="contact-form-heading" action="${escape(href("/php/contact.php", base))}" method="post">
    <div class="contact-form-fields">
      <header class="contact-form-heading">
        <span class="contact-icon-tile">${solarIcon('letter', 'contact-icon')}</span>
        <div><h3 id="contact-form-heading" tabindex="-1">${t.heading}</h3><p>${t.intro}</p></div>
      </header>
      <div hidden><input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" /></div>
      <div><label for="name">${t.name}</label><input required id="name" name="name" autocomplete="name" /></div>
      <div><label for="email">${t.email}</label><input required type="email" id="email" name="email" autocomplete="email" /></div>
      <div><label for="company">${t.company}</label><input id="company" name="company" autocomplete="organization" /></div>
      <div>
        <label for="interest">${t.interest}</label>
        <select id="interest" name="interest"><option value="">${t.choose}</option>${topics.map((topic) => `<option${topic === interest ? " selected" : ""}>${escape(topic)}</option>`).join("")}</select>
      </div>
      <div><label for="message">${t.message}</label><textarea required minlength="10" id="message" name="message" rows="4" placeholder="${t.placeholder}"></textarea></div>
      <div class="consent">
        <input required type="checkbox" id="privacy" name="privacy" value="yes" />
        <label for="privacy">${t.consent} <a href="${escape(href(getPage("privacy")[locale].path, base))}">${t.privacy}</a>.</label>
      </div>
      <p id="delivery-note">${t.delivery}</p>
      <button type="submit" class="pill" aria-describedby="delivery-note" disabled>${t.send}</button>
      <noscript><a href="mailto:info@abuja.ch">${t.fallback}</a></noscript>
      <p id="form-status" role="status" aria-live="polite"></p>
    </div>
    <div class="contact-confirmation" hidden tabindex="-1" role="group" aria-labelledby="contact-confirmation-heading" aria-describedby="contact-confirmation-message">
      <div class="contact-confirmation-content">
        <span class="contact-confirmation-icon" aria-hidden="true"></span>
        <h3 id="contact-confirmation-heading">${t.successHeading}</h3>
        <p id="contact-confirmation-message" role="status"></p>
      </div>
    </div>
  </form>`;
}

export function renderContactDialog(locale, base, onHome = false, interest) {
  return `<dialog class="contact contact-redesign contact-dialog" id="contact-dialog" aria-labelledby="contact-form-heading">
    <button type="button" class="contact-dialog-close" data-contact-close aria-label="${copy[locale].close}">${solarIcon('close', 'contact-icon')}</button>
    ${onHome ? "" : renderContactForm(locale, base, interest)}
  </dialog>`;
}
