import OpenAI from "openai";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const allowedPlatforms = ["YouTube Shorts", "TikTok", "Instagram Reels", "Facebook Reels"];

export async function POST(req: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return Response.json({ error: "AI generation is not configured yet. Add OPENAI_API_KEY to the server environment." }, { status: 503 });
    }

    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
            } catch {
              // The route only needs to read the authenticated session.
            }
          },
        },
      }
    );

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return Response.json({ error: "Please sign in before generating a content package." }, { status: 401 });
    }

    const body = await req.json();
    const platform = typeof body.platform === "string" ? body.platform : "";
    const niche = typeof body.niche === "string" ? body.niche.trim() : "";
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    const audience = typeof body.audience === "string" ? body.audience.trim() : "";
    const tone = typeof body.tone === "string" ? body.tone.trim() : "Engaging and natural";
    const duration = typeof body.duration === "string" ? body.duration : "30-45 seconds";

    if (!allowedPlatforms.includes(platform) || !topic || topic.length > 1200 || niche.length > 240 || audience.length > 240 || tone.length > 160) {
      return Response.json({ error: "Add a topic, choose a supported platform, and keep each field within the stated limits." }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.8,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are the Creative Director and short-form content producer inside Creator Brain. Build a production-ready, original content package. Return valid JSON only, with these keys:
{
  "concept": "one-sentence creative concept",
  "audienceAngle": "why the target audience will care",
  "hook": "spoken/on-screen opening hook",
  "script": "complete spoken script with natural pacing",
  "scenePlan": [{"time":"0-3s","visual":"what viewers see","voiceover":"spoken words","onscreenText":"text overlay"}],
  "productionNotes": ["practical filming/editing notes"],
  "thumbnail": {"concept":"visual concept","text":"short thumbnail text","prompt":"detailed image-generation prompt without text"},
  "titles": ["three platform-appropriate titles"],
  "description": "ready-to-use description",
  "hashtags": ["relevant hashtags"],
  "caption": "ready-to-post caption",
  "repurpose": {"TikTok":"adaptation notes","Instagram Reels":"adaptation notes","YouTube Shorts":"adaptation notes"}
}
Make the script match the requested duration. Start with a strong but honest hook; do not fabricate facts, statistics, quotes, or firsthand experience. If research is needed to support claims, flag the claims in productionNotes instead of inventing evidence. Keep scenePlan practical for a solo creator with a smartphone and basic equipment. Avoid generic filler and engagement bait. Make every field useful.`
        },
        {
          role: "user",
          content: `Create a production-ready short-form content package.
Platform: ${platform}
Niche: ${niche || "Infer from the topic"}
Audience: ${audience || "People interested in this topic"}
Topic / idea: ${topic}
Brand voice: ${tone}
Target duration: ${duration}
Prioritize a compelling first 2 seconds, clear story progression, and an actionable ending.`
        }
      ]
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("The AI returned an empty response.");

    const packageData = JSON.parse(raw);
    return Response.json({ package: packageData });
  } catch (error) {
    console.error("Creator Studio generation error:", error);
    return Response.json(
      { error: "Creator Brain could not generate the package. Please try again." },
      { status: 500 }
    );
  }
}
