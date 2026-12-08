import Link from "next/link"
import Image from "next/image"
import type { Project } from "@/data/projects"

interface ProjectCarouselProps {
  projects: Project[]
}

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  if (!projects || projects.length === 0) {
    return null
  }

  return (
    <div className="divide-y divide-border border-t border-border">
      {projects.map((project, index) => {
        const isReversed = index % 2 === 1
        const numberLabel = String(index + 1).padStart(2, "0")

        return (
          <article
            key={project.slug}
            className="grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            {/* Screenshot */}
            <div className={isReversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
              <Link
                href={`/projets/${project.slug}`}
                className="group block overflow-hidden rounded-md border border-border bg-surface"
              >
                <div className="relative aspect-video w-full">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-muted">
                      {project.title}
                    </div>
                  )}
                </div>
              </Link>
            </div>

            {/* Editorial Copy */}
            <div className={isReversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}>
              <p className="text-sm text-muted">
                {numberLabel} — {project.year}
              </p>

              <h3 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-4xl">
                <Link
                  href={`/projets/${project.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-3 text-[17px] leading-[1.6] text-muted line-clamp-2">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link
                  href={`/projets/${project.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
                >
                  Voir le projet
                  <span aria-hidden="true">→</span>
                </Link>

                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Démo
                  </a>
                )}

                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Code
                  </a>
                )}
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
