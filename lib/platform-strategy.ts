export function getPlatformStrategy(
    connectedPlatforms: any[],
    contentItems: any[]
  ) {
    const connectedCount = connectedPlatforms.length;
  
    const contentWithoutPlatform = contentItems.filter(
      (item) => !item.platform
    ).length;
  
    if (connectedCount === 0) {
      return {
        strategy: "Connect a Platform",
        recommendation:
          "No creator platforms are connected yet. Connect at least one platform so Creator Brain can give more useful strategy guidance.",
      };
    }
  
    if (connectedCount >= 4) {
      return {
        strategy: "Focus Your Platform Strategy",
        recommendation:
          "You have several platforms connected. Consider choosing one primary platform and one secondary platform to avoid spreading your effort too thin.",
      };
    }
  
    if (contentWithoutPlatform >= 5) {
      return {
        strategy: "Assign Platforms",
        recommendation:
          "Several content items do not have a platform assigned. Add platforms to your content so Creator Brain can improve platform-specific guidance.",
      };
    }
  
    return {
      strategy: "Platform Focus Stable",
      recommendation:
        "Your current platform setup appears manageable. Continue tying content decisions to specific platforms.",
    };
  }