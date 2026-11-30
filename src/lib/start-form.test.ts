import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateStep, firstInvalidStep, emptyStart, requestText, MIN_DESCRIPTION } from './start-form.ts';

const filled = () => ({
  ...emptyStart(),
  services: ['app'],
  description: 'We take bookings by WhatsApp and want an app where clients book and pay.',
  name: 'Ana Souza',
  email: 'ana@empresa.com.br',
  consent: true,
});

test('a complete request has no invalid step', () => {
  assert.equal(firstInvalidStep(filled()), 0);
});

test('step 1 needs at least one service', () => {
  assert.deepEqual(validateStep(1, { ...filled(), services: [] }), { services: 'services' });
});

test('step 2 needs a minimum description, ignoring spaces', () => {
  const short = ' '.repeat(50) + 'x'.repeat(MIN_DESCRIPTION - 1);
  assert.deepEqual(validateStep(2, { ...filled(), description: short }), { description: 'description' });
  assert.deepEqual(validateStep(2, { ...filled(), description: 'x'.repeat(MIN_DESCRIPTION) }), {});
});

test('step 3 tells an empty email apart from a malformed one', () => {
  assert.equal(validateStep(3, { ...filled(), email: '  ' }).email, 'emailEmpty');
  for (const bad of ['ana@', 'ana@empresa', 'ana empresa.com', 'ana@empresa.c', '@empresa.com', 'ana@.com'])
    assert.equal(validateStep(3, { ...filled(), email: bad }).email, 'email', bad);
  for (const ok of ['ana@empresa.com', 'a.b+c@sub.empresa.co.uk', 'x@y.ch'])
    assert.equal(validateStep(3, { ...filled(), email: ok }).email, undefined, ok);
});

test('step 3: WhatsApp is optional but checked when present', () => {
  assert.equal(validateStep(3, { ...filled(), whatsapp: '' }).whatsapp, undefined);
  assert.equal(validateStep(3, { ...filled(), whatsapp: '+44 7700 900123' }).whatsapp, undefined);
  assert.equal(validateStep(3, { ...filled(), whatsapp: '+55 (11) 91234-5678' }).whatsapp, undefined);
  assert.equal(validateStep(3, { ...filled(), whatsapp: '12345' }).whatsapp, 'whatsapp');
  assert.equal(validateStep(3, { ...filled(), whatsapp: 'call me' }).whatsapp, 'whatsapp');
});

test('step 3 needs a name of at least two characters', () => {
  assert.equal(validateStep(3, { ...filled(), name: ' A ' }).name, 'name');
});

test('step 4 needs consent', () => {
  assert.deepEqual(validateStep(4, { ...filled(), consent: false }), { consent: 'consent' });
});

test('firstInvalidStep points at the earliest broken step', () => {
  assert.equal(firstInvalidStep({ ...filled(), email: 'bad', consent: false }), 3);
});

test('request text lists every answer and marks missing optional ones', () => {
  const text = requestText(
    { ...filled(), exists: 'idea' },
    {
      services: 'Need',
      description: 'Project',
      exists: 'Today',
      when: 'Start',
      contact: 'Contact',
      none: '—',
      optionText: (g, v) => `${g}:${v}`,
    },
    { lang: 'en-GB', page: 'https://example.test/' },
  );
  assert.match(text, /Need: services:app/);
  assert.match(text, /Today: exists:idea/);
  assert.match(text, /Start: —/);
  assert.match(text, /ana@empresa\.com\.br/);
});
