import { useEffect } from 'react';
import { formatDuration } from '../services/youtube.js';

export default function VideoModal({ video, isFavorite, onToggleFavorite, onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const date = video.publishedAt
    ? new Date(video.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null;

  const views = video.viewCount
    ? video.viewCount >= 1_000_000
      ? `${(video.viewCount / 1_000_000).toFixed(1)}M views`
      : video.viewCount >= 1_000
      ? `${Math.round(video.viewCount / 1_000)}K views`
      : `${video.viewCount} views`
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Video embed */}
        <div className="aspect-video bg-black rounded-t-2xl overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Details */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-base font-semibold text-stone-800 leading-snug flex-1">
              {video.title}
            </h2>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => onToggleFavorite(video.id)}
                className={`p-2 rounded-xl transition-colors border ${
                  isFavorite
                    ? 'border-rose-200 bg-rose-50 text-rose-400 hover:bg-rose-100'
                    : 'border-cream-300 text-stone-300 hover:border-rose-200 hover:text-rose-300 hover:bg-rose-50'
                }`}
              >
                <svg className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl border border-cream-300 text-stone-400 hover:border-stone-300 hover:text-stone-600 transition-colors"
                title="Open on YouTube"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.04 0 12 0 12s0 3.96.5 5.81a3.02 3.02 0 0 0 2.12 2.14C4.46 20.5 12 20.5 12 20.5s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.96 24 12 24 12s0-3.96-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
                </svg>
              </a>
              <button
                onClick={onClose}
                className="p-2 rounded-xl border border-cream-300 text-stone-400 hover:border-stone-300 hover:text-stone-600 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-3 mt-3">
            {video.durationSecs > 0 && (
              <span className="flex items-center gap-1.5 text-xs text-stone-400 bg-cream-100 px-2.5 py-1 rounded-lg">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M12 6v6l4 2" />
                </svg>
                {formatDuration(video.durationSecs)}
              </span>
            )}
            {views && (
              <span className="text-xs text-stone-400 bg-cream-100 px-2.5 py-1 rounded-lg">{views}</span>
            )}
            {date && (
              <span className="text-xs text-stone-400 bg-cream-100 px-2.5 py-1 rounded-lg">{date}</span>
            )}
          </div>

          {/* Description */}
          {video.description && (
            <p className="mt-4 text-sm text-stone-500 leading-relaxed whitespace-pre-line line-clamp-4">
              {video.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
