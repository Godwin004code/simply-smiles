import { SectionHeader, SectionShell } from "@/components/site/section";
import { ServiceCard } from "@/components/site/cards";
import { values, serviceGroups } from "@/lib/content";

const goals = [
  "Simplify clients’ entry to market with thoughtful strategy.",
  "Manage HR and business development with ownership across teams.",
  "Identify mutually beneficial strategies for clients and partners.",
  "Lead services with innovation and technology for productivity.",
  "Educate clients and teams for continuous growth.",
  "Synchronize processes and handhold clients toward success.",
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <SectionShell>
        <SectionHeader
          eyebrow="About Simply Smiles"
          title="People-oriented, multidimensional, and focused on lasting relationships"
          description="Founded in 2006, Simply Smiles Services Limited delivers HR, business development, sales and marketing, personal care, and digital solutions with confidentiality and warmth."
        />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Vision
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Empower individuals, create smiles, build and sustain relationships, making
              a positive impact on society.
            </p>
          </div>
          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Mission
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Be the trusted partner of choice, delivering transformative solutions that
              help people and organizations thrive with integrity, innovation, and a
              commitment to satisfaction.
            </p>
          </div>
          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Promise
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Confidential, responsive, and empathetic. Every experience should end with
              a smile.
            </p>
          </div>
        </div>
      </SectionShell>

      <SectionShell className="rounded-[28px] bg-muted/40">
        <SectionHeader
          eyebrow="Goals"
          title="Our goals guide every engagement"
          description="Structured to smooth daily experiences, lift operational excellence, and keep people at the center."
        />
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {goals.map((goal) => (
            <div
              key={goal}
              className="flex gap-3 rounded-xl border border-border/60 bg-white/90 p-4 shadow-sm"
            >
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="text-sm text-foreground/90">{goal}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell>
        <SectionHeader
          eyebrow="Core values"
          title="Principles that shape how we serve"
          description="Inclusion, partnership, and accountability are baked into every interaction."
        />
        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value}
              className="rounded-xl border border-border/70 bg-white/90 px-4 py-3 text-sm font-semibold text-foreground shadow-sm"
            >
              {value}
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell>
        <SectionHeader
          eyebrow="Leadership approach"
          title="Experienced teams with over 80 years combined expertise"
          description="Human resource management, business development, sales and marketing, people and relationship management—delivered by dedicated professionals."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {serviceGroups.slice(0, 3).map((item) => (
            <ServiceCard
              key={item.id}
              title={item.title}
              description={item.description}
              bullets={item.bullets.slice(0, 3)}
              accent={item.id === "personal" ? "accent" : "primary"}
            />
          ))}
        </div>
      </SectionShell>
    </div>
  );
}

