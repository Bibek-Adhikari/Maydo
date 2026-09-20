import React, { useState, useEffect, useRef } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { Terminal, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface Entry {
  id: string;
  command: string;
  output: React.ReactNode;
}

const COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'education', 'quote', 'matrix', 'clear', 'exit'] as const;

export const TerminalModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Entry[]>([]);
  const [recall, setRecall] = useState<string[]>([]);
  const [recallIdx, setRecallIdx] = useState(-1);
  const [matrix, setMatrix] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && history.length === 0) {
      setHistory([
        {
          id: 'welcome',
          command: 'welcome',
          output: (
            <div className="space-y-1.5">
              <p className="text-emerald-400 font-bold">Bibek Adhikari — resume shell · v2.0</p>
              <p className="text-slate-400">
                Type <span className="text-cyan-300 font-semibold">help</span> to list commands.
                Try <span className="text-cyan-300">about</span> · <span className="text-cyan-300">projects</span> · <span className="text-cyan-300">contact</span>
              </p>
            </div>
          ),
        },
      ]);
    }
  }, [isOpen, history.length]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 80);
  }, [isOpen, history]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [history]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const push = (command: string, output: React.ReactNode) =>
    setHistory((p) => [...p, { id: `${Date.now()}-${Math.random()}`, command, output }]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setRecall((r) => [raw, ...r].slice(0, 50));
    setRecallIdx(-1);

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    if (cmd === 'exit') {
      onClose();
      setInput('');
      return;
    }
    if (cmd === 'matrix') {
      setMatrix((m) => {
        push(raw, <p className="text-emerald-400">Matrix mode {!m ? 'enabled 🟢' : 'disabled'}. Try <span className="text-cyan-300">help</span>.</p>);
        return !m;
      });
      setInput('');
      return;
    }

    let out: React.ReactNode = null;
    switch (cmd) {
      case 'help':
        out = (
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1">
            {[
              ['about', 'bio + education'],
              ['skills', 'stack overview'],
              ['projects', 'shipped apps'],
              ['contact', 'email + socials'],
              ['education', 'BCA details'],
              ['quote', 'dev creed'],
              ['matrix', 'toggle theme'],
              ['clear', 'wipe output'],
              ['exit', 'close (Esc)'],
            ].map(([c, d]) => (
              <p key={c}><span className="text-cyan-300 font-bold w-20 inline-block">{c}</span><span className="text-slate-400">{d}</span></p>
            ))}
          </div>
        );
        break;
      case 'about':
        out = (
          <div className="space-y-1">
            <p><span className="text-cyan-400 font-bold">{PROFILE.name}</span> <span className="text-slate-500">— {PROFILE.title}</span></p>
            <p className="text-slate-400">{PROFILE.location} · {PROFILE.education}</p>
            <p className="text-slate-500">{PROFILE.bio}</p>
          </div>
        );
        break;
      case 'skills':
        out = (
          <div className="grid sm:grid-cols-2 gap-3">
            {[['Frontend', 'React · React Native · TypeScript · Tailwind · Vite'], ['Backend & Data', 'Firebase · Supabase · PostgreSQL · Appwrite'], ['Delivery', 'Vercel · Netlify · GitHub Actions'], ['Craft', 'Figma · Git · CLI']].map(([h, b]) => (
              <div key={h}><p className="text-cyan-300 font-bold">{h}</p><p className="text-slate-400">{b}</p></div>
            ))}
          </div>
        );
        break;
      case 'projects':
        out = (
          <div className="space-y-2">
            {PROJECTS.map((p, i) => (
              <div key={p.id} className="border-l-2 border-cyan-500/60 pl-2.5">
                <p className="text-cyan-300 font-bold">{i + 1}. {p.title} <span className="text-slate-500 font-medium">[{p.category}]</span></p>
                <p className="text-slate-500">{p.description}</p>
                {p.demoUrl && <p className="text-slate-400">{p.demoUrl}</p>}
              </div>
            ))}
          </div>
        );
        break;
      case 'contact':
        out = (
          <div className="space-y-1">
            <p className="text-cyan-400 font-bold">Contact</p>
            <p>email — <a className="text-cyan-300 underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></p>
            <p>site — <a className="text-cyan-300 underline" href={PROFILE.website} target="_blank" rel="noreferrer">{PROFILE.website}</a></p>
            <p className="text-slate-500">github.com/Bibek-Adhikari · youtube.com/@web_crack</p>
          </div>
        );
        break;
      case 'education':
        out = (
          <div className="space-y-1">
            <p className="text-amber-400 font-bold">BCA · Tribhuvan University</p>
            <p>2nd semester — OOP in C++, data structures, modern JS + React.</p>
            <p className="text-slate-500">Next: React Native · Node APIs · open source.</p>
          </div>
        );
        break;
      case 'quote':
        out = (
          <div className="border-l-2 border-amber-400 pl-2.5">
            <p className="text-amber-300 italic">“Code · Learn · Build · Repeat”</p>
            <p className="text-slate-500 text-[11px]">— Bibek Adhikari</p>
          </div>
        );
        break;
      default:
        out = (
          <p className="text-rose-400">
            command not found: {cmd} — did you mean{' '}
            <span className="text-cyan-300 font-bold">
              {COMMANDS.find((c) => c.startsWith(cmd[0])) || 'help'}
            </span>
            ? Type <span className="text-cyan-300 font-bold">help</span>.
          </p>
        );
    }
    push(raw, out);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog" aria-modal="true" aria-label="Resume terminal"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col h-[480px] ${
          matrix ? 'bg-black border-emerald-500/40' : 'bg-[#0a0f1e] border-white/10'
        }`}
      >
        <div className="px-4 py-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <button onClick={onClose} aria-label="Close terminal" className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-125" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <p className="font-mono text-[11.5px] text-slate-400 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" /> bibek@nepal:~
          </p>
          <button onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto font-mono text-[12.5px] leading-relaxed space-y-3.5" onClick={() => inputRef.current?.focus()}>
          {history.map((h) => (
            <div key={h.id}>
              {h.command !== 'welcome' && (
                <p className="text-slate-500"><span className="text-emerald-400 font-bold">bibek@nepal:~$</span> <span className="text-slate-200">{h.command}</span></p>
              )}
              <div className="mt-1 text-slate-300">{h.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); run(input); }}
          className="px-4 py-3 bg-black/40 border-t border-white/10 flex items-center gap-2.5"
        >
          <span className="font-mono text-[12px] font-bold text-emerald-400 shrink-0">bibek@nepal:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => { setInput(e.target.value); setRecallIdx(-1); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                const n = Math.min(recallIdx + 1, recall.length - 1);
                if (recall[n]) { setRecallIdx(n); setInput(recall[n]); }
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                const n = recallIdx - 1;
                setRecallIdx(n);
                setInput(n >= 0 ? recall[n] : '');
              } else if (e.key === 'Tab') {
                e.preventDefault();
                const frag = input.trim().toLowerCase();
                if (frag) {
                  const hit = COMMANDS.find((c) => c.startsWith(frag));
                  if (hit) setInput(hit);
                }
              }
            }}
            placeholder="help · about · projects … (Tab completes, ↑ recalls)"
            aria-label="Terminal command"
            autoComplete="off" autoCapitalize="off" spellCheck={false}
            className="flex-1 bg-transparent font-mono text-[12.5px] text-white focus:outline-none placeholder:text-slate-600"
          />
          <button type="submit" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 font-mono text-[11.5px] font-bold text-slate-200">
            run ↵
          </button>
        </form>
      </div>
    </div>
  );
};
