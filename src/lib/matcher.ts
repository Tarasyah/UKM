import { organizations, type Organization } from './organizations';

export type Recommendation = Organization & {
  score: number;
  matchingTags: string[];
};

export function getRecommendations(userTags: string[]): Recommendation[] {
  const scores = organizations.map(org => {
    const matchingTags = org.tags.filter(tag => userTags.includes(tag));
    // Use a Set to count unique tags from the user that match
    const uniqueUserTagsThatMatch = [...new Set(matchingTags)];
    const score = uniqueUserTagsThatMatch.length;
    
    return {
      ...org,
      score,
      matchingTags: uniqueUserTagsThatMatch,
    };
  });

  // Sort by score descending, then alphabetically for tie-breaking
  scores.sort((a, b) => {
    if (b.score === a.score) {
      return a.name.localeCompare(b.name);
    }
    return b.score - a.score;
  });

  return scores.filter(rec => rec.score > 0).slice(0, 3);
}
