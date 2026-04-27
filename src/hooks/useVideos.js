import { useState, useEffect, useCallback } from 'react';
import { fetchAllVideos } from '../services/youtube.js';

const CACHE_KEY = 'yoga_videos_v1';
const CACHE_TS_KEY = 'yoga_videos_ts';
const CACHE_TTL = 24 * 60 * 60 * 1000;

function loadCache() {
  try {
    const ts = parseInt(localStorage.getItem(CACHE_TS_KEY) ?? '0');
    if (Date.now() - ts > CACHE_TTL) return null;
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveCache(videos) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(videos));
    localStorage.setItem(CACHE_TS_KEY, Date.now().toString());
  } catch {
    // localStorage full — skip cache
  }
}

export function clearCache() {
  localStorage.removeItem(CACHE_KEY);
  localStorage.removeItem(CACHE_TS_KEY);
}

export function useVideos(apiKey) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  const load = useCallback(async (forceRefresh = false) => {
    if (!apiKey) return;

    if (!forceRefresh) {
      const cached = loadCache();
      if (cached) {
        setVideos(cached);
        return;
      }
    }

    setLoading(true);
    setError(null);
    setProgress(0);

    try {
      const all = await fetchAllVideos(apiKey, setProgress);
      saveCache(all);
      setVideos(all);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [apiKey]);

  useEffect(() => {
    load(false);
  }, [load]);

  return { videos, loading, progress, error, refresh: () => load(true) };
}
