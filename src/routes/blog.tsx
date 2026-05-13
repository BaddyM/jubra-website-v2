import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { posts } from "@/data/blog";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Jubra Education Consults" },
      { name: "description", content: "Tips, ideas and guides for parents helping children learn — from Baby Class through PLE." },
      { property: "og:title", content: "Jubra Blog — Parent & Teacher Tips" },
      { property: "og:description", content: "Practical learning tips for Ugandan families." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">From our desk</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">Learning, simplified</h1>
        <p className="mt-3 text-muted-foreground">Practical, classroom-tested ideas for parents and teachers.</p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <article className="glass rounded-2xl overflow-hidden hover-lift group h-full flex flex-col">
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="block aspect-[5/3] overflow-hidden">
                <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(p.date).toLocaleDateString("en-UG", { month: "short", day: "numeric", year: "numeric" })}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {p.readMinutes} min</span>
                </div>
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="mt-2">
                  <h2 className="font-display text-lg font-bold text-secondary leading-snug hover:text-primary transition-colors">{p.title}</h2>
                </Link>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="mt-4 inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all">
                  Read more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
