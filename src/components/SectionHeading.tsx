import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <div className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
        {eyebrow && (
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary">{title}</h2>
        {description && <p className="mt-3 text-muted-foreground">{description}</p>}
        {children}
      </div>
    </Reveal>
  );
}
