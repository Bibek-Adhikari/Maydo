import React, { useState, useEffect } from 'react';
import {
  Youtube,
  Play,
  Eye,
  Calendar,
  ExternalLink,
  Search,
  RefreshCw,
  X,
  Users,
  Video,
  Sparkles,
  Check,
  Share2,
  Tv,
  Info
} from 'lucide-react';
import { YOUTUBE_CHANNEL_DATA, INITIAL_YOUTUBE_VIDEOS } from '../data/portfolioData';
import { YouTubeVideo, YouTubeChannelStats } from '../types';

interface YouTubeSectionProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const YouTubeSection: React.FC<YouTubeSectionProps> = ({ theme }) => {
  const [channelStats, setChannelStats] = useState<YouTubeChannelStats>(YOUTUBE_CHANNEL_DATA);
  const [videos, setVideos] = useState<YouTubeVideo[]>(INITIAL_YOUTUBE_VIDEOS);
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(false);
  const [apiSource, setApiSource] = useState<'v3' | 'rss' | 'demo'>('demo');
  const [copiedLink, setCopiedLink] = useState(false);

  const CHANNEL_ID = "UCyCPv2rhsmL0hqHfBaj6S9g";
  const YOUTUBE_API_KEY = (import.meta as any).env?.VITE_YOUTUBE_API_KEY || '';

  // Fetch YouTube data (API v3 primary -> RSS-to-JSON fallback -> curated fallback)
  const fetchYouTubeData = async () => {
    setLoading(true);

    // 1. Try YouTube Data API v3 if key exists
    if (YOUTUBE_API_KEY) {
      try {
        // Fetch Channel Details including snippet, statistics, brandingSettings, contentDetails
        const channelRes = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,brandingSettings,contentDetails&id=${CHANNEL_ID}&key=${YOUTUBE_API_KEY}`
        );
        
        if (channelRes.ok) {
          const channelJson = await channelRes.json();
          if (channelJson.items && channelJson.items.length > 0) {
            const ch = channelJson.items[0];
            const stats = ch.statistics || {};
            const snippet = ch.snippet || {};
            const branding = ch.brandingSettings || {};

            const fetchedAvatar =
              snippet.thumbnails?.high?.url ||
              snippet.thumbnails?.medium?.url ||
              snippet.thumbnails?.default?.url ||
              YOUTUBE_CHANNEL_DATA.avatarUrl;

            const fetchedBanner =
              branding.image?.bannerExternalUrl ||
              YOUTUBE_CHANNEL_DATA.bannerUrl;

            setChannelStats({
              channelId: CHANNEL_ID,
              title: snippet.title || 'Web Crack',
              customUrl: snippet.customUrl || '@web_crack',
              description: snippet.description || YOUTUBE_CHANNEL_DATA.description,
              subscriberCount: stats.subscriberCount ? `${parseInt(stats.subscriberCount).toLocaleString()}` : YOUTUBE_CHANNEL_DATA.subscriberCount,
              viewCount: stats.viewCount ? `${parseInt(stats.viewCount).toLocaleString()}` : YOUTUBE_CHANNEL_DATA.viewCount,
              videoCount: stats.videoCount ? `${parseInt(stats.videoCount).toLocaleString()}` : YOUTUBE_CHANNEL_DATA.videoCount,
              avatarUrl: fetchedAvatar,
              bannerUrl: fetchedBanner
            });

            // Fetch 3 Most Recent Videos via Uploads Playlist
            const uploadsPlaylistId = ch.contentDetails?.relatedPlaylists?.uploads || ('UU' + CHANNEL_ID.substring(2));
            const playlistRes = await fetch(
              `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=3&key=${YOUTUBE_API_KEY}`
            );

            if (playlistRes.ok) {
              const playlistJson = await playlistRes.json();
              if (playlistJson.items && playlistJson.items.length > 0) {
                const fetchedVideos: YouTubeVideo[] = playlistJson.items.map((item: any) => {
                  const videoId = item.snippet.resourceId?.videoId || item.snippet.videoId;
                  return {
                    id: videoId,
                    title: item.snippet.title,
                    description: item.snippet.description || 'Recent video from Web Crack YouTube channel.',
                    publishedAt: item.snippet.publishedAt,
                    thumbnail:
                      item.snippet.thumbnails?.maxres?.url ||
                      item.snippet.thumbnails?.high?.url ||
                      item.snippet.thumbnails?.medium?.url ||
                      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
                    url: `https://www.youtube.com/watch?v=${videoId}`,
                    views: 'Live Sync',
                    category: item.snippet.title.toLowerCase().includes('bca') ? 'BCA Nepal' : 'Web Dev'
                  };
                });
                setVideos(fetchedVideos.slice(0, 3));
                setApiSource('v3');
                setLoading(false);
                return;
              }
            }

            // Fallback to Search API if playlistItems returns empty
            const searchRes = await fetch(
              `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=3&order=date&type=video&key=${YOUTUBE_API_KEY}`
            );

            if (searchRes.ok) {
              const searchJson = await searchRes.json();
              if (searchJson.items && searchJson.items.length > 0) {
                const fetchedVideos: YouTubeVideo[] = searchJson.items.map((item: any) => ({
                  id: item.id.videoId,
                  title: item.snippet.title,
                  description: item.snippet.description,
                  publishedAt: item.snippet.publishedAt,
                  thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
                  url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
                  views: 'YouTube Sync',
                  category: item.snippet.title.toLowerCase().includes('bca') ? 'BCA Nepal' : 'Web Dev'
                }));
                setVideos(fetchedVideos.slice(0, 3));
                setApiSource('v3');
                setLoading(false);
                return;
              }
            }
          }
        }
      } catch (err) {
        console.warn('YouTube Data API v3 fetch failed, switching to RSS fallback:', err);
      }
    }

    // 2. RSS-to-JSON Fallback (Live RSS feed for top 3 recent videos)
    try {
      const rssRes = await fetch(
        `https://api.rss2json.com/v1/api.json?rss_url=https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`
      );
      if (rssRes.ok) {
        const rssJson = await rssRes.json();
        if (rssJson.status === 'ok' && rssJson.items && rssJson.items.length > 0) {
          const rssVideos: YouTubeVideo[] = rssJson.items.slice(0, 3).map((item: any) => {
            const videoId = item.guid ? item.guid.replace('yt:video:', '') : item.link.split('v=')[1];
            return {
              id: videoId || item.link,
              title: item.title,
              description: item.description ? item.description.replace(/<[^>]*>?/gm, '') : 'YouTube video tutorial from Web Crack channel.',
              publishedAt: item.pubDate,
              thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
              url: item.link,
              views: 'Recent Upload',
              category: item.title.toLowerCase().includes('bca') ? 'BCA Nepal' : 'Web Dev'
            };
          });

          if (rssJson.feed?.image && !rssJson.feed.image.includes('pic_youtube_with_sizes')) {
            setChannelStats(prev => ({
              ...prev,
              avatarUrl: rssJson.feed.image
            }));
          }

          setVideos(rssVideos);
          setApiSource('rss');
          setLoading(false);
          return;
        }
      }
    } catch (rssErr) {
      console.warn('RSS feed fetch failed, using curated showcase:', rssErr);
    }

    // 3. Fallback to 3 curated videos
    setVideos(INITIAL_YOUTUBE_VIDEOS.slice(0, 3));
    setApiSource('demo');
    setLoading(false);
  };

  useEffect(() => {
    fetchYouTubeData();
  }, []);

  const categories = ['All', 'Web Dev', 'BCA Nepal', 'AI & Tools', 'Tutorials'];

  const filteredVideos = videos.filter((v) => {
    const matchesSearch =
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' ||
      (v.category && v.category.toLowerCase().includes(selectedCategory.toLowerCase())) ||
      v.title.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const handleShareVideo = (videoUrl: string) => {
    navigator.clipboard.writeText(videoUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section id="youtube" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-4 border bg-red-500/10 text-red-500 border-red-500/30">
            <Youtube className="w-4 h-4 text-red-500" />
            <span>YouTube Creator & Tech Channel</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Web Crack <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-rose-500 to-amber-500">YouTube Videos</span>
          </h2>

          <p className={`mt-3 text-base leading-relaxed ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-400'
          }`}>
            Educational tutorials, web development walkthroughs, React projects, and BCA Nepal study guides hosted by <strong>Bibek Adhikari</strong> on channel handle <strong className="text-red-500">@web_crack</strong>.
          </p>
        </div>

        {/* Channel Banner & Stats Header Card */}
        <div className={`rounded-3xl border overflow-hidden shadow-2xl mb-12 relative ${
          theme === 'cyber'
            ? 'bg-slate-950/90 border-cyan-500/30 shadow-[0_0_25px_rgba(239,68,68,0.15)]'
            : theme === 'light'
            ? 'bg-white border-slate-200'
            : 'bg-slate-900/90 border-slate-800'
        }`}>
          {/* Header Banner Background */}
          <div className="h-36 sm:h-52 bg-gradient-to-r from-red-700 via-rose-800 to-slate-900 relative overflow-hidden">
            {channelStats.bannerUrl && (
              <img
                src={channelStats.bannerUrl}
                alt={`${channelStats.title} Channel Banner`}
                className="w-full h-full object-cover opacity-75"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
            <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
              <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold backdrop-blur-md border ${
                apiSource === 'v3'
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : apiSource === 'rss'
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                  : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
              }`}>
                {apiSource === 'v3'
                  ? '⚡ YouTube Data API v3 Live'
                  : apiSource === 'rss'
                  ? '📡 Live RSS Feed Connected'
                  : '⭐ Featured Channel Showcase'}
              </span>
            </div>
          </div>

          {/* Channel Info Row */}
          <div className="px-6 sm:px-10 pb-8 pt-0 relative flex flex-col md:flex-row items-center md:items-end justify-between gap-6 -mt-16 sm:-mt-20 z-10">
            
            {/* Avatar & Title */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 text-center sm:text-left">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl p-1 bg-gradient-to-tr from-red-600 via-amber-500 to-rose-500 shadow-2xl shrink-0">
                <div className="w-full h-full rounded-xl bg-slate-950 overflow-hidden flex items-center justify-center relative">
                  <img
                    src={channelStats.avatarUrl || "https://github.com/Bibek-Adhikari.png"}
                    alt={`${channelStats.title} Profile Avatar`}
                    className="w-full h-full object-cover rounded-xl"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackTried) {
                        img.dataset.fallbackTried = "true";
                        img.src = "https://github.com/Bibek-Adhikari.png";
                      } else {
                        img.style.display = 'none';
                      }
                    }}
                  />
                  <Youtube className="w-14 h-14 text-red-500 absolute inset-0 m-auto -z-10" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h3 className={`text-2xl sm:text-3xl font-extrabold ${
                    theme === 'light' ? 'text-slate-900' : 'text-white'
                  }`}>
                    {channelStats.title}
                  </h3>
                  <span className="p-1 rounded-full bg-red-500/20 text-red-500" title="Verified Creator">
                    <Check className="w-4 h-4" />
                  </span>
                </div>

                <p className="text-xs font-mono font-semibold text-red-500">
                  {channelStats.customUrl} • Channel ID: <span className="opacity-80">{channelStats.channelId}</span>
                </p>

                <p className={`text-xs max-w-xl line-clamp-2 mt-1 ${
                  theme === 'light' ? 'text-slate-600' : 'text-slate-300'
                }`}>
                  {channelStats.description}
                </p>
              </div>
            </div>

            {/* Subscribe CTA Button */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={fetchYouTubeData}
                disabled={loading}
                className={`p-3 rounded-xl border transition-all ${
                  theme === 'light'
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                }`}
                title="Refresh YouTube Channel Data"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin text-red-500' : 'text-slate-400'}`} />
              </button>

              <a
                href={`https://www.youtube.com/channel/${channelStats.channelId}?sub_confirmation=1`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm flex items-center gap-2 shadow-lg hover:shadow-red-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <Youtube className="w-5 h-5 fill-current" />
                <span>Subscribe on YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className={`grid grid-cols-2 sm:grid-cols-3 gap-4 px-6 sm:px-10 py-4 border-t ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800'
          }`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className={`block text-lg font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {channelStats.subscriberCount}
                </span>
                <span className={`text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                  Subscribers
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <span className={`block text-lg font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {channelStats.viewCount}
                </span>
                <span className={`text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                  Channel Views
                </span>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <span className={`block text-lg font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {channelStats.videoCount}
                </span>
                <span className={`text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                  Uploaded Videos
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* API Key Notice Banner (Informing about VITE_YOUTUBE_API_KEY) */}
        {!YOUTUBE_API_KEY && (
          <div className={`p-4 rounded-2xl border mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
            theme === 'light'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-amber-950/20 border-amber-500/30 text-amber-300'
          }`}>
            <div className="flex items-center gap-2.5">
              <Info className="w-5 h-5 text-amber-500 shrink-0" />
              <span>
                <strong>YouTube Data API v3 Sync:</strong> Live content is synced via RSS feed. To enable official YouTube Data API v3 quota metrics, add <code className="px-1.5 py-0.5 rounded bg-black/20 font-mono">VITE_YOUTUBE_API_KEY</code> to <code className="px-1.5 py-0.5 rounded bg-black/20 font-mono">.env</code>.
              </span>
            </div>
            <a
              href="https://developers.google.com/youtube/v3"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 font-mono font-semibold shrink-0 transition-colors"
            >
              API Docs ↗
            </a>
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-red-600 text-white shadow-md'
                    : theme === 'light'
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search channel videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-red-500 ${
                theme === 'light'
                  ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                  : 'bg-slate-900 border-slate-800 text-white placeholder:text-slate-500'
              }`}
            />
          </div>
        </div>

        {/* Videos Grid */}
        {filteredVideos.length === 0 ? (
          <div className={`p-12 text-center rounded-2xl border ${
            theme === 'light' ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-slate-900/50 border-slate-800 text-slate-400'
          }`}>
            <Tv className="w-12 h-12 text-red-500 mx-auto mb-3 opacity-60" />
            <p className="text-base font-semibold">No videos found matching your search query.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-3 text-xs font-mono text-red-500 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                className={`group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between shadow-lg ${
                  theme === 'cyber'
                    ? 'bg-slate-950/90 border-slate-800 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                    : theme === 'light'
                    ? 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xl'
                    : 'bg-slate-900/90 border-slate-800/80 hover:border-slate-700 hover:shadow-2xl'
                }`}
              >
                {/* Thumbnail Container */}
                <div>
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                        <Play className="w-6 h-6 ml-1 fill-current" />
                      </div>
                    </div>

                    {/* Category Badge */}
                    {video.category && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-slate-950/80 text-white border border-white/20 backdrop-blur-md">
                        {video.category}
                      </span>
                    )}

                    {/* Duration Badge */}
                    {video.duration && (
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-950/90 text-white">
                        {video.duration}
                      </span>
                    )}
                  </div>

                  {/* Video Content */}
                  <div className="p-5">
                    <h3 className={`font-bold text-sm line-clamp-2 leading-snug group-hover:text-red-500 transition-colors ${
                      theme === 'light' ? 'text-slate-900' : 'text-white'
                    }`}>
                      {video.title}
                    </h3>

                    <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${
                      theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}>
                      {video.description}
                    </p>
                  </div>
                </div>

                {/* Footer Metadata */}
                <div className={`px-5 py-3 border-t text-[11px] font-mono flex items-center justify-between ${
                  theme === 'light' ? 'bg-slate-50 border-slate-100 text-slate-500' : 'bg-slate-950/50 border-slate-800/80 text-slate-400'
                }`}>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-red-500" />
                    <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white transition-colors font-semibold"
                      title="Open directly on YouTube"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedVideo(video);
                      }}
                      className="flex items-center gap-1 font-semibold text-cyan-500 hover:underline"
                      title="Play video in app modal"
                    >
                      <span>Play</span>
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Player Dialog */}
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className={`relative w-full max-w-4xl border rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] ${
              theme === 'light'
                ? 'bg-white border-slate-200 text-slate-900'
                : 'bg-slate-900 border-slate-800 text-white'
            }`}>
              
              {/* Modal Header */}
              <div className="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Youtube className="w-5 h-5 text-red-500" />
                  <span className="text-xs font-mono font-bold text-red-400">
                    Web Crack YouTube Player
                  </span>
                </div>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* YouTube Responsive Video Iframe Embed */}
              <div className="relative aspect-video bg-black w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
                  title={selectedVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Video Info Body */}
              <div className="p-6 overflow-y-auto space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4">
                  <div>
                    <h3 className={`text-xl font-bold leading-snug ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      {selectedVideo.title}
                    </h3>
                    <p className="text-xs font-mono text-red-500 mt-1">
                      Published on {new Date(selectedVideo.publishedAt).toLocaleDateString('en-US', { dateStyle: 'full' })}
                    </p>
                  </div>

                  {/* Share & Open on YouTube */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleShareVideo(selectedVideo.url)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                        theme === 'light'
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                      }`}
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-500">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5 text-cyan-500" />
                          <span>Share</span>
                        </>
                      )}
                    </button>

                    <a
                      href={selectedVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow"
                    >
                      <span>Open in YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-red-500 mb-2">
                    Video Description
                  </h4>
                  <p className="text-xs leading-relaxed whitespace-pre-wrap">
                    {selectedVideo.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
