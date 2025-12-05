import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/site/cards";
import { SectionHeader, SectionShell } from "@/components/site/section";
import { BookingForm } from "@/features/forms/booking-form";
import { serviceGroups } from "@/lib/content";

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      <SectionShell>
        <SectionHeader
          eyebrow="Our services"
          title="Comprehensive support for organizations and individuals"
          description="From HR to sales, personal care to digital solutions, we provide integrated services tailored to your goals."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {serviceGroups.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              bullets={service.bullets}
              accent={service.id === "personal" ? "accent" : "primary"}
            />
          ))}
        </div>
        <div className="mt-6 flex gap-3">
          <Button>Talk to an expert</Button>
          <Button variant="secondary" asChild>
            <a href="#book">Book a session</a>
          </Button>
        </div>
      </SectionShell>

      <SectionShell id="book" className="rounded-[28px] bg-muted/40">
        <div className="space-y-8">
          <div className="space-y-4">
            <SectionHeader
              eyebrow="Ready to start?"
              title="Pick a service, date, and time"
              description="No login or payment needed. We confirm within 24 hours."
            />
            <ul className="space-y-2 text-sm text-foreground/90">
              {[
                "HR operations, audits, and background checks",
                "Sales and marketing strategy or activations",
                "Companionship, counseling, and newcomer support",
                "Digital build or automation consult",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              Confidential. 24-hour complaint response.
            </p>
          </div>
          <BookingForm />
        </div>
      </SectionShell>
    </div>
  );
}

