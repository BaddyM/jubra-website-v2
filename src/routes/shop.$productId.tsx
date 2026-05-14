import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShoppingCart, Minus, Plus, Check } from "lucide-react";
import { useState } from "react";
import { useGetProductQuery, useGetProductsQuery } from "@/api/apiSlice";
import { formatPrice } from "@/lib/site-config";
import { productImage } from "@/lib/image-url";
import { useCart } from "@/hooks/use-cart";
import { ProductCard } from "@/components/ProductCard";
import { toast } from "sonner";

const CATEGORY_LABEL: Record<string, string> = {
  workbooks: "Workbook",
  exams: "Exam",
  holiday_packages: "Holiday Package",
};

export const Route = createFileRoute("/shop/$productId")({
  head: () => ({
    meta: [
      { title: "Product — Jubra Educational Consults" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { productId } = Route.useParams();
  const { data: product, isLoading, isError } = useGetProductQuery(productId);
  const { data: allProducts } = useGetProductsQuery({ limit: 500 });
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  if (isLoading) {
    return (
      <section className="container mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="glass rounded-3xl aspect-square animate-pulse" />
          <div className="space-y-3">
            <div className="h-10 bg-muted/50 rounded animate-pulse" />
            <div className="h-6 bg-muted/50 rounded w-1/3 animate-pulse" />
            <div className="h-24 bg-muted/50 rounded animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  if (isError || !product) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-primary font-semibold">Back to shop</Link>
      </div>
    );
  }

  const routeId = product.slug || product.id;
  const related = (allProducts?.data || [])
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.classLevel === product.classLevel || p.category === product.category),
    )
    .slice(0, 4);

  return (
    <section className="container mx-auto px-6 py-10">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="mt-6 grid md:grid-cols-2 gap-10">
        <div className="glass rounded-3xl overflow-hidden aspect-square animate-scale-in">
          <img src={productImage(product.image, product.category)} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="animate-fade-in">
          <div className="flex flex-wrap gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-2 py-1 rounded-full">
              {CATEGORY_LABEL[product.category]}
            </span>
            {product.classLevel && (
              <span className="text-[10px] font-bold bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                {product.classLevel}
              </span>
            )}
            {product.subject && (
              <span className="text-[10px] font-bold bg-accent text-accent-foreground px-2 py-1 rounded-full">
                {product.subject}
              </span>
            )}
          </div>
          <h1 className="mt-4 font-display text-3xl md:text-4xl font-bold text-secondary">{product.name}</h1>
          <div className="mt-4 font-display text-3xl font-extrabold text-gradient">{formatPrice(product.price)}</div>
          {product.description && (
            <p className="mt-5 text-foreground/80 leading-relaxed">{product.description}</p>
          )}

          <ul className="mt-6 space-y-2 text-sm">
            {[
              "Curriculum-aligned content",
              "Reviewed by practising teachers",
              "Premium print quality",
              "Country-wide delivery",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2 text-foreground/80">
                <span className="h-5 w-5 rounded-full bg-primary/15 text-primary flex items-center justify-center"><Check className="h-3 w-3" /></span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center glass rounded-xl">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 hover:text-primary" aria-label="Decrease"><Minus className="h-4 w-4" /></button>
              <span className="px-3 font-semibold w-10 text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-3 hover:text-primary" aria-label="Increase"><Plus className="h-4 w-4" /></button>
            </div>
            <button
              onClick={() => { add(routeId, qty); toast.success("Added to cart", { description: `${qty} × ${product.name}` }); }}
              className="inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg"
            >
              <ShoppingCart className="h-4 w-4" /> Add to cart
            </button>
            <Link to="/cart" className="font-semibold text-secondary hover:text-primary">Go to cart →</Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </section>
  );
}
