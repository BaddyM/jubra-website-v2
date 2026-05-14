import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PlayCircle, ArrowRight, Clock } from "lucide-react";
import { useGetHowItWorksVideosQuery, type HowItWorksVideo } from "@/api/apiSlice";
import { Reveal } from "@/components/Reveal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Jubra Educational Consults" },
      { name: "description", content: "Step-by-step video guides showing how to create an order and get the most out of the Jubra website." },
      { property: "og:title", content: "How It Works — Jubra video guides" },
      { property: "og:description", content: "Quick YouTube tutorials for ordering and using the Jubra website." },
    ],
  }),
  component: HowItWorksPage,
});

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return u.pathname.split("/").filter(Boolean)[0] || null;
    }
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/watch")) return u.searchParams.get("v");
      if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2] || null;
      if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] || null;
    }
  } catch {
    /* not a URL — fall through */
  }
  const m = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?&/]+)/);
  return m ? m[1] : null;
}

function thumbFor(v: HowItWorksVideo): string | null {
  if (v.thumbnail) return v.thumbnail;
  const id = extractYouTubeId(v.url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

function embedFor(v: HowItWorksVideo): string | null {
  const id = extractYouTubeId(v.url);
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
}

function formatDuration(sec: number | null): string | null {
  if (!sec || sec <= 0) return null;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function HowItWorksPage() {
  const { data: videos, isLoading, isError, refetch } = useGetHowItWorksVideosQuery();
  const [openVideo, setOpenVideo] = useState<HowItWorksVideo | null>(null);

  const grouped = useMemo(() => {
    const map = new Map<string, HowItWorksVideo[]>();
    for (const v of videos || []) {
      const key = v.category?.trim() || "Getting started";
      const arr = map.get(key) || [];
      arr.push(v);
      map.set(key, arr);
    }
    return Array.from(map.entries());
  }, [videos]);

  return (
    <section className="container mx-auto px-6 py-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Guides & walkthroughs</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">How it works</h1>
        <p className="mt-3 text-muted-foreground">Short videos that show you exactly how to create an order, browse our catalogue and get the most out of the Jubra website.</p>
      </div>

      {isLoading ? (
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl aspect-video animate-pulse" />
          ))}
        </div>
      ) : isError ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">We couldn't load the videos.</p>
          <button onClick={() => refetch()} className="mt-3 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold">
            Try again
          </button>
        </div>
      ) : (videos?.length ?? 0) === 0 ? (
        <div className="mt-16 glass rounded-3xl p-12 text-center max-w-md mx-auto">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <PlayCircle className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-secondary">Tutorials coming soon</h2>
          <p className="mt-2 text-sm text-muted-foreground">In the meantime, browse the shop or reach out and we'll guide you through ordering.</p>
          <Link to="/shop" className="mt-6 inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-5 py-2.5 rounded-xl hover:opacity-90">
            Shop now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-12 space-y-12">
          {grouped.map(([category, items]) => (
            <div key={category}>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-secondary">{category}</h2>
              <div className="mt-5 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((v, i) => {
                  const thumb = thumbFor(v);
                  const duration = formatDuration(v.durationSec);
                  return (
                    <Reveal key={v.id} delay={i * 80}>
                      <article className="glass rounded-2xl overflow-hidden hover-lift group h-full flex flex-col">
                        <button
                          type="button"
                          onClick={() => setOpenVideo(v)}
                          className="relative block aspect-video overflow-hidden text-left"
                          aria-label={`Play ${v.title}`}
                        >
                          {thumb ? (
                            <img src={thumb} alt={v.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          ) : (
                            <div className="h-full w-full bg-muted" />
                          )}
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                            <PlayCircle className="h-14 w-14 text-white drop-shadow-lg" />
                          </div>
                          {duration && (
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 text-xs font-semibold bg-black/70 text-white px-2 py-0.5 rounded">
                              <Clock className="h-3 w-3" /> {duration}
                            </span>
                          )}
                        </button>
                        <div className="p-5 flex flex-col flex-1">
                          <button
                            type="button"
                            onClick={() => setOpenVideo(v)}
                            className="text-left"
                          >
                            <h3 className="font-display text-lg font-bold text-secondary leading-snug hover:text-primary transition-colors">{v.title}</h3>
                          </button>
                          {v.description && <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{v.description}</p>}
                          <button
                            type="button"
                            onClick={() => setOpenVideo(v)}
                            className="mt-4 inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all self-start"
                          >
                            Watch now <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={!!openVideo} onOpenChange={(o) => { if (!o) setOpenVideo(null); }}>
        <DialogContent className="max-w-3xl p-0 gap-0 flex flex-col overflow-hidden">
          {openVideo && (
            <>
              <div className="relative shrink-0 w-full aspect-video bg-black">
                {embedFor(openVideo) ? (
                  <iframe
                    src={embedFor(openVideo) || ""}
                    title={openVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <a
                    href={openVideo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute inset-0 flex items-center justify-center text-white"
                  >
                    Open video <ArrowRight className="h-4 w-4 ml-1" />
                  </a>
                )}
              </div>
              <div className="p-6 md:p-8">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl md:text-3xl font-extrabold text-secondary leading-tight pr-8">
                    {openVideo.title}
                  </DialogTitle>
                </DialogHeader>
                {openVideo.description && (
                  <p className="mt-4 text-foreground/85 leading-relaxed whitespace-pre-line">{openVideo.description}</p>
                )}
                <div className="mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={openVideo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
                  >
                    Watch on YouTube <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    to="/shop"
                    onClick={() => setOpenVideo(null)}
                    className="inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-5 py-2.5 rounded-xl hover:opacity-90"
                  >
                    Start shopping <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
