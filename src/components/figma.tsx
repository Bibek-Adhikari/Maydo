import React, { useEffect, useMemo, useState } from 'react';
import {
  Frame as FrameIcon, Search, Sun, Moon, Terminal, PanelLeft, X,
  Minus, Plus, Link2, Check, ChevronRight, MousePointer2, Eye, EyeOff,
  Download, Play, RotateCcw,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { cx, type Theme } from './ui';
import {
  useDesign, ACCENTS, downloadPortfolioHTML, type DocSection,
} from './designStore';

export const FIGMA_BLUE = '#0D99FF';

export interface FrameMeta {
  id: string;
  name: string;
  size: string;
  fill: string;
  notes: string;
  links: Array<{ label: string; href: string }>;
}

export const FIGMA_FRAMES: FrameMeta[] = [
  { id: 'hero', name: 'Hero', size: '1440 × 860', fill: 'Ink / Aurora', notes: 'Name + proof in 7 seconds.', links: [{ label: 'Email me', href: `mailto:${PROFILE.email}` }] },
  { id: 'projects', name: 'Work', size: '1440 × 2400', fill: 'Ink 900', notes: '5 live apps. Tap Try — no signup.', links: [{ label: 'All code', href: 'https://github.com/Bibek-Adhikari?tab=repositories' }] },
  { id: 'about', name: 'Who I am', size: '1440 × 1200', fill: 'Ink 900', notes: 'BCA student, motion-first.', links: [{ label: 'bibekadhikari.tech', href: PROFILE.website }] },
  { id: 'skills', name: 'Skills', size: '1440 × 1600', fill: 'Ink 900', notes: 'Custom tiles. Proof attached.', links: [] },
  { id: 'services', name: 'Services', size: '1440 × 1100', fill: 'Ink 900', notes: 'What I can do for you.', links: [{ label: 'Get in touch', href: '#contact' }] },
  { id: 'philosophy', name: 'Philosophy', size: '768 × 320', fill: 'Ink 900', notes: 'Motion with purpose.', links: [] },
  { id: 'youtube', name: 'Channel', size: '1440 × 1400', fill: 'Ink 900', notes: 'Web Crack tutorials.', links: [{ label: 'Subscribe', href: 'https://www.youtube.com/channel/UCyCPv2rhsmL0hqHfBaj6S9g?sub_confirmation=1' }] },
  { id: 'github-stats', name: 'Stats', size: '1440 × 900', fill: 'Ink 900', notes: 'Live open-source widgets.', links: [{ label: 'GitHub profile', href: `https://github.com/${PROFILE.githubUsername}` }] },
  { id: 'dev-quotes', name: 'Quotes', size: '768 × 360', fill: 'Ink 900', notes: 'Rotating dev wisdom.', links: [] },
  { id: 'contact', name: 'Contact', size: '1440 × 1000', fill: 'Ink 900', notes: 'Replies in 1–2 days.', links: [{ label: 'Email me', href: `mailto:${PROFILE.email}` }] },
  { id: 'footer', name: 'Footer', size: '1440 × 320', fill: 'Ink 950', notes: 'End of file.', links: [] },
];

/* ---------------------------------- Frame ---------------------------------- */

export function Frame({
  id, selected, onSelect, light, children,
}: {
  id: string;
  selected: boolean;
  onSelect: (id: string) => void;
  light: boolean;
  children: React.ReactNode;
}) {
  const meta = FIGMA_FRAMES.find((f) => f.id === id);
  return (
    <div data-frame={id} id={id} className="scroll-mt-20">
      <div className="flex items-center gap-1.5 font-mono text-[11px] px-1 pb-1.5 select-none"
        style={{ color: selected ? FIGMA_BLUE : light ? '#94a3b8' : '#64748b' }}>
        <FrameIcon className="w-3 h-3" />
        <span className="font-semibold">{meta?.name ?? id}</span>
        <span className="opacity-70">{meta?.size}</span>
      </div>
      <div
        onClick={() => onSelect(id)}
        className="relative rounded-[4px] cursor-default"
        style={
          selected
            ? { outline: `2px solid ${FIGMA_BLUE}`, outlineOffset: 4 }
            : { outline: '1px solid transparent', outlineOffset: 4 }
        }
      >
        {selected && (
          <>
            <span className="absolute -top-3 left-4 z-10 px-2 py-0.5 rounded text-[10px] font-mono font-bold text-white"
              style={{ backgroundColor: FIGMA_BLUE }}>
              {meta?.name}
            </span>
            {['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((pos) => (
              <span key={pos} className={`absolute ${pos} w-2.5 h-2.5 rounded-[2px] bg-white border-2 z-10`}
                style={{ borderColor: FIGMA_BLUE }} />
            ))}
          </>
        )}
        {children}
      </div>
    </div>
  );
}

/* --------------------------------- Toolbar --------------------------------- */

function FigmaLogo() {
  return (
    <svg width="22" height="32" viewBox="0 0 22 32" aria-label="Figma" role="img">
      <path d="M11 0H6.5C2.9 0 0 2.9 0 6.5S2.9 13 6.5 13H11V0Z" fill="#F24E1E" />
      <path d="M11 0h4.5C19.1 0 22 2.9 22 6.5S19.1 13 15.5 13H11V0Z" fill="#FF7262" />
      <path d="M11 13H6.5C2.9 13 0 15.9 0 19.5S2.9 26 6.5 26H11V13Z" fill="#A259FF" />
      <circle cx="15.5" cy="19.5" r="6.5" fill="#1ABCFE" />
      <path d="M11 26h4.5c1.9 0 3.4 1 4.4 2.4L11 32v-6Z" fill="#0ACF83" />
    </svg>
  );
}

function Toolbar({
  theme, setTheme, onOpenTerminal, onToggleLayers, onExit, light,
}: {
  theme: Theme;
  setTheme: (t: Theme) => void;
  onOpenTerminal: () => void;
  onToggleLayers: () => void;
  onExit: () => void;
  light: boolean;
}) {
  const { doc } = useDesign();
  return (
    <div className={cx('sticky top-0 z-50 h-12 flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 border-b',
      light ? 'bg-white border-slate-200' : 'bg-[#2c2c2c] border-black/40 text-slate-200')}>
      <button onClick={onToggleLayers} aria-label="Toggle layers panel"
        className={cx('md:hidden w-8 h-8 grid place-items-center rounded-lg', light ? 'hover:bg-slate-100' : 'hover:bg-white/10')}>
        <PanelLeft className="w-4 h-4" />
      </button>
      <span className="hidden sm:block"><FigmaLogo /></span>
      <button aria-label="Menu" className={cx('hidden sm:grid w-8 h-8 place-items-center rounded-lg', light ? 'hover:bg-slate-100' : 'hover:bg-white/10')}>
        <MousePointer2 className="w-4 h-4" />
      </button>
      <div className="min-w-0 leading-tight">
        <p className={cx('text-[12.5px] font-semibold truncate', light ? 'text-slate-900' : 'text-white')}>
          Bibek<span style={{ color: FIGMA_BLUE }}>.</span> — Portfolio
        </p>
        <p className={cx('font-mono text-[10px] truncate', light ? 'text-slate-400' : 'text-slate-400')}>
          Drafts / Portfolio.fig
        </p>
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        {/* multiplayer wink */}
        <div className="hidden sm:flex items-center -space-x-1.5 mr-1" title="B (you) + 2 visitors viewing">
          <span className="w-7 h-7 rounded-full grid place-items-center text-[11px] font-bold text-white border-2 bg-gradient-to-br from-cyan-500 to-violet-600"
            style={{ borderColor: light ? '#fff' : '#2c2c2c' }}>B</span>
          <span className="w-7 h-7 rounded-full grid place-items-center text-[11px] font-bold text-white border-2 bg-rose-500"
            style={{ borderColor: light ? '#fff' : '#2c2c2c' }} title="Recruiter — viewing Work">R</span>
          <span className={cx('w-7 h-7 rounded-full grid place-items-center text-[10px] font-bold border-2', light ? 'bg-slate-100 text-slate-600 border-white' : 'bg-white/10 text-slate-300 border-[#2c2c2c]')}
            title="2 more viewing">+2</span>
        </div>
        <button onClick={() => setTheme(light ? 'dark' : 'light')}
          aria-label="Toggle theme"
          className={cx('w-8 h-8 grid place-items-center rounded-lg', light ? 'hover:bg-slate-100 text-slate-600' : 'hover:bg-white/10 text-amber-300')}>
          {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
        <button onClick={onOpenTerminal} title="Resume terminal (Ctrl/⌘ + K)"
          className={cx('hidden sm:flex items-center gap-1.5 h-8 px-2.5 rounded-lg font-mono text-[11.5px] font-semibold',
            light ? 'hover:bg-slate-100 text-slate-600' : 'hover:bg-white/10 text-emerald-300')}>
          <Terminal className="w-3.5 h-3.5" /> ⌘K
        </button>
        <button onClick={() => downloadPortfolioHTML(doc)} title="Export portfolio as standalone HTML with your edits"
          aria-label="Export HTML"
          className={cx('w-8 h-8 grid place-items-center rounded-lg',
            light ? 'hover:bg-slate-100 text-slate-600' : 'hover:bg-white/10 text-slate-300')}>
          <Download className="w-4 h-4" />
        </button>
        <button onClick={onExit} title="Open the edited site live on this server"
          className={cx('h-8 px-2.5 sm:px-3 rounded-lg text-[12px] font-semibold inline-flex items-center gap-1.5',
            light ? 'hover:bg-slate-100 text-slate-600' : 'hover:bg-white/10 text-slate-300')}>
          <Play className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Preview</span>
        </button>
        <button onClick={onExit} title="Back to the normal site"
          aria-label="Exit design mode"
          className={cx('w-8 h-8 grid place-items-center rounded-lg',
            light ? 'hover:bg-slate-100 text-slate-600' : 'hover:bg-white/10 text-slate-300')}>
          <X className="w-4 h-4" />
        </button>
        <a href="#contact"
          className="h-8 px-3.5 rounded-lg text-[12.5px] font-semibold text-white grid place-items-center hover:brightness-110"
          style={{ backgroundColor: FIGMA_BLUE }}>
          Share
        </a>
      </div>
    </div>
  );
}

/* -------------------------------- Layers ----------------------------------- */

function LayersPanel({
  selected, onSelect, light,
}: {
  selected: string;
  onSelect: (id: string) => void;
  light: boolean;
}) {
  const [q, setQ] = useState('');
  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return FIGMA_FRAMES;
    return FIGMA_FRAMES.filter((f) => `${f.name} ${f.id}`.toLowerCase().includes(needle));
  }, [q]);

  const go = (id: string) => {
    onSelect(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex flex-col h-full">
      <p className={cx('px-3.5 pt-3 pb-2 text-[11px] font-bold', light ? 'text-slate-900' : 'text-white')}>
        Layers
      </p>
      <div className="px-2.5 pb-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter layers"
            aria-label="Filter layers"
            className={cx('w-full pl-8 pr-2 py-1.5 text-[12px] rounded-lg border focus:outline-none',
              light ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-black/30 border-white/10 text-slate-200')}
            style={{ ['--tw-ring-color' as string]: FIGMA_BLUE }} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-1.5 pb-3" role="tree" aria-label="Page layers">
        <p className={cx('px-2 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider flex items-center gap-1', light ? 'text-slate-400' : 'text-slate-500')}>
          <ChevronRight className="w-3 h-3" /> Page 1
        </p>
        {items.map((f) => (
          <LayerRow key={f.id} id={f.id} name={f.name}
            selected={selected === f.id} light={light} onGo={() => go(f.id)} />
        ))}
        {items.length === 0 && (
          <p className="px-6 py-3 text-[12px] text-slate-500">No layers match.</p>
        )}
      </div>
    </div>
  );
}

function LayerRow({ id, name, selected, light, onGo }: {
  key?: React.Key; id: string; name: string; selected: boolean; light: boolean; onGo: () => void;
}) {
  const { isHidden, toggleHidden } = useDesign();
  const hidden = isHidden(id);
  return (
    <div
      role="treeitem" aria-selected={selected}
      onClick={onGo}
      className="group/row w-full flex items-center gap-2 pl-6 pr-1.5 py-[5px] rounded-md text-[12.5px] text-left transition-colors cursor-pointer"
      style={selected
        ? { backgroundColor: `${FIGMA_BLUE}22`, color: light ? '#0b1220' : '#fff' }
        : undefined}>
      <FrameIcon className="w-3.5 h-3.5 shrink-0" style={{ color: selected ? FIGMA_BLUE : '#8b8b8b' }} />
      <span className={cx('truncate flex-1', hidden && 'line-through opacity-60',
        !selected && (light ? 'text-slate-600' : 'text-slate-300'))}>
        {name}
      </span>
      <button
        onClick={(e) => { e.stopPropagation(); toggleHidden(id); }}
        aria-label={hidden ? `Show ${name}` : `Hide ${name}`}
        title={hidden ? 'Show frame' : 'Hide frame'}
        className={cx('w-6 h-6 grid place-items-center rounded-md shrink-0 transition-opacity',
          hidden ? 'opacity-100' : 'opacity-0 group-hover/row:opacity-100 focus:opacity-100',
          light ? 'hover:bg-slate-200' : 'hover:bg-white/10')}>
        {hidden
          ? <EyeOff className="w-3.5 h-3.5 text-slate-500" />
          : <Eye className="w-3.5 h-3.5 text-slate-500" />}
      </button>
    </div>
  );
}

/* --------------------------------- Design ---------------------------------- */

const EDITABLE: Record<string, { section: DocSection; fields: Array<{ key: string; label: string; area?: boolean }> }> = {
  hero: {
    section: 'hero',
    fields: [
      { key: 'name', label: 'Headline' },
      { key: 'sub', label: 'Subtext', area: true },
      { key: 'ctaWork', label: 'Primary button' },
      { key: 'ctaContact', label: 'Secondary button' },
      { key: 'location', label: 'Location line' },
    ],
  },
  projects: {
    section: 'work',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'lede', label: 'Lede', area: true },
    ],
  },
  about: {
    section: 'about',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'lede', label: 'Lede', area: true },
    ],
  },
  skills: {
    section: 'skills',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'lede', label: 'Lede', area: true },
    ],
  },
  services: {
    section: 'services',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'lede', label: 'Lede', area: true },
    ],
  },
  contact: {
    section: 'contact',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'lede', label: 'Lede', area: true },
    ],
  },
};

function CopyLink({ id, light }: { id: string; light: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        try {
          navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#${id}`);
        } catch { /* noop */ }
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
      className={cx('w-full px-3 py-2.5 rounded-lg text-[12.5px] font-semibold border inline-flex items-center justify-center gap-1.5',
        light ? 'border-slate-200 text-slate-800 hover:bg-slate-50' : 'border-white/10 text-slate-200 hover:bg-white/[0.06]')}>
      {done ? <><Check className="w-3.5 h-3.5 text-emerald-500" /> Link copied</> : <><Link2 className="w-3.5 h-3.5" /> Copy link to frame</>}
    </button>
  );
}

function DesignPanel({ selected, light }: { selected: string; light: boolean }) {
  const meta = FIGMA_FRAMES.find((f) => f.id === selected) ?? FIGMA_FRAMES[0];
  const idx = FIGMA_FRAMES.findIndex((f) => f.id === meta.id);
  const { doc, setField, setAccent, toggleHidden, setTypeScale, reset, isHidden } = useDesign();
  const editable = EDITABLE[meta.id];
  const hidden = isHidden(meta.id);
  return (
    <div className="p-3.5 space-y-5" key={meta.id}>
      <div>
        <p className={cx('text-[11px] font-bold mb-2', light ? 'text-slate-900' : 'text-white')}>Frame</p>
        <div className={cx('px-3 py-2 rounded-lg border font-mono text-[12px] font-semibold', light ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-black/30 border-white/10 text-slate-200')}>
          {meta.name}
        </div>
        <div className="grid grid-cols-2 gap-1.5 mt-1.5">
          {[['X', '0'], ['Y', String(idx * 1400)], ['W', '1440'], ['H', 'auto']].map(([k, v]) => (
            <label key={k} className={cx('flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-[11.5px]',
              light ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400')}>
              <span className="text-slate-500 font-bold">{k}</span>
              <span className={light ? 'text-slate-800' : 'text-slate-200'}>{v}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={cx('text-[11px] font-bold mb-2', light ? 'text-slate-900' : 'text-white')}>Fill</p>
        <div className={cx('flex items-center gap-2 px-2.5 py-2 rounded-lg border', light ? 'border-slate-200' : 'border-white/10')}>
          <span className="w-5 h-5 rounded border border-black/20 bg-gradient-to-br from-cyan-500 via-sky-600 to-violet-600" />
          <span className={cx('font-mono text-[11.5px]', light ? 'text-slate-600' : 'text-slate-400')}>{meta.fill}</span>
          <span className="ml-auto font-mono text-[11.5px] text-slate-500">100%</span>
        </div>
      </div>

      <div>
        <p className={cx('text-[11px] font-bold mb-2', light ? 'text-slate-900' : 'text-white')}>Notes</p>
        <p className={cx('text-[12.5px] leading-relaxed', light ? 'text-slate-600' : 'text-slate-400')}>{meta.notes}</p>
      </div>

      {/* Live content editing */}
      {editable && (
        <div className="space-y-2">
          <p className={cx('text-[11px] font-bold', light ? 'text-slate-900' : 'text-white')}>Content — edits go live</p>
          {editable.fields.map((f) => {
            const value = (doc[editable.section] as Record<string, string>)[f.key] ?? '';
            const cls = cx('w-full px-2.5 py-2 rounded-lg border text-[12px] focus:outline-none',
              light ? 'bg-white border-slate-200 text-slate-900' : 'bg-black/30 border-white/10 text-slate-100');
            return (
              <label key={f.key} className="block">
                <span className={cx('block font-mono text-[10.5px] font-bold uppercase tracking-wider mb-1', light ? 'text-slate-400' : 'text-slate-500')}>
                  {f.label}
                </span>
                {f.area ? (
                  <textarea value={value} rows={3}
                    onChange={(e) => setField(editable.section, f.key, e.target.value)}
                    className={cx(cls, 'resize-y leading-relaxed')} />
                ) : (
                  <input value={value}
                    onChange={(e) => setField(editable.section, f.key, e.target.value)}
                    className={cls} />
                )}
              </label>
            );
          })}
        </div>
      )}

      {/* Visibility */}
      <div>
        <p className={cx('text-[11px] font-bold mb-2', light ? 'text-slate-900' : 'text-white')}>Layer</p>
        <button onClick={() => toggleHidden(meta.id)}
          className={cx('w-full px-3 py-2.5 rounded-lg text-[12.5px] font-semibold border inline-flex items-center justify-center gap-1.5',
            light ? 'border-slate-200 text-slate-800 hover:bg-slate-50' : 'border-white/10 text-slate-200 hover:bg-white/[0.06]')}>
          {hidden ? <><EyeOff className="w-3.5 h-3.5 text-slate-500" /> Hidden — click to show</> : <><Eye className="w-3.5 h-3.5" /> Visible — click to hide</>}
        </button>
      </div>

      {/* Canvas-wide design controls */}
      <div>
        <p className={cx('text-[11px] font-bold mb-2', light ? 'text-slate-900' : 'text-white')}>Accent</p>
        <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="Accent color">
          {ACCENTS.map((ac) => (
            <button key={ac.name} role="radio" aria-checked={doc.accent.name === ac.name} title={ac.name}
              onClick={() => setAccent(ac)}
              className="aspect-square rounded-lg border-2 transition-transform hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${ac.from}, ${ac.to})`,
                borderColor: doc.accent.name === ac.name ? (light ? '#0b1220' : '#fff') : 'transparent',
              }} />
          ))}
        </div>
        <div className="mt-3">
          <div className="flex justify-between font-mono text-[10.5px] font-bold uppercase tracking-wider mb-1">
            <span className={light ? 'text-slate-400' : 'text-slate-500'}>Type size</span>
            <span className={light ? 'text-slate-700' : 'text-slate-300'}>{doc.typeScale}%</span>
          </div>
          <input type="range" min={90} max={110} step={1} value={doc.typeScale}
            onChange={(e) => setTypeScale(Number(e.target.value))}
            aria-label="Type size"
            className="w-full accent-[#0D99FF]" />
        </div>
      </div>

      {meta.links.length > 0 && (
        <div className="space-y-1.5">
          <p className={cx('text-[11px] font-bold', light ? 'text-slate-900' : 'text-white')}>Prototype links</p>
          {meta.links.map((l) => (
            <a key={l.label} href={l.href} target={l.href.startsWith('#') ? undefined : '_blank'} rel="noreferrer"
              className="w-full px-3 py-2.5 rounded-lg text-[12.5px] font-semibold text-white grid place-items-center hover:brightness-110"
              style={{ backgroundColor: FIGMA_BLUE }}>
              {l.label} ↗
            </a>
          ))}
        </div>
      )}

      <div className="space-y-1.5">
        <p className={cx('text-[11px] font-bold', light ? 'text-slate-900' : 'text-white')}>Export</p>
        <CopyLink id={meta.id} light={light} />
        <button onClick={() => downloadPortfolioHTML(doc)}
          title="Download a standalone portfolio.html with your edits — open it anywhere, no server needed"
          className="w-full px-3 py-2.5 rounded-lg text-[12.5px] font-semibold text-white inline-flex items-center justify-center gap-1.5 hover:brightness-110"
          style={{ backgroundColor: FIGMA_BLUE }}>
          <Download className="w-3.5 h-3.5" /> Export portfolio.html
        </button>
        <p className={cx('font-mono text-[10.5px] leading-relaxed', light ? 'text-slate-400' : 'text-slate-500')}>
          Self-contained file — your text, accent + visible frames baked in.
        </p>
        <button onClick={reset}
          className={cx('w-full px-3 py-2 rounded-lg text-[11.5px] font-mono font-semibold inline-flex items-center justify-center gap-1.5',
            light ? 'text-slate-400 hover:text-rose-500' : 'text-slate-500 hover:text-rose-400')}>
          <RotateCcw className="w-3 h-3" /> Reset design
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------- Shell ---------------------------------- */

export function FigmaShell({
  theme, setTheme, onOpenTerminal, onExit, light, children,
}: {
  theme: Theme;
  setTheme: (t: Theme) => void;
  onOpenTerminal: () => void;
  onExit: () => void;
  light: boolean;
  children: (api: { selected: string; select: (id: string) => void }) => React.ReactNode;
}) {
  const [selected, setSelected] = useState('hero');
  const [zoom, setZoom] = useState(100);
  const [drawer, setDrawer] = useState(false);
  const { doc } = useDesign();
  const visibleCount = FIGMA_FRAMES.filter((f) => !doc.hidden.includes(f.id)).length;

  // Scroll-spy: highlight the frame in view
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-frame]'));
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSelected(e.target.getAttribute('data-frame') ?? 'hero');
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const select = (id: string) => {
    setSelected(id);
    setDrawer(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Toolbar theme={theme} setTheme={setTheme} onOpenTerminal={onOpenTerminal} onExit={onExit}
        onToggleLayers={() => setDrawer((v) => !v)} light={light} />

      <div className="flex flex-1 items-stretch">
        {/* left: layers */}
        <aside className={cx('hidden md:block w-60 shrink-0 border-r sticky top-12 h-[calc(100vh-3rem-2.25rem)] overflow-hidden',
          light ? 'bg-white border-slate-200' : 'bg-[#2c2c2c] border-black/40')}>
          <LayersPanel selected={selected} onSelect={select} light={light} />
        </aside>

        {/* canvas */}
        <div className="flex-1 min-w-0" style={{ backgroundColor: light ? '#e9eaee' : '#1e1e1e' }}>
          <div
            className="canvas-dots"
            style={{
              backgroundImage: `radial-gradient(${light ? '#c3c7d1' : '#3a3a3a'} 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          >
            <div style={{ zoom: `${zoom}%` }} className="max-w-6xl mx-auto px-3 sm:px-6 py-10 sm:py-14 space-y-14 sm:space-y-20">
              {children({ selected, select })}
            </div>
          </div>
          {/* bottom status bar */}
          <div className={cx('sticky bottom-0 z-40 h-9 flex items-center gap-3 px-3 sm:px-4 border-t font-mono text-[11px]',
            light ? 'bg-white border-slate-200 text-slate-500' : 'bg-[#2c2c2c] border-black/40 text-slate-400')}>
            <span className="font-semibold">Page 1 — Portfolio</span>
            <span className="hidden sm:inline opacity-60">{visibleCount} of {FIGMA_FRAMES.length} frames · autosaved</span>
            <div className="ml-auto flex items-center gap-1">
              <button onClick={() => setZoom((z) => Math.max(50, z - 25))} aria-label="Zoom out"
                className={cx('w-7 h-7 grid place-items-center rounded-md', light ? 'hover:bg-slate-100' : 'hover:bg-white/10')}>
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setZoom(100)} title="Reset to 100%"
                className={cx('min-w-12 text-center font-bold', light ? 'text-slate-700' : 'text-slate-200')}>
                {zoom}%
              </button>
              <button onClick={() => setZoom((z) => Math.min(200, z + 25))} aria-label="Zoom in"
                className={cx('w-7 h-7 grid place-items-center rounded-md', light ? 'hover:bg-slate-100' : 'hover:bg-white/10')}>
                <Plus className="w-3.5 h-3.5" />
              </button>
              <span className="hidden lg:inline ml-2 opacity-60">click a frame to inspect · ⌘K terminal</span>
            </div>
          </div>
        </div>

        {/* right: design */}
        <aside className={cx('hidden lg:block w-64 shrink-0 border-l sticky top-12 h-[calc(100vh-3rem-2.25rem)] overflow-y-auto',
          light ? 'bg-white border-slate-200' : 'bg-[#2c2c2c] border-black/40')}>
          <p className={cx('px-3.5 pt-3 text-[11px] font-bold', light ? 'text-slate-900' : 'text-white')}>Design</p>
          <DesignPanel selected={selected} light={light} />
        </aside>
      </div>

      {/* mobile layers drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[60] md:hidden" role="dialog" aria-label="Layers">
          <div className="absolute inset-0 bg-black/60" onClick={() => setDrawer(false)} />
          <div className={cx('absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] border-r flex flex-col',
            light ? 'bg-white border-slate-200' : 'bg-[#2c2c2c] border-black/40')}>
            <div className="flex items-center justify-between px-3.5 pt-3">
              <span className={cx('text-[11px] font-bold', light ? 'text-slate-900' : 'text-white')}>Layers</span>
              <button onClick={() => setDrawer(false)} aria-label="Close layers"
                className={cx('w-8 h-8 grid place-items-center rounded-lg', light ? 'hover:bg-slate-100' : 'hover:bg-white/10')}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <LayersPanel selected={selected} onSelect={(id) => {
                select(id);
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }} light={light} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
