import { budgetExample, calculateBudget, guides, formatCost, fitsMessage, progressKey, readProgress } from './guide-tools-model.mjs';

const locale = document.documentElement.lang.startsWith('de') ? 'de' : 'en';
const t = (de, en) => locale === 'de' ? de : en;

function updateBudget(panel) {
  const guide = guides[panel.dataset.market];
  const scenario = guide.scenarios[panel.querySelector('#cost-scope').value];
  const period = panel.querySelector('#cost-period');
  const build = panel.querySelector('#cost-build');
  const monthly = panel.querySelector('#cost-monthly');
  const fields = [build, monthly];
  for (const input of fields) input.setAttribute('aria-invalid', String(!input.validity.valid));
  const budget = fields.every(input => input.validity.valid)
    ? calculateBudget(scenario, Number(period.value), build.value, monthly.value) : null;
  const term = period.selectedOptions[0].textContent;
  const cost = key => budget ? formatCost(budget[key], locale) : '–';
  build.placeholder = formatCost(scenario.setup, locale);
  monthly.placeholder = formatCost(scenario.monthly, locale);
  panel.querySelector('#cost-error').hidden = Boolean(budget);
  panel.querySelector('[data-term]').textContent = term;
  panel.querySelector('[data-build]').textContent = cost('build');
  panel.querySelector('[data-running]').textContent = cost('running');
  panel.querySelector('[data-total]').textContent = cost('total');
  const example = budget && budgetExample(guide, scenario, budget, term, locale);
  panel.querySelector('[data-build-source]').textContent = example?.buildSource ?? '';
  panel.querySelector('[data-monthly-source]').textContent = example?.monthlySource ?? '';
  return example?.text ?? '';
}

function mountPlanning(tools) {
  const panel = tools.querySelector('#cost-calculator');
  const brief = tools.querySelector('#project-brief');
  const preview = brief.querySelector('#brief-preview');
  const fields = [...brief.querySelectorAll('[data-field]')];
  const feedback = brief.querySelector('[data-feedback]');
  const include = brief.querySelector('#include-cost');
  let estimate;
  let hasContent;

  function refresh() {
    if (panel) estimate = updateBudget(panel);
    const answers = fields.filter(field => field.value.trim()).map(field => field.dataset.field + ' · ' + field.value.trim());
    if (include?.checked && estimate) answers.push('\n' + estimate);
    hasContent = answers.length > 0;
    preview.value = [t('Projektbriefing', 'Project brief') + ' · ' + preview.dataset.project, ...answers].join('\n');
    feedback.textContent = include?.checked && !estimate ? t('Prüfe bitte die Kostenangaben.', 'Please check the costs above.') : '';
  }
  function ready() {
    refresh();
    if (include?.checked && !estimate) {
      panel.querySelector('[aria-invalid="true"]')?.focus();
      return false;
    }
    if (hasContent) return true;
    fields[0].focus();
    feedback.textContent = t('Fülle mindestens ein Feld aus.', 'Fill in at least one field.');
    return false;
  }
  function selectPreview() {
    preview.focus();
    preview.select();
    feedback.textContent = t('Kopiere den markierten Text von Hand.', 'Please copy the selected text manually.');
  }

  tools.addEventListener('input', refresh);
  brief.querySelector('[data-copy]').addEventListener('click', async () => {
    if (!ready()) return;
    try {
      await navigator.clipboard.writeText(preview.value);
      feedback.textContent = t('Briefing kopiert.', 'Brief copied.');
    } catch { selectPreview(); }
  });
  brief.querySelector('[data-download]').addEventListener('click', () => {
    if (!ready()) return;
    try {
      const link = document.createElement('a');
      link.download = t('projektbriefing.txt', 'project-brief.txt');
      const url = URL.createObjectURL(new Blob([preview.value], { type: 'text/plain;charset=utf-8' }));
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { selectPreview(); }
  });

  // Run before the shared dialog opens. Never submit, replace edited text or change consent.
  let lastDraft;
  brief.querySelector('[data-contact]').addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!ready()) return event.preventDefault();
    const dialog = document.getElementById('contact-dialog');
    const message = dialog?.querySelector('textarea[name="message"]');
    if (!message || !dialog.showModal || !event.currentTarget.hasAttribute('aria-controls')) {
      event.preventDefault();
      selectPreview();
      return;
    }
    const replace = !message.value.trim() || message.value === lastDraft;
    const append = !replace && !message.value.includes(preview.value);
    const candidate = replace ? preview.value : append ? message.value + '\n\n' + preview.value : message.value;
    if (!fitsMessage(candidate, message.maxLength)) {
      event.preventDefault();
      feedback.textContent = t('Der Text ist zu lang. Kürze deine Nachricht oder speichere das Briefing als TXT.',
        'The combined text is too long. Shorten your message or download the brief as TXT.');
      return;
    }
    if (append && !window.confirm(t('Briefing an deine bestehende Nachricht anhängen?', 'Append the brief to your existing message?'))) {
      event.preventDefault();
      return;
    }
    if (replace) lastDraft = preview.value;
    message.value = candidate;
    message.setCustomValidity('');
    message.removeAttribute('aria-invalid');
  }, true);

  function openBrief() {
    if (location.hash === '#project-brief') brief.open = true;
  }
  window.addEventListener('hashchange', openBrief);
  window.addEventListener('pageshow', refresh);
  openBrief();
  refresh();
}

function mountChecklist(tools) {
  const article = tools.closest('article');
  const boxes = [...article.querySelectorAll('.seo-checklist input[type="checkbox"]')];
  const progress = tools.querySelector('progress');
  const reset = tools.querySelector('[data-reset]');
  const storage = tools.querySelector('[data-storage]');
  const unavailable = () => {
    storage.textContent = t('Speichern nicht möglich. Drucke deinen Stand vor dem Schliessen.', 'Storage unavailable. Print your progress before closing.');
  };
  progress.max = boxes.length;
  function display() {
    const count = boxes.filter(box => box.checked).length;
    progress.value = count;
    tools.querySelector('strong').textContent = count + t(' von ', ' of ') + boxes.length + t(' erledigt', ' complete');
    reset.disabled = !count;
  }
  function restore() {
    try {
      const saved = readProgress(localStorage.getItem(progressKey), boxes.length);
      boxes.forEach((box, i) => { box.checked = saved?.[i] ?? false; });
      storage.textContent = t('Fortschritt wird nur in diesem Browser gespeichert.', 'Progress is saved only in this browser.');
    } catch { unavailable(); }
    display();
  }
  function save() {
    display();
    try {
      if (progress.value) localStorage.setItem(progressKey, boxes.map(box => Number(box.checked)).join(''));
      else localStorage.removeItem(progressKey);
    } catch { unavailable(); }
  }
  for (const box of boxes) box.addEventListener('change', save);
  reset.addEventListener('click', () => {
    if (!window.confirm(t('Alle gesetzten Häkchen entfernen?', 'Clear all completed steps?'))) return;
    for (const box of boxes) box.checked = false;
    save();
  });
  tools.querySelector('[data-print]').addEventListener('click', () => window.print());
  window.addEventListener('storage', event => {
    if (event.key === progressKey || event.key === null) restore();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  restore();
}

const tools = document.querySelector('.guide-tools');
if (tools) {
  if (tools.id === 'checklist-progress') mountChecklist(tools);
  else mountPlanning(tools);
  tools.hidden = false;
}
