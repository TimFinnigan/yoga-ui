const BASE = 'https://www.googleapis.com/youtube/v3';
const HANDLE = 'yogawithadriene';

async function apiFetch(url) {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) {
    const msg = data.error?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

async function getChannelId(apiKey) {
  const data = await apiFetch(`${BASE}/channels?part=id&forHandle=${HANDLE}&key=${apiKey}`);
  const id = data.items?.[0]?.id;
  if (!id) throw new Error('Channel not found. Check your API key and try again.');
  return id;
}

async function getUploadsPlaylistId(apiKey, channelId) {
  const data = await apiFetch(`${BASE}/channels?part=contentDetails&id=${channelId}&key=${apiKey}`);
  const id = data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!id) throw new Error('Could not find uploads playlist.');
  return id;
}

export async function fetchAllVideos(apiKey, onProgress) {
  const channelId = await getChannelId(apiKey);
  const playlistId = await getUploadsPlaylistId(apiKey, channelId);

  const videos = [];
  let pageToken = null;

  do {
    const url = new URL(`${BASE}/playlistItems`);
    url.searchParams.set('part', 'snippet,contentDetails');
    url.searchParams.set('playlistId', playlistId);
    url.searchParams.set('maxResults', '50');
    url.searchParams.set('key', apiKey);
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const page = await apiFetch(url.toString());
    const items = page.items ?? [];

    const ids = items.map(i => i.contentDetails.videoId).join(',');
    const details = await apiFetch(`${BASE}/videos?part=contentDetails,statistics&id=${ids}&key=${apiKey}`);
    const detailMap = Object.fromEntries(details.items.map(v => [v.id, v]));

    for (const item of items) {
      const id = item.contentDetails.videoId;
      const detail = detailMap[id];
      const secs = parseDurationSecs(detail?.contentDetails?.duration);
      videos.push({
        id,
        title: item.snippet.title,
        description: (item.snippet.description || '').slice(0, 300),
        publishedAt: item.snippet.publishedAt,
        duration: detail?.contentDetails?.duration ?? null,
        durationSecs: secs,
        viewCount: parseInt(detail?.statistics?.viewCount ?? 0),
      });
    }

    if (onProgress) onProgress(videos.length);
    pageToken = page.nextPageToken ?? null;
  } while (pageToken);

  videos.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  return videos;
}

export function parseDurationSecs(iso) {
  if (!iso) return 0;
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return (parseInt(m[1] ?? 0) * 3600) + (parseInt(m[2] ?? 0) * 60) + parseInt(m[3] ?? 0);
}

export function formatDuration(secs) {
  if (!secs) return '';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function thumbnailUrl(videoId) {
  return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
}
