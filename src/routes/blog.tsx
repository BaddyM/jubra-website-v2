import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Clock, ArrowRight, ExternalLink, User } from "lucide-react";
import { useState } from "react";
import b1 from "@/assets/blog-1.jpg";
import { useGetBlogQuery, type BlogPost } from "@/api/apiSlice";
import { postCover } from "@/lib/image-url";
import { Reveal } from "@/components/Reveal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Jubra Educational Consults" },
      { name: "description", content: "Tips, ideas and guides for parents helping children learn — from Baby Class through PLE." },
      { property: "og:title", content: "Jubra Blog — Parent & Teacher Tips" },
      { property: "og:description", content: "Practical learning tips for Ugandan families." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { data: posts, isLoading, isError, refetch } = useGetBlogQuery();
  const [openPost, setOpenPost] = useState<BlogPost | null>(null);

  return (
    <section className="container mx-auto px-6 py-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">From our desk</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">Learning, simplified</h1>
        <p className="mt-3 text-muted-foreground">Practical, classroom-tested ideas for parents and teachers.</p>
      </div>

      {isLoading ? (
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl aspect-[4/5] animate-pulse" />
          ))}
        </div>
      ) : isError ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">We couldn't load the blog.</p>
          <button onClick={() => refetch()} className="mt-3 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold">
            Try again
          </button>
        </div>
      ) : (
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(posts || []).map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <article className="glass rounded-2xl overflow-hidden hover-lift group h-full flex flex-col">
                <button
                  type="button"
                  onClick={() => setOpenPost(p)}
                  className="block aspect-[5/3] overflow-hidden text-left"
                  aria-label={`Read ${p.title}`}
                >
                  <img src={postCover(p.cover, b1)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </button>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(p.date).toLocaleDateString("en-UG", { month: "short", day: "numeric", year: "numeric" })}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {p.readMinutes} min</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenPost(p)}
                    className="mt-2 text-left"
                  >
                    <h2 className="font-display text-lg font-bold text-secondary leading-snug hover:text-primary transition-colors">{p.title}</h2>
                  </button>
                  {p.excerpt && <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>}
                  <button
                    type="button"
                    onClick={() => setOpenPost(p)}
                    className="mt-4 inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all self-start"
                  >
                    Read more <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      <Dialog open={!!openPost} onOpenChange={(o) => { if (!o) setOpenPost(null); }}>
        <DialogContent className="max-w-3xl max-h-[90vh] p-0 gap-0 flex flex-col overflow-hidden">
          {openPost && (
            <>
              <div className="relative shrink-0 w-full aspect-[16/8] bg-muted">
                <img
                  src={postCover(openPost.cover, b1)}
                  alt={openPost.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl md:text-3xl font-extrabold text-secondary leading-tight pr-8">
                    {openPost.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {openPost.author}</span>
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {new Date(openPost.date).toLocaleDateString("en-UG", { month: "long", day: "numeric", year: "numeric" })}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {openPost.readMinutes} min read</span>
                </div>
                <div className="mt-6 space-y-4 text-foreground/85 leading-relaxed">
                  {openPost.body.split(/\n+/).filter(Boolean).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`/blog/${openPost.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
                  >
                    Open in new tab <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    to="/shop"
                    onClick={() => setOpenPost(null)}
                    className="inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-5 py-2.5 rounded-xl hover:opacity-90"
                  >
                    Shop materials <ArrowRight className="h-4 w-4" />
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
