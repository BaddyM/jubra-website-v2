import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { products, classLevels, productTypes, type ClassLevel, type ProductType } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Jubra Education Consults" },
      { name: "description", content: "Browse workbooks, exams and holiday packages for Baby Class to Primary Seven." },
      { property: "og:title", content: "Shop Learning Materials — Jubra" },
      { property: "og:description", content: "Order workbooks, exams and holiday packages with WhatsApp checkout." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [q, setQ] = useState("");
  const [classFilter, setClassFilter] = useState<ClassLevel | "All">("All");
  const [typeFilter, setTypeFilter] = useState<ProductType | "All">("All");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (classFilter !== "All" && p.classLevel !== classFilter) return false;
      if (typeFilter !== "All" && p.type !== typeFilter) return false;
      if (q && !`${p.title} ${p.subject} ${p.description}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, classFilter, typeFilter]);

  const hasFilters = classFilter !== "All" || typeFilter !== "All" || q.length > 0;

  return (
    <section className="container mx-auto px-6 py-10">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Our catalogue</span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">Shop learning materials</h1>
          <p className="mt-3 text-muted-foreground">Filter by class level or category to find exactly what your learner needs.</p>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-10 glass rounded-2xl p-4 md:p-5 sticky top-20 z-30">
          <div className="grid md:grid-cols-[1fr_auto_auto_auto] gap-3 items-stretch">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search workbooks, subjects..."
                className="w-full bg-background border border-input rounded-xl pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value as ClassLevel | "All")}
              className="bg-background border border-input rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="All">All classes</option>
              {classLevels.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as ProductType | "All")}
              className="bg-background border border-input rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="All">All categories</option>
              {productTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {hasFilters && (
              <button
                onClick={() => { setQ(""); setClassFilter("All"); setTypeFilter("All"); }}
                className="inline-flex items-center justify-center gap-1.5 text-sm font-medium px-3 py-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/15"
              >
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> {filtered.length} of {products.length} items
          </div>
        </div>
      </Reveal>

      {filtered.length === 0 ? (
        <div className="mt-16 text-center text-muted-foreground">
          No materials match your filters. Try clearing them.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i * 40, 400)}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
