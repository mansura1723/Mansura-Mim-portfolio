import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  buildPortfolioCvText,
  countConfirmedSkills,
  filterProjectsByCategory,
  normalizeEducationRecord,
  sanitizeExternalUrl,
  validateContactForm,
} from './portfolioLogic';

test('validateContactForm rejects empty or invalid fields', () => {
  const emptyResult = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const badEmailResult = validateContactForm({
    name: 'Amina',
    email: 'not-an-email',
    message: 'Hello, would love to discuss a project with you.',
  });
  assert.equal(badEmailResult.valid, false);
  assert.ok(badEmailResult.errors.email);
  assert.equal(badEmailResult.errors.name, undefined);

  const whitespaceResult = validateContactForm({
    name: '   ',
    email: '   ',
    message: '         ',
  });
  assert.equal(whitespaceResult.valid, false);
  assert.ok(whitespaceResult.errors.name);
  assert.ok(whitespaceResult.errors.email);
  assert.ok(whitespaceResult.errors.message);
});

test('validateContactForm accepts valid input and builds mailto URI', () => {
  const input = {
    name: '  Amina Rahman  ',
    email: '  amina@example.com ',
    message: '  I would like to collaborate on a responsive web application. ',
  };
  const validResult = validateContactForm(input);
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});

  const href = buildMailtoHref('mansuramim439@gmail.com', input);
  assert.ok(href.startsWith('mailto:mansuramim439@gmail.com?subject='));
  assert.ok(href.includes('Amina%20Rahman'));
  assert.ok(href.includes('amina%40example.com'));
  assert.ok(href.includes('collaborate'));
});

test('sanitizeExternalUrl validates URLs and rejects unsafe schemes', () => {
  assert.deepEqual(sanitizeExternalUrl(''), { valid: true, normalized: '' });

  const autoHttps = sanitizeExternalUrl('github.com/mansuramim');
  assert.equal(autoHttps.valid, true);
  assert.equal(autoHttps.normalized, 'https://github.com/mansuramim');

  const unsafe = sanitizeExternalUrl('javascript:alert(1)');
  assert.equal(unsafe.valid, false);
});

test('normalizeEducationRecord trims whitespace without fabricating values', () => {
  const normalized = normalizeEducationRecord({
    institution: '  University of Dhaka  ',
    department: '  Computer Science  ',
    degree: ' ',
    academicPeriod: ' 2023 – Present ',
  });

  assert.equal(normalized.institution, 'University of Dhaka');
  assert.equal(normalized.department, 'Computer Science');
  assert.equal(normalized.degree, '');
  assert.equal(normalized.academicPeriod, '2023 – Present');
});

test('countConfirmedSkills and buildPortfolioCvText reflect only confirmed data', () => {
  const skills = [
    { id: 'html', name: 'HTML', category: 'frontend' as const, confirmed: true },
    { id: 'react', name: 'React', category: 'frontend' as const, confirmed: false },
    { id: 'git', name: 'Git', category: 'tools' as const, confirmed: true },
  ];
  assert.deepEqual(countConfirmedSkills(skills), { confirmed: 2, total: 3 });

  const cv = buildPortfolioCvText({
    name: 'Mansura Mim',
    title: 'Web Developer',
    email: 'mansuramim439@gmail.com',
    education: {
      institution: '',
      department: '',
      degree: '',
      academicPeriod: '',
    },
    skills,
    projects: [],
  });
  assert.ok(cv.includes('HTML'));
  assert.ok(!cv.includes('React'));
  assert.ok(cv.includes('[Add Institution]'));
});

test('filterProjectsByCategory filters projects cleanly by category', () => {
  const sample = [
    {
      id: 'nova',
      index: '01',
      title: 'NOVA CARE HOSPITAL',
      category: 'Full-Stack Healthcare Platform',
      filterCategory: 'Healthcare' as const,
      description: 'Hospital platform',
      image: '',
      imageAlt: '',
      technologies: ['React'],
      liveDemoUrl: '',
      githubUrl: 'https://github.com/mansura1723/nova-care-hospital',
      caseStudySummary: '',
      caseStudyFocus: [],
    },
    {
      id: 'noiraaa',
      index: '02',
      title: 'NOIRAAA PERFUME',
      category: 'E-commerce / Luxury Brand Website',
      filterCategory: 'E-commerce' as const,
      description: 'Luxury perfume website',
      image: '',
      imageAlt: '',
      technologies: ['React'],
      liveDemoUrl: '',
      githubUrl: 'https://github.com/mansura1723/noiraaa-perfume-website',
      caseStudySummary: '',
      caseStudyFocus: [],
    },
  ];

  assert.equal(filterProjectsByCategory(sample, 'All').length, 2);
  assert.equal(filterProjectsByCategory(sample, 'Healthcare').length, 1);
  assert.equal(filterProjectsByCategory(sample, 'Healthcare')[0].id, 'nova');
  assert.equal(filterProjectsByCategory(sample, 'Restaurant').length, 0);
});
