import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE, TECH_SKILLS, PROJECTS, SOCIAL_LINKS } from '../data/portfolioData';
import { Terminal, X, Minimize2, Maximize2, CornerDownLeft, Sparkles, RefreshCw } from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState<string>('');
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [isMatrixMode, setIsMatrixMode] = useState<boolean>(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initial welcome message
  useEffect(() => {
    if (isOpen && history.length === 0) {
      setHistory([
        {
          id: 'welcome',
          command: 'welcome',
          output: (
            <div className="space-y-2 text-xs font-mono">
              <p className="text-emerald-400 font-bold">
                Bibek Adhikari CLI Resume Shell v2.4.0 [Nepal 🇳🇵]
              </p>
              <p className="text-slate-400">
                Type <span className="text-cyan-300 font-semibold">'help'</span> to see all available commands. Try <span className="text-cyan-300 font-semibold">'about'</span>, <span className="text-cyan-300 font-semibold">'skills'</span>, <span className="text-cyan-300 font-semibold">'projects'</span>, or <span className="text-cyan-300 font-semibold">'contact'</span>.
              </p>
            </div>
          ),
        },
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, history]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <p className="text-amber-400 font-semibold">Available CLI Commands:</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">about</span> : Display biography and academic background</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">skills</span> : List tech stack & frameworks</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">projects</span> : Show featured React & React Native apps</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">contact</span> : Get email, portfolio link, & social media</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">education</span> : BCA 2nd Semester info</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">quote</span> : Print a random developer quote</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">matrix</span> : Toggle hacker matrix color scheme</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">clear</span> : Clear command terminal output</p>
            <p><span className="text-cyan-300 font-bold w-24 inline-block">exit</span> : Close terminal modal</p>
          </div>
        );
        break;

      case 'about':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <p className="text-cyan-400 font-bold">Name: {PROFILE.name}</p>
            <p>Title: {PROFILE.title}</p>
            <p>Location: {PROFILE.location}</p>
            <p>Education: {PROFILE.education}</p>
            <p className="text-slate-400 mt-2">{PROFILE.bio}</p>
            <p className="text-emerald-400 mt-1">Fun Fact: {PROFILE.funFact}</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2 text-xs font-mono text-slate-300">
            <p className="text-purple-400 font-bold">🛠 Tech Stack Overview:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <p className="text-cyan-300 font-semibold">Frontend:</p>
                <p>React, React Native, TypeScript, JavaScript, TailwindCSS, Vite, Three.js</p>
              </div>
              <div>
                <p className="text-cyan-300 font-semibold">Backend & DB:</p>
                <p>Firebase, Supabase, Appwrite, PostgreSQL, Node.js</p>
              </div>
              <div>
                <p className="text-cyan-300 font-semibold">Deployment:</p>
                <p>Vercel, Netlify</p>
              </div>
              <div>
                <p className="text-cyan-300 font-semibold">Tools:</p>
                <p>Git, GitHub, GitHub Actions, Figma, Windows Terminal</p>
              </div>
            </div>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-xs font-mono text-slate-300">
            <p className="text-emerald-400 font-bold">🚀 Featured Projects:</p>
            {PROJECTS.map((p, index) => (
              <div key={p.id} className="border-l-2 border-cyan-500 pl-2 my-1">
                <p className="font-bold text-cyan-300">{index + 1}. {p.title} <span className="text-slate-500">[{p.category}]</span></p>
                <p className="text-slate-400 text-[11px]">{p.description}</p>
                {p.demoUrl && <p className="text-indigo-300 text-[11px]">URL: {p.demoUrl}</p>}
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <p className="text-cyan-400 font-bold">🌐 Contact Info & Social Links:</p>
            <p>Portfolio: <a href={PROFILE.website} target="_blank" rel="noreferrer" className="text-cyan-300 underline">{PROFILE.website}</a></p>
            <p>Email: <a href={`mailto:${PROFILE.email}`} className="text-cyan-300 underline">{PROFILE.email}</a></p>
            {SOCIAL_LINKS.map((s) => (
              <p key={s.platform}>
                {s.platform}: <a href={s.url} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white underline">{s.url}</a>
              </p>
            ))}
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <p className="text-amber-400 font-bold">🎓 Academic Details:</p>
            <p>Degree: BCA (Bachelor of Computer Applications)</p>
            <p>Semester: 2nd Semester Student</p>
            <p>Country: Nepal 🇳🇵</p>
            <p className="text-slate-400 mt-1">Focusing on Data Structures, Object-Oriented Programming (C++), Modern JS, and Software Engineering.</p>
          </div>
        );
        break;

      case 'quote':
        output = (
          <div className="text-xs font-mono text-amber-300 italic border-l-2 border-amber-400 pl-2">
            "Code • Learn • Build • Repeat"
            <p className="text-[10px] text-slate-400 not-italic mt-1">— Bibek Adhikari Developer Creed</p>
          </div>
        );
        break;

      case 'matrix':
        setIsMatrixMode(!isMatrixMode);
        output = (
          <p className="text-emerald-400 font-mono text-xs">
            Matrix hacker mode {isMatrixMode ? 'disabled' : 'enabled'}! 🟢
          </p>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        setInput('');
        return;

      default:
        output = (
          <p className="text-rose-400 text-xs font-mono">
            zsh: command not found: '{cmd}'. Type <span className="text-cyan-300 font-bold">'help'</span> for list of commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: input,
        output,
      },
    ]);

    setInput('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`w-full max-w-3xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col h-[520px] ${
          isMatrixMode
            ? 'bg-black border-emerald-500/50 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.2)]'
            : 'bg-slate-950 border-slate-800 text-slate-200'
        }`}
      >
        {/* Terminal Header Bar */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500 cursor-pointer" onClick={onClose} title="Close" />
            <div className="w-3 h-3 rounded-full bg-amber-500" title="Minimize" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" title="Maximize" />
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>bibek@nepal-dev:~ (zsh)</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Scroll Body */}
        <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-4">
          {history.map((item) => (
            <div key={item.id} className="space-y-1">
              {item.command !== 'welcome' && (
                <div className="flex items-center gap-2 text-cyan-400">
                  <span className="text-emerald-400 font-bold">bibek@adhikari:~$</span>
                  <span>{item.command}</span>
                </div>
              )}
              <div className="pl-2">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Prompt Form */}
        <form onSubmit={handleCommandSubmit} className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
          <span className="text-emerald-400 font-bold font-mono text-xs">
            bibek@adhikari:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' for commands..."
            className="flex-1 bg-transparent text-xs font-mono text-white focus:outline-none placeholder:text-slate-600"
          />
          <button
            type="submit"
            className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1"
          >
            <span>Run</span>
            <CornerDownLeft className="w-3 h-3 text-cyan-400" />
          </button>
        </form>

      </motion.div>
    </div>
  );
};
