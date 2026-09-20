import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  Mail, Send, Copy, Check, MapPin, Github, Linkedin,
  Youtube, Clock3,
} from 'lucide-react';
import { Eyebrow, SectionHeader, cx, type Theme } from './ui';
import { useDesign } from './designStore';

export const Contact: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  const { doc } = useDesign();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch { /* clipboard unavailable */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('That email doesn’t look valid — double-check it?');
      return;
    }
    setError('');
    const url = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`)}&body=${encodeURIComponent(`Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`)}`;
    window.location.href = url;
    setSent(true);
  };

  const inputCls = cx(
    'w-full px-4 py-3 text-[13.5px] rounded-xl border focus:outline-none focus:ring-2 focus:ring-cyan-500/60 transition-colors',
    light
      ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
      : 'bg-black/30 border-white/10 text-white placeholder:text-slate-500'
  );
  const labelCls = cx('block text-[12px] font-bold mb-1.5', light ? 'text-slate-700' : 'text-slate-300');

  return (
    <section className="py-16 sm:py-20" id="contact">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <SectionHeader
            theme={theme}
            eyebrow={<Eyebrow tone="rose" theme={theme}>Contact</Eyebrow>}
            title={doc.contact.title}
            lede={doc.contact.lede}
          />
        </div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-4 sm:gap-5 items-start">
          {/* Info column */}
          <div className="space-y-4">
            <div className={cx('reveal rounded-2xl border p-6', light ? 'bg-white border-slate-200' : 'bg-white/[0.025] border-white/[0.08]')}>
              <p className={cx('font-mono text-[11px] font-bold uppercase tracking-[0.14em]', light ? 'text-slate-500' : 'text-slate-500')}>Direct email</p>
              <a href={`mailto:${PROFILE.email}`} className="mt-2 block font-mono font-bold text-[15px] text-cyan-500 hover:underline break-all">
                {PROFILE.email}
              </a>
              <div className="mt-4 flex gap-2">
                <button onClick={copyEmail}
                  className={cx('flex-1 px-3.5 py-2.5 rounded-xl text-[12.5px] font-bold border inline-flex items-center justify-center gap-1.5 transition-colors',
                    light ? 'border-slate-200 text-slate-800 hover:bg-slate-100' : 'border-white/10 text-slate-200 hover:bg-white/[0.06]')}>
                  {copied ? <><Check className="w-3.5 h-3.5 text-emerald-500" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy email</>}
                </button>
                <a href={`mailto:${PROFILE.email}`}
                  className="flex-1 px-3.5 py-2.5 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-cyan-500 to-sky-600 text-white inline-flex items-center justify-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Compose
                </a>
              </div>
              <div className={cx('mt-4 pt-4 border-t space-y-2 text-[12.5px] font-medium', light ? 'border-slate-100 text-slate-600' : 'border-white/[0.07] text-slate-400')}>
                <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-rose-400" /> Nepal · open to remote worldwide</p>
                <p className="flex items-center gap-2"><Clock3 className="w-3.5 h-3.5 text-cyan-400" /> Replies in 1–2 days (NPT timezone)</p>
              </div>
            </div>

            <div className={cx('reveal rounded-2xl border p-6', light ? 'bg-white border-slate-200' : 'bg-white/[0.025] border-white/[0.08]')}>
              <p className={cx('font-mono text-[11px] font-bold uppercase tracking-[0.14em] mb-3', light ? 'text-slate-500' : 'text-slate-500')}>Elsewhere</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ['GitHub', 'https://github.com/Bibek-Adhikari', Github],
                  ['LinkedIn', 'https://linkedin.com/in/bibek-adhikari-24149b2b3', Linkedin],
                  ['YouTube', 'https://youtube.com/@web_crack', Youtube],
                  ['Website', PROFILE.website, Send],
                ].map(([label, href, Icon]: any) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"
                    className={cx('px-3.5 py-3 rounded-xl border text-[13px] font-bold inline-flex items-center gap-2 transition-colors',
                      light ? 'border-slate-200 text-slate-800 hover:border-slate-400 hover:bg-slate-50' : 'border-white/10 text-slate-300 hover:border-white/25 hover:bg-white/[0.05] hover:text-white')}>
                    <Icon className="w-4 h-4 text-cyan-500" /> {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className={cx('reveal rounded-2xl border p-6 sm:p-8', light ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/[0.025] border-white/[0.08]')}>
            {sent ? (
              <div className="text-center py-8">
                <span className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 grid place-items-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-emerald-500" />
                </span>
                <h3 className={cx('font-display font-bold text-xl', light ? 'text-slate-950' : 'text-white')}>Draft ready in your mail app</h3>
                <p className={cx('mt-2 text-[13.5px] max-w-sm mx-auto', light ? 'text-slate-600' : 'text-slate-400')}>
                  Your message to <span className="font-mono font-bold text-cyan-500">{PROFILE.email}</span> is pre-filled — just hit send.
                </p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                  className="mt-5 px-4 py-2.5 rounded-xl text-[13px] font-bold border border-cyan-500/30 text-cyan-500 hover:bg-cyan-500/10">
                  Write another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3 className={cx('font-display font-bold text-lg mb-5', light ? 'text-slate-950' : 'text-white')}>Send a message</h3>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="ct-name" className={labelCls}>Name *</label>
                    <input id="ct-name" autoComplete="name" placeholder="Your name" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className={labelCls}>Email *</label>
                    <input id="ct-email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
                  </div>
                </div>
                <div className="mt-3.5">
                  <label htmlFor="ct-msg" className={labelCls}>Message * <span className="font-mono font-medium text-slate-500">({form.message.length}/800)</span></label>
                  <textarea id="ct-msg" rows={5} maxLength={800} placeholder="Hi Bibek — I saw ChatADK and…"
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputCls} />
                </div>
                {error && <p role="alert" className="mt-3 text-[12.5px] font-semibold text-rose-500">{error}</p>}
                <button type="submit"
                  className="mt-5 w-full py-3.5 rounded-xl text-sm font-bold text-[#06121f] accent-bg-grad hover:brightness-110 hover:shadow-lg transition-all inline-flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send via email
                </button>
                <p className={cx('mt-3 text-center font-mono text-[11px]', light ? 'text-slate-500' : 'text-slate-500')}>
                  opens your mail client — nothing is stored on this site
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
