import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { projects } from "@/data/projects";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Découvrez mes projets : applications SAV, sites vitrine, outils de productivité et solutions d'automatisation.",
  alternates: { canonical: `${SITE_URL}/projets` },
  openGraph: { url: `${SITE_URL}/projets` },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-foreground sm:text-5xl">
            Mes projets
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
            Applications métier, sites vitrine, outils de productivité — chaque
            projet est pensé pour être performant, maintenable et visuellement
            soigné.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <ProjectGrid projects={projects} />
      </section>
    </div>
  );
}
