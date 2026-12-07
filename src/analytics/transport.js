const denyAdvertising = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

export function createTransport(config, context) {
  let loaded = false;
  let active = false;
  let script;
  const push = (value) => (window.dataLayer ??= []).push(value);

  function command() {
    push(arguments);
  }

  function enable() {
    if (active) return;
    active = true;
    if (config.gaId) window['ga-disable-' + config.gaId] = false;
    if (!loaded) {
      command('consent', 'default', { ...denyAdvertising, analytics_storage: 'denied' });
      command('set', {
        ...context,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
    }
    command('consent', 'update', { ...denyAdvertising, analytics_storage: 'granted' });
    if (loaded) return;
    loaded = true;
    script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    if (config.gtmId) {
      push({ abuja_page: context });
      push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      script.src = 'https://www.googletagmanager.com/gtm.js?id=' + config.gtmId;
    } else {
      command('js', new Date());
      command('config', config.gaId, { send_page_view: false, ...context });
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + config.gaId;
    }
    script.addEventListener('error', () => {
      // Drop the failed queue. Retry on the next navigation or explicit disable/enable.
      active = false;
      loaded = false;
      window.dataLayer?.splice(0);
      script.remove();
    }, { once: true });
    document.head.append(script);
  }

  function disable() {
    const wasActive = active;
    active = false;
    if (config.gaId) window['ga-disable-' + config.gaId] = true;
    if (wasActive) {
      command('consent', 'update', { ...denyAdvertising, analytics_storage: 'denied' });
      for (const part of document.cookie.split(';')) {
        const name = part.split('=')[0].trim();
        if (!/^_ga(?:_[A-Za-z0-9]+)?$/.test(name)) continue;
        document.cookie = name + '=; Max-Age=0; Path=/; Secure';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=abuja.ch; Secure';
      }
    }
    // Reload an existing GTM container so it cannot execute future tags in this document.
    return wasActive && Boolean(config.gtmId);
  }

  function send(event, parameters) {
    if (!active) return;
    const payload = { ...context, ...parameters };
    if (config.debug) payload.debug_mode = true;
    if (config.gtmId) {
      // Clear the preceding nested object so GTM never merges omitted values into this event.
      push({ abuja: null });
      push({ event: 'abuja_' + event, abuja: { ...payload, event_name: event } });
    } else {
      command('event', event, payload);
    }
  }

  return { enable, disable, send };
}
