/**
 * Compute Levenshtein distance between two strings
 */
export function levenshtein(a: string, b: string): number {
  const an = a.length;
  const bn = b.length;
  if (an === 0) return bn;
  if (bn === 0) return an;

  const matrix: number[][] = [];

  for (let i = 0; i <= bn; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= an; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= bn; i++) {
    for (let j = 1; j <= an; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[bn][an];
}

/**
 * Score matches based on:
 * 1. Exact match (score 100)
 * 2. Prefix match (score 80)
 * 3. Word contains match (score 60)
 * 4. Subsequence / Fuzzy match (score 40)
 */
export function matchScore(candidate: string, query: string): number {
  const c = candidate.toLowerCase();
  const q = query.toLowerCase();

  if (c === q) return 100;
  if (c.startsWith(q)) return 80;
  if (c.includes(q)) return 60;

  // Subsequence check
  let qIdx = 0;
  for (let i = 0; i < c.length && qIdx < q.length; i++) {
    if (c[i] === q[qIdx]) {
      qIdx++;
    }
  }
  if (qIdx === q.length) return 40;

  // Levenshtein typo check
  const dist = levenshtein(c, q);
  if (dist <= 2 && q.length >= 3) {
    return 30 - dist * 5;
  }

  return 0;
}
