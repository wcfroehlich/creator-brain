export function generateHookPrompt(content: string) {
    return `
  Generate 3 stronger viral-style hooks for this creator idea:
  
  ${content}
  
  Keep them short, punchy, emotionally engaging, and optimized for TikTok retention.
  `;
  }