export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface EducationRecord {
  institution: string;
  department: string;
  degree: string;
  academicPeriod: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'frontend' | 'programming' | 'tools';
  confirmed: boolean;
  note?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  liveDemoUrl: string;
  githubUrl: string;
  caseStudySummary: string;
  caseStudyFocus: string[];
  filterCategory: 'Healthcare' | 'E-commerce' | 'Restaurant';
  accentTone?: string;
  isPlaceholder?: boolean;
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ContactValidationErrors;
} {
  const errors: ContactValidationErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  input: ContactFormInput,
): string {
  const safeRecipient = recipientEmail.trim();
  const subject = encodeURIComponent(
    `Portfolio Inquiry from ${input.name.trim()}`,
  );
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\nMessage:\n${input.message.trim()}`,
  );
  return `mailto:${safeRecipient}?subject=${subject}&body=${body}`;
}

export function sanitizeExternalUrl(rawUrl: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: true, normalized: '' };
  }

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return {
        valid: false,
        normalized: '',
        error: 'Only http:// or https:// links are allowed.',
      };
    }
    if (!parsed.hostname.includes('.')) {
      return {
        valid: false,
        normalized: '',
        error: 'Please enter a valid domain name.',
      };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter a valid URL (e.g. https://github.com/username).',
    };
  }
}

export function normalizeEducationRecord(
  record: EducationRecord,
): EducationRecord {
  return {
    institution: record.institution.trim(),
    department: record.department.trim(),
    degree: record.degree.trim(),
    academicPeriod: record.academicPeriod.trim(),
  };
}

export function countConfirmedSkills(skills: SkillItem[]): {
  confirmed: number;
  total: number;
} {
  const confirmed = skills.filter((s) => s.confirmed).length;
  return { confirmed, total: skills.length };
}

export function buildPortfolioCvText(params: {
  name: string;
  title: string;
  email: string;
  education: EducationRecord;
  skills: SkillItem[];
  projects: ProjectItem[];
}): string {
  const { name, title, email, education, skills, projects } = params;
  const confirmedByCategory = {
    frontend: skills
      .filter((s) => s.category === 'frontend' && s.confirmed)
      .map((s) => s.name),
    programming: skills
      .filter((s) => s.category === 'programming' && s.confirmed)
      .map((s) => s.name),
    tools: skills
      .filter((s) => s.category === 'tools' && s.confirmed)
      .map((s) => s.name),
  };

  const lines: string[] = [
    `${name.toUpperCase()}`,
    `${title}`,
    `Email: ${email}`,
    '',
    'ABOUT',
    'Passionate developer transforming ideas into functional digital experiences by combining creative design, problem-solving, and modern web technologies.',
    '',
    'CONFIRMED SKILLS & TOOLS',
    `- Frontend Development: ${confirmedByCategory.frontend.length > 0 ? confirmedByCategory.frontend.join(', ') : '[None confirmed yet]'}`,
    `- Programming: ${confirmedByCategory.programming.length > 0 ? confirmedByCategory.programming.join(', ') : '[None confirmed yet]'}`,
    `- Tools: ${confirmedByCategory.tools.length > 0 ? confirmedByCategory.tools.join(', ') : '[None confirmed yet]'}`,
    '',
    'PROJECTS',
    ...projects.map(
      (p) =>
        `${p.index}. ${p.title} (${p.category})\n   ${p.description}\n   Stack: ${p.technologies.length > 0 ? p.technologies.join(', ') : '[Editable placeholder]'}\n   Live Demo: ${p.liveDemoUrl || '[Not linked yet]'} | GitHub: ${p.githubUrl || '[Not linked yet]'}`,
    ),
    '',
    'EDUCATION',
    `Institution: ${education.institution || '[Add Institution]'}`,
    `Department: ${education.department || '[Add Department]'}`,
    `Degree: ${education.degree || '[Add Degree]'}`,
    `Academic Period: ${education.academicPeriod || '[Add Academic Period]'}`,
  ];

  return lines.join('\n');
}

export type ProjectFilterOption = 'All' | 'Healthcare' | 'E-commerce' | 'Restaurant';

export function filterProjectsByCategory(
  projects: ProjectItem[],
  filter: ProjectFilterOption,
): ProjectItem[] {
  if (filter === 'All') return projects;
  return projects.filter((project) => project.filterCategory === filter);
}
