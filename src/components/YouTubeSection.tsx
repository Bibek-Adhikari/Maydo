import React, { useEffect, useMemo, useState } from 'react';
import {
  Youtube, Play, CalendarDays, ExternalLink, Search,
  RefreshCw, X, Users, Eye, Clapperboard, Share2, Check,
} from 'lucide-react';
import { YOUTUBE_CHANNEL_DATA, INITIAL_YOUTUBE_VIDEOS } from '../data/portfolioData';
import type { YouTubeVideo } from '../types';
import { Eyebrow, SectionHeader, cx, type Theme } from './ui';

const CHANNEL_ID = 'UCyCPv2rhsmL0hqHfBaj6S9g';

export const YouTubeSection: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  const [videos, setVideos] = useState<YouTubeVideo[]>(INITIAL_YOUTUBE_VIDEOS.slice(0, 3));
  const [stats, setStats] = useState(YOUTUBE_CHANNEL_DATA);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<YouTubeVideo | null>(null);
  const [copied, setCopied] = useState(false);

  const API_KEY = (import.meta as any).env?.VITE_YOUTUBE_API_KEY || '';

  const refresh = async () => {
    setLoading(true);
    // 1) Official API when key present
    if (API_KEY) {
      try {
        const ch = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${CHANNEL_ID}&key=${API_KEY}`
        ).then((r) => r.json());
        const item = ch?.items?.[0];
        if (item) {
          setStats((s) => ({
            ...s,
            title: item.snippet?.title || s.title,
            description: item.snippet?.description || s.description,
            subscriberCount: item.statistics?.subscriberCount
              ? Number(item.statistics.subscriberCount).toLocaleString() : s.subscriberCount,
            viewCount: item.statistics?.viewCount
              ? Number(item.statistics.viewCount).toLocaleString() : s.viewCount,
            videoCount: item.statistics?.videoCount
              ? Number(item.statistics.videoCount).toLocaleString() : s.videoCount,
            avatarUrl: item.snippet?.thumbnails?.medium?.url || s.avatarUrl,
          }));
          const pl = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=6&order=date&type=video&key=${API_KEY}`
          ).then((r) => r.json());
          if (pl?.items?.length) {
            setVideos(
              pl.items.map((v: any) => ({
                id: v.id.videoId,
                title: v.snippet.title,
                description: v.snippet.description,
                publishedAt: v.snippet.publishedAt,
                thumbnail: v.snippet.thumbnails?.high?.url,
                url: `https://www.youtube.com/watch?v=${v.id.videoId}`,
                category: /bca/i.test(v.snippet.title) ? 'BCA Nepal' : 'Web Dev',
              }))
            );
            setLive(true);
            setLoading(false);
            return;
          }
        }
      } catch { /* fall through to RSS */ }
    }
    // 2) RSS fallback (no key needed)
    try {
      const rss = await fetch(
        `https://api.rss2json.com/v1/api.json?rss_url=https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`
      ).then((r) => r.json());
      if (rss?.status === 'ok' && rss.items?.length) {
        setVideos(
          rss.items.slice(0, 6).map((it: any) => {
            const vid = String(it.guid || '').replace('yt:video:', '') || String(it.link || '').split('v=')[1] || it.link;
            return {
              id: vid,
              title: it.title,
              description: String(it.description || '').replace(/<[^>]*>?/gm, '').slice(0, 220),
              publishedAt: it.pubDate,
              thumbnail: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
              url: it.link,
              category: /bca/i.test(it.title) ? 'BCA Nepal' : 'Web Dev',
            };
          })
        );
        setLive(true);
      }
    } catch { /* keep curated fallback */ }
    setLoading(false);
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return videos;
    return videos.filter((v) =>
      `${v.title} ${v.description}`.toLowerCase().includes(needle)
    );
  }, [videos, q]);

  return (
    <section id="youtube" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <SectionHeader
            theme={theme}
            eyebrow={<Eyebrow tone="red" theme={theme}>YouTube</Eyebrow>}
            title={<>Learn in public on <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">Web Crack</span></>}
            lede="Tutorials, build walkthroughs and BCA study guides — the same projects above, explained step by step."
          />
        </div>

        {/* Channel strip */}
        <div className={cx('reveal rounded-2xl border overflow-hidden mb-8',
          light ? 'bg-white border-slate-200' : 'bg-white/[0.025] border-white/[0.08]')}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 sm:p-6">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <span className="p-[3px] rounded-2xl bg-gradient-to-br from-red-500 to-amber-500 shrink-0">
                <img src={stats.avatarUrl} alt={`${stats.title} avatar`} className="w-14 h-14 rounded-xl object-cover bg-slate-950"
                  onError={(e) => { e.currentTarget.src = 'https://github.com/Bibek-Adhikari.png'; }} />
              </span>
              <div className="min-w-0">
                <h3 className={cx('font-display font-bold text-[17px] flex items-center gap-1.5', light ? 'text-slate-950' : 'text-white')}>
                  {stats.title}
                  <span className="w-4 h-4 rounded-full bg-red-500/15 text-red-500 grid place-items-center"><Check className="w-2.5 h-2.5" /></span>
                </h3>
                <p className="font-mono text-[11.5px] text-red-500 font-semibold">{stats.customUrl}</p>
                <div className={cx('mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[12px] font-semibold', light ? 'text-slate-600' : 'text-slate-400')}>
                  <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-red-500" />{stats.subscriberCount} subs</span>
                  <span className="inline-flex items-center gap-1.5"><Eye className="w-3.5 h-3.5 text-amber-500" />{stats.viewCount} views</span>
                  <span className="inline-flex items-center gap-1.5"><Clapperboard className="w-3.5 h-3.5 text-cyan-500" />{stats.videoCount} videos</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={cx('hidden md:inline-flex px-2.5 py-1 rounded-full font-mono text-[10.5px] font-bold border',
                live
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                  : 'bg-amber-500/10 border-amber-500/25 text-amber-500')}>
                {live ? '● live feed' : '★ curated picks'}
              </span>
              <button onClick={refresh} aria-label="Refresh videos"
                className={cx('w-10 h-10 grid place-items-center rounded-xl border transition-colors',
                  light ? 'border-slate-200 text-slate-600 hover:bg-slate-100' : 'border-white/10 text-slate-400 hover:bg-white/[0.06]')}>
                <RefreshCw className={cx('w-4 h-4', loading && 'animate-spin text-red-500')} />
              </button>
              <a href={`https://www.youtube.com/channel/${CHANNEL_ID}?sub_confirmation=1`} target="_blank" rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-[13px] font-bold inline-flex items-center gap-1.5 transition-colors">
                <Youtube className="w-4 h-4 fill-current" /> Subscribe
              </a>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="reveal relative max-w-sm mb-6">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search videos…"
            aria-label="Search videos"
            className={cx('w-full pl-10 pr-4 py-2.5 text-[13px] rounded-xl border focus:outline-none focus:ring-2 focus:ring-red-500/50',
              light ? 'bg-white border-slate-200 text-slate-900' : 'bg-white/[0.03] border-white/10 text-white placeholder:text-slate-500')}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((v) => (
            <button
              key={v.id}
              onClick={() => setOpen(v)}
              className={cx('reveal group text-left rounded-2xl border overflow-hidden card-lift',
                light ? 'bg-white border-slate-200 hover:shadow-xl hover:border-slate-300' : 'bg-white/[0.025] border-white/[0.08] hover:border-white/[0.18]')}
            >
              <span className="block relative aspect-video bg-slate-950 overflow-hidden">
                <img src={v.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                <span className="absolute inset-0 grid place-items-center bg-black/0 group-hover:bg-black/35 transition-colors">
                  <span className="w-12 h-12 rounded-full bg-red-600 text-white grid place-items-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all shadow-xl">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </span>
                </span>
                {v.category && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md font-mono text-[10px] font-bold bg-black/70 text-white border border-white/15 backdrop-blur-md">{v.category}</span>
                )}
                {v.duration && (
                  <span className="absolute bottom-2.5 right-2.5 px-1.5 py-0.5 rounded font-mono text-[10px] font-bold bg-black/80 text-white">{v.duration}</span>
                )}
              </span>
              <span className="block p-4">
                <span className={cx('block font-bold text-[14px] leading-snug clamp-2 group-hover:text-red-500 transition-colors', light ? 'text-slate-950' : 'text-white')}>{v.title}</span>
                <span className={cx('mt-2 flex items-center justify-between font-mono text-[11px]', light ? 'text-slate-500' : 'text-slate-500')}>
                  <span className="inline-flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />{new Date(v.publishedAt).toLocaleDateString()}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-red-500">Watch <Play className="w-3 h-3 fill-current" /></span>
                </span>
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className={cx('rounded-2xl border p-10 text-center text-sm', light ? 'bg-white border-slate-200 text-slate-600' : 'bg-white/[0.02] border-white/10 text-slate-400')}>
            No videos match “{q}”. <button className="font-bold text-red-500 hover:underline" onClick={() => setQ('')}>Clear search</button>
          </div>
        )}

        {/* Player dialog */}
        {open && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
            <div onClick={(e) => e.stopPropagation()}
              className={cx('w-full max-w-3xl rounded-2xl border overflow-hidden shadow-2xl', light ? 'bg-white border-slate-200' : 'bg-[#0b1220] border-white/10')}>
              <div className="flex items-center justify-between px-4 py-3 bg-black text-white">
                <p className="font-mono text-[11.5px] font-bold text-red-400 flex items-center gap-2">
                  <Youtube className="w-4 h-4" /> Web Crack player
                </p>
                <button onClick={() => setOpen(null)} aria-label="Close player"
                  className="w-8 h-8 grid place-items-center rounded-lg bg-white/10 hover:bg-white/20"><X className="w-4 h-4" /></button>
              </div>
              <div className="aspect-video bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${open.id}?autoplay=1&rel=0`}
                  title={open.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div className="min-w-0">
                  <h3 className={cx('font-bold text-[15px] leading-snug', light ? 'text-slate-950' : 'text-white')}>{open.title}</h3>
                  <p className="font-mono text-[11px] text-slate-500 mt-1">{new Date(open.publishedAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => { navigator.clipboard.writeText(open.url); setCopied(true); setTimeout(() => setCopied(false), 1800); }}
                    className={cx('px-3.5 py-2.5 rounded-xl text-[12.5px] font-bold border inline-flex items-center gap-1.5',
                      light ? 'border-slate-200 text-slate-800 hover:bg-slate-100' : 'border-white/10 text-slate-200 hover:bg-white/[0.06]')}>
                    {copied ? <><Check className="w-3.5 h-3.5 text-emerald-500" /> Copied</> : <><Share2 className="w-3.5 h-3.5" /> Share</>}
                  </button>
                  <a href={open.url} target="_blank" rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-[12.5px] font-bold inline-flex items-center gap-1.5">
                    YouTube <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
