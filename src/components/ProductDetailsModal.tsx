import { Link } from "@tanstack/react-router";
import { Check, Minus, Plus, ShoppingCart, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { WebsiteProduct } from "@/api/apiSlice";
import { formatPrice } from "@/lib/site-config";
import { productImage } from "@/lib/image-url";
import { useCart } from "@/hooks/use-cart";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const CATEGORY_LABEL: Record<WebsiteProduct["category"], string> = {
  workbooks: "Workbook",
  exams: "Exam",
  holiday_packages: "Holiday Package",
};

const FEATURES = [
  "Curriculum-aligned content",
  "Reviewed by practising teachers",
  "Premium print quality",
  "Country-wide delivery",
];

export function ProductDetailsModal({
  product,
  open,
  onOpenChange,
}: {
  product: WebsiteProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (open) setQty(1);
  }, [open, product?.id]);

  if (!product) return null;
  const routeId = product.slug || product.id;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 gap-0 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="grid md:grid-cols-2">
            <div className="relative w-full aspect-square md:aspect-auto md:min-h-[420px] bg-muted">
              <img
                src={productImage(product.image, product.category)}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-2 py-1 rounded-full">
                  {CATEGORY_LABEL[product.category]}
                </span>
                {product.classLevel && (
                  <span className="text-[10px] font-bold bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                    {product.classLevel}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 md:p-8">
              <DialogHeader>
                <DialogTitle className="font-display text-2xl md:text-3xl font-extrabold text-secondary leading-tight pr-8">
                  {product.name}
                </DialogTitle>
              </DialogHeader>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {product.subject && (
                  <span className="font-semibold bg-accent text-accent-foreground px-2 py-1 rounded-full">
                    {product.subject}
                  </span>
                )}
              </div>

              <div className="mt-4 font-display text-3xl font-extrabold text-gradient">
                {formatPrice(product.price)}
              </div>

              {product.description && (
                <p className="mt-4 text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              )}

              <ul className="mt-5 space-y-2 text-sm">
                {FEATURES.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-foreground/80">
                    <span className="h-5 w-5 rounded-full bg-primary/15 text-primary flex items-center justify-center">
                      <Check className="h-3 w-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center glass rounded-xl">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 hover:text-primary" aria-label="Decrease">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-3 font-semibold w-10 text-center">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="p-3 hover:text-primary" aria-label="Increase">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() => {
                    add(routeId, qty);
                    toast.success("Added to cart", { description: `${qty} × ${product.name}` });
                  }}
                  className="inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-5 py-3 rounded-xl hover:opacity-90 shadow-lg"
                >
                  <ShoppingCart className="h-4 w-4" /> Add to cart
                </button>
              </div>

              <div className="mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/shop/$productId"
                  params={{ productId: routeId }}
                  onClick={() => onOpenChange(false)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  Open full page <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/cart"
                  onClick={() => onOpenChange(false)}
                  className="text-sm font-semibold text-secondary hover:text-primary"
                >
                  Go to cart →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
