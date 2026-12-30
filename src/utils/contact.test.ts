import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/portfolio';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  filterProjects,
  validateContactForm,
} from './contact';

describe('filterProjects', () => {
  it('returns all 7 projects for the all filter', () => {
    expect(filterProjects(PROJECTS, 'all')).toHaveLength(7);
  });

  it('returns only client solutions for the client filter', () => {
    const clientProjects = filterProjects(PROJECTS, 'client');
    expect(clientProjects).toHaveLength(3);
    expect(clientProjects.every((p) => p.category === 'client')).toBe(true);
  });

  it('returns only engineering projects for the engineering filter', () => {
    const engProjects = filterProjects(PROJECTS, 'engineering');
    expect(engProjects.length).toBeGreaterThanOrEqual(4);
    expect(engProjects.every((p) => p.category === 'engineering')).toBe(true);
  });
});

describe('validateContactForm', () => {
  it('flags missing required fields with specific guidance', () => {
    const errors = validateContactForm({
      intent: 'client',
      name: ' ',
      email: 'not-an-email',
      organization: '',
      message: 'short',
    });

    expect(errors.name).toContain('at least 2 characters');
    expect(errors.email).toContain('valid email');
    expect(errors.message).toContain('business or website goal');
  });

  it('passes valid hiring inquiry payloads with zero errors', () => {
    const errors = validateContactForm({
      intent: 'hiring',
      name: 'Sarah Tan',
      email: 'sarah@techcorp.my',
      organization: 'TechCorp MY',
      message: 'We would love to invite you for a Junior Full-Stack Software Engineer interview.',
    });

    expect(Object.keys(errors)).toHaveLength(0);
  });
});

describe('buildWhatsAppUrl & buildMailtoUrl', () => {
  it('builds a properly encoded WhatsApp link to 60102594127', () => {
    const url = buildWhatsAppUrl({
      intent: 'client',
      name: 'Hafiz',
      organization: 'Klang Auto',
      message: 'Need a website + live booking',
    });

    expect(url.startsWith('https://wa.me/60102594127?text=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('Business Website / Automation Inquiry');
    expect(decodeURIComponent(url)).toContain('Klang Auto');
  });

  it('builds a pre-filled mailto URI with intent prefix', () => {
    const uri = buildMailtoUrl({
      intent: 'hiring',
      name: 'Sarah Tan',
      email: 'sarah@example.com',
      organization: 'Acme',
      message: 'Interview invitation for SE role.',
    });

    expect(uri.startsWith('mailto:denesh040427@gmail.com?subject=')).toBe(true);
    expect(decodeURIComponent(uri)).toContain('[SE Opportunity] Sarah Tan — Acme');
  });
});
