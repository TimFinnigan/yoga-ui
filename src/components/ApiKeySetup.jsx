import { useState } from 'react';

export default function ApiKeySetup({ onSave }) {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = key.trim();
    if (!trimmed) { setError('Please enter your API key.'); return; }
    localStorage.setItem('yt_api_key', trimmed);
    onSave(trimmed);
  }

  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full animate-slide-up">
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🧘</div>
          <h1 className="text-2xl font-semibold text-stone-800 tracking-tight">Yoga with Adriene</h1>
          <p className="text-stone-500 mt-2 text-sm leading-relaxed">
            A personal video browser for your practice.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-cream-300 p-8">
          <h2 className="text-base font-medium text-stone-700 mb-1">YouTube API Key</h2>
          <p className="text-sm text-stone-400 mb-6 leading-relaxed">
            This app fetches videos directly from YouTube. You'll need a free API key — it takes about 2 minutes to set up.
          </p>

          <ol className="text-xs text-stone-500 space-y-2 mb-6 leading-relaxed">
            <li><span className="font-medium text-stone-600">1.</span> Go to <span className="font-mono bg-cream-200 px-1 rounded">console.cloud.google.com</span></li>
            <li><span className="font-medium text-stone-600">2.</span> Create a project (or select one)</li>
            <li><span className="font-medium text-stone-600">3.</span> Enable <span className="font-medium">YouTube Data API v3</span></li>
            <li><span className="font-medium text-stone-600">4.</span> Go to Credentials → Create API Key</li>
            <li><span className="font-medium text-stone-600">5.</span> Paste it below</li>
          </ol>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              value={key}
              onChange={e => { setKey(e.target.value); setError(''); }}
              placeholder="AIza..."
              className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream-50 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-transparent transition"
              autoFocus
            />
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium transition-colors"
            >
              Start browsing
            </button>
          </form>

          <p className="text-xs text-stone-400 mt-4 text-center">
            Your key is stored locally and never leaves your device.
          </p>
        </div>
      </div>
    </div>
  );
}
