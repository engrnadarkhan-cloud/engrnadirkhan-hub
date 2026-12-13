import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_TOOL_PLACEHOLDER_SLOTS,
  CONTACT_EMAIL,
  CORE_SERVICES,
  INTERACTIVE_PORTFOLIO_URL,
  PORTFOLIO_PROJECTS,
  PROFILE_IMAGE_PATH,
  countPortfolioByCategory,
  createInquiryRecord,
  filterPortfolioByCategory,
  validateAuthForm,
  validateInquiryForm,
} from './platformData';

test('filterPortfolioByCategory filters all, controls, research, and ai items accurately', () => {
  assert.equal(filterPortfolioByCategory(PORTFOLIO_PROJECTS, 'all').length, 3);
  assert.equal(filterPortfolioByCategory(PORTFOLIO_PROJECTS, 'controls').length, 1);
  assert.equal(filterPortfolioByCategory(PORTFOLIO_PROJECTS, 'research').length, 1);
  assert.equal(filterPortfolioByCategory(PORTFOLIO_PROJECTS, 'ai').length, 1);
});

test('countPortfolioByCategory returns accurate category counts', () => {
  assert.deepEqual(countPortfolioByCategory(PORTFOLIO_PROJECTS), {
    all: 3,
    controls: 1,
    research: 1,
    ai: 1,
  });
});

test('CORE_SERVICES has 4 cards, AI placeholder has modular slots, and removed tool names do not appear', () => {
  assert.equal(CORE_SERVICES.length, 4);
  assert.equal(AI_TOOL_PLACEHOLDER_SLOTS.length, 3);
  assert.equal(PROFILE_IMAGE_PATH, '/assets/aistudio/1772925336733_1__97a3410b.png');
  assert.equal(INTERACTIVE_PORTFOLIO_URL, 'https://nadar-khan-portfolio.vercel.app');
  assert.equal(CONTACT_EMAIL, 'ce16.nadarkhan@gmail.com');

  const serialized = JSON.stringify({
    CORE_SERVICES,
    PORTFOLIO_PROJECTS,
    AI_TOOL_PLACEHOLDER_SLOTS,
  });
  assert.equal(/epads|fidic|kppra|running bill|\bipc\b/i.test(serialized), false);
});

test('validateInquiryForm validates required and contact fields cleanly', () => {
  const invalid = validateInquiryForm({
    name: '',
    email: 'bad-email',
    whatsapp: '123',
    phone: '45',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.whatsapp);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryForm({
    name: 'Engr. Tariq Mahmood',
    email: 'tariq@frontiercivil.pk',
    whatsapp: '+92 300 1234567',
    phone: '+92 91 5551234',
    message: 'Need Primavera P6 schedule audit.',
  });
  assert.equal(valid.valid, true);
});

test('validateAuthForm enforces sign-in and sign-up rules', () => {
  const invalidSignUp = validateAuthForm({
    mode: 'signup',
    fullName: '',
    email: 'nope',
    password: '123',
  });
  assert.equal(invalidSignUp.valid, false);
  assert.ok(invalidSignUp.errors.fullName);
  assert.ok(invalidSignUp.errors.email);
  assert.ok(invalidSignUp.errors.password);

  const validSignIn = validateAuthForm({
    mode: 'signin',
    fullName: '',
    email: 'engineer@firm.pk',
    password: 'password123',
  });
  assert.equal(validSignIn.valid, true);
});

test('createInquiryRecord trims inputs and generates ENK reference ID', () => {
  const fixedDate = new Date('2026-12-13T11:00:00.000Z');
  const record = createInquiryRecord(
    {
      name: '  Sara Ahmed  ',
      email: ' sara@infra.pk ',
      whatsapp: '  +92 300 9876543  ',
      phone: '  0300-9876543 ',
      message: '  Advisory request for Primavera P6  ',
    },
    fixedDate
  );

  assert.equal(record.name, 'Sara Ahmed');
  assert.equal(record.email, 'sara@infra.pk');
  assert.equal(record.whatsapp, '+92 300 9876543');
  assert.equal(record.phone, '0300-9876543');
  assert.match(record.referenceId, /^ENK-2026-\d{5}$/);
});
