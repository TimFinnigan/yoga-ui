import { useState, useMemo } from 'react';
import { useVideos, clearCache } from './hooks/useVideos.js';
import { useFavorites } from './hooks/useFavorites.js';
import { looksLikeYoga } from './utils/isYoga.js';
import Header from './components/Header.jsx';
import FilterBar from './components/FilterBar.jsx';
import VideoCard from './components/VideoCard.jsx';
import VideoModal from './components/VideoModal.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

const API_KEY = import.meta.env.VITE_YT_API_KEY;

export default function App() {
  const [search, setSearch] = useState('');
  const [duration, setDuration] = useState('all');
  const [sort, setSort] = useState('popular');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const { videos, loading, progress, error, refresh } = useVideos(API_KEY);
  const { favorites, toggle } = useFavorites();

  const filtered = useMemo(() => {
    return videos.filter(v => {
      if (v.durationSecs > 0 && v.durationSecs < 4 * 60) return false;
      if (!looksLikeYoga(v.title)) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!v.title.toLowerCase().includes(q) && !v.description.toLowerCase().includes(q)) return false;
      }
      const s = v.durationSecs;
      if (duration === '5'  && !(s <  8 * 60)) return false;
      if (duration === '10' && !(s >= 8 * 60  && s < 15 * 60)) return false;
      if (duration === '20' && !(s >= 15 * 60 && s < 25 * 60)) return false;
      if (duration === '30' && !(s >= 25 * 60 && s < 38 * 60)) return false;
      if (duration === '45' && !(s >= 38 * 60 && s < 55 * 60)) return false;
      if (duration === '60' && !(s >= 55 * 60)) return false;
      if (favoritesOnly && !favorites.has(v.id)) return false;
      return true;
    }).sort((a, b) => {
      if (sort === 'popular')  return b.viewCount - a.viewCount;
      if (sort === 'shortest') return a.durationSecs - b.durationSecs;
      if (sort === 'longest')  return b.durationSecs - a.durationSecs;
      return new Date(b.publishedAt) - new Date(a.publishedAt); // newest
    });
  }, [videos, search, duration, sort, favoritesOnly, favorites]);

  function handleRefresh() {
    clearCache();
    refresh();
  }

  if (!API_KEY || API_KEY === 'your_api_key_here') {
    return (
      <div className="min-h-screen bg-cream-100 flex items-center justify-center p-6">
        <div className="max-w-sm w-full text-center animate-slide-up">
          <div className="text-4xl mb-4">🧘</div>
          <h1 className="text-lg font-semibold text-stone-700 mb-2">Add your API key</h1>
          <p className="text-sm text-stone-400 leading-relaxed mb-4">
            Open <span className="font-mono bg-cream-200 px-1.5 py-0.5 rounded text-stone-600">.env.local</span> in the project root and set:
          </p>
          <pre className="text-xs bg-stone-800 text-green-300 rounded-xl px-5 py-4 text-left mb-4 font-mono">
            VITE_YT_API_KEY=AIza...
          </pre>
          <p className="text-xs text-stone-400">Then restart the dev server (<span className="font-mono">npm run dev</span>).</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100">
      <Header onRefresh={handleRefresh} />

      <main className="max-w-7xl mx-auto">
        <FilterBar
          search={search} onSearchChange={setSearch}
          duration={duration} onDurationChange={setDuration}
          favoritesOnly={favoritesOnly} onFavoritesToggle={() => setFavoritesOnly(v => !v)}
          sort={sort} onSortChange={setSort}
          count={filtered.length} total={videos.length}
        />

        {loading ? (
          <LoadingScreen progress={progress} />
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
            <div className="text-3xl mb-4">⚠️</div>
            <p className="text-sm font-medium text-stone-600 mb-1">Something went wrong</p>
            <p className="text-xs text-stone-400 max-w-sm mb-6">{error}</p>
            <div className="flex gap-3">
              <button
                onClick={refresh}
                className="px-4 py-2 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-xs transition-colors"
              >
                Try again
              </button>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-3xl mb-4">🌿</div>
            <p className="text-sm text-stone-400">
              {videos.length === 0 ? 'No videos found.' : 'No videos match your filters.'}
            </p>
            {(search || duration !== 'all' || favoritesOnly) && (
              <button
                onClick={() => { setSearch(''); setDuration('all'); setFavoritesOnly(false); }}
                className="mt-4 text-xs text-sage-500 hover:text-sage-600 underline underline-offset-2"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="px-6 pb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(video => (
              <VideoCard
                key={video.id}
                video={video}
                isFavorite={favorites.has(video.id)}
                onSelect={setSelectedVideo}
                onToggleFavorite={toggle}
              />
            ))}
          </div>
        )}
      </main>

      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          isFavorite={favorites.has(selectedVideo.id)}
          onToggleFavorite={toggle}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  );
}
