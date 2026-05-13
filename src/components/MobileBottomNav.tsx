import { Link, useRouterState } from "@tanstack/react-router";
import { Home, ShoppingBag, ShoppingCart, BookOpen, Phone } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

type NavItem = { to: "/" | "/shop" | "/cart" | "/blog" | "/contact"; label: string; icon: typeof Home; exact: boolean; isCart?: boolean };
const items: NavItem[] = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/shop", label: "Shop", icon: ShoppingBag, exact: false },
  { to: "/cart", label: "Cart", icon: ShoppingCart, exact: false, isCart: true },
  { to: "/blog", label: "Blog", icon: BookOpen, exact: false },
  { to: "/contact", label: "Contact", icon: Phone, exact: false },
];

export function MobileBottomNav() {
  const { count } = useCart();
  const { location } = useRouterState();
  const path = location.pathname;

  const isActive = (to: string, exact: boolean) =>
    exact ? path === to : path === to || path.startsWith(to + "/");

  return (
    <nav className="md:hidden fixed bottom-3 inset-x-3 z-50 animate-slide-up">
      <ul className="glass-strong rounded-2xl flex items-center justify-around px-2 py-2">
        {items.map(({ to, label, icon: Icon, exact, isCart }) => {
          const active = isActive(to, exact);
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-all ${
                  active ? "text-primary" : "text-foreground/60"
                }`}
              >
                <span
                  className={`relative flex items-center justify-center h-8 w-8 rounded-lg transition-all ${
                    active ? "bg-primary/15 scale-110" : ""
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
                  {isCart && count > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[9px] font-bold rounded-full h-4 min-w-4 flex items-center justify-center px-1">
                      {count}
                    </span>
                  )}
                </span>
                <span className={`text-[10px] font-medium ${active ? "" : "opacity-80"}`}>{label}</span>
                {active && (
                  <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-primary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
