import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_TOOL_PLACEHOLDER_SLOTS,
  CONTACT_EMAIL,
  CONTACT_PHONE_RAW,
  CORE_SERVICES,
  INTERACTIVE_PORTFOLIO_URL,
  PORTFOLIO_PROJECTS,
  PROFILE_IMAGE_PATH,
  buildGmailComposeUrl,
  buildMailtoQueryUrl,
  buildWhatsAppQueryUrl,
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

test('CORE_SERVICES has 4 cards with banner images, AI placeholder has modular slots, and portfolio reflects grounded work', () => {
  assert.equal(CORE_SERVICES.length, 4);
  for (const service of CORE_SERVICES) {
    assert.ok(service.imagePath.startsWith('/src/assets/images/service_'));
    assert.ok(service.imageAlt.length > 10);
  }

  assert.equal(AI_TOOL_PLACEHOLDER_SLOTS.length, 3);
  assert.equal(PROFILE_IMAGE_PATH, '/assets/aistudio/1772925336733_1__97a3410b.png');
  assert.equal(INTERACTIVE_PORTFOLIO_URL, 'https://nadar-khan-portfolio.vercel.app');
  assert.equal(CONTACT_EMAIL, 'ce16.nadarkhan@gmail.com');
  assert.equal(CONTACT_PHONE_RAW, '+923137376788');

  assert.equal(
    PORTFOLIO_PROJECTS[0].title,
    'Circular Construction Transition — System Dynamics'
  );
  assert.equal(PORTFOLIO_PROJECTS[0].categoryLabel, 'Q1 Research • NUST');
  assert.equal(
    PORTFOLIO_PROJECTS[1].title,
    'Site Execution, P6 Scheduling & IPC Automation'
  );
  assert.equal(PORTFOLIO_PROJECTS[1].categoryLabel, 'Project Controls & Billing');
  assert.equal(
    PORTFOLIO_PROJECTS[2].title,
    'Clause-Grounded Contract & Procurement Assistants'
  );
  assert.equal(PORTFOLIO_PROJECTS[2].categoryLabel, 'Applied GenAI • Engineering');

  const toolsAndServicesSerialized = JSON.stringify({
    CORE_SERVICES,
    AI_TOOL_PLACEHOLDER_SLOTS,
  });
  assert.equal(
    /epads|fidic|kppra|running bill|\bipc\b/i.test(toolsAndServicesSerialized),
    false
  );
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

test('WhatsApp, Gmail, and mailto URL builders target +923137376788 and ce16.nadarkhan@gmail.com', () => {
  const record = createInquiryRecord(
    {
      name: 'Ali Raza',
      email: 'ali@example.com',
      whatsapp: '+92 311 0001112',
      phone: '091-1234567',
      message: 'Need Revit 3D exterior design.',
    },
    new Date('2026-12-13T12:00:00.000Z')
  );

  const waUrl = buildWhatsAppQueryUrl(record);
  assert.ok(waUrl.startsWith('https://wa.me/923137376788?text='));
  assert.ok(waUrl.includes(encodeURIComponent('Ali Raza')));
  assert.ok(waUrl.includes(encodeURIComponent('Need Revit 3D exterior design.')));

  const gmailUrl = buildGmailComposeUrl(record);
  assert.ok(
    gmailUrl.startsWith(
      'https://mail.google.com/mail/?view=cm&fs=1&to=ce16.nadarkhan%40gmail.com'
    )
  );
  assert.ok(gmailUrl.includes(encodeURIComponent('Need Revit 3D exterior design.')));

  const mailtoUrl = buildMailtoQueryUrl(record);
  assert.ok(mailtoUrl.startsWith('mailto:ce16.nadarkhan@gmail.com?subject='));
});
