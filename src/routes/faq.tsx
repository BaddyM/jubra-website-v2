import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Jubra Education Consults" },
      { name: "description", content: "Answers to common questions about ordering, delivery, payment and our learning materials." },
      { property: "og:title", content: "Frequently Asked Questions — Jubra" },
      { property: "og:description", content: "Everything you need to know about ordering from Jubra." },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  { q: "Which classes do you cover?", a: "We publish materials for Baby Class, Middle Class, Top Class, and Primary One through Primary Seven." },
  { q: "How do I place an order?", a: "Add items to your cart and tap 'Checkout on WhatsApp'. We'll confirm your order, delivery address, and payment options on WhatsApp." },
  { q: "What payment methods do you accept?", a: "Mobile Money (MTN & Airtel), bank transfer, and cash on delivery within Kampala. We share details when we confirm your order." },
  { q: "Do you deliver outside Kampala?", a: "Yes — we deliver country-wide via partner couriers. Delivery fees depend on location and are confirmed on WhatsApp." },
  { q: "How long does delivery take?", a: "Within Kampala: 1-2 working days. Up-country: 2-5 working days." },
  { q: "Are your materials curriculum aligned?", a: "Yes. Every workbook and exam follows the Ugandan thematic curriculum (pre-primary) or the primary syllabus, and is reviewed by practising teachers." },
  { q: "Do you offer school bulk orders?", a: "Absolutely. Contact us for bulk pricing and custom branding options for your school." },
  { q: "Can I return or exchange a product?", a: "If a product arrives damaged or doesn't match what you ordered, contact us within 7 days and we'll arrange a replacement." },
];

function FaqPage() {
  return (
    <section className="container mx-auto px-6 py-10 max-w-3xl">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Help centre</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">Frequently asked questions</h1>
        <p className="mt-3 text-muted-foreground">Can't find what you're looking for? <Link to="/contact" className="text-primary font-semibold">Get in touch</Link>.</p>
      </div>

      <div className="mt-10 glass-strong rounded-2xl p-2 md:p-4">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b last:border-b-0 px-3">
              <AccordionTrigger className="text-left font-display font-semibold text-secondary hover:text-primary">{f.q}</AccordionTrigger>
              <AccordionContent className="text-foreground/80">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
