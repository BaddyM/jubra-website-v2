import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { formatPrice, siteConfig, parsePhoneList } from "@/lib/site-config";
import { productImage } from "@/lib/image-url";
import { useGetSiteSettingsQuery, useSubmitInquiryMutation } from "@/api/apiSlice";

const CATEGORY_LABEL: Record<string, string> = {
  workbooks: "Workbook",
  exams: "Exam",
  holiday_packages: "Holiday Package",
};

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Jubra Educational Consults" },
      { name: "description", content: "Review your selected materials and check out via WhatsApp." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { detailed, total, count, setQty, remove, clear } = useCart();
  const { data: settings } = useGetSiteSettingsQuery();
  const [submitInquiry] = useSubmitInquiryMutation();
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");

  const whatsappList = parsePhoneList(settings?.whatsappNumber);
  const whatsappNumber = (whatsappList[0] || siteConfig.whatsappNumber).replace(/\s+/g, "");

  const buildWhatsAppLink = () => {
    const lines = detailed.map((d) => `• ${d.quantity} × ${d.product.name} (${formatPrice(d.lineTotal)})`).join("\n");
    const msg = `Hello Jubra, I'd like to place an order:\n\n${lines}\n\n*Total: ${formatPrice(total)}*\n\nMy delivery details:\nName:${buyerName ? " " + buyerName : ""}\nPhone:${buyerPhone ? " " + buyerPhone : ""}\nAddress:`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const handleCheckout = async () => {
    try {
      await submitInquiry({
        type: "CART",
        name: buyerName || "Anonymous shopper",
        phone: buyerPhone || undefined,
        payload: {
          items: detailed.map((d) => ({
            productId: d.product.id,
            slug: d.product.slug,
            name: d.product.name,
            quantity: d.quantity,
            unitPrice: d.product.price,
            lineTotal: d.lineTotal,
          })),
          total,
          count,
        },
      }).unwrap();
    } catch {
      /* non-blocking — fall through to WhatsApp anyway */
    }
    window.open(buildWhatsAppLink(), "_blank", "noopener");
    clear();
    setBuyerName("");
    setBuyerPhone("");
  };

  return (
    <section className="container mx-auto px-6 py-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Your basket</span>
        <h1 className="mt-2 font-display text-4xl md:text-5xl font-extrabold text-secondary">Cart</h1>
        <p className="mt-2 text-muted-foreground">{count === 0 ? "Your cart is empty." : `${count} item${count > 1 ? "s" : ""} in your basket.`}</p>
      </div>

      {count === 0 ? (
        <div className="mt-16 glass rounded-3xl p-12 text-center max-w-md mx-auto">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-secondary">Nothing here yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Browse our catalogue and add some materials to get started.</p>
          <Link to="/shop" className="mt-6 inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-5 py-2.5 rounded-xl hover:opacity-90">
            Shop now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          <ul className="space-y-4">
            {detailed.map((d) => {
              const routeId = d.product.slug || d.product.id;
              return (
                <li key={d.product.id} className="glass rounded-2xl p-4 flex gap-4 items-center animate-fade-in">
                  <Link to="/shop/$productId" params={{ productId: routeId }} className="shrink-0">
                    <img src={productImage(d.product.image, d.product.category)} alt={d.product.name} className="h-20 w-20 rounded-xl object-cover" loading="lazy" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to="/shop/$productId" params={{ productId: routeId }} className="font-semibold text-secondary line-clamp-1 hover:text-primary">{d.product.name}</Link>
                    <div className="text-xs text-muted-foreground mt-0.5">{d.product.classLevel} • {CATEGORY_LABEL[d.product.category]}</div>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="inline-flex items-center bg-background border border-input rounded-lg">
                        <button onClick={() => setQty(d.product.slug || d.product.id, d.quantity - 1)} className="p-1.5 hover:text-primary" aria-label="Decrease"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="px-2 text-sm font-semibold w-8 text-center">{d.quantity}</span>
                        <button onClick={() => setQty(d.product.slug || d.product.id, d.quantity + 1)} className="p-1.5 hover:text-primary" aria-label="Increase"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <button onClick={() => remove(d.product.slug || d.product.id)} className="text-muted-foreground hover:text-primary" aria-label="Remove">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display font-bold text-secondary">{formatPrice(d.lineTotal)}</div>
                    <div className="text-xs text-muted-foreground">{formatPrice(d.product.price)} each</div>
                  </div>
                </li>
              );
            })}
            <button onClick={clear} className="text-sm text-muted-foreground hover:text-primary">Clear cart</button>
          </ul>

          <aside className="glass-strong rounded-2xl p-6 sticky top-24">
            <h2 className="font-display text-lg font-bold text-secondary">Order summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Items</span><span>{count}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(total)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>Calculated on WhatsApp</span></div>
            </div>
            <div className="mt-4 pt-4 border-t flex justify-between font-display text-lg font-bold">
              <span>Total</span><span className="text-gradient">{formatPrice(total)}</span>
            </div>

            <div className="mt-4 space-y-2">
              <input
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full bg-background border border-input rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <input
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                placeholder="Phone (optional)"
                className="w-full bg-background border border-input rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <button
              onClick={handleCheckout}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 gradient-brand text-primary-foreground font-semibold px-5 py-3 rounded-xl hover:opacity-90 shadow-lg"
            >
              <MessageCircle className="h-4 w-4" /> Checkout
            </button>
            <p className="mt-3 text-xs text-muted-foreground text-center">
              We confirm your order, delivery address and payment via WhatsApp.
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
