const WORDS_PER_MINUTE = 200;

/**
 * Estimates reading time from rendered MDX body text. Pass
 * `entry.body` (raw MDX source) — good enough for a reading-time
 * estimate without needing to render the full component tree.
 */
export function estimateReadingTime(body: string): string {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}
