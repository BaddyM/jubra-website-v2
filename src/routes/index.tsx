import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, GraduationCap, Sparkles, ShieldCheck, Truck, Star } from "lucide-react";
import * as LucideIcons from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import workbookImg from "@/assets/workbooks.jpg";
import examImg from "@/assets/exams.jpg";
import holidayImg from "@/assets/holiday.jpg";
import {
  useGetProductsQuery,
  useGetTestimonialsQuery,
  useGetSiteSettingsQuery,
  useGetOtherServicesQuery,
  useGetFeaturedPicksQuery,
} from "@/api/apiSlice";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jubra Educational Consults — Workbooks, Exams & Holiday Packages" },
      { name: "description", content: "Curriculum-aligned workbooks, exams and holiday packages for Baby Class to Primary Seven. Order online with WhatsApp checkout." },
      { property: "og:title", content: "Jubra Educational Consults" },
      { property: "og:description", content: "Quality learning materials for Ugandan learners from Baby Class to P7." },
    ],
  }),
  component: HomePage,
});

const categories = [
  { type: "Workbook", title: "Workbooks", desc: "Topical practice for every class.", img: workbookImg },
  { type: "Exam", title: "Exams", desc: "Term exams with marking guides.", img: examImg },
  { type: "Holiday Package", title: "Holiday Packages", desc: "Stay sharp through the break.", img: holidayImg },
] as const;

function resolveLucideIcon(name: string) {
  const lib = LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>;
  return lib[name] || LucideIcons.Sparkles;
}

function HomePage() {
  const { data: picks, isLoading: picksLoading } = useGetFeaturedPicksQuery();
  const { data: products, isLoading: productsLoading } = useGetProductsQuery({ featured: true, limit: 12 });
  const { data: testimonials } = useGetTestimonialsQuery();
  const { data: settings } = useGetSiteSettingsQuery();
  const { data: services, isLoading: servicesLoading } = useGetOtherServicesQuery();
  // Prefer curated picks managed in the dashboard; fall back to product-level `featured` flag.
  const featured = ((picks && picks.length > 0) ? picks : (products?.data || [])).slice(0, 8);
  const featuredLoading = picksLoading || (picks?.length === 0 && productsLoading);
  const featuredPackSlug = featured.find((p) => p.category === "holiday_packages")?.slug || "p7-holiday";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="Children learning" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero opacity-90" />
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-float" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-secondary/40 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        </div>
        <div className="container mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-10 items-center">
          <div className="text-white animate-fade-in">
            <span className="inline-flex items-center gap-2 glass-dark text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              <Sparkles className="h-3.5 w-3.5" /> Trusted by hundreds of parents
            </span>
            <h1 className="mt-5 font-display text-4xl md:text-6xl font-extrabold leading-[1.05]">
              {settings?.heroHeadline || (
                <>Learning materials that <span className="text-primary-glow">grow with your child</span></>
              )}
            </h1>
            <p className="mt-5 text-lg text-white/85 max-w-xl">
              {settings?.heroSubheadline || settings?.tagline || "Workbooks, exams and holiday packages from Baby Class to Primary Seven — aligned to the Ugandan curriculum and delivered to your door."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg">
                Shop materials <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 glass-dark text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/15 transition-colors">
                Our story
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-primary-glow text-primary-glow" /> 4.9/5 parent rating</div>
              <div>500+ orders delivered</div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="relative">
              <div className="glass-strong rounded-3xl p-6 max-w-sm ml-auto animate-scale-in">
                <div className="text-xs font-bold uppercase tracking-widest text-primary">Featured pack</div>
                <h3 className="mt-2 font-display text-2xl font-bold text-secondary">P7 Holiday Intensive</h3>
                <p className="mt-2 text-sm text-muted-foreground">Daily timetable, exercises and a parent guide for PLE preparation.</p>
                <Link to="/shop/$productId" params={{ productId: featuredPackSlug }} className="mt-4 inline-flex items-center gap-2 text-primary font-semibold text-sm">
                  View pack <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="glass-strong rounded-2xl p-4 mt-4 max-w-xs animate-scale-in" style={{ animationDelay: "120ms" }}>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Truck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-secondary text-sm">Country-wide delivery</div>
                    <div className="text-xs text-muted-foreground">Anywhere in Uganda</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="container mx-auto px-6 -mt-10 relative z-10">
        <div className="glass rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
          {[
            { icon: BookOpen, label: "Curriculum aligned" },
            { icon: GraduationCap, label: "Baby Class to P7" },
            { icon: ShieldCheck, label: "Vetted by teachers" },
            { icon: Truck, label: "Fast delivery" },
          ].map((f, i) => (
            <Reveal key={f.label} delay={i * 80}>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl gradient-brand text-primary-foreground flex items-center justify-center">
                  <f.icon className="h-5 w-5" />
                </div>
                <span className="font-semibold text-sm text-secondary">{f.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-6 py-20">
        <SectionHeading
          eyebrow="Browse by category"
          title="Materials for every stage of learning"
          description="Workbooks, exams and holiday packages tailored to each class level."
        />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {categories.map((c, i) => (
            <Reveal key={c.type} delay={i * 100}>
              <Link to="/shop" className="group block glass rounded-2xl overflow-hidden hover-lift">
                <div className="relative aspect-[5/3] overflow-hidden">
                  <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/10 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 font-display text-2xl font-bold text-white">{c.title}</h3>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                  <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Class levels */}
      <section className="container mx-auto px-6 py-10">
        <SectionHeading eyebrow="Find by class" title="From your child's very first day" align="center" />
        <div className="mt-10 flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {["Baby Class", "Middle Class", "Top Class", "P1", "P2", "P3", "P4", "P5", "P6", "P7"].map((cl, i) => (
            <Reveal key={cl} delay={i * 30}>
              <Link
                to="/shop"
                className="px-4 py-2 rounded-full glass text-sm font-semibold text-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {cl}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Other services */}
      {(servicesLoading || (services && services.length > 0)) && (
        <section className="container mx-auto px-6 py-20">
          <SectionHeading
            eyebrow="More from Jubra"
            title="We do more than just materials"
            description="Beyond curriculum-aligned workbooks, we support schools and families with everyday essentials."
            align="center"
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {servicesLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="glass rounded-2xl p-8 h-48 animate-pulse" />
                ))
              : (services || []).map((s, i) => {
                  const Icon = resolveLucideIcon(s.icon);
                  return (
                    <Reveal key={s.id} delay={i * 100}>
                      <div className="glass rounded-2xl p-8 h-full hover-lift flex flex-col">
                        <div className="h-14 w-14 rounded-2xl gradient-brand text-primary-foreground flex items-center justify-center">
                          <Icon className="h-7 w-7" />
                        </div>
                        <h3 className="mt-5 font-display font-bold text-xl text-secondary">{s.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground flex-1">{s.description}</p>
                        <Link
                          to="/contact"
                          className="mt-5 inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all self-start"
                        >
                          Get a quote <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </Reveal>
                  );
                })}
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHeading eyebrow="Top picks" title="Featured materials this term" />
          <Link to="/shop" className="text-primary font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl aspect-[4/5] animate-pulse" />
              ))
            : featured.map((p, i) => (
                <Reveal key={p.id} delay={i * 60}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-6 py-20">
        <SectionHeading eyebrow="Loved by parents" title="What families say" align="center" />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {(testimonials || []).map((t, i) => (
            <Reveal key={t.id} delay={i * 100}>
              <div className="glass rounded-2xl p-6 h-full flex flex-col">
                <div className="flex gap-0.5 text-primary">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
                <p className="mt-4 text-foreground/80 italic">"{t.quote}"</p>
                <div className="mt-6 pt-4 border-t">
                  <div className="font-semibold text-secondary">{t.name}</div>
                  {t.role && <div className="text-xs text-muted-foreground">{t.role}</div>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl gradient-hero p-10 md:p-16 text-white text-center">
            <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl animate-float" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-primary-glow/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
            <h2 className="relative font-display text-3xl md:text-5xl font-bold">Ready to give your child a head start?</h2>
            <p className="relative mt-4 text-white/85 max-w-xl mx-auto">Browse our complete catalogue and order in minutes — we'll confirm your order on WhatsApp.</p>
            <div className="relative mt-8 flex flex-wrap gap-3 justify-center">
              <Link to="/shop" className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">Shop now</Link>
              <Link to="/contact" className="glass-dark text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/15">Contact us</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
