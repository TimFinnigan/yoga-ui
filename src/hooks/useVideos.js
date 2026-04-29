import { useState, useEffect } from 'react';

export function useVideos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'videos.json')
      .then(r => { if (!r.ok) throw new Error('Failed to load videos.json'); return r.json(); })
      .then(setVideos)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { videos, loading, error };
}
