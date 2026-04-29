export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-in">
      <div className="text-4xl mb-4 animate-pulse">🧘</div>
      <p className="text-sm text-stone-400">Loading…</p>
    </div>
  );
}
