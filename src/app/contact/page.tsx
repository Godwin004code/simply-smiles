import { LeadIntakeForm } from "@/features/forms/lead-intake-form";
import { SectionHeader, SectionShell } from "@/components/site/section";
import { locations } from "@/lib/content";

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <SectionShell>
        <SectionHeader
          eyebrow="Contact"
          title="Talk to Simply Smiles"
          description="Call, email, or send a note. We respond within 24 hours to every inquiry or complaint."
        />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {locations.map((location) => (
            <div
              key={location.city}
              className="rounded-2xl border border-border/70 bg-white/90 p-5 shadow-card"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {location.city}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Phone: {location.phones.join(" / ")}
              </p>
              <p className="text-sm text-muted-foreground">Email: {location.email}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                24-hour complaint response guarantee.
              </p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="rounded-[28px] bg-muted/40">
        <LeadIntakeForm
          title="Send us a message"
          context="Contact"
          description="Share what you need—HR, personal care, sales/marketing, or digital support."
          options={[
            "HR & Business Development",
            "Sales & Marketing",
            "Personal Care / Counseling",
            "Digital Solutions",
            "Complaint / Feedback",
          ]}
        />
      </SectionShell>
    </div>
  );
}

