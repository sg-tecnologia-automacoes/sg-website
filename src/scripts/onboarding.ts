// "Start a project" onboarding: a four-step request that opens out of the button that called it.
// Draft kept on the visitor's device, inline validation, EmailJS delivery with a mail-app fallback.
import emailjs from '@emailjs/browser';
import { emptyStart, validateStep, firstInvalidStep, requestText, type StartData } from '../lib/start-form';

type Runtime = {
  lang: string;
  email: string;
  min: number;
  stepOf: string;
  errors: Record<string, string>;
  labels: { services: string; description: string; exists: string; when: string; contact: string };
  none: string;
  options: Record<'services' | 'exists' | 'when', Record<string, string>>;
  nav: { back: string; next: string; send: string; sending: string; close: string; saved: string };
  done: { h: string; p: string; nextLabel: string; next: string[] };
  mail: { subject: string; title: string; intro: string; summaryLabel: string; signoff: string; footer: string };
  subject: string;
  emailjs: { service: string; template: string; key: string };
};

const dlg = document.getElementById('start') as HTMLDialogElement | null;
if (dlg) init(dlg);

function init(dlg: HTMLDialogElement) {
  const R: Runtime = JSON.parse(document.getElementById('onb-i18n')!.textContent || '{}');
  const form = dlg.querySelector('form') as HTMLFormElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const KEY = 'sg-start-draft';
  const MIN_HUMAN_MS = 4000; // nobody fills four steps faster than this

  const $ = <T extends Element = HTMLElement>(s: string) => dlg.querySelector(s) as T;
  const steps = [...dlg.querySelectorAll<HTMLElement>('.onb-step')];
  const count = $('.onb-count');
  const bar = $('.onb-bar i');
  const backBtn = $<HTMLButtonElement>('[data-back]');
  const nextBtn = $<HTMLButtonElement>('.onb-next-btn');
  const nextLabel = $('[data-next-label]');
  const saved = $('.onb-saved');
  const charCount = $('#desc-count span');
  const asideSteps = [...dlg.querySelectorAll<HTMLElement>('.onb-steps li')];

  let step: number | 'done' | 'fail' = 1;
  let openedAt = 0;
  let trigger: HTMLElement | null = null;
  let sending = false;

  /* ---------- form data ---------- */
  const read = (): StartData => {
    const f = new FormData(form);
    const s = (k: string) => String(f.get(k) ?? '');
    return {
      services: f.getAll('services').map(String),
      description: s('description'),
      exists: s('exists'),
      when: s('when'),
      name: s('name'),
      email: s('email'),
      company: s('company'),
      whatsapp: s('whatsapp'),
      consent: f.get('consent') === 'on',
    };
  };
  const write = (d: StartData) => {
    form.querySelectorAll<HTMLInputElement>('input[name="services"]').forEach((i) => (i.checked = d.services.includes(i.value)));
    for (const k of ['exists', 'when'] as const)
      form.querySelectorAll<HTMLInputElement>(`input[name="${k}"]`).forEach((i) => (i.checked = i.value === d[k]));
    for (const k of ['description', 'name', 'email', 'company', 'whatsapp'] as const) {
      const el = form.elements.namedItem(k) as HTMLInputElement | null;
      if (el) el.value = d[k];
    }
  };

  /* ---------- draft on this device only ---------- */
  const DRAFT_DAYS = 30; // it holds personal data, possibly on a shared computer
  const loadDraft = (): StartData | null => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (!saved?.savedAt || Date.now() - saved.savedAt > DRAFT_DAYS * 864e5) throw new Error('expired or old format');
      const d = { ...emptyStart(), ...saved.data, consent: false };
      // a corrupted draft must never stop the dialog from opening
      if (!Array.isArray(d.services)) d.services = [];
      for (const k of ['description', 'exists', 'when', 'name', 'email', 'company', 'whatsapp'] as const) if (typeof d[k] !== 'string') d[k] = '';
      return d;
    } catch {
      clearDraft();
      return null;
    }
  };
  let saveT = 0;
  const saveDraft = () => {
    clearTimeout(saveT);
    saveT = window.setTimeout(() => {
      try {
        const { consent: _c, ...rest } = read();
        localStorage.setItem(KEY, JSON.stringify({ savedAt: Date.now(), data: rest }));
        saved.classList.add('on');
        window.setTimeout(() => saved.classList.remove('on'), 1600);
      } catch {
        /* private mode: the draft simply is not kept */
      }
    }, 400);
  };
  function clearDraft() {
    clearTimeout(saveT); // a save still pending would write the request back after sending
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }

  /* ---------- errors ---------- */
  const fieldFor = (key: string) =>
    key === 'services' ? form.querySelector<HTMLElement>('input[name="services"]') : (form.elements.namedItem(key) as HTMLElement | null);

  function showErrors(errs: Record<string, string | undefined>, scope: HTMLElement, nudge = true) {
    let first: HTMLElement | null = null;
    scope.querySelectorAll<HTMLElement>('[data-err]').forEach((el) => {
      const key = el.dataset.err!;
      const code = errs[key];
      const msg = code ? R.errors[code] : '';
      const had = el.textContent;
      el.textContent = msg;
      const field = fieldFor(key);
      if (key !== 'services') field?.setAttribute('aria-invalid', code ? 'true' : 'false');
      scope.querySelector(`.onb-choices`)?.toggleAttribute('data-invalid', key === 'services' && !!code);
      if (code && nudge && !reduce && had !== msg)
        el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 320 });
      if (code && !first) first = field;
    });
    return first as HTMLElement | null;
  }

  // once a field has been flagged, re-check it as the visitor types so the message clears the moment it is fixed
  form.addEventListener('input', (e) => {
    const target = e.target as HTMLInputElement;
    if (target.name === 'website') return;
    if (target.name === 'description') charCount.textContent = String(target.value.trim().length);
    const sec = steps.find((s) => s.dataset.step === String(step));
    if (sec && typeof step === 'number') {
      const flagged = sec.querySelector(`[data-err="${target.name}"]`)?.textContent;
      if (flagged) showErrors(validateStep(step, read()), sec, false);
    }
    saveDraft();
  });
  // e-mail and WhatsApp are checked when the visitor leaves the field, not while they type
  form.addEventListener(
    'blur',
    (e) => {
      const target = e.target as HTMLInputElement;
      if (!['email', 'whatsapp', 'name'].includes(target.name) || !target.value) return;
      const sec = steps.find((s) => s.dataset.step === '3')!;
      const errs = validateStep(3, read());
      const only = { [target.name]: errs[target.name as keyof StartData] };
      const el = sec.querySelector<HTMLElement>(`[data-err="${target.name}"]`)!;
      el.textContent = only[target.name] ? R.errors[only[target.name]!] : '';
      target.setAttribute('aria-invalid', only[target.name] ? 'true' : 'false');
    },
    true,
  );

  /* ---------- review ---------- */
  const opt = (g: 'services' | 'exists' | 'when', v: string) => R.options[g][v] || v;
  function fillReview(d: StartData) {
    const set = (k: string, v: string) => ($(`[data-review="${k}"]`).textContent = v || R.none);
    set('services', d.services.map((s) => opt('services', s)).join(', '));
    set('description', d.description.trim());
    set('exists', d.exists ? opt('exists', d.exists) : '');
    set('when', d.when ? opt('when', d.when) : '');
    set('contact', [d.name, d.email, d.company, d.whatsapp].map((s) => s.trim()).filter(Boolean).join('\n'));
  }

  /* ---------- steps ---------- */
  function paintChrome() {
    const n = typeof step === 'number' ? step : 4;
    count.textContent = typeof step === 'number' ? R.stepOf.replace('{n}', String(step)) : '';
    bar.style.transform = `scaleX(${step === 'done' ? 1 : (n - 1) / 4 + 0.08})`;
    asideSteps.forEach((li) => {
      const i = Number(li.dataset.for);
      li.dataset.state = step === 'done' || i < n ? 'done' : i === n && typeof step === 'number' ? 'current' : 'next';
      if (li.dataset.state === 'current') li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    const final = step === 'done' || step === 'fail';
    dlg.classList.toggle('is-final', final);
    backBtn.hidden = final || step === 1;
    nextBtn.hidden = final;
    nextLabel.textContent = step === 4 ? R.nav.send : R.nav.next;
  }

  function animateIn(sec: HTMLElement, dir: number) {
    if (reduce) return;
    [...sec.children].forEach((el, i) =>
      (el as HTMLElement).animate(
        [
          { transform: `translateY(${dir >= 0 ? 22 : -22}px)`, clipPath: 'inset(0 -4% 100% -4%)' },
          { transform: 'none', clipPath: 'inset(-12% -4% -12% -4%)' },
        ],
        { duration: 720, delay: 60 + i * 55, easing: EASE, fill: 'backwards' },
      ),
    );
  }

  async function go(next: number | 'done' | 'fail', focus = true) {
    const cur = steps.find((s) => !s.hidden);
    const dir = typeof next === 'number' && typeof step === 'number' ? Math.sign(next - step) : 1;
    if (cur && !reduce && dlg.open) {
      await cur.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${dir >= 0 ? -14 : 14}px)`, opacity: 0 }], { duration: 200, easing: 'ease-in' }).finished.catch(() => {});
    }
    step = next;
    if (next === 4) fillReview(read());
    steps.forEach((s) => (s.hidden = s.dataset.step !== String(next)));
    const sec = steps.find((s) => !s.hidden)!;
    paintChrome();
    $('.onb-body').scrollTop = 0;
    animateIn(sec, dir);
    if (focus) (sec.querySelector<HTMLElement>('.onb-h') ?? sec).focus({ preventScroll: true });
  }

  /* ---------- send ---------- */
  const firstName = (d: StartData) => d.name.trim().split(/\s+/)[0] || '';
  // mail apps truncate long mailto links (around 2k characters on Windows): cap the body, the full text is shown on screen
  const MAILTO_BODY_MAX = 1500;
  function mailtoFor(text: string) {
    const body = text.length > MAILTO_BODY_MAX ? text.slice(0, MAILTO_BODY_MAX) + '…' : text;
    return `mailto:${R.email}?subject=${encodeURIComponent(R.subject)}&body=${encodeURIComponent(body)}`;
  }
  const pageUrl = () => location.origin + location.pathname; // no utm or click ids in the e-mails
  const SEND_TIMEOUT_MS = 15000;

  async function send() {
    const d = read();
    const bad = firstInvalidStep(d);
    if (bad) {
      await go(bad);
      showErrors(validateStep(bad, d), steps.find((s) => s.dataset.step === String(bad))!);
      return;
    }
    // honeypot filled, or a fresh four-step form done in under four seconds: a bot. Show success, send nothing.
    // (a visitor resuming a saved draft has no timer: openedAt is 0 for them)
    const bot = (form.elements.namedItem('website') as HTMLInputElement).value !== '' || (openedAt > 0 && Date.now() - openedAt < MIN_HUMAN_MS);
    const text = requestText(d, { ...R.labels, none: R.none, optionText: opt }, { lang: R.lang, page: pageUrl() });
    if (bot) return finish(d);
    const { service, template, key } = R.emailjs;
    if (!service || !template || !key) return failWith(text);

    sending = true;
    nextBtn.disabled = true;
    nextBtn.setAttribute('aria-busy', 'true');
    nextLabel.textContent = R.nav.sending;
    try {
      const sent = emailjs.send(
        service,
        template,
        {
          name: d.name.trim(),
          email: d.email.trim(),
          reply_to: d.email.trim(),
          company: d.company.trim(),
          whatsapp: d.whatsapp.trim(),
          services: d.services.map((s) => opt('services', s)).join(', '),
          exists: d.exists ? opt('exists', d.exists) : '',
          when: d.when ? opt('when', d.when) : '',
          description: d.description.trim(),
          language: R.lang,
          page: pageUrl(),
          message: text,
          // the visitor's confirmation (EmailJS auto-reply), already in their language
          client_subject: R.mail.subject,
          client_title: R.mail.title.replace('{name}', firstName(d)),
          client_intro: R.mail.intro,
          client_next_label: R.done.nextLabel,
          client_step1: R.done.next[0] ?? '',
          client_step2: R.done.next[1] ?? '',
          client_step3: R.done.next[2] ?? '',
          client_summary_label: R.mail.summaryLabel,
          client_signoff: R.mail.signoff,
          client_footer: R.mail.footer,
        },
        { publicKey: key },
      );
      // a hung network must not leave "Sending…" on screen forever
      await Promise.race([sent, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), SEND_TIMEOUT_MS))]);
      finish(d);
    } catch {
      failWith(text);
    } finally {
      sending = false;
      nextBtn.disabled = false;
      nextBtn.removeAttribute('aria-busy');
    }
  }

  function finish(d: StartData) {
    clearDraft();
    $('[data-done-p]').textContent = R.done.p.replace('{name}', firstName(d));
    go('done');
  }
  function failWith(text: string) {
    $<HTMLAnchorElement>('[data-mailto]').href = mailtoFor(text);
    $<HTMLTextAreaElement>('[data-fail-text]').value = text;
    go('fail');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending || typeof step !== 'number') return;
    const sec = steps.find((s) => s.dataset.step === String(step))!;
    const errs = validateStep(step, read());
    const first = showErrors(errs, sec);
    if (first) {
      first.focus();
      return;
    }
    if (step < 4) go(step + 1);
    else send();
  });
  backBtn.addEventListener('click', () => typeof step === 'number' && step > 1 && go(step - 1));
  dlg.querySelectorAll<HTMLElement>('[data-goto]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.goto))));

  /* ---------- open and close: the dialog grows out of the button ---------- */
  const origin = () => {
    const r = trigger?.getBoundingClientRect();
    return r ? `${Math.round(r.left + r.width / 2)}px ${Math.round(r.top + r.height / 2)}px` : '50% 50%';
  };
  const radius = () => `${Math.ceil(Math.hypot(innerWidth, innerHeight))}px`;

  function open(from: HTMLElement | null, pushHistory = true) {
    if (dlg.open) return;
    trigger = from;
    const draft = loadDraft();
    form.reset();
    if (draft) write(draft);
    charCount.textContent = String(read().description.trim().length);
    steps.forEach((s) => s.querySelectorAll('[data-err]').forEach((e) => (e.textContent = '')));
    openedAt = draft ? 0 : Date.now();
    document.documentElement.classList.add('onb-open');
    dlg.showModal();
    // resume a draft where it stopped
    const resume = draft ? firstInvalidStep({ ...read(), consent: false }) || 4 : 1;
    go(Math.min(resume, 4), true);
    if (pushHistory) history.pushState({ onb: 1 }, '', '#start');
    if (!reduce)
      dlg.animate([{ clipPath: `circle(0px at ${origin()})` }, { clipPath: `circle(${radius()} at ${origin()})` }], { duration: 760, easing: EASE });
  }

  let closing = false;
  async function close() {
    if (!dlg.open || closing) return;
    closing = true;
    if (!reduce)
      await dlg
        .animate([{ clipPath: `circle(${radius()} at ${origin()})` }, { clipPath: `circle(0px at ${origin()})` }], { duration: 520, easing: 'cubic-bezier(.7,0,.84,0)' })
        .finished.catch(() => {});
    dlg.close();
    document.documentElement.classList.remove('onb-open');
    // opened from a /#start link (no history entry of ours): drop the hash so a reload does not reopen it
    if (location.hash === '#start') history.replaceState(history.state, '', location.pathname + location.search);
    if (step === 'done') form.reset();
    trigger?.focus({ preventScroll: true });
    closing = false;
  }
  // closing from the UI walks history back, so the phone's back gesture and the close button behave the same
  const requestClose = () => (history.state?.onb ? history.back() : close());
  addEventListener('popstate', () => {
    if (dlg.open) close();
    else if (location.hash === '#start') open(null, false);
  });
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    requestClose();
  });
  dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', requestClose));

  // capture phase: runs before the page's smooth-anchor handler, which would otherwise scroll to #contact
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element).closest<HTMLElement>('[data-start]');
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      open(a);
    },
    true,
  );
  if (location.hash === '#start') open(null, false);
}
