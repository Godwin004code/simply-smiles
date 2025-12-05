import { LeadIntakeForm } from "@/features/forms/lead-intake-form";
import { SectionHeader, SectionShell } from "@/components/site/section";
import { ServiceCard } from "@/components/site/cards";

const placementCards = [
  {
    title: "Career support",
    description:
      "Mentorship, coaching, onboarding guidance, and background verification for confident hiring.",
    bullets: [
      "Career development and coaching",
      "Role definition and onboarding support",
      "Reference and background checks",
    ],
  },
  {
    title: "Relocation & newcomers",
    description:
      "Resettlement assistance, logistics, orientation, and community onboarding to ease transitions.",
    bullets: [
      "Housing, utilities, and school setup guidance",
      "Logistics and move coordination",
      "Cultural orientation and integration",
    ],
  },
  {
    title: "Declutter & packing",
    description:
      "Hands-on declutter, organization, and packing services for homes and offices.",
    bullets: [
      "Assessment and planning",
      "Packing and organization",
      "Seasonal and move-day support",
    ],
  },
];

export default function PlacementsPage() {
  return (
    <div className="flex flex-col">
      <SectionShell>
        <SectionHeader
          eyebrow="Placements & supports"
          title="Career, relocation, and declutter support—designed to move you forward"
          description="We combine people-first counseling with practical logistics, so every transition feels guided."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {placementCards.map((card) => (
            <ServiceCard
              key={card.title}
              title={card.title}
              description={card.description}
              bullets={card.bullets}
              accent={card.title === "Declutter & packing" ? "accent" : "primary"}
            />
          ))}
        </div>
      </SectionShell>

      <SectionShell className="rounded-[28px] bg-muted/40">
        <div className="grid gap-8 md:grid-cols-3">
          <LeadIntakeForm
            title="Career support intake"
            context="Career"
            description="Tell us the role, timeline, and what you need help with (coaching, onboarding, verification)."
            options={[
              "Career coaching",
              "Onboarding guidance",
              "Background verification",
              "Mentorship",
            ]}
          />
          <LeadIntakeForm
            title="Relocation & newcomers"
            context="Relocation"
            description="Share your move timeline, destination, and what support you need."
            options={[
              "Housing & setup",
              "Logistics & packing",
              "Orientation & integration",
              "Newcomer mentorship",
            ]}
          />
          <LeadIntakeForm
            title="Declutter & packing request"
            context="Declutter"
            description="Describe the space, date, and level of support you want."
            options={[
              "Home declutter",
              "Office organization",
              "Move-day packing",
              "Seasonal deep clean",
            ]}
          />
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.15em] text-muted-foreground">
          We respond within 24 hours. Confidential and respectful of your space.
        </p>
      </SectionShell>
    </div>
  );
}

