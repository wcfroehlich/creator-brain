import OpenAI from "openai";
import { generateHookPrompt } from "@/lib/prompts";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const content = body.content;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
  "You are Creator Brain, an elite AI creator strategist. Return clean Markdown only. Always use this exact structure: ## Hook Analysis, ## Retention Strategy, ## Emotional Engagement, ## Content Optimization Suggestions, ## Final Recommendation. Under each heading, use 2-3 concise bullet points. Do not include the original content idea unless asked. Do not use horizontal rules. Do not ramble.",
        },
        {
          role: "user",
          content: `
Analyze this creator content idea:

${content}

Return ONLY Markdown in this exact format:

## Hook Analysis
- Point one
- Point two
- Point three

## Retention Strategy
- Point one
- Point two
- Point three

## Emotional Engagement
- Point one
- Point two
- Point three

## Content Optimization Suggestions
- Point one
- Point two
- Point three

## Final Recommendation
- One clear next action.
`,
        },
      ],
      temperature: 0.8,
      max_tokens: 250,
    });

    return Response.json({
      analysis: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}