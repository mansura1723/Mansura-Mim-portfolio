import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormInput,
  type ContactValidationErrors,
} from '../utils/portfolioLogic';
import {
  CONTACT_CONTENT,
  type SocialLinksState,
} from '../data/portfolioData';

interface ContactSectionProps {
  socialLinks: SocialLinksState;
  onConfigureSocialLink: (platform: 'github' | 'linkedin') => void;
}

export function ContactSection({
  socialLinks,
  onConfigureSocialLink,
}: ContactSectionProps) {
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitErrorNotice, setSubmitErrorNotice] = useState<string | null>(
    null,
  );
  const [preparedDraft, setPreparedDraft] = useState<ContactFormInput | null>(
    null,
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const recipientEmail = socialLinks.email.trim() || 'mansuramim439@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored cleanly if clipboard unavailable
    }
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    const text = `To: ${recipientEmail}\nFrom: ${preparedDraft.name} (${preparedDraft.email})\n\n${preparedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const triggerMailClient = (href: string) => {
    const mailtoAnchor = document.createElement('a');
    mailtoAnchor.href = href;
    mailtoAnchor.style.display = 'none';
    document.body.appendChild(mailtoAnchor);
    mailtoAnchor.click();
    mailtoAnchor.remove();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(formState);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitErrorNotice(
        'Please complete all required fields accurately before preparing your email.',
      );
      const firstInvalidId = result.errors.name
        ? 'contact-name'
        : result.errors.email
          ? 'contact-email'
          : 'contact-message';
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    const sanitizedDraft: ContactFormInput = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      message: formState.message.trim(),
    };
    const href = buildMailtoHref(recipientEmail, sanitizedDraft);

    setErrors({});
    setSubmitErrorNotice(null);
    setPreparedDraft(sanitizedDraft);
    triggerMailClient(href);
  };

  const handleResetForm = () => {
    setFormState({ name: '', email: '', message: '' });
    setErrors({});
    setSubmitErrorNotice(null);
    setPreparedDraft(null);
    setCopiedDraft(false);
  };

  const mailtoHref = preparedDraft
    ? buildMailtoHref(recipientEmail, preparedDraft)
    : '#';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#EFEAE1] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-[#8B5CF6]">
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-[2.75rem]"
              >
                {CONTACT_CONTENT.headline}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#8A8178] sm:text-base">
                {CONTACT_CONTENT.supportingText}
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#D8CFC2] pt-7">
              {/* Direct Email */}
              <div className="flex items-center justify-between gap-4">
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="group inline-flex items-center gap-3 text-sm font-medium text-[#171717] transition-colors hover:text-[#8B5CF6]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#8B5CF6]"
                    aria-hidden="true"
                  />
                  <span className="break-all">{socialLinks.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#D8CFC2] bg-[#F5F2EC] px-3 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717] whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#8B5CF6]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn & GitHub */}
              <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
                {socialLinks.linkedinUrl ? (
                  <a
                    href={socialLinks.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#171717] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onConfigureSocialLink('linkedin')}
                    className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#171717] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn (Set Placeholder)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}

                {socialLinks.githubUrl ? (
                  <a
                    href={socialLinks.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#171717] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onConfigureSocialLink('github')}
                    className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#171717] transition-colors hover:text-[#8B5CF6] whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub (Set Placeholder)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#D8CFC2] bg-white p-7 sm:p-10">
              {preparedDraft ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="border-l-2 border-[#8B5CF6] bg-[#F5F2EC] p-4">
                    <p className="text-xs font-medium tracking-widest uppercase text-[#8B5CF6]">
                      Success — Email Prepared
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#171717]">
                      Opening Your Email Application
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#171717]/75">
                      Your message has been validated and prepared for{' '}
                      <span className="font-medium text-[#171717]">
                        {recipientEmail}
                      </span>
                      . If your email app did not open automatically, click{' '}
                      <span className="font-medium text-[#171717]">
                        Open Email App
                      </span>{' '}
                      or copy your message below.
                    </p>
                  </div>

                  <div className="border border-[#D8CFC2] bg-[#EFEAE1] p-5 text-sm text-[#171717]">
                    <p>
                      <span className="font-medium">To:</span> {recipientEmail}
                    </p>
                    <p className="mt-1">
                      <span className="font-medium">From:</span>{' '}
                      {preparedDraft.name} ({preparedDraft.email})
                    </p>
                    <p className="mt-3 whitespace-pre-wrap border-t border-[#D8CFC2] pt-3 text-[#171717]/80">
                      {preparedDraft.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#171717] px-5 py-2.5 text-xs font-medium text-[#F5F2EC] transition-colors hover:bg-[#8B5CF6] whitespace-nowrap shrink-0"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#171717]/25 px-4 py-2.5 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717] whitespace-nowrap shrink-0"
                    >
                      {copiedDraft ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#8B5CF6]"
                            aria-hidden="true"
                          />
                          <span>Copied Message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreparedDraft(null)}
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-[#171717]/70 underline underline-offset-4 hover:text-[#171717] whitespace-nowrap shrink-0"
                    >
                      Edit Message
                    </button>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-[#171717]/70 underline underline-offset-4 hover:text-[#171717] whitespace-nowrap shrink-0"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {submitErrorNotice && (
                    <div
                      role="alert"
                      className="border border-red-700/30 border-l-2 border-l-red-700 bg-red-50/70 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      {submitErrorNotice}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#171717]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }));
                        if (errors.name) {
                          const nextErrors = { ...errors, name: undefined };
                          setErrors(nextErrors);
                          if (!nextErrors.email && !nextErrors.message) {
                            setSubmitErrorNotice(null);
                          }
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      placeholder="Your full name"
                      className={`mt-2 w-full border bg-[#EFEAE1]/40 px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:outline-none ${
                        errors.name
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#D8CFC2] focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#171717]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                        if (errors.email) {
                          const nextErrors = { ...errors, email: undefined };
                          setErrors(nextErrors);
                          if (!nextErrors.name && !nextErrors.message) {
                            setSubmitErrorNotice(null);
                          }
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      placeholder="you@example.com"
                      className={`mt-2 w-full border bg-[#EFEAE1]/40 px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:outline-none ${
                        errors.email
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#D8CFC2] focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#171717]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }));
                        if (errors.message) {
                          const nextErrors = {
                            ...errors,
                            message: undefined,
                          };
                          setErrors(nextErrors);
                          if (!nextErrors.name && !nextErrors.email) {
                            setSubmitErrorNotice(null);
                          }
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Tell me about your idea or collaboration..."
                      className={`mt-2 w-full resize-y border bg-[#EFEAE1]/40 px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:outline-none ${
                        errors.message
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#D8CFC2] focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#171717] px-6 py-3 text-sm font-medium text-[#F5F2EC] transition-colors duration-150 hover:bg-[#8B5CF6] whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Message</span>
                    </button>
                    <p className="text-xs text-[#171717]/60">
                      Validates and opens an email draft (no backend mail
                      server).
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
