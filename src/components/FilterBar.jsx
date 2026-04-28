const DURATIONS = [
  { value: 'all',  label: 'All' },
  { value: '5',    label: '~5 min' },
  { value: '10',   label: '~10 min' },
  { value: '20',   label: '~20 min' },
  { value: '30',   label: '~30 min' },
  { value: '45',   label: '~45 min' },
  { value: '60',   label: '60m+' },
];

const SORTS = [
  { value: 'newest',   label: 'Newest' },
  { value: 'popular',  label: 'Most viewed' },
  { value: 'shortest', label: 'Shortest' },
  { value: 'longest',  label: 'Longest' },
];

export default function FilterBar({
  search, onSearchChange,
  duration, onDurationChange,
  sort, onSortChange,
  favoritesOnly, onFavoritesToggle,
  count, total,
}) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-5 space-y-4">
      {/* Search */}
      <div className="relative">
        <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search videos…"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-cream-300 bg-white text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-transparent transition shadow-sm"
        />
        {search && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-300 hover:text-stone-500 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Duration pills */}
        <div className="flex gap-1.5">
          {DURATIONS.map(d => (
            <button
              key={d.value}
              onClick={() => onDurationChange(d.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                duration === d.value
                  ? 'bg-sage-500 text-white'
                  : 'bg-white border border-cream-300 text-stone-500 hover:border-sage-300 hover:text-sage-600'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={e => onSortChange(e.target.value)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-cream-300 text-stone-500 hover:border-sage-300 focus:outline-none focus:ring-2 focus:ring-sage-300 transition-colors cursor-pointer"
        >
          {SORTS.map(s => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Favorites toggle */}
        <button
          onClick={onFavoritesToggle}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
            favoritesOnly
              ? 'bg-rose-50 border-rose-200 text-rose-500'
              : 'bg-white border-cream-300 text-stone-500 hover:border-rose-200 hover:text-rose-400'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill={favoritesOnly ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Favorites
        </button>

        {/* Count */}
        {total > 0 && (
          <span className="text-xs text-stone-400 ml-1">
            {count === total ? `${total} videos` : `${count} of ${total}`}
          </span>
        )}
      </div>
    </div>
  );
}
