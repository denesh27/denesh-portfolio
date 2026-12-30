import type { Project, ProjectCategory } from '../data/portfolio';
import { PROFILE } from '../data/portfolio';

export type InquiryIntent = 'hiring' | 'client';
export type ProjectFilter = 'all' | ProjectCategory;

export interface ContactFormValues {
  intent: InquiryIntent;
  selectedPackage?: string;
  name: string;
  email: string;
  phone?: string;
  organization: string;
  message: string;
  website?: string; // Honeypot field for spam bots (must remain empty)
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjects(projects: Project[], filter: ProjectFilter): Project[] {
  if (filter === 'all') return projects;
  return projects.filter((project) => project.category === filter);
}

export function validateContactForm(values: ContactFormValues): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const cleanName = values.name.trim();
  const cleanEmail = values.email.trim();
  const cleanMessage = values.message.trim();

  if (cleanName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!cleanEmail) {
    errors.email = 'Please enter your email address so I can reply.';
  } else if (!EMAIL_REGEX.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  if (cleanMessage.length < 10) {
    errors.message =
      values.intent === 'hiring'
        ? 'Please share a quick note about the role or team (at least 10 characters).'
        : 'Please briefly describe your business or website goal (at least 10 characters).';
  }

  return errors;
}

export function buildWhatsAppUrl(values?: Partial<ContactFormValues>): string {
  const intentLabel =
    values?.intent === 'hiring' ? 'Software Engineering Opportunity' : 'Business Website / Automation Inquiry';

  const lines = [
    `Hi Denesh, I visited your portfolio (${intentLabel}).`,
    values?.selectedPackage?.trim() ? `Selected Package: ${values.selectedPackage.trim()}` : '',
    values?.name?.trim() ? `Name: ${values.name.trim()}` : '',
    values?.phone?.trim() ? `Phone / WhatsApp: ${values.phone.trim()}` : '',
    values?.organization?.trim() ? `Company / Business: ${values.organization.trim()}` : '',
    values?.email?.trim() ? `Email: ${values.email.trim()}` : '',
    values?.message?.trim() ? `Details: ${values.message.trim()}` : '',
  ].filter(Boolean);

  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildMailtoUrl(values: ContactFormValues): string {
  const subjectPrefix =
    values.intent === 'hiring' ? '[SE Opportunity]' : '[Client Project Inquiry]';
  const subject = `${subjectPrefix} ${values.name.trim()}${
    values.organization.trim() ? ` — ${values.organization.trim()}` : ''
  }`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    values.phone?.trim() ? `Phone / WhatsApp: ${values.phone.trim()}` : '',
    values.organization.trim() ? `Company / Business: ${values.organization.trim()}` : '',
    `Inquiry Type: ${values.intent === 'hiring' ? 'Hiring / Job Opportunity' : 'Business Website / Automation'}`,
    values.selectedPackage?.trim() ? `Selected Package: ${values.selectedPackage.trim()}` : '',
    '',
    values.message.trim(),
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
