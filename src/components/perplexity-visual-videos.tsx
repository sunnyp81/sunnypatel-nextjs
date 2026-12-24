"use client";

import { useState } from "react";

type Video = { id: string; title: string; duration: string; short?: boolean; summary: string };

const main: Video = {
  id: "yvk3bv1Q6aM",
  title: "Perplexity Image & Video Search API: I Tested 20 Websites (40 Searches)",
  duration: "3:36",
  summary: "The full experiment, including the launch, the DeadHangs example and the practical measurement framework.",
};

const shorts: Video[] = [
  { id: "P0O2yzV_Dfw", title: "Perplexity’s new image and video Search API", duration: "0:40", short: true, summary: "What the launch means for visual AI discovery." },
  { id: "vFlsLkZqzQ8", title: "DeadHangs: image search vs video search", duration: "0:31", short: true, summary: "Two image placements and no direct domain video placement." },
  { id: "kDXK7QILu98", title: "40 visual searches: what should brands measure?", duration: "0:39", short: true, summary: "Three separate visibility signals and why business outcomes matter." },
];

function VideoPlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const url = video.short ? "https://www.youtube.com/shorts/" + video.id : "https://youtu.be/" + video.id;
  return (
    <div className="min-w-0 rounded-xl border border-hairline bg-wash p-3 sm:p-4">
      <div className={"relative overflow-hidden rounded-lg bg-slate-950 " + (video.short ? "aspect-[9/16]" : "aspect-video")}>
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={"https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1"}
            title={video.title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)}
            className="absolute inset-0 flex w-full flex-col items-center justify-center gap-3 px-4 text-center text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
            aria-label={"Load YouTube video: " + video.title}>
            {!video.short && <img className="absolute inset-0 h-full w-full object-cover opacity-25" src="/images/blog/hero-perplexity-visual-search.png" alt="" />}
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl text-slate-950" aria-hidden="true">▶</span>
            <span className="relative font-semibold">Play {video.duration} video</span>
            <span className="relative max-w-48 text-xs text-slate-200">Loads the YouTube player. YouTube’s privacy policy applies.</span>
          </button>
        )}
      </div>
      <p className="mt-3 font-semibold text-foreground">{video.title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{video.summary}</p>
      <a className="mt-2 inline-block text-sm font-medium text-brand underline" href={url} target="_blank" rel="noopener noreferrer">Watch on YouTube (opens in a new tab)</a>
    </div>
  );
}

export function PerplexityMainVideo() {
  return <section className="my-6 not-prose" aria-label="Full experiment video"><VideoPlayer video={main} /></section>;
}

export function PerplexityShorts() {
  return (
    <section className="my-8" aria-labelledby="perplexity-shorts">
      <h2 id="perplexity-shorts">Watch the three Shorts</h2>
      <div className="not-prose grid gap-4 sm:grid-cols-3">
        {shorts.map(video => <VideoPlayer key={video.id} video={video} />)}
      </div>
    </section>
  );
}
