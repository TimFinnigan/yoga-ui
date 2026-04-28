// Remove "Yoga With Adriene" anywhere in the title (handles mid-title and suffix variants)
const CHANNEL_RE = /yoga\s+with\s+adriene/gi;

// After stripping the channel name, at least one of these must appear for the
// video to be considered a yoga session. "yoga" is still useful here for titles
// like "30 Day Yoga Challenge" where it appears independently of the channel name.
const YOGA_TERMS = [
  'yoga', 'flow', 'stretch', 'breath', 'vinyasa', 'yin', 'restor',
  'pilates', 'mindful', 'namaste', 'chakra', 'savasana',
  'warrior', 'pigeon', 'downdog', 'down dog', 'sun sal',
  'inversion', 'twist', 'fold', 'sequence', 'hip open', 'heart open',
  'for sleep', 'for anxiet', 'for stress', 'for beginner',
  'for recover', 'for energy', 'for back', 'for hip', 'for shoulder',
  'for neck', 'for spine', 'for core', 'for abs', 'for legs', 'for arms',
  'full body', 'total body', 'morning routine', 'bedtime',
  'strengthen', 'mobility', 'flexibility', 'deep relax',
  'grounding', 'energiz', 'detox', 'wake up', 'calming', 'balance',
];

// Her challenge series use "Day X" as the only consistent signal
const CHALLENGE_RE = /\bday\s+\d+\b/i;

// Even with positive signals, always exclude these
const BLOCKLIST = [
  'meditat',
  ' pose',   // single-pose demos — space prefix avoids matching "poses"
];

export function looksLikeYoga(title) {
  const stripped = title.replace(CHANNEL_RE, '').toLowerCase();

  if (BLOCKLIST.some(term => stripped.includes(term))) return false;

  return YOGA_TERMS.some(term => stripped.includes(term)) || CHALLENGE_RE.test(stripped);
}
