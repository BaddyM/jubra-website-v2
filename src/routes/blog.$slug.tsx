import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import b1 from "@/assets/blog-1.jpg";
import { useGetBlogPostQuery } from "@/api/apiSlice";
import { postCover } from "@/lib/image-url";

export const Route = createFileRoute("/blog/$slug")({
  head: () => ({
    meta: [{ title: "Article — Jubra Blog" }],
  }),
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const { data: post, isLoading, isError } = useGetBlogPostQuery(slug);

  if (isLoading) {
    return (
      <article className="container mx-auto px-6 py-10 max-w-3xl">
        <div className="space-y-4">
          <div className="h-10 bg-muted/50 rounded animate-pulse" />
          <div className="h-4 w-1/3 bg-muted/50 rounded animate-pulse" />
          <div className="h-64 bg-muted/50 rounded animate-pulse" />
        </div>
      </article>
    );
  }

  if (isError || !post) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Article not found</h1>
        <Link to="/blog" className="mt-4 inline-block text-primary font-semibold">Back to blog</Link>
      </div>
    );
  }

  const paragraphs = post.body.split(/\n+/).filter(Boolean);

  return (
    <article className="container mx-auto px-6 py-10 max-w-3xl">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> All articles
      </Link>
      <header className="mt-6 animate-fade-in">
        <h1 className="font-display text-3xl md:text-5xl font-extrabold text-secondary leading-tight">{post.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {post.author}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {new Date(post.date).toLocaleDateString("en-UG", { month: "long", day: "numeric", year: "numeric" })}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {post.readMinutes} min read</span>
        </div>
      </header>
      <div className="mt-8 rounded-3xl overflow-hidden glass animate-scale-in">
        <img src={postCover(post.cover, b1)} alt={post.title} className="w-full h-auto aspect-[16/9] object-cover" />
      </div>
      <div className="mt-10 space-y-5 text-foreground/85 leading-relaxed text-lg">
        {paragraphs.map((para, i) => <p key={i}>{para}</p>)}
      </div>
      <div className="mt-12 glass rounded-2xl p-6 text-center">
        <h3 className="font-display text-xl font-bold text-secondary">Ready to put this into practice?</h3>
        <p className="mt-2 text-sm text-muted-foreground">Browse curriculum-aligned materials for every class level.</p>
        <Link to="/shop" className="mt-4 inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-5 py-2.5 rounded-xl hover:opacity-90">
          Shop materials
        </Link>
      </div>
    </article>
  );
}
