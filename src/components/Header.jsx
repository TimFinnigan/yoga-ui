export default function Header({ onRefresh }) {
  return (
    <header className="sticky top-0 z-20 bg-cream-100/90 backdrop-blur-sm border-b border-cream-300">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🧘</span>
          <span className="font-medium text-stone-700 tracking-tight">Yoga with Adriene</span>
        </div>
        <button
          onClick={onRefresh}
          title="Refresh video library"
          className="text-xs text-stone-400 hover:text-sage-600 transition-colors px-2 py-1 rounded-lg hover:bg-sage-50"
        >
          Refresh
        </button>
      </div>
    </header>
  );
}
