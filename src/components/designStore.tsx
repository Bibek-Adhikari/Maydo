import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PROFILE, PROJECTS, TECH_SKILLS } from '../data/portfolioData';
import { PROJECT_METRICS } from './hireRole';

/* ------------------------------- doc shape -------------------------------- */

export type DocSection = 'hero' | 'work' | 'about' | 'skills' | 'services' | 'contact';

export interface Accent {
  name: string;
  from: string;
  to: string;
  solid: string;
}

export const ACCENTS: Accent[] = [
  { name: 'Cyan', from: '#22d3ee', to: '#0ea5e9', solid: '#06b6d4' },
  { name: 'Violet', from: '#a78bfa', to: '#7c3aed', solid: '#8b5cf6' },
  { name: 'Emerald', from: '#34d399', to: '#059669', solid: '#10b981' },
  { name: 'Amber', from: '#fbbf24', to: '#d97706', solid: '#f59e0b' },
  { name: 'Rose', from: '#fb7185', to: '#e11d48', solid: '#f43f5e' },
  { name: 'Figma', from: '#1abcfe', to: '#0d99ff', solid: '#0d99ff' },
];

export interface PortfolioDoc {
  hero: { name: string; sub: string; ctaWork: string; ctaContact: string; location: string };
  work: { title: string; lede: string };
  about: { title: string; lede: string };
  skills: { title: string; lede: string };
  services: { title: string; lede: string };
  contact: { title: string; lede: string };
  accent: Accent;
  hidden: string[];
  typeScale: number; // percent, 90–110
}

const DEFAULTS: PortfolioDoc = {
  hero: {
    name: "Hi, I'm Bibek.",
    sub: 'A passionate web developer building smooth, modern interfaces with JavaScript, React, React Native and GSAP — clean UI, motion with purpose.',
    ctaWork: 'View work',
    ctaContact: 'Get in touch',
    location: 'Kathmandu, Nepal · works remotely',
  },
  work: {
    title: "Don't read. Use it.",
    lede: 'Every project runs live. Tap Try — real app, no signup.',
  },
  about: {
    title: 'Who I am',
    lede: "Hi, I'm Bibek Adhikari — I turn ideas into smooth, interactive experiences with React, Tailwind and GSAP.",
  },
  skills: {
    title: 'The tools behind the work',
    lede: 'No badge walls. Every skill below ships in a live project above — proof attached.',
  },
  services: {
    title: 'What I can do for you',
    lede: 'Clean, modern, interactive web experiences — for people and small businesses.',
  },
  contact: {
    title: 'Let’s build something worth shipping',
    lede: 'Project, internship, collaboration or just feedback on a video — my inbox is open. I reply within 1–2 days.',
  },
  accent: ACCENTS[0],
  hidden: [],
  typeScale: 100,
};

const STORAGE_KEY = 'bibek-design-doc-v1';

/* --------------------------------- context --------------------------------- */

interface DesignApi {
  doc: PortfolioDoc;
  setField: (section: DocSection, key: string, value: string) => void;
  setAccent: (a: Accent) => void;
  toggleHidden: (id: string) => void;
  setTypeScale: (n: number) => void;
  reset: () => void;
  isHidden: (id: string) => boolean;
}

const DesignCtx = createContext<DesignApi | null>(null);

export function useDesign(): DesignApi {
  const api = useContext(DesignCtx);
  if (!api) throw new Error('useDesign must be used inside DesignProvider');
  return api;
}

function load(): PortfolioDoc {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<PortfolioDoc>;
    const accent = ACCENTS.find((a) => a.name === parsed.accent?.name) ?? DEFAULTS.accent;
    return { ...DEFAULTS, ...parsed, accent };
  } catch {
    return DEFAULTS;
  }
}

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [doc, setDoc] = useState<PortfolioDoc>(() =>
    typeof window === 'undefined' ? DEFAULTS : load()
  );

  // Apply accent + type scale globally, persist
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent-from', doc.accent.from);
    root.style.setProperty('--accent-to', doc.accent.to);
    root.style.setProperty('--accent-solid', doc.accent.solid);
    root.style.fontSize = `${(16 * doc.typeScale) / 100}px`;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch { /* private mode */ }
  }, [doc]);

  const api = useMemo<DesignApi>(
    () => ({
      doc,
      setField: (section, key, value) =>
        setDoc((d) => ({ ...d, [section]: { ...d[section], [key]: value } })),
      setAccent: (accent) => setDoc((d) => ({ ...d, accent })),
      toggleHidden: (id) =>
        setDoc((d) => ({
          ...d,
          hidden: d.hidden.includes(id) ? d.hidden.filter((h) => h !== id) : [...d.hidden, id],
        })),
      setTypeScale: (typeScale) => setDoc((d) => ({ ...d, typeScale })),
      reset: () => setDoc(DEFAULTS),
      isHidden: (id) => doc.hidden.includes(id),
    }),
    [doc]
  );

  return <DesignCtx.Provider value={api}>{children}</DesignCtx.Provider>;
}

/* ------------------------- standalone HTML export -------------------------- */

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const EXPORT_SERVICES = [
  ['Frontend Development', 'Fast, responsive interfaces in React with clean UI practices.'],
  ['UI / UX Design', 'Minimal, user-focused layouts — spacing and usability first.'],
  ['Web Animations', 'Smooth, meaningful motion with GSAP that guides, not distracts.'],
  ['Responsive Design', 'Perfect on every device, from budget phones to desktops.'],
  ['Performance', 'Optimized loads, assets and animation budgets.'],
  ['Portfolios & Landing Pages', 'Pages that make a strong first impression.'],
];

export function buildPortfolioHTML(doc: PortfolioDoc): string {
  const hidden = new Set(doc.hidden);
  const show = (id: string) => !hidden.has(id);
  const a = doc.accent;

  const skillGroups = ['Frontend', 'Motion', 'Backend & DB', 'Deployment', 'Tools'].map((cat) => ({
    cat,
    items: TECH_SKILLS.filter((s) => s.category === cat || (cat === 'Motion' && s.name === 'Three.js')),
  })).filter((g) => g.items.length > 0);

  const workCards = PROJECTS.map(
    (p, i) => `
      <article class="card">
        <img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.style.display='none'"/>
        <div class="card-body">
          <p class="mono dim">${String(i + 1).padStart(2, '0')} · ${esc(p.category)} · ● LIVE</p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <p class="mono metric">${esc(PROJECT_METRICS[p.id] ?? 'Live in production')}</p>
          <div class="row">${p.demoUrl ? `<a class="btn" href="${esc(p.demoUrl)}">Try live ↗</a>` : ''}${p.githubUrl ? `<a class="ghost" href="${esc(p.githubUrl)}">Code</a>` : ''}</div>
        </div>
      </article>`
  ).join('\n');

  const skillBlocks = skillGroups.map(
    (g) => `
      <h3 class="group">${esc(g.cat)}</h3>
      <div class="grid">
        ${g.items.map((s) => `
          <div class="skill">
            <div class="skill-top"><strong>${esc(s.name)}</strong><span style="color:${esc(s.color)}">${s.level}</span></div>
            <div class="bar"><div style="width:${s.level}%;background:${esc(s.color)}"></div></div>
            <p>${esc(s.description)}</p>
            ${s.proof ? `<p class="mono metric">↳ ${esc(s.proof)}</p>` : ''}
          </div>`).join('\n')}
      </div>`
  ).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Bibek. — Portfolio</title>
<meta name="description" content="Portfolio of Bibek Adhikari — built with his Figma-style design canvas."/>
<style>
:root{--from:${a.from};--to:${a.to};--solid:${a.solid};--ink:#070b14;--panel:#0b1220;--line:rgba(255,255,255,.09);--txt:#cbd5e1;--mut:#64748b}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--ink);color:var(--txt);font-family:Inter,system-ui,-apple-system,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
.wrap{max-width:72rem;margin:0 auto;padding:0 1.25rem}
.mono{font-family:ui-monospace,Menlo,monospace}.dim{color:var(--mut)}.metric{color:#34d399;font-size:.75rem;font-weight:700}
nav{position:sticky;top:0;background:rgba(7,11,20,.85);backdrop-filter:blur(12px);border-bottom:1px solid var(--line);z-index:10}
nav .wrap{display:flex;align-items:center;gap:1.25rem;height:4rem}
.logo{font-weight:800;color:#fff;font-size:1.1rem;text-decoration:none}.logo b{color:var(--solid)}
nav a.l{color:#94a3b8;text-decoration:none;font-size:.85rem;font-weight:600}nav a.l:hover{color:#fff}
.hero{display:grid;gap:2.5rem;padding:4.5rem 0 3.5rem;grid-template-columns:1.15fr .85fr;align-items:center}
@media(max-width:900px){.hero{grid-template-columns:1fr}}
.hero h1{color:#fff;font-size:clamp(2.2rem,5vw,3.6rem);line-height:1.05;letter-spacing:-.02em}
.grad{background:linear-gradient(90deg,var(--from),var(--to));-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p.sub{margin-top:1.1rem;max-width:34rem}
.row{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.6rem}
.btn{background:linear-gradient(90deg,var(--from),var(--to));color:#06121f;font-weight:800;padding:.8rem 1.4rem;border-radius:.8rem;text-decoration:none;font-size:.9rem}
.ghost{border:1px solid var(--line);color:#fff;padding:.8rem 1.4rem;border-radius:.8rem;text-decoration:none;font-size:.9rem;font-weight:700}
.photo{border:1px solid var(--line);border-radius:1rem;padding:.75rem;background:var(--panel);transform:rotate(1.5deg);max-width:22rem}
.photo img{width:100%;border-radius:.6rem;aspect-ratio:4/5;object-fit:cover;object-position:top;background:#111}
section{padding:3.5rem 0}.eyebrow{display:inline-block;font-size:.7rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--solid);border:1px solid var(--line);border-radius:999px;padding:.35rem .8rem;margin-bottom:.9rem}
h2{color:#fff;font-size:clamp(1.6rem,3.4vw,2.3rem);letter-spacing:-.02em}.lede{color:#94a3b8;margin-top:.6rem;max-width:40rem}
.grid{display:grid;gap:1rem;grid-template-columns:repeat(3,1fr);margin-top:1.6rem}
@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.grid{grid-template-columns:1fr}}
.card{background:var(--panel);border:1px solid var(--line);border-radius:1rem;overflow:hidden}
.card img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;display:block;background:#111}
.card-body{padding:1.25rem}.card-body h3{color:#fff;margin:.3rem 0}
.card-body .row{margin-top:1rem}.card-body .btn,.card-body .ghost{padding:.55rem 1rem;font-size:.8rem}
.skill{background:var(--panel);border:1px solid var(--line);border-radius:1rem;padding:1.1rem}
.skill-top{display:flex;justify-content:space-between;font-size:.95rem}.skill-top strong{color:#fff}
.bar{height:4px;background:rgba(255,255,255,.08);border-radius:99px;margin:.7rem 0;overflow:hidden}.bar div{height:100%;border-radius:99px}
.skill p{font-size:.82rem;color:#94a3b8}.group{color:#fff;margin:2rem 0 0}
.contact{text-align:center}.contact .box{border:1px solid var(--line);border-radius:1.25rem;padding:2.5rem 1.5rem;background:var(--panel)}
footer{border-top:1px solid var(--line);padding:2rem 0;color:var(--mut);font-size:.8rem;text-align:center}
.badge{display:inline-flex;align-items:center;gap:.5rem;border:1px solid var(--line);border-radius:999px;padding:.4rem .9rem;font-size:.75rem;font-weight:600}
.dot{width:.5rem;height:.5rem;border-radius:99px;background:#34d399}
</style>
</head>
<body>
<nav><div class="wrap">
<a class="logo" href="#top">Bibek<b>.</b></a>
${show('projects') ? '<a class="l" href="#work">Work</a>' : ''}
${show('about') ? '<a class="l" href="#about">About</a>' : ''}
${show('skills') ? '<a class="l" href="#skills">Skills</a>' : ''}
${show('contact') ? '<a class="l" href="#contact">Contact</a>' : ''}
</div></nav>
<div class="wrap" id="top">
<header class="hero">
<div>
<span class="badge"><span class="dot"></span>Open to internships · freelance · collabs</span>
<h1 style="margin-top:1.2rem">${esc(doc.hero.name)}<br/><span class="grad" style="font-size:.62em">Frontend · React Native · GSAP</span></h1>
<p class="sub">${esc(doc.hero.sub)}</p>
<div class="row">
${show('projects') ? `<a class="btn" href="#work">${esc(doc.hero.ctaWork)}</a>` : ''}
${show('contact') ? `<a class="ghost" href="#contact">${esc(doc.hero.ctaContact)}</a>` : ''}
</div>
<p class="mono dim" style="margin-top:1.4rem;font-size:.8rem">${esc(doc.hero.location)}</p>
</div>
<div class="photo">
<img src="https://github.com/Bibek-Adhikari/Gsap-Web/blob/main/public/me.png?raw=true" alt="Bibek Adhikari" onerror="this.src='https://github.com/Bibek-Adhikari.png'"/>
<p style="margin-top:.6rem;color:#fff;font-weight:800">Bibek<span style="color:var(--solid)">.</span></p>
<p class="mono dim" style="font-size:.75rem">Kathmandu · Code · Learn · Build · Repeat</p>
</div>
</header>
${show('projects') ? `<section id="work"><span class="eyebrow">Work · try it live</span><h2>${esc(doc.work.title)}</h2><p class="lede">${esc(doc.work.lede)}</p><div class="grid">${workCards}</div></section>` : ''}
${show('about') ? `<section id="about"><span class="eyebrow">About</span><h2>${esc(doc.about.title)}</h2><p class="lede">${esc(doc.about.lede)}</p><p class="lede">BCA 2nd Semester · React · React Native · GSAP · Firebase · Supabase · Figma</p></section>` : ''}
${show('skills') ? `<section id="skills"><span class="eyebrow">Skills</span><h2>${esc(doc.skills.title)}</h2><p class="lede">${esc(doc.skills.lede)}</p>${skillBlocks}</section>` : ''}
${show('services') ? `<section id="services"><span class="eyebrow">Services</span><h2>${esc(doc.services.title)}</h2><p class="lede">${esc(doc.services.lede)}</p><div class="grid">${EXPORT_SERVICES.map(([t, d]) => `<div class="skill"><strong style="color:#fff">${esc(t)}</strong><p style="margin-top:.4rem">${esc(d)}</p></div>`).join('\n')}</div></section>` : ''}
${show('contact') ? `<section id="contact" class="contact"><span class="eyebrow">Contact</span><h2>${esc(doc.contact.title)}</h2><p class="lede" style="margin-left:auto;margin-right:auto">${esc(doc.contact.lede)}</p><div class="row" style="justify-content:center"><a class="btn" href="mailto:${esc(PROFILE.email)}">Email me</a><a class="ghost" href="https://github.com/${esc(PROFILE.githubUsername)}">GitHub</a></div></section>` : ''}
</div>
<footer>© ${new Date().getFullYear()} Bibek Adhikari · Exported from his Figma-style design canvas · Nepal</footer>
</body>
</html>`;
}

export function downloadPortfolioHTML(doc: PortfolioDoc) {
  const blob = new Blob([buildPortfolioHTML(doc)], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bibek-portfolio.html';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
