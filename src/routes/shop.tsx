import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, Filter, X, CheckCircle2, ShoppingCart, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useGetProductsQuery, type WebsiteProduct } from "@/api/apiSlice";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailsModal } from "@/components/ProductDetailsModal";
import { Reveal } from "@/components/Reveal";
import { useCart } from "@/hooks/use-cart";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Jubra Educational Consults" },
      { name: "description", content: "Browse workbooks, exams and holiday packages for Baby Class to Primary Seven." },
      { property: "og:title", content: "Shop Learning Materials — Jubra" },
      { property: "og:description", content: "Order workbooks, exams and holiday packages with WhatsApp checkout." },
    ],
  }),
  component: ShopPage,
});

const CLASS_LEVELS = [
  "Baby Class", "Middle Class", "Top Class", "P1", "P2", "P3", "P4", "P5", "P6", "P7",
] as const;
const PRODUCT_TYPES = ["Workbook", "Exam", "Holiday Package"] as const;
const PAGE_SIZE = 12;

function ShopPage() {
  const { add } = useCart();

  const [q, setQ] = useState("");
  const [debouncedQ, setDebouncedQ] = useState("");
  const [classFilter, setClassFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState<WebsiteProduct[][]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);

  const [selected, setSelected] = useState<Record<string, WebsiteProduct>>({});
  const [openProduct, setOpenProduct] = useState<WebsiteProduct | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);

  // Reset paging when filters change
  useEffect(() => {
    setPage(1);
    setPages([]);
    setHasMore(true);
  }, [debouncedQ, classFilter, typeFilter]);

  const { data: pageData, isFetching, isError, refetch } = useGetProductsQuery({
    classLevel: classFilter !== "All" ? classFilter : undefined,
    type: typeFilter !== "All" ? typeFilter : undefined,
    search: debouncedQ || undefined,
    page,
    limit: PAGE_SIZE,
  });

  useEffect(() => {
    if (!pageData) return;
    // Tolerate legacy array response (old backend that doesn't paginate)
    const isArrayShape = Array.isArray(pageData);
    const data: WebsiteProduct[] = (isArrayShape ? (pageData as unknown as WebsiteProduct[]) : pageData.data) || [];
    const pageNum = isArrayShape ? 1 : pageData.page || 1;
    const totalCount = isArrayShape ? data.length : pageData.total ?? data.length;
    const backendSaysMore = isArrayShape ? false : pageData.hasMore === true;
    const gotFullPage = data.length >= PAGE_SIZE;

    setPages((prev) => {
      const next = [...prev];
      next[pageNum - 1] = data;
      return next;
    });
    // Only keep loading when the backend explicitly says so AND we received a full page.
    // This stops the spinner if hasMore is missing/undefined or the last page is partial.
    setHasMore(backendSaysMore && gotFullPage);
    setTotal(totalCount);
  }, [pageData]);

  const items = useMemo(() => pages.flat(), [pages]);
  const isInitialLoad = isFetching && items.length === 0;

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && hasMore && !isFetching && !isError) {
          setPage((p) => p + 1);
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, isFetching, isError]);

  const hasFilters = classFilter !== "All" || typeFilter !== "All" || q.length > 0;

  const handleOpen = useCallback((p: WebsiteProduct) => {
    setOpenProduct(p);
    setModalOpen(true);
  }, []);

  const toggleSelect = useCallback((p: WebsiteProduct) => {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[p.id]) delete next[p.id];
      else next[p.id] = p;
      return next;
    });
  }, []);

  const selectedList = Object.values(selected);
  const clearSelection = () => setSelected({});
  const selectAllVisible = () => {
    setSelected((prev) => {
      const next = { ...prev };
      for (const p of items) next[p.id] = p;
      return next;
    });
  };

  const addSelectedToCart = () => {
    if (selectedList.length === 0) return;
    for (const p of selectedList) add(p.slug || p.id, 1);
    toast.success(`Added ${selectedList.length} item${selectedList.length === 1 ? "" : "s"} to cart`);
    clearSelection();
  };

  return (
    <section className="container mx-auto px-6 py-10">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Our catalogue</span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">Shop learning materials</h1>
          <p className="mt-3 text-muted-foreground">Tap a card to see full details, or select multiple items to add them to your cart in one go.</p>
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
              onChange={(e) => setClassFilter(e.target.value)}
              className="bg-background border border-input rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="All">All classes</option>
              {CLASS_LEVELS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-background border border-input rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="All">All categories</option>
              {PRODUCT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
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
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5" />
              Showing {items.length} of {total || items.length} item{total === 1 ? "" : "s"}
            </span>
            {items.length > 0 && (
              <div className="inline-flex items-center gap-3">
                {selectedList.length > 0 && (
                  <button onClick={clearSelection} className="text-primary font-semibold hover:underline">
                    Clear selection
                  </button>
                )}
                <button onClick={selectAllVisible} className="font-semibold hover:text-primary">
                  Select all loaded
                </button>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      {isInitialLoad ? (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl aspect-[4/5] animate-pulse" />
          ))}
        </div>
      ) : isError ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">We couldn't load the catalogue.</p>
          <button onClick={() => refetch()} className="mt-3 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold">
            Try again
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-16 text-center text-muted-foreground">
          No materials match your filters. Try clearing them.
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((p, i) => (
              <Reveal key={p.id} delay={Math.min((i % PAGE_SIZE) * 40, 400)}>
                <ProductCard
                  product={p}
                  onOpen={handleOpen}
                  selectable
                  selected={!!selected[p.id]}
                  onToggleSelect={toggleSelect}
                />
              </Reveal>
            ))}
          </div>

          <div ref={sentinelRef} className="mt-10 flex justify-center">
            {hasMore ? (
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading more…
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">You've reached the end of the catalogue.</div>
            )}
          </div>
        </>
      )}

      {selectedList.length > 0 && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 animate-fade-in">
          <div className="glass-strong rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-secondary">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              {selectedList.length} selected
            </span>
            <button
              onClick={clearSelection}
              className="text-xs font-medium text-muted-foreground hover:text-primary"
            >
              Clear
            </button>
            <button
              onClick={addSelectedToCart}
              className="inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-4 py-2 rounded-xl hover:opacity-90 shadow-lg"
            >
              <ShoppingCart className="h-4 w-4" /> Add selected to cart
            </button>
          </div>
        </div>
      )}

      <ProductDetailsModal
        product={openProduct}
        open={modalOpen}
        onOpenChange={(o) => {
          setModalOpen(o);
          if (!o) setOpenProduct(null);
        }}
      />
    </section>
  );
}
