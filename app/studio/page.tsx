"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";

type Scene = { time: string; visual: string; voiceover: string; onscreenText: string };
type PackageData = {
  concept: string;
  audienceAngle: string;
  hook: string;
  script: string;
  scenePlan: Scene[];
  productionNotes: string[];
  thumbnail: { concept: string; text: string; prompt: string };
  titles: string[];
  description: string;
  hashtags: string[];
  caption: string;
  repurpose: Record<string, string>;
};

const platforms = ["YouTube Shorts", "TikTok", "Instagram Reels", "Facebook Reels"];
const fieldClass = "w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white placeholder:text-zinc-600 focus:border-zinc-400 focus:outline-none";

export default function CreatorStudioPage() {
  const [platform, setPlatform] = useState("YouTube Shorts");
  const [niche, setNiche] = useState("");
  const [audience, setAudience] = useState("");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Engaging, conversational, and authentic");
  const [duration, setDuration] = useState("30-45 seconds");
  const [result, setResult] = useState<PackageData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");

  async function generate() {
    if (!topic.trim()) {
      setError("Enter a topic or idea first.");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/studio/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform, niche, audience, topic, tone, duration }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Generation failed.");
      setResult(data.package);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function copyText(label: string, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    window.setTimeout(() => setCopied(""), 1800);
  }

  const fullPackage = result ? [
    `CONCEPT\n${result.concept}`,
    `AUDIENCE ANGLE\n${result.audienceAngle}`,
    `HOOK\n${result.hook}`,
    `SCRIPT\n${result.script}`,
    `SCENE PLAN\n${result.scenePlan.map((scene) => `${scene.time}: ${scene.visual}\nVO: ${scene.voiceover}\nTEXT: ${scene.onscreenText}`).join("\n\n")}`,
    `PRODUCTION NOTES\n${result.productionNotes.join("\n")}`,
    `THUMBNAIL\n${result.thumbnail.concept}\nText: ${result.thumbnail.text}\nPrompt: ${result.thumbnail.prompt}`,
    `TITLES\n${result.titles.join("\n")}`,
    `DESCRIPTION\n${result.description}`,
    `CAPTION\n${result.caption}`,
    `HASHTAGS\n${result.hashtags.join(" ")}`,
  ].join("\n\n") : "";

  return (
    <ProtectedRoute>
      <main className="mx-auto max-w-6xl space-y-8 text-white">
        <header>
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-zinc-500">Creator Brain / Production</p>
          <h1 className="text-4xl font-bold md:text-5xl">Autonomous Content Studio</h1>
          <p className="mt-3 max-w-3xl text-zinc-400">Turn one idea into a complete short-form production package: concept, hook, script, shot plan, thumbnail direction, titles, description, and platform adaptations.</p>
        </header>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 md:p-7">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Build a content package</h2>
            <span className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">AI generation</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-zinc-300">Primary platform
              <select className={fieldClass} value={platform} onChange={(e) => setPlatform(e.target.value)}>
                {platforms.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="space-y-2 text-sm text-zinc-300">Target duration
              <select className={fieldClass} value={duration} onChange={(e) => setDuration(e.target.value)}>
                {["15-20 seconds", "30-45 seconds", "45-60 seconds", "60-90 seconds"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="space-y-2 text-sm text-zinc-300">Niche (optional)
              <input className={fieldClass} maxLength={240} value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="e.g. practical tech, gaming, creator life" />
            </label>
            <label className="space-y-2 text-sm text-zinc-300">Target audience (optional)
              <input className={fieldClass} maxLength={240} value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="Who should care about this?" />
            </label>
            <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">Brand voice
              <input className={fieldClass} maxLength={160} value={tone} onChange={(e) => setTone(e.target.value)} />
            </label>
            <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">Topic or raw idea
              <textarea className={fieldClass + " min-h-32"} maxLength={1200} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Describe the video idea, question, story, or subject you want turned into content..." />
            </label>
          </div>
          {error && <p className="mt-4 rounded-xl border border-red-900 bg-red-950/40 p-3 text-sm text-red-300">{error}</p>}
          <button onClick={generate} disabled={loading || !topic.trim()} className="mt-5 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Building your production package..." : "Generate content package"}
          </button>
          <p className="mt-3 text-xs text-zinc-500">Generation uses your server-side OpenAI API connection. Review factual claims before publishing.</p>
        </section>

        {loading && <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-300">Creator Brain is developing the concept, script, scenes, and publishing copy.</div>}

        {result && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><p className="text-xs uppercase tracking-widest text-zinc-500">Your first deliverable</p><h2 className="text-2xl font-bold">Production-ready content package</h2></div>
              <button onClick={() => copyText("package", fullPackage)} className="rounded-xl border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800">{copied === "package" ? "Copied" : "Copy full package"}</button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 md:col-span-2"><h3 className="mb-2 text-lg font-semibold">Creative concept</h3><p className="text-zinc-300">{result.concept}</p><p className="mt-3 text-sm text-zinc-500">{result.audienceAngle}</p></article>
              <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 md:col-span-2"><h3 className="mb-2 text-lg font-semibold">Opening hook</h3><p className="text-xl font-semibold text-white">{result.hook}</p></article>
              <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 md:col-span-2"><h3 className="mb-3 text-lg font-semibold">Full script</h3><p className="whitespace-pre-wrap leading-7 text-zinc-300">{result.script}</p><button onClick={() => copyText("script", result.script)} className="mt-4 text-sm text-zinc-400 underline">{copied === "script" ? "Copied" : "Copy script"}</button></article>
            </div>
            <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"><h3 className="mb-4 text-lg font-semibold">Scene-by-scene production plan</h3><div className="space-y-4">{result.scenePlan?.map((scene, index) => <div key={index} className="grid gap-2 border-b border-zinc-800 pb-4 last:border-0 md:grid-cols-[90px_1fr]"><p className="font-mono text-sm text-zinc-500">{scene.time}</p><div><p className="font-medium">{scene.visual}</p><p className="mt-1 text-sm text-zinc-300">Voiceover: {scene.voiceover}</p><p className="mt-1 text-sm text-zinc-500">On-screen: {scene.onscreenText}</p></div></div>)}</div></article>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"><h3 className="mb-3 text-lg font-semibold">Thumbnail direction</h3><p className="text-zinc-300">{result.thumbnail?.concept}</p><p className="mt-2 font-semibold">{result.thumbnail?.text}</p><p className="mt-3 text-sm text-zinc-500">{result.thumbnail?.prompt}</p></article>
              <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"><h3 className="mb-3 text-lg font-semibold">Production notes</h3><ul className="list-disc space-y-2 pl-5 text-sm text-zinc-300">{result.productionNotes?.map((note, index) => <li key={index}>{note}</li>)}</ul></article>
            </div>
            <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"><h3 className="mb-3 text-lg font-semibold">Titles, description and publishing copy</h3><p className="mb-2 text-sm text-zinc-500">Title options</p><ol className="list-decimal space-y-1 pl-5 text-zinc-200">{result.titles?.map((title, index) => <li key={index}>{title}</li>)}</ol><p className="mb-2 mt-5 text-sm text-zinc-500">Description</p><p className="whitespace-pre-wrap text-zinc-300">{result.description}</p><p className="mb-2 mt-5 text-sm text-zinc-500">Caption</p><p className="text-zinc-300">{result.caption}</p><p className="mt-3 text-sm text-zinc-400">{result.hashtags?.join(" ")}</p></article>
            <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"><h3 className="mb-3 text-lg font-semibold">Repurpose for other platforms</h3><div className="space-y-3">{Object.entries(result.repurpose || {}).map(([name, notes]) => <div key={name}><p className="font-medium">{name}</p><p className="mt-1 text-sm text-zinc-400">{notes}</p></div>)}</div></article>
          </section>
        )}
      </main>
    </ProtectedRoute>
  );
}
