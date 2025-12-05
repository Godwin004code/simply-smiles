import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/site/hero";
import { ServiceCard, TestimonialCard } from "@/components/site/cards";
import { SectionHeader, SectionShell } from "@/components/site/section";
import { BookingForm } from "@/features/forms/booking-form";
import { LeadIntakeForm } from "@/features/forms/lead-intake-form";
import {
  personalSupportCards,
  resources,
  serviceGroups,
  testimonials,
} from "@/lib/content";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero
        title="Trusted HR, personal care, and digital solutions that keep people smiling."
        subtitle="Since 2006, Simply Smiles has delivered HR and business development, sales and marketing, personal care, and digital services with confidentiality and a 24-hour response promise."
        bullets={[
          "HR operations, audits, and background checks",
          "Sales and marketing activations with measurable lift",
          "Companionship, counseling, and relocation support",
          "Digital experiences: web/app, subscriptions, automation",
        ]}
        primaryCta={{ href: "/services", label: "Book a session" }}
        secondaryCta={{ href: "/contact", label: "Talk to us" }}
      />

      <SectionShell>
        <SectionHeader
          eyebrow="What we do"
          title="A single partner for business, people, and personal support"
          description="We simplify operations, elevate customer experience, and stand beside individuals with care and responsiveness."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceGroups.slice(0, 3).map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              bullets={service.bullets.slice(0, 4)}
              accent={service.id === "personal" ? "accent" : "primary"}
            />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/services">View all services</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/placements">Placements & supports</Link>
          </Button>
        </div>
      </SectionShell>

      <SectionShell className="rounded-[28px] bg-muted/40">
        <div className="space-y-8">
          <div className="space-y-4">
            <SectionHeader
              eyebrow="Book now"
              title="Schedule a phone or virtual session—no login required"
              description="Choose your service, date, and time. We confirm within 24 hours and keep every conversation confidential."
            />
            <ul className="space-y-2 text-sm text-foreground/90">
              {[
                "HR & business development clinics",
                "Sales and marketing strategy calls",
                "Companionship and counseling",
                "Relocation and declutter support",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              24-hour complaint response | Confidential interactions
            </p>
          </div>
          <div className="w-full">
            <BookingForm className="w-full" />
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <SectionHeader
          eyebrow="Personal care"
          title="Support that keeps people connected and thriving"
          description="From companionship to counseling and relocation support, our team walks with you."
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

      <SectionShell>
        <SectionHeader
          eyebrow="Trusted by clients"
          title="Real outcomes, delivered with empathy"
          description="What partners and families say about working with Simply Smiles."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} {...item} />
          ))}
        </div>
      </SectionShell>

      <SectionShell className="rounded-[28px] bg-primary/5">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-4">
            <SectionHeader
              eyebrow="Resources"
              title="Guides for better teams, stronger sales, and healthier lives"
              description="Articles and notes from our field work across HR, marketing, and personal care."
            />
            <div className="grid gap-4">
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
            <Button asChild variant="ghost">
              <Link href="/resources">See more resources</Link>
            </Button>
          </div>
          <LeadIntakeForm
            title="Need something specific?"
            context="Quick question"
            description="Tell us what you’re looking for and we’ll route you to the right expert."
            options={[
              "HR & Business Development",
              "Sales & Marketing",
              "Personal Care & Counseling",
              "Digital Solutions",
              "Relocation / Declutter",
            ]}
          />
        </div>
      </SectionShell>
    </div>
  );
}
