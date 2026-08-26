import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, MapPin, Send, CheckCircle2, Copy, Github, Linkedin, Terminal, Sparkles, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 900);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative z-10 py-16 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              06. CONTACT_GATEWAY
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// Direct Message Transmission</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 card-surface rounded-xl p-6 sm:p-8 border border-[#1E293B] space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white tracking-tight">
                Let's build something reliable.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-sans">
                Interested in working together or discussing backend architecture? Drop me a message below.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-lg bg-emerald-950/40 border border-emerald-800/60 space-y-3 animate-fadeIn">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>TRANSMISSION_CONFIRMED // HTTP 201 CREATED</span>
                </div>
                <p className="text-xs text-slate-300 font-mono">
                  Thank you for reaching out! Your message packet has been routed to {PERSONAL_INFO.email}. I will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-slate-400 uppercase tracking-wider block">
                      IDENTIFIER <span className="text-[#0EA5E9]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Connor / Acme Corp"
                      id="contact-form-name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0A0A0B] border border-[#1E293B] focus:border-[#0EA5E9] focus:outline-none text-white placeholder:text-slate-600 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] text-slate-400 uppercase tracking-wider block">
                      REPLY_ADDRESS <span className="text-[#0EA5E9]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@example.com"
                      id="contact-form-email"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0A0A0B] border border-[#1E293B] focus:border-[#0EA5E9] focus:outline-none text-white placeholder:text-slate-600 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-400 uppercase tracking-wider block">
                    PACKET_HEADER (Subject)
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Backend Engineering Role / Consulting Project"
                    id="contact-form-subject"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0A0A0B] border border-[#1E293B] focus:border-[#0EA5E9] focus:outline-none text-white placeholder:text-slate-600 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-400 uppercase tracking-wider block">
                    PAYLOAD (Message) <span className="text-[#0EA5E9]">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe technical requirements, role specifications, or project details..."
                    id="contact-form-message"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0A0A0B] border border-[#1E293B] focus:border-[#0EA5E9] focus:outline-none text-white placeholder:text-slate-600 transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit Row */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    GATEWAY_READY // AWAITING_INPUT
                  </span>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-xs font-mono font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/40 shadow-sm transition-all"
                  >
                    <Send className={`w-3.5 h-3.5 ${isSubmitting ? 'animate-bounce' : ''}`} />
                    <span>{isSubmitting ? 'Transmitting...' : 'Transmit Message'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Network Details */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="card-surface rounded-xl p-5 border border-[#1E293B] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#89ceff] uppercase tracking-wider">
                <Mail className="w-4 h-4 text-[#0EA5E9]" />
                <span>Direct Mail Protocol</span>
              </div>
              <div className="p-3 rounded-lg bg-[#0A0A0B] border border-[#1E293B] flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-white truncate">{PERSONAL_INFO.email}</span>
                <button
                  onClick={copyEmail}
                  id="copy-email-btn"
                  className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-800/80 hover:bg-slate-700 transition-colors shrink-0"
                  title="Copy email address"
                >
                  {copiedEmail ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="card-surface rounded-xl p-5 border border-[#1E293B] space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#89ceff] uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>Base of Operations</span>
              </div>
              <p className="text-sm font-semibold text-white">{PERSONAL_INFO.location}</p>
              <p className="text-xs text-slate-400 font-sans">{PERSONAL_INFO.remoteAvailability}</p>
            </div>

            {/* Social Grid */}
            <div className="card-surface rounded-xl p-5 border border-[#1E293B] space-y-3">
              <div className="text-xs font-mono text-[#89ceff] uppercase tracking-wider">
                Network Profiles
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-[#0A0A0B] border border-[#1E293B] hover:border-[#0EA5E9] flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-[#0EA5E9]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-[#0A0A0B] border border-[#1E293B] hover:border-[#0EA5E9] flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#0EA5E9]" />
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
