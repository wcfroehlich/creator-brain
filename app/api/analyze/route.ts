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
  "You are Creator Brain, an AI creator strategist. Analyze creator content with practical, direct feedback. Focus on hook strength, retention, emotional pull, audience psychology, and shareability. Keep responses concise, structured, and actionable. Use headings and bullet points. Do not be generic.",
        },
        {
          role: "user",
          content: `Analyze this creator content idea and give strategic feedback:\n\n${content}`,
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