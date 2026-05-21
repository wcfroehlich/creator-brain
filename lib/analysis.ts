export function generateContentAnalysis(content: string, scores: {
    contentScore: number;
    hookScore: number;
    retentionScore: number;
  }) {
    if (scores.hookScore < 60) {
      return `Creator Brain reviewed your idea: "${content}". The biggest issue is the hook. Try opening with a stronger question, problem, or curiosity gap.`;
    }
  
    if (scores.retentionScore < 60) {
      return `Creator Brain reviewed your idea: "${content}". The idea has potential, but it may need better pacing or a clearer reason for viewers to keep watching.`;
    }
  
    if (scores.contentScore < 60) {
      return `Creator Brain reviewed your idea: "${content}". The concept needs more emotional pull, specificity, or audience value.`;
    }
  
    if (scores.contentScore >= 80 && scores.hookScore >= 80) {
      return `Creator Brain reviewed your idea: "${content}". This is a strong concept with a clear hook and good audience appeal. Build it with a fast opening, clear payoff, and a reason to comment or share.`;
    }
  
    return `Creator Brain reviewed your idea: "${content}". This has solid potential. Strengthen the opening, make the payoff clearer, and connect it more directly to your audience.`;
  }

  export function generateAnalyticsAnalysis(analytics: string) {
    return `Creator Brain reviewed your analytics: "${analytics}". Look for repeatable patterns in watch time, saves, comments, shares, and content topics that keep showing stronger performance.`;
  }

 