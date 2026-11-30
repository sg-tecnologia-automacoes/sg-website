// Pure logic for the "Start a project" onboarding: validation and the request text.
// No DOM here, so it can be tested with `npm test`.

export type StartData = {
  services: string[];
  description: string;
  exists: string;
  when: string;
  name: string;
  email: string;
  company: string;
  whatsapp: string;
  consent: boolean;
};

export type FieldError =
  | 'services'
  | 'description'
  | 'name'
  | 'emailEmpty'
  | 'email'
  | 'whatsapp'
  | 'consent';

export const MIN_DESCRIPTION = 30;

export const emptyStart = (): StartData => ({
  services: [],
  description: '',
  exists: '',
  when: '',
  name: '',
  email: '',
  company: '',
  whatsapp: '',
  consent: false,
});

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;
const PHONE_CHARS = /^\+?[\d\s().-]+$/;

/** Errors for one step (1 to 4), keyed by field. An empty object means the step is complete. */
export function validateStep(step: number, d: StartData): Partial<Record<keyof StartData, FieldError>> {
  const e: Partial<Record<keyof StartData, FieldError>> = {};
  if (step === 1 && d.services.length === 0) e.services = 'services';
  if (step === 2 && d.description.trim().length < MIN_DESCRIPTION) e.description = 'description';
  if (step === 3) {
    if (d.name.trim().length < 2) e.name = 'name';
    const mail = d.email.trim();
    if (!mail) e.email = 'emailEmpty';
    else if (!EMAIL.test(mail)) e.email = 'email';
    const phone = d.whatsapp.trim();
    if (phone) {
      const digits = phone.replace(/\D/g, '').length;
      if (!PHONE_CHARS.test(phone) || digits < 7 || digits > 15) e.whatsapp = 'whatsapp';
    }
  }
  if (step === 4 && !d.consent) e.consent = 'consent';
  return e;
}

/** The first step (1 to 4) that still has errors, or 0 when everything is valid. */
export function firstInvalidStep(d: StartData): number {
  for (let s = 1; s <= 4; s++) if (Object.keys(validateStep(s, d)).length) return s;
  return 0;
}

type Labels = {
  services: string;
  description: string;
  exists: string;
  when: string;
  contact: string;
  none: string;
  optionText: (group: 'services' | 'exists' | 'when', v: string) => string;
};

/** Plain-text request, used in the notification email and in the mail-app fallback. */
export function requestText(d: StartData, l: Labels, meta: { lang: string; page: string }): string {
  const or = (s: string) => s.trim() || l.none;
  return [
    `${l.services}: ${d.services.map((s) => l.optionText('services', s)).join(', ') || l.none}`,
    `${l.exists}: ${d.exists ? l.optionText('exists', d.exists) : l.none}`,
    `${l.when}: ${d.when ? l.optionText('when', d.when) : l.none}`,
    '',
    `${l.description}:`,
    d.description.trim(),
    '',
    `${l.contact}:`,
    d.name.trim(),
    d.email.trim(),
    or(d.company),
    or(d.whatsapp),
    '',
    `— ${meta.lang} · ${meta.page}`,
  ].join('\n');
}
