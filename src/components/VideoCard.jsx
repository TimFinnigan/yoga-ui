import { thumbnailUrl, formatDuration } from '../services/youtube.js';

export default function VideoCard({ video, isFavorite, onSelect, onToggleFavorite }) {
  function handleFavorite(e) {
    e.stopPropagation();
    onToggleFavorite(video.id);
  }

  const views = video.viewCount
    ? video.viewCount >= 1_000_000
      ? `${(video.viewCount / 1_000_000).toFixed(1)}M views`
      : video.viewCount >= 1_000
      ? `${Math.round(video.viewCount / 1_000)}K views`
      : `${video.viewCount} views`
    : null;

  const date = video.publishedAt
    ? new Date(video.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
    : null;

  return (
    <div
      onClick={() => onSelect(video)}
      className="group bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-sm hover:shadow-md hover:border-sage-200 transition-all cursor-pointer animate-fade-in"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-cream-200 overflow-hidden">
        <img
          src={thumbnailUrl(video.id)}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          loading="lazy"
        />
        {video.durationSecs > 0 && (
          <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded font-mono">
            {formatDuration(video.durationSecs)}
          </span>
        )}
        {/* Hover play overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            <svg className="w-5 h-5 text-sage-600 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium text-stone-700 leading-snug line-clamp-2 flex-1">
            {video.title}
          </h3>
          <button
            onClick={handleFavorite}
            className={`flex-shrink-0 mt-0.5 p-1 rounded-lg transition-colors ${
              isFavorite
                ? 'text-rose-400 hover:text-rose-500'
                : 'text-stone-200 hover:text-rose-300'
            }`}
          >
            <svg className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {(views || date) && (
          <div className="flex items-center gap-2 mt-2">
            {views && <span className="text-xs text-stone-400">{views}</span>}
            {views && date && <span className="text-stone-200">·</span>}
            {date && <span className="text-xs text-stone-400">{date}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
