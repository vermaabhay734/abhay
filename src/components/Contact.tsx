import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { Check, Copy, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { emailJsConfig, profile } from '../data/profile';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons';

interface FormErrors {
  from_name?: string;
  from_email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (data: FormData): FormErrors => {
    const next: FormErrors = {};
    const name = String(data.get('from_name') ?? '').trim();
    const email = String(data.get('from_email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (name.length < 2) next.from_name = 'Please enter your name.';
    if (!EMAIL_PATTERN.test(email)) next.from_email = 'Please enter a valid email address.';
    if (subject.length < 3) next.subject = 'Please add a short subject.';
    if (message.length < 10) next.message = 'Please write at least 10 characters.';
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = formRef.current;
    if (!formEl) return;

    const data = new FormData(formEl);

    // Spam honeypot: silently treat filled hidden field as success without sending.
    if (String(data.get('_hp_field') ?? '').trim() !== '') {
      formEl.reset();
      setErrors({});
      setStatus('success');
      setFeedback('Message received. Thank you for reaching out.');
      return;
    }

    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      setFeedback('');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      await emailjs.sendForm(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        formEl,
        { publicKey: emailJsConfig.publicKey },
      );
      formEl.reset();
      setErrors({});
      setStatus('success');
      setFeedback('Your message has been sent. I will reply as soon as I can.');
    } catch {
      setStatus('error');
      setFeedback(
        `Could not send your message right now. Please email me directly at ${profile.email}.`,
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const socialIcon = (id: 'github' | 'linkedin' | 'instagram') => {
    if (id === 'github') return <GitHubIcon className="h-4 w-4" />;
    if (id === 'linkedin') return <LinkedInIcon className="h-4 w-4" />;
    return <InstagramIcon className="h-4 w-4" />;
  };

  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p
              className="text-sm font-semibold tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              Contact
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text)' }}
            >
              Let&apos;s talk about your team or project
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              Open to conversations about full stack .NET Core and Angular roles, GenAI/Agentic AI engineering, or collaboration on web products.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-base font-semibold hover:underline underline-offset-4"
                  style={{ color: 'var(--text)' }}
                >
                  <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors hover:bg-[var(--bg-subtle)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <p className="inline-flex items-center gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--bg-subtle)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
                >
                  {socialIcon(social.id)}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border p-6 sm:p-8"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
            >
              {/* Spam honeypot (named to avoid browser and password-manager autofill) */}
              <div className="sr-only pointer-events-none" aria-hidden="true">
                <label htmlFor="_hp_field">Leave this field empty</label>
                <input
                  id="_hp_field"
                  name="_hp_field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="new-password"
                  data-lpignore="true"
                  data-1p-ignore="true"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="from_name"
                    className="block text-sm font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Name
                  </label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-invalid={Boolean(errors.from_name)}
                    aria-describedby={errors.from_name ? 'err-from_name' : undefined}
                    onChange={() => errors.from_name && setErrors((prev) => ({ ...prev, from_name: undefined }))}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-base transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--accent-text)] focus:outline-none"
                    style={{
                      borderColor: errors.from_name ? 'var(--danger)' : 'var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  />
                  {errors.from_name && (
                    <p id="err-from_name" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--danger)' }}>
                      {errors.from_name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="from_email"
                    className="block text-sm font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Email
                  </label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-invalid={Boolean(errors.from_email)}
                    aria-describedby={errors.from_email ? 'err-from_email' : undefined}
                    onChange={() => errors.from_email && setErrors((prev) => ({ ...prev, from_email: undefined }))}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-base transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--accent-text)] focus:outline-none"
                    style={{
                      borderColor: errors.from_email ? 'var(--danger)' : 'var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  />
                  {errors.from_email && (
                    <p id="err-from_email" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--danger)' }}>
                      {errors.from_email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium"
                  style={{ color: 'var(--text)' }}
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'err-subject' : undefined}
                  onChange={() => errors.subject && setErrors((prev) => ({ ...prev, subject: undefined }))}
                  placeholder="Role opportunity, collaboration, or question"
                  className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-base transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--accent-text)] focus:outline-none"
                  style={{
                    borderColor: errors.subject ? 'var(--danger)' : 'var(--border-strong)',
                    color: 'var(--text)',
                  }}
                />
                {errors.subject && (
                  <p id="err-subject" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--danger)' }}>
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium"
                  style={{ color: 'var(--text)' }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  onChange={() => errors.message && setErrors((prev) => ({ ...prev, message: undefined }))}
                  placeholder="Share a quick note about what you are working on..."
                  className="mt-2 w-full resize-y rounded-xl border bg-transparent px-4 py-3 text-base transition-colors placeholder:text-[var(--text-faint)] focus:border-[var(--accent-text)] focus:outline-none"
                  style={{
                    borderColor: errors.message ? 'var(--danger)' : 'var(--border-strong)',
                    color: 'var(--text)',
                  }}
                />
                {errors.message && (
                  <p id="err-message" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--danger)' }}>
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border px-4 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--success-bg)',
                    borderColor: 'var(--success-border)',
                    color: 'var(--success)',
                  }}
                >
                  {feedback}
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border px-4 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--danger-bg)',
                    borderColor: 'var(--danger-border)',
                    color: 'var(--danger)',
                  }}
                >
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-base"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
