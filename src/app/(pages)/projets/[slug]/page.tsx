import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { projects } from "@/data/projects";

const categoryLabel: Record<string, string> = {
  app: "Application",
  tool: "Outil",
  site: "Site vitrine",
  ai: "IA",
};

// ─── generateMetadata ──────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Projet introuvable" };

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `${SITE_URL}/projets/${slug}` },
    openGraph: { url: `${SITE_URL}/projets/${slug}` },
  };
}

// ─── Page ───────────────────────────────────────────────────────────

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://fph-solutions.com" },
      { "@type": "ListItem", position: 2, name: "Projets", item: "https://fph-solutions.com/projets" },
      { "@type": "ListItem", position: 3, name: project.title },
    ],
  }

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory:
      project.category === "site" ? "WebApplication" : "BusinessApplication",
    operatingSystem: "Web",
    url: project.links.demo ?? `https://fph-solutions.com/projets/${project.slug}`,
    ...(project.image
      ? { screenshot: `https://fph-solutions.com${project.image}` }
      : {}),
    creator: {
      "@type": "Organization",
      name: "FPH Solutions",
      url: "https://fph-solutions.com",
    },
    datePublished: `${project.year}-01-01`,
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Back link */}
      <div className="mx-auto max-w-4xl px-6 pt-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <Link
          href="/projets"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden="true">←</span>
          Retour aux projets
        </Link>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-10 pt-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <span>{categoryLabel[project.category] ?? project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>
            {project.tags.length} tag{project.tags.length > 1 ? "s" : ""}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg text-muted sm:text-xl">{project.subtitle}</p>
      </section>

      {/* Image de projet — capture pleine page quand dispo */}
      {project.image && (
        <section className="mx-auto max-w-4xl px-6 pb-12">
          <div
            className={`overflow-hidden rounded-md border border-border bg-surface ${
              project.imageFull ? "" : "relative aspect-video"
            }`}
          >
            <Image
              src={project.imageFull ?? project.image}
              alt={project.title}
              {...(project.imageFull
                ? { width: 1100, height: 720, className: "h-auto w-full" }
                : { fill: true, className: "object-cover" })}
              priority
            />
          </div>
        </section>
      )}

      {/* Description longue */}
      <section className="mx-auto max-w-4xl px-6 pb-16">
        {project.longDescription.split("\n\n").map((paragraph, i) => (
          <p
            key={i}
            className="mb-5 text-[17px] leading-[1.65] text-foreground last:mb-0 sm:text-[18px]"
          >
            {paragraph}
          </p>
        ))}
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-4xl border-t border-border px-6 py-12">
        <h2 className="mb-6 font-serif text-2xl font-medium tracking-[-0.01em] text-foreground sm:text-3xl">
          Points clés
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {project.highlights.map((h, i) => (
            <li
              key={i}
              className="flex items-start gap-3 border-l-2 border-accent pl-4 text-base leading-[1.55] text-muted"
            >
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tags */}
      <section className="mx-auto max-w-4xl border-t border-border px-6 py-12">
        <h2 className="mb-4 text-sm font-medium text-muted">
          Technologies
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-border bg-surface px-3 py-1 text-sm text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Links */}
      <section className="mx-auto max-w-4xl border-t border-border px-6 pb-24 pt-12">
        <h2 className="mb-5 text-sm font-medium text-muted">
          Liens
        </h2>
        <div className="flex flex-wrap gap-4">
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Démo live
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              Code source
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
