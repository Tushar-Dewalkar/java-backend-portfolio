import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, MapPin, Send, CheckCircle2, Copy, Github, Linkedin } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const mailSubject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`,
    );
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 6000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative z-10 py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
            06 · Contact &amp; Inquiries
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 luxury-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                Let’s build something reliable.
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Open to software engineering discussions, full-stack/backend roles, and technical
                collaborations.
              </p>
            </div>

            {submitted ? (
              <div className="p-5 rounded-xl luxury-recessed space-y-2">
                <div className="flex items-center gap-2 text-[var(--status-emerald)] font-mono text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Opening your email client to send directly to {PERSONAL_INFO.email}</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  If your mail client didn’t open, you can copy my address directly on the right.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-form-name"
                      className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider block"
                    >
                      Your Name <span className="text-[var(--accent-gold)]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ananya Sharma / Acme"
                      id="contact-form-name"
                      className="w-full px-3.5 py-2.5 rounded-xl luxury-recessed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-form-email"
                      className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider block"
                    >
                      Reply Email <span className="text-[var(--accent-gold)]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. you@company.com"
                      id="contact-form-email"
                      className="w-full px-3.5 py-2.5 rounded-xl luxury-recessed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-form-subject"
                    className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider block"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Full-Stack / Backend Role or Project Collaboration"
                    id="contact-form-subject"
                    className="w-full px-3.5 py-2.5 rounded-xl luxury-recessed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-form-message"
                    className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider block"
                  >
                    Message <span className="text-[var(--accent-gold)]">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share role details, architecture topic, or project inquiry..."
                    id="contact-form-message"
                    className="w-full px-3.5 py-2.5 rounded-xl luxury-recessed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-emerald)]" />
                    Direct mail handoff · Zero third-party trackers
                  </span>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold luxury-btn-primary"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Compose Email</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="luxury-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-gold)] uppercase tracking-wider">
                <Mail className="w-4 h-4" />
                <span>Direct Email</span>
              </div>
              <div className="p-3 rounded-xl luxury-recessed flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[var(--text-primary)] truncate">{PERSONAL_INFO.email}</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  id="copy-email-btn"
                  className="p-1.5 rounded-lg luxury-btn-ghost shrink-0"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-emerald)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="luxury-card rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-gold)] uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                <span>Location</span>
              </div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {PERSONAL_INFO.location}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {PERSONAL_INFO.remoteAvailability}
              </p>
            </div>

            <div className="luxury-card rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono text-[var(--accent-gold)] uppercase tracking-wider">
                Profiles
              </div>
              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl luxury-btn-ghost flex items-center gap-2"
                >
                  <Github className="w-4 h-4 text-[var(--accent-gold)]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl luxury-btn-ghost flex items-center gap-2"
                >
                  <Linkedin className="w-4 h-4 text-[var(--accent-royal)]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
