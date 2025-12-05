import { SectionHeader, SectionShell } from "@/components/site/section";
import { resources } from "@/lib/content";

export default function ResourcesPage() {
  return (
    <div className="flex flex-col">
      <SectionShell>
        <SectionHeader
          eyebrow="Resources"
          title="Guides, notes, and field learnings"
          description="Short reads to help you strengthen teams, sales motion, and personal wellbeing."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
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
        <p className="mt-6 text-sm text-muted-foreground">
          More resources coming soon: templates, checklists, and how-to guides across HR,
          marketing, and personal care.
        </p>
      </SectionShell>
    </div>
  );
}

