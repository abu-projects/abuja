const menu = document.getElementById('mobile-nav');
const toggle = document.querySelector('.menu-toggle');
const services = document.querySelectorAll('.site-head .nav-services');

if (menu && toggle) {
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  function closeMenus() {
    for (const disclosure of services) disclosure.open = false;
    setMenu(false);
  }

  function closeOutside(event) {
    for (const disclosure of services) {
      if (!disclosure.contains(event.target)) disclosure.open = false;
    }
    if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  }

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('click', (event) => {
    if (event.target.closest('.site-head a')) closeMenus();
    else closeOutside(event);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const expanded = [...services].find(item => item.open);
    if (expanded) {
      expanded.open = false;
      expanded.querySelector('summary').focus();
    } else if (menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 850px)').addEventListener('change', closeMenus);
  window.addEventListener('pageshow', closeMenus);
}
