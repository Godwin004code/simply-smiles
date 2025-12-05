import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroProps = {
  title: string;
  subtitle: string;
  bullets?: string[];
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  className?: string;
};

export function Hero({
  title,
  subtitle,
  bullets = [],
  primaryCta,
  secondaryCta,
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        "gradient-hero relative overflow-hidden border-b border-border/60",
        className
      )}
    >
      <div className="container grid gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            People-first, every time
          </p>
          <h1 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
          {bullets.length ? (
            <ul className="grid gap-2 text-sm text-foreground/90 sm:grid-cols-2">
              {bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 rounded-md bg-white/70 p-2 shadow-sm ring-1 ring-border/60 backdrop-blur"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="flex flex-wrap gap-3">
            {primaryCta ? (
              <Button asChild size="lg" className="shadow-lg">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            ) : null}
            {secondaryCta ? (
              <Button asChild variant="secondary" size="lg">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            ) : null}
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
            Confidential. Responsive. 24-hour complaint response.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-white/80 p-6 shadow-card">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -left-6 bottom-2 h-16 w-16 rounded-full bg-accent/40 blur-2xl" />
          <div className="relative space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Trusted since 2006
            </p>
            <p className="text-2xl font-semibold text-foreground">
              80+ years combined expertise across HR, sales, personal care, and
              digital solutions.
            </p>
            <p className="text-sm text-muted-foreground">
              Smiles Services Limited supports individuals and organizations with
              HR, business development, marketing, personal care, verification,
              and digital experiences that keep people at the center.
            </p>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Response", value: "24 hrs" },
                { label: "Locations", value: "Mississauga / Brampton" },
                { label: "Since", value: "2006" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg bg-primary/5 px-3 py-2 text-sm font-semibold text-primary"
                >
                  <div className="text-lg">{item.value}</div>
                  <div className="text-[11px] font-medium uppercase tracking-wide text-primary/80">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

