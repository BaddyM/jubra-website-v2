import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useGetFaqsQuery } from "@/api/apiSlice";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Jubra Educational Consults" },
      { name: "description", content: "Answers to common questions about ordering, delivery, payment and our learning materials." },
      { property: "og:title", content: "Frequently Asked Questions — Jubra" },
      { property: "og:description", content: "Everything you need to know about ordering from Jubra." },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { data: faqs, isLoading, isError, refetch } = useGetFaqsQuery();

  return (
    <section className="container mx-auto px-6 py-10 max-w-3xl">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Help centre</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">Frequently asked questions</h1>
        <p className="mt-3 text-muted-foreground">Can't find what you're looking for? <Link to="/contact" className="text-primary font-semibold">Get in touch</Link>.</p>
      </div>

      <div className="mt-10 glass-strong rounded-2xl p-2 md:p-4">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-12 bg-muted/40 rounded animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <div className="p-6 text-center">
            <p className="text-muted-foreground">We couldn't load the FAQs.</p>
            <button onClick={() => refetch()} className="mt-3 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold">
              Try again
            </button>
          </div>
        ) : (
          <Accordion type="single" collapsible className="w-full">
            {(faqs || []).map((f) => (
              <AccordionItem key={f.id} value={f.id} className="border-b last:border-b-0 px-3">
                <AccordionTrigger className="text-left font-display font-semibold text-secondary hover:text-primary">{f.question}</AccordionTrigger>
                <AccordionContent className="text-foreground/80">{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </section>
  );
}
