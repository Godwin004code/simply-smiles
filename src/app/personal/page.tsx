import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/site/cards";
import { SectionHeader, SectionShell } from "@/components/site/section";
import { BookingForm } from "@/features/forms/booking-form";
import { personalSupportCards, resources } from "@/lib/content";

export default function PersonalPage() {
  return (
    <div className="flex flex-col">
      <SectionShell>
        <SectionHeader
          eyebrow="Smiles Personal Page"
          title="Your space for care, mentorship, and quick bookings"
          description="No login needed today—just pick what you need, share a few details, and we’ll confirm within 24 hours."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {personalSupportCards.map((card) => (
            <ServiceCard
              key={card.title}
              title={card.title}
              description={card.description}
              bullets={[]}
              accent="accent"
            />
          ))}
        </div>
      </SectionShell>

      <SectionShell className="rounded-[28px] bg-muted/40">
        <div className="space-y-8">
          <div className="space-y-4">
            <SectionHeader
              eyebrow="Book care"
              title="Companionship, counseling, or relocation help"
              description="Share your preferred date and time—we’ll pair you with the right specialist."
            />
            <div className="rounded-2xl border border-border/70 bg-white/90 p-4 shadow-sm">
              <p className="text-sm font-semibold text-foreground">
                What you can request
              </p>
              <ul className="mt-2 space-y-2 text-sm text-foreground/90">
                {[
                  "Non-medical companionship for seniors or loved ones",
                  "Counseling or mentorship sessions (phone/virtual)",
                  "Career coaching, relocation, or declutter support",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Confidential. 24-hour complaint response.
              </p>
            </div>
          </div>
          <BookingForm />
        </div>
      </SectionShell>

      <SectionShell>
        <SectionHeader
          eyebrow="Resources"
          title="Helpful reads and tools"
          description="A few quick takes from our team to help you navigate relationships, wellness, and transitions."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {resources.map((resource) => (
            <div
              key={resource.title}
              className="rounded-2xl border border-border/70 bg-white p-5 shadow-card"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {resource.tag}
              </p>
              <p className="mt-2 text-lg font-semibold text-foreground">
                {resource.title}
              </p>
              <p className="text-sm text-muted-foreground">{resource.summary}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Button variant="ghost">See more soon</Button>
        </div>
      </SectionShell>
    </div>
  );
}

