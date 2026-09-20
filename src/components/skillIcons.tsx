import {
  Atom, Smartphone, Code2, FileCode2, Palette, LayoutGrid, Zap, Box,
  Waves, Flame, Database, Table, Server, Rocket, Globe, GitBranch,
  Cpu, Figma, Terminal, Wrench, type LucideIcon,
} from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  Atom, Smartphone, Code2, FileCode: FileCode2, Palette, Layout: LayoutGrid,
  Zap, Box, Waves, Flame, Database, Table, Server, CloudUpload: Rocket,
  Globe, GitBranch, Cpu, Figma, Terminal,
};

export function skillIcon(name: string): LucideIcon {
  return MAP[name] ?? Wrench;
}
