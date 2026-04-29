import { writeFileSync, mkdirSync } from 'fs';
import { fetchAllVideos } from '../src/services/youtube.js';

const apiKey = process.env.VITE_YT_API_KEY;
if (!apiKey) {
  console.error('Missing VITE_YT_API_KEY — run: node --env-file=.env.local scripts/fetch-videos.js');
  process.exit(1);
}

console.log('Fetching videos from YouTube...');
const videos = await fetchAllVideos(apiKey, n => process.stdout.write(`\r  ${n} fetched...`));
console.log(`\n  Done — ${videos.length} videos total.`);

mkdirSync('public', { recursive: true });
writeFileSync('public/videos.json', JSON.stringify(videos));
console.log('  Written to public/videos.json');
