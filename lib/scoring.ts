export function getHookFeedback(score: number) {
    if (score >= 90) {
      return "Excellent hook. Strong curiosity and emotional pull.";
    }
  
    if (score >= 75) {
      return "Solid hook, but could create more urgency.";
    }
  
    return "Hook needs a stronger opening and clearer payoff.";
  }
  
  export function getRetentionFeedback(score: number) {
    if (score >= 90) {
      return "High retention potential with strong pacing.";
    }
  
    if (score >= 75) {
      return "Good pacing, but some sections may lose attention.";
    }
  
    return "Content pacing may struggle to hold viewers.";
  }
  
  export function getContentFeedback(score: number) {
    if (score >= 90) {
      return "Excellent emotional engagement and creator identity.";
    }
  
    if (score >= 75) {
      return "Strong emotional engagement and personality.";
    }
  
    return "Content could feel more emotionally engaging.";
  }
  
  export function getScoreColor(score: number) {
    if (score >= 90) {
      return "text-green-400";
    }
  
    if (score >= 75) {
      return "text-yellow-400";
    }
  
    return "text-red-400";
  }
  
  export function scoreContentIdea(content: string) {
    let contentScore = 40;
    let hookScore = 40;
    let retentionScore = 40;
  
    const lowerContent = content.toLowerCase();
  
    // Hook signals
    if (lowerContent.includes("why")) hookScore += 15;
    if (lowerContent.includes("how")) hookScore += 15;
    if (lowerContent.includes("first 3 seconds")) hookScore += 15;
    if (lowerContent.includes("?")) hookScore += 10;
  
    // Useful / educational structure
    if (lowerContent.includes("tips")) contentScore += 15;
    if (lowerContent.includes("three") || lowerContent.includes("3")) retentionScore += 12;
    if (lowerContent.includes("helped me")) contentScore += 10;
    if (lowerContent.includes("better")) contentScore += 8;
  
    // Specific platform / performance language
    if (lowerContent.includes("tiktok")) contentScore += 15;
    if (lowerContent.includes("views")) contentScore += 10;
    if (lowerContent.includes("videos")) contentScore += 8;
    if (lowerContent.includes("post")) retentionScore += 8;
  
    // Problem / solution language
    if (lowerContent.includes("killing")) retentionScore += 10;
    if (lowerContent.includes("fix")) retentionScore += 15;
    if (lowerContent.includes("before")) hookScore += 8;
  
    // Weak / vague signals
    if (lowerContent.includes("my day")) {
      contentScore -= 20;
      hookScore -= 20;
      retentionScore -= 15;
    }
  
    if (content.length < 40) {
      contentScore -= 10;
      hookScore -= 10;
      retentionScore -= 10;
    }
  
    contentScore = Math.max(0, Math.min(contentScore, 100));
    hookScore = Math.max(0, Math.min(hookScore, 100));
    retentionScore = Math.max(0, Math.min(retentionScore, 100));
  
    return {
      contentScore,
      hookScore,
      retentionScore,
    };
  }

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