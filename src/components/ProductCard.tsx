import { Link } from "@tanstack/react-router";
import { ShoppingCart, Check } from "lucide-react";
import type { WebsiteProduct } from "@/api/apiSlice";
import { formatPrice } from "@/lib/site-config";
import { productImage } from "@/lib/image-url";
import { useCart } from "@/hooks/use-cart";
import { toast } from "sonner";

const CATEGORY_LABEL: Record<WebsiteProduct["category"], string> = {
  workbooks: "Workbook",
  exams: "Exam",
  holiday_packages: "Holiday Package",
};

interface ProductCardProps {
  product: WebsiteProduct;
  onOpen?: (product: WebsiteProduct) => void;
  selectable?: boolean;
  selected?: boolean;
  onToggleSelect?: (product: WebsiteProduct) => void;
}

export function ProductCard({ product, onOpen, selectable, selected, onToggleSelect }: ProductCardProps) {
  const { add } = useCart();
  const routeId = product.slug || product.id;

  const handleCardClick = () => onOpen?.(product);

  const ImageBlock = (
    <div className="block relative overflow-hidden aspect-[4/3] bg-muted">
      <img
        src={productImage(product.image, product.category)}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-2 py-1 rounded-full">
        {CATEGORY_LABEL[product.category]}
      </span>
      {product.classLevel && (
        <span className="absolute top-3 right-3 text-[10px] font-bold bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
          {product.classLevel}
        </span>
      )}
    </div>
  );

  return (
    <article
      className={`group glass rounded-2xl overflow-hidden hover-lift flex flex-col relative transition-shadow ${
        selected ? "ring-2 ring-primary shadow-lg" : ""
      }`}
    >
      {selectable && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onToggleSelect?.(product); }}
          aria-pressed={selected}
          aria-label={selected ? `Unselect ${product.name}` : `Select ${product.name}`}
          className={`absolute top-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center justify-center h-7 w-7 rounded-full border-2 transition-all ${
            selected
              ? "bg-primary border-primary text-primary-foreground scale-110"
              : "bg-background/90 border-input text-transparent hover:border-primary hover:text-primary"
          }`}
        >
          <Check className="h-4 w-4" />
        </button>
      )}

      {onOpen ? (
        <button type="button" onClick={handleCardClick} className="text-left" aria-label={`View ${product.name}`}>
          {ImageBlock}
        </button>
      ) : (
        <Link to="/shop/$productId" params={{ productId: routeId }}>
          {ImageBlock}
        </Link>
      )}

      <div className="p-4 flex flex-col flex-1">
        <div className="text-xs text-muted-foreground">{product.subject}</div>
        {onOpen ? (
          <button type="button" onClick={handleCardClick} className="mt-1 text-left">
            <h3 className="font-semibold leading-snug line-clamp-2 hover:text-primary transition-colors">
              {product.name}
            </h3>
          </button>
        ) : (
          <Link to="/shop/$productId" params={{ productId: routeId }} className="mt-1">
            <h3 className="font-semibold leading-snug line-clamp-2 hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>
        )}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <span className="font-display font-bold text-secondary">{formatPrice(product.price)}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              add(routeId, 1);
              toast.success("Added to cart", { description: product.name });
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold bg-primary text-primary-foreground px-3 py-2 rounded-lg hover:opacity-90 transition-opacity"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
