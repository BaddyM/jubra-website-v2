import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { useCart } from "@/hooks/use-cart";
import { siteConfig } from "@/lib/site-config";
import { useGetSiteSettingsQuery } from "@/api/apiSlice";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { count } = useCart();
  const { data: settings } = useGetSiteSettingsQuery();
  const brandName = settings?.siteName || siteConfig.name;
  const brandShort = settings?.shortName || siteConfig.shortName;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 hidden md:block transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="container mx-auto px-6">
        <nav
          className={`glass rounded-2xl flex items-center justify-between px-5 py-3 transition-all duration-300 ${
            scrolled ? "shadow-lg" : ""
          }`}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <img src={logo} alt={brandName} className="h-9 w-9 transition-transform group-hover:rotate-6" />
            <div className="leading-tight">
              <div className="font-display font-bold text-base">{brandShort}</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Educational Consults</div>
            </div>
          </Link>

          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  activeProps={{ className: "text-primary bg-primary/10" }}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 gradient-brand text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <ShoppingCart className="h-4 w-4" />
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-background text-primary border border-primary text-[10px] font-bold rounded-full h-5 min-w-5 flex items-center justify-center px-1 animate-scale-in">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function MobileTopBar() {
  const { count } = useCart();
  const { data: settings } = useGetSiteSettingsQuery();
  const brandName = settings?.siteName || siteConfig.name;
  const brandShort = settings?.shortName || siteConfig.shortName;
  return (
    <header className="md:hidden fixed top-0 inset-x-0 z-40 glass-strong px-4 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt={brandName} className="h-8 w-8" />
        <span className="font-display font-bold">{brandShort}</span>
      </Link>
      <Link to="/cart" className="relative p-2 rounded-lg bg-primary/10">
        <ShoppingCart className="h-5 w-5 text-primary" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-4 min-w-4 flex items-center justify-center px-1">
            {count}
          </span>
        )}
      </Link>
    </header>
  );
}
