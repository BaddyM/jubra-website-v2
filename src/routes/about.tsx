import { createFileRoute } from "@tanstack/react-router";
import { Heart, Target, Users, Award } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Jubra Education Consults" },
      { name: "description", content: "Learn about Jubra Education Consults — our mission to make quality learning materials accessible to every Ugandan child." },
      { property: "og:title", content: "About Jubra Education Consults" },
      { property: "og:description", content: "Curriculum-aligned learning materials for Baby Class to P7." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 gradient-hero opacity-95" />
        <div className="container mx-auto px-6 py-20 text-white">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary-glow">About us</span>
            <h1 className="mt-3 font-display text-4xl md:text-6xl font-extrabold max-w-3xl leading-tight">
              Helping every Ugandan child love learning
            </h1>
            <p className="mt-5 text-white/85 max-w-2xl text-lg">
              Jubra Education Consults was founded by educators who believe great learning materials are a right, not a luxury.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <img src={heroImg} alt="Classroom" className="rounded-3xl shadow-elegant w-full h-auto object-cover aspect-[4/3]" loading="lazy" />
        </Reveal>
        <Reveal delay={120}>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Our story</span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-secondary">Built by teachers, trusted by parents</h2>
          <div className="mt-5 space-y-4 text-foreground/80">
            <p>Jubra began in a small Kampala classroom where we kept noticing the same problem — children with potential held back by inconsistent or poorly designed learning materials.</p>
            <p>So we started writing our own. Today, our workbooks, exams and holiday packages serve hundreds of families from Baby Class through Primary Seven, all the way to PLE.</p>
            <p>Every page we publish is reviewed by practising teachers and tested with real learners. That's the Jubra promise.</p>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-12">
        <SectionHeading eyebrow="What drives us" title="Our values" align="center" />
        <div className="mt-12 grid md:grid-cols-4 gap-6">
          {[
            { icon: Target, title: "Curriculum-first", desc: "Every resource maps directly to the Ugandan thematic & primary curriculum." },
            { icon: Heart, title: "Child-centred", desc: "We design for joy, confidence and gradual mastery — not rote." },
            { icon: Users, title: "Teacher-built", desc: "Created and reviewed by classroom teachers with years of experience." },
            { icon: Award, title: "Quality first", desc: "Premium printing, durable bindings, and content we'd give our own kids." },
          ].map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="glass rounded-2xl p-6 h-full hover-lift">
                <div className="h-12 w-12 rounded-xl gradient-brand text-primary-foreground flex items-center justify-center">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display font-bold text-lg text-secondary">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="glass rounded-3xl p-10 md:p-14 grid md:grid-cols-3 gap-8 text-center">
          {[
            { stat: "10+", label: "Class levels covered" },
            { stat: "500+", label: "Orders delivered" },
            { stat: "20+", label: "Subjects & topics" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div>
                <div className="font-display text-5xl md:text-6xl font-extrabold text-gradient">{s.stat}</div>
                <div className="mt-2 text-muted-foreground font-medium">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
