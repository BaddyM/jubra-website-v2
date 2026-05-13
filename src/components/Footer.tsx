import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt={siteConfig.name} className="h-10 w-10 bg-white rounded-lg p-1" />
            <div>
              <div className="font-display font-bold">{siteConfig.shortName}</div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">Education Consults</div>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-80 max-w-xs">{siteConfig.tagline}.</p>
          <div className="mt-4 flex gap-3">
            <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-colors" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
            <a href={siteConfig.socials.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-colors" aria-label="Twitter"><Twitter className="h-4 w-4" /></a>
            <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-colors" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/shop" className="hover:text-primary-glow transition-colors">Shop</Link></li>
            <li><Link to="/about" className="hover:text-primary-glow transition-colors">About</Link></li>
            <li><Link to="/blog" className="hover:text-primary-glow transition-colors">Blog</Link></li>
            <li><Link to="/faq" className="hover:text-primary-glow transition-colors">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-primary-glow transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/shop" search={{ type: "Workbook" } as never} className="hover:text-primary-glow">Workbooks</Link></li>
            <li><Link to="/shop" search={{ type: "Exam" } as never} className="hover:text-primary-glow">Exams</Link></li>
            <li><Link to="/shop" search={{ type: "Holiday Package" } as never} className="hover:text-primary-glow">Holiday Packages</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Get in touch</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /><span>{siteConfig.address}</span></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /><a href={`tel:${siteConfig.phoneDisplay}`}>{siteConfig.phoneDisplay}</a></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5 text-xs opacity-70 flex flex-wrap gap-2 justify-between">
          <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <span>Crafted with care for Ugandan learners.</span>
        </div>
      </div>
    </footer>
  );
}
