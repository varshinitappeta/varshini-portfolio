import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/portfolio';

const FORM_ENDPOINT = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '').trim();

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Varshini,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') setStatus({ type: 'idle', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    // Real backend integration when VITE_CONTACT_FORM_ENDPOINT is configured
    if (FORM_ENDPOINT) {
      setSubmitting(true);
      setStatus({ type: 'idle', text: '' });
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Server returned status ${res.status}`);
        }

        setStatus({
          type: 'success',
          text: 'Your message was sent successfully through the configured form endpoint. Thank you for reaching out!',
        });
        setForm(INITIAL_FORM);
      } catch {
        setStatus({
          type: 'error',
          text: `Could not submit to the form endpoint right now. Please email ${PROFILE.email} directly or try again shortly.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Transparent honest fallback when no backend endpoint is configured:
    // never show a fake success message. Launch mailto draft clearly.
    setStatus({
      type: 'handoff',
      text: 'No form backend is connected yet (configure VITE_CONTACT_FORM_ENDPOINT in .env to enable direct submission). Your email app is opening with this pre-filled draft — or you can copy the message below.',
    });
    window.location.href = buildMailtoHref();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PROFILE.email}\nSubject: ${form.subject}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const contactLinks = [
    {
      id: 'email',
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: `+91 ${PROFILE.phone}`,
      href: PROFILE.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'in/tappetavarshinireddy',
      href: PROFILE.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/varshinitappeta',
      href: PROFILE.github,
      icon: GithubIcon,
      external: true,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center">
      {/* Header */}
      <div className="reveal-1 text-center lg:text-left mb-5 sm:mb-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-lavender px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-plum border border-plum/10">
          08 • Contact
        </span>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-plum">
          Let’s Connect
        </h2>
        <p className="mt-1.5 text-sm text-plum-muted">
          Open to internships, collaborative software projects, and learning opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Left: Direct Contact Links */}
        <div className="reveal-2 lg:col-span-5 flex flex-col gap-3.5">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group flex items-center gap-3.5 surface-cream rounded-2xl p-4 transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
              >
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="flex flex-1 items-center gap-3.5 min-w-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lavender text-plum border border-plum/10 transition group-hover:bg-butter">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-plum-muted">
                      {item.label}
                    </p>
                    <p className="truncate text-sm font-semibold text-plum group-hover:text-plum-soft transition">
                      {item.value}
                    </p>
                  </div>
                </a>

                {item.id === 'email' ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-plum border border-plum/10 hover:bg-butter transition"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={`Open ${item.label}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-plum/70 border border-plum/10 hover:bg-butter hover:text-plum transition"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            );
          })}

          <div className="mt-auto rounded-2xl bg-gradient-to-br from-lavender/90 to-butter/60 border border-plum/10 p-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/90 text-plum">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-plum-muted">
                Location
              </p>
              <p className="text-sm font-semibold text-plum">{PROFILE.location}</p>
            </div>
          </div>
        </div>

        {/* Right: Validated Contact Form */}
        <div className="reveal-3 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-glass flex h-full flex-col rounded-3xl p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-plum mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full rounded-xl bg-white/90 px-3.5 py-2.5 text-sm text-plum placeholder:text-plum/40 border transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-plum/25 ${
                    errors.name ? 'border-rose-400' : 'border-plum/15'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-[11px] font-medium text-rose-700">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-plum mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-xl bg-white/90 px-3.5 py-2.5 text-sm text-plum placeholder:text-plum/40 border transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-plum/25 ${
                    errors.email ? 'border-rose-400' : 'border-plum/15'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] font-medium text-rose-700">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-plum mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Opportunity, collaboration, or hello"
                aria-invalid={Boolean(errors.subject)}
                className={`w-full rounded-xl bg-white/90 px-3.5 py-2.5 text-sm text-plum placeholder:text-plum/40 border transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-plum/25 ${
                  errors.subject ? 'border-rose-400' : 'border-plum/15'
                }`}
              />
              {errors.subject && (
                <p className="mt-1 text-[11px] font-medium text-rose-700">{errors.subject}</p>
              )}
            </div>

            <div className="mt-4 flex-1 flex flex-col">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-plum mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                className={`w-full flex-1 min-h-[108px] resize-none rounded-xl bg-white/90 px-3.5 py-2.5 text-sm text-plum placeholder:text-plum/40 border transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-plum/25 ${
                  errors.message ? 'border-rose-400' : 'border-plum/15'
                }`}
              />
              {errors.message && (
                <p className="mt-1 text-[11px] font-medium text-rose-700">{errors.message}</p>
              )}
            </div>

            {/* Honest Status Feedback */}
            {status.type !== 'idle' && (
              <div
                role="status"
                className={`mt-4 rounded-2xl p-3.5 text-xs leading-relaxed border flex items-start gap-2.5 ${
                  status.type === 'success'
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-900'
                    : status.type === 'error'
                      ? 'bg-rose-50/90 border-rose-200 text-rose-900'
                      : 'bg-butter/70 border-plum/15 text-plum'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                )}
                <div className="space-y-2 flex-1">
                  <p>{status.text}</p>
                  {status.type === 'handoff' && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1 rounded-full bg-plum px-3 py-1 text-[11px] font-semibold text-cream hover:opacity-90"
                      >
                        <Mail className="h-3 w-3" />
                        Open Mail App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-plum border border-plum/15 hover:bg-lavender"
                      >
                        {copiedDraft ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copiedDraft ? 'Draft Copied' : 'Copy Draft'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[11px] text-plum-muted leading-snug">
                {FORM_ENDPOINT
                  ? 'Connected to configured form endpoint.'
                  : 'Ready for Formspree / custom API via VITE_CONTACT_FORM_ENDPOINT.'}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="btn-butter inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitting
                    ? 'Sending...'
                    : FORM_ENDPOINT
                      ? 'Send Message'
                      : 'Send via Email App'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
