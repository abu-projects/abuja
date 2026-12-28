export const projectStories = { rail: 'rail-cycles', physio: 'physio', shuttle: 'transpara' };

function projectDestination(url, itemOrigin) {
  if (url.origin === itemOrigin) return ['case_study_click', 'case'];
  if (url.hostname === 'testflight.apple.com') return ['app_beta_click', 'beta'];
  if (url.hostname.endsWith('.github.io') || url.hostname === 'demo.abudesigns.com') {
    return ['case_demo_click', 'demo'];
  }
  return ['portfolio_click', 'website'];
}

export function identifyClick(target, send, sourceProject, serviceCards = []) {
  const item = target.closest('a[href], [data-service-index], [data-service-click], [data-portfolio-click]');
  if (!item) return;

  const { serviceClick, serviceIndex, portfolioClick, languageSwitch } = item.dataset;
  const serviceName = serviceClick ?? serviceCards[serviceIndex];
  const projectName = portfolioClick ?? projectStories[item.closest('article.project')?.id];
  if (serviceName) return send('service_click', { service_name: serviceName, project_name: sourceProject });
  if (projectName && item.matches('a[href]')) {
    const url = new URL(item.href);
    const [event, target_type] = projectDestination(url, item.ownerDocument.location.origin);
    return send(event, { project_name: projectName, target_type });
  }

  const language = languageSwitch ?? item.getAttribute('hreflang');
  if (language === 'de' || language === 'de-CH' || language === 'en') {
    send('language_switch', { target_language: language === 'en' ? 'en' : 'de-CH' });
  }

  const location = item.closest('footer') ? 'footer' : item.closest('header') ? 'header' : 'content';
  if (item.hasAttribute('data-quote')) return send('quote_click', { cta_location: location });
  if (!item.matches('a[href]')) return;
  const url = new URL(item.href);
  if (url.protocol === 'mailto:') return send('email_click', { contact_method: 'email' });
  if (url.protocol === 'tel:') return send('phone_click', { contact_method: 'phone' });
  if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') {
    return send('whatsapp_click', { contact_method: 'whatsapp' });
  }
  if (!['https:', 'http:'].includes(url.protocol)) return;
  if (item.hasAttribute('download') || /\.(pdf|docx?|xlsx?|zip)$/i.test(url.pathname)) return send('file_download');
  if (url.origin !== item.ownerDocument.location.origin) send('external_link_click', { destination_domain: url.hostname });
}
