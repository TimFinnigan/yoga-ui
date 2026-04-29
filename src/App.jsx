import { useState, useMemo } from 'react';
import { useVideos } from './hooks/useVideos.js';
import { useFavorites } from './hooks/useFavorites.js';
import { looksLikeYoga } from './utils/isYoga.js';
import Header from './components/Header.jsx';
import FilterBar from './components/FilterBar.jsx';
import VideoCard from './components/VideoCard.jsx';
import VideoModal from './components/VideoModal.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

export default function App() {
  const [search, setSearch] = useState('');
  const [duration, setDuration] = useState('all');
  const [sort, setSort] = useState('popular');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const { videos, loading, error } = useVideos();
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
      return new Date(b.publishedAt) - new Date(a.publishedAt);
    });
  }, [videos, search, duration, sort, favoritesOnly, favorites]);

  return (
    <div className="min-h-screen bg-cream-100">
      <Header />

      <main className="max-w-7xl mx-auto">
        <FilterBar
          search={search} onSearchChange={setSearch}
          duration={duration} onDurationChange={setDuration}
          sort={sort} onSortChange={setSort}
          favoritesOnly={favoritesOnly} onFavoritesToggle={() => setFavoritesOnly(v => !v)}
          count={filtered.length} total={videos.length}
        />

        {loading ? (
          <LoadingScreen />
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
            <div className="text-3xl mb-4">⚠️</div>
            <p className="text-sm font-medium text-stone-600 mb-1">Could not load videos</p>
            <p className="text-xs text-stone-400 max-w-sm mb-2">{error}</p>
            <p className="text-xs text-stone-400">Run <span className="font-mono bg-cream-200 px-1 rounded">npm run fetch-videos</span> to generate the data file.</p>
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
