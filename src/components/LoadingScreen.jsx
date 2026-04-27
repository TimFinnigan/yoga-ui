export default function LoadingScreen({ progress }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-6 text-center animate-fade-in">
      <div className="text-4xl mb-6 animate-pulse">🧘</div>
      <h2 className="text-base font-medium text-stone-600 mb-2">Loading your library…</h2>
      <p className="text-sm text-stone-400 mb-8">
        {progress > 0 ? `Fetched ${progress} videos so far` : 'Connecting to YouTube…'}
      </p>
      <div className="w-48 h-1.5 bg-cream-300 rounded-full overflow-hidden">
        <div
          className="h-full bg-sage-400 rounded-full transition-all duration-300"
          style={{ width: progress > 0 ? `${Math.min((progress / 800) * 100, 95)}%` : '10%' }}
        />
      </div>
      <p className="text-xs text-stone-300 mt-4">This only happens once — videos are cached after.</p>
    </div>
  );
}
