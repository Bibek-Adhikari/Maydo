import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { Mail, Send, Copy, Check, MessageSquare, Globe, MapPin, Clock, ExternalLink } from 'lucide-react';

interface ContactProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const Contact: React.FC<ContactProps> = ({ theme }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Create mailto link
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section className="py-16 sm:py-24 relative" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-500/10 border border-rose-500/30 text-rose-400 mb-3">
            <Mail className="w-3.5 h-3.5 text-rose-400" />
            <span>🌐 Connect With Me</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Let's Build Something Great Together
          </h2>
          <p className={`mt-3 text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
            Have a project idea, open-source opportunity, or question? Feel free to reach out directly or connect across social channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Social Shields & Direct Email */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Card */}
            <div className={`p-6 rounded-2xl border ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-slate-900/90 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-mono font-bold uppercase tracking-wider ${
                  theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                }`}>
                  Direct Email Contact
                </span>
                <button
                  onClick={handleCopyEmail}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors ${
                    theme === 'light'
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                  title="Copy Email Address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-cyan-500" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className={`text-lg font-bold font-mono hover:underline break-all ${
                  theme === 'light' ? 'text-cyan-700' : 'text-cyan-400'
                }`}
              >
                {PROFILE.email}
              </a>

              <div className={`mt-4 pt-4 border-t text-xs flex items-center gap-2 ${
                theme === 'light' ? 'border-slate-200 text-slate-600' : 'border-slate-800 text-slate-400'
              }`}>
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>Based in Nepal 🇳🇵 (BCA Student)</span>
              </div>
            </div>

            {/* Connect Shields Grid */}
            <div className={`p-6 rounded-2xl border ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-slate-900/90 border-slate-800'
            }`}>
              <h3 className={`text-base font-bold mb-4 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                Social Profiles & Badges
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:scale-105 transition-transform"
                    title={`Connect on ${social.platform}`}
                  >
                    <img
                      src={social.badgeUrl}
                      alt={`${social.platform} Shield Badge`}
                      className="h-8 rounded object-contain shadow-sm"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Official Portfolio Website Link */}
            <div className={`p-6 rounded-2xl border ${
              theme === 'light'
                ? 'bg-slate-50 border-slate-200'
                : 'bg-slate-950 border-slate-800'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={`text-sm font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Official Portfolio Website</h4>
                  <a
                    href={PROFILE.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-mono font-medium hover:underline flex items-center gap-1 mt-1 ${
                      theme === 'light' ? 'text-cyan-700' : 'text-cyan-400'
                    }`}
                  >
                    <span>{PROFILE.website}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-500">
                  <Globe className="w-6 h-6" />
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-slate-900/90 border-slate-800'
            }`}>
              
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="w-5 h-5 text-cyan-500" />
                <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  Send a Direct Message
                </h3>
              </div>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-center space-y-3">
                  <Check className="w-8 h-8 text-emerald-500 mx-auto" />
                  <h4 className="text-lg font-bold">Message Draft Opened!</h4>
                  <p className={`text-xs ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                    Your default mail client has opened with the draft prepared for <strong>{PROFILE.email}</strong>. You can also send an email manually anytime!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold mb-1 ${
                        theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                      }`}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
                            : 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1 ${
                        theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                      }`}>
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
                            : 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1 ${
                      theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                    }`}>
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Project Collaboration / Inquiries"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
                          : 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1 ${
                      theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                    }`}>
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Hi Bibek, I checked out your portfolio and would love to connect..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
                          : 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 hover:brightness-110 transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message via Email</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
