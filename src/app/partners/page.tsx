import { LeadIntakeForm } from "@/features/forms/lead-intake-form";
import { SectionHeader, SectionShell } from "@/components/site/section";
import { ServiceCard } from "@/components/site/cards";

const partnerHighlights = [
  "Referral to legal, medical, and NGO partners for specialized support.",
  "Confidential chat and counseling community—a listening ear when people need it.",
  "Verification and KYC services to reduce risk for employers and partners.",
  "Non-medical companionship, career support, and relocation help.",
];

export default function PartnersPage() {
  return (
    <div className="flex flex-col">
      <SectionShell>
        <SectionHeader
          eyebrow="Partners & volunteers"
          title="Join our network of trusted partners and volunteers"
          description="We connect clients to legal, medical, NGO, and specialist partners. Volunteers help us maintain a supportive listening community."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {partnerHighlights.map((item) => (
            <div
              key={item}
              className="flex gap-3 rounded-xl border border-border/70 bg-white/90 p-4 shadow-sm"
            >
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="text-sm text-foreground/90">{item}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="rounded-[28px] bg-muted/40">
        <div className="grid gap-8 md:grid-cols-2">
          <LeadIntakeForm
            title="Become a partner"
            context="Partners"
            description="Tell us your area (legal, medical, NGO, corporate support) and how we can collaborate."
            options={["Legal", "Medical", "NGO / Social Impact", "Corporate services", "Other"]}
          />
          <LeadIntakeForm
            title="Volunteer with us"
            context="Volunteers"
            description="Share your interest areas—listening support, mentorship, training, or operations."
            options={[
              "Listening / chat support",
              "Mentorship",
              "Training facilitation",
              "Operations & logistics",
            ]}
          />
        </div>
      </SectionShell>

      <SectionShell>
        <SectionHeader
          eyebrow="Impact areas"
          title="How we serve together"
          description="Every partner engagement is confidential and focused on measurable outcomes."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <ServiceCard
            title="Referral routing"
            description="We direct clients to the right legal, medical, or NGO partner and keep communication transparent."
            bullets={["Clear intake notes", "Fast triage", "Feedback loops on outcomes"]}
          />
          <ServiceCard
            title="Verification support"
            description="Background checks, KYC, and document validation to reduce risk across engagements."
            bullets={["Education & employment checks", "Address confirmations", "Reference validation"]}
          />
          <ServiceCard
            title="Heart group"
            description="A supportive chat and counseling community—partners can plug in with expertise and resources."
            bullets={["Confidential sessions", "Escalation to specialists", "24-hr complaint response"]}
            accent="accent"
          />
        </div>
      </SectionShell>
    </div>
  );
}

