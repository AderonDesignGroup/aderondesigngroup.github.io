import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CapabilityGrid, FounderVisual } from "@/components/site/Capabilities";
import { PageHero } from "@/components/site/PageHero";
import { LicensedReview } from "@/components/site/LicensedReview";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { pageMeta } from "@/lib/site";
import { teamPageFounder, teamProfessionals } from "@/lib/team";

export const Route = createFileRoute("/team")({
  head: () =>
    pageMeta({
      title: "Our Team & Capabilities",
      description:
        "ADERON Design Group is led by founder Abdulhakim and coordinates architectural, civil, structural, mechanical, electrical, plumbing, CAD/BIM and permit drawing work.",
      path: "/team",
    }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="The People Behind Every Detail."
        intro="Led by our founder, ADERON coordinates the disciplines your project needs so every sheet in your package reflects the same decisions."
        crumbs={[{ label: "Our Team" }]}
      />

      <section className="section-y">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="relative corner-marks">
            <FounderVisual founder={teamPageFounder} />
          </Reveal>
          <div>
            <span className="eyebrow text-royal">Founder</span>
            <h2 className="mt-3 text-5xl font-extrabold text-foreground sm:text-6xl">{teamPageFounder.name}</h2>
            <p className="mt-3 text-xl font-semibold text-royal">{teamPageFounder.role}</p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{teamPageFounder.bio}</p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{teamPageFounder.scope}</p>
            <Button asChild className="mt-8">
              <Link to="/contact">
                Contact Abdulhakim <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeading
            eyebrow="Engineering professionals"
            title="Specialist Expertise. Coordinated Delivery."
            intro="Project-specific civil and structural coordination, with professional review and sealed work provided where required and subject to confirmation."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {teamProfessionals.map((person, index) => (
              <Reveal key={person.name} delay={index * 80}>
                <article className="grid h-full overflow-hidden border border-border bg-card sm:grid-cols-[0.85fr_1.15fr]">
                  <div className="relative min-h-72 overflow-hidden bg-navy blueprint-grid">
                    {person.photo ? (
                      <img
                        src={person.photo}
                        alt={person.imageAlt}
                        loading="lazy"
                        width={1264}
                        height={1936}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="grid h-full min-h-72 place-items-center p-8 text-primary-foreground">
                        <person.icon className="h-14 w-14 opacity-80" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <p className="eyebrow text-royal">{person.role}</p>
                    <h3 className="mt-3 text-2xl font-bold leading-tight text-foreground">{person.name}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{person.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site">
          <SectionHeading
            eyebrow="Multidisciplinary capabilities"
            title="One Coordinated Team. Multiple Disciplines."
            intro="Each discipline is scoped to your project and coordinated through one point of contact. Where a discipline requires a licensed professional, that work is handled by qualified professionals authorized in your state."
          />
          <div className="mt-12">
            <CapabilityGrid />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeading
            eyebrow="Qualifications & licensed review"
            title="How sealed and stamped work is handled."
            intro="Many projects need drawings reviewed and sealed by a licensed professional. Here's how we approach it."
          />
          <LicensedReview className="mt-10" />
        </div>
      </section>

      <section className="section-y">
        <div className="container-site flex flex-col items-start justify-between gap-8 border border-border p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Let's Talk About Your Project.</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Tell us what you're planning — we'll review it and get back to you with next steps.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/contact">
              Contact Our Team <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
