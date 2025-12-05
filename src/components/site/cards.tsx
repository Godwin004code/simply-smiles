import { cn } from "@/lib/utils";

type ServiceCardProps = {
  title: string;
  description: string;
  bullets: string[];
  accent?: "primary" | "accent";
};

export function ServiceCard({
  title,
  description,
  bullets,
  accent = "primary",
}: ServiceCardProps) {
  const pillBg =
    accent === "primary" ? "bg-primary/10 text-primary" : "bg-accent/20 text-foreground";
  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-border/70 bg-white/80 p-6 shadow-card">
      <span className={cn("inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold", pillBg)}>
        {title}
      </span>
      <p className="text-sm text-muted-foreground">{description}</p>
      <ul className="space-y-2 text-sm text-foreground/90">
        {bullets.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-primary/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type TestimonialCardProps = {
  quote: string;
  name: string;
  role?: string;
};

export function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-white/80 p-6 shadow-card">
      <p className="text-lg font-semibold text-foreground/90">“{quote}”</p>
      <div>
        <p className="text-sm font-semibold text-foreground">{name}</p>
        {role ? <p className="text-xs text-muted-foreground">{role}</p> : null}
      </div>
    </div>
  );
}

