import { escape, href, locales, whatsapp } from '../seo/site.mjs';

export const whatsappIcon = 'assets/imgs/whatsapp.svg';

export function whatsappLink(locale, base, variant = 'action') {
  const name = locale === 'de' ? 'Tanja auf WhatsApp schreiben' : 'Message Tanja on WhatsApp';
  const icon = `<img class="whatsapp-icon" src="${escape(href('/' + whatsappIcon, base))}" width="26" height="26" alt="" vite-ignore />`;
  if (variant === 'header') {
    return `<a class="nav-whatsapp" href="${whatsapp}" aria-label="${name}" title="${name}">${icon}</a>`;
  }
  const person = variant === 'person';
  const label = variant === 'quote' ? (locale === 'de' ? 'Per WhatsApp schreiben' : 'Chat on WhatsApp') : 'WhatsApp';
  return `<a class="pill ${person ? 'contact-whatsapp' : 'seo-whatsapp'}" href="${whatsapp}">${icon}<span>${person ? name : label}</span></a>`;
}

export function contactActions(locale, base, label, { quote = false, direct = false, topic = null } = {}) {
  const target = href(locales[locale].home + '#contact-form', base);
  return `<div class="seo-actions${quote ? ' service-actions' : ''}${direct ? ' direct-actions' : ''}">
    <a href="${escape(target)}" class="pill"${topic ? ` data-topic="${escape(topic)}"` : ''} data-contact${quote ? ' data-quote' : ''}>${escape(label)}</a>
    ${whatsappLink(locale, base, quote && !direct ? 'quote' : 'action')}
  </div>`;
}

export function serviceActions(locale, base) {
  return contactActions(locale, base, locale === 'de' ? 'Anfrage starten' : 'Start an enquiry', { quote: true, direct: true });
}
