import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { siteConfig, parsePhoneList } from "@/lib/site-config";
import { useGetSiteSettingsQuery, useSubmitInquiryMutation } from "@/api/apiSlice";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Jubra Educational Consults" },
      { name: "description", content: "Get in touch with Jubra Educational Consults. WhatsApp, phone, email and visit us in Kampala." },
      { property: "og:title", content: "Contact Jubra Educational Consults" },
      { property: "og:description", content: "We're here to help you find the right materials for your child." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { data: settings } = useGetSiteSettingsQuery();
  const [submitInquiry, { isLoading: submitting }] = useSubmitInquiryMutation();

  const whatsappList = parsePhoneList(settings?.whatsappNumber);
  const whatsappNumbers = whatsappList.length ? whatsappList : [siteConfig.whatsappNumber];
  const phoneList = parsePhoneList(settings?.phoneDisplay);
  const phoneNumbers = phoneList.length ? phoneList : [siteConfig.phoneDisplay];
  const email = settings?.email || siteConfig.email;
  const address = settings?.address || siteConfig.address;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitInquiry({
        type: "CONTACT",
        name: form.name,
        email: form.email,
        message: form.message,
      }).unwrap();
      toast.success("Message sent — we'll be in touch shortly");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("We couldn't send that — please try again");
    }
  };

  return (
    <section className="container mx-auto px-6 py-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Get in touch</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold text-secondary">We'd love to hear from you</h1>
        <p className="mt-3 text-muted-foreground">Questions, bulk orders or partnership ideas — reach out and we'll respond within one business day.</p>
      </div>

      <div className="mt-12 grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
        <Reveal>
          <div className="space-y-4">
            {whatsappNumbers.map((num, i) => (
              <a key={num} href={`https://wa.me/${num.replace(/\s+/g, "")}`} target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift block">
                <div className="h-12 w-12 rounded-xl gradient-brand text-primary-foreground flex items-center justify-center"><MessageCircle className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    WhatsApp{i === 0 ? " (fastest)" : ""}
                  </div>
                  <div className="font-semibold text-secondary">{i === 0 ? "Chat with us" : num}</div>
                </div>
              </a>
            ))}
            {phoneNumbers.map((num) => (
              <a key={num} href={`tel:${num.replace(/\s+/g, "")}`} className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift block">
                <div className="h-12 w-12 rounded-xl bg-secondary text-secondary-foreground flex items-center justify-center"><Phone className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">Phone</div>
                  <div className="font-semibold text-secondary">{num}</div>
                </div>
              </a>
            ))}
            <a href={`mailto:${email}`} className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift block">
              <div className="h-12 w-12 rounded-xl bg-accent text-accent-foreground flex items-center justify-center"><Mail className="h-5 w-5" /></div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-primary">Email</div>
                <div className="font-semibold text-secondary">{email}</div>
              </div>
            </a>
            <div className="glass rounded-2xl p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center"><MapPin className="h-5 w-5" /></div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-primary">Visit us</div>
                <div className="font-semibold text-secondary">{address}</div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={submit} className="glass-strong rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-secondary">Send us a message</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground/80">Your name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full bg-background border border-input rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground/80">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full bg-background border border-input rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground/80">Message</label>
              <textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full bg-background border border-input rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
            </div>
            <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 gradient-brand text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 shadow-lg disabled:opacity-60">
              <Send className="h-4 w-4" /> {submitting ? "Sending..." : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
