import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/site-config";
import { useCart } from "@/hooks/use-cart";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="group glass rounded-2xl overflow-hidden hover-lift flex flex-col">
      <Link to="/shop/$productId" params={{ productId: product.id }} className="block relative overflow-hidden aspect-[4/3] bg-muted">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-2 py-1 rounded-full">
          {product.type}
        </span>
        <span className="absolute top-3 right-3 text-[10px] font-bold bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
          {product.classLevel}
        </span>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="text-xs text-muted-foreground">{product.subject}</div>
        <Link to="/shop/$productId" params={{ productId: product.id }} className="mt-1">
          <h3 className="font-semibold leading-snug line-clamp-2 hover:text-primary transition-colors">{product.title}</h3>
        </Link>
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <span className="font-display font-bold text-secondary">{formatPrice(product.price)}</span>
          <button
            onClick={() => {
              add(product.id, 1);
              toast.success("Added to cart", { description: product.title });
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold bg-primary text-primary-foreground px-3 py-2 rounded-lg hover:opacity-90 transition-opacity"
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
