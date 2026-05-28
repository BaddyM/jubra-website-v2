import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { siteConfig, parsePhoneList } from "@/lib/site-config";
import { useGetSiteSettingsQuery, useGetOtherServicesQuery } from "@/api/apiSlice";

export function Footer() {
  const { data: settings } = useGetSiteSettingsQuery();
  const { data: services } = useGetOtherServicesQuery();
  const phones = parsePhoneList(settings?.phoneDisplay);
  const phoneList = phones.length ? phones : [siteConfig.phoneDisplay];
  const s = {
    name: settings?.siteName || siteConfig.name,
    shortName: settings?.shortName || siteConfig.shortName,
    tagline: settings?.tagline || siteConfig.tagline,
    email: settings?.email || siteConfig.email,
    address: settings?.address || siteConfig.address,
    facebook: settings?.facebook || siteConfig.socials.facebook,
    twitter: settings?.twitter || siteConfig.socials.twitter,
    instagram: settings?.instagram || siteConfig.socials.instagram,
  };

  return (
    <footer className="mt-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt={s.name} className="h-10 w-10 bg-white rounded-lg p-1" />
            <div>
              <div className="font-display font-bold">{s.shortName}</div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">Education Consults</div>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-80 max-w-xs">{s.tagline}.</p>
          <div className="mt-4 flex gap-3">
            <a href={s.facebook} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-colors" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
            <a href={s.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-colors" aria-label="Twitter"><Twitter className="h-4 w-4" /></a>
            <a href={s.instagram} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-colors" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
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
          <h3 className="font-semibold mb-4">What we do</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/shop" search={{ type: "Workbook" } as never} className="hover:text-primary-glow">Workbooks</Link></li>
            <li><Link to="/shop" search={{ type: "Exam" } as never} className="hover:text-primary-glow">Exams</Link></li>
            <li><Link to="/shop" search={{ type: "Holiday Package" } as never} className="hover:text-primary-glow">Holiday Packages</Link></li>
            {services && services.length > 0 && (
              <>
                <li className="pt-2 mt-2 border-t border-white/10 text-[10px] uppercase tracking-widest opacity-60">Also</li>
                {services.map((s) => (
                  <li key={s.id}><Link to="/contact" className="hover:text-primary-glow">{s.title}</Link></li>
                ))}
              </>
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Get in touch</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /><span>{s.address}</span></li>
            {phoneList.map((phone) => (
              <li key={phone} className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
              </li>
            ))}
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /><a href={`mailto:${s.email}`}>{s.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5 text-xs opacity-70 flex flex-wrap gap-2 justify-between">
          <span>© {new Date().getFullYear()} {s.name}. All rights reserved.</span>
          <span>Crafted with care for Ugandan learners.</span>
        </div>
      </div>
    </footer>
  );
}
