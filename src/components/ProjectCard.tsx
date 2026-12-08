import Link from "next/link"
import Image from "next/image"
import type { Project } from "../data/projects"

export default function ProjectCard({
  project,
  className = "",
}: {
  project: Project
  className?: string
}) {
  const { slug, title, subtitle, description, tags, links, image, year } = project

  return (
    <article className={`flex h-full flex-col ${className}`}>
      <Link
        href={`/projets/${slug}`}
        className="block overflow-hidden rounded-md border border-border bg-surface"
      >
        <div className="relative aspect-video w-full">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted">
              {title}
            </div>
          )}
        </div>
      </Link>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl font-medium leading-snug tracking-[-0.01em] text-foreground">
            <Link
              href={`/projets/${slug}`}
              className="transition-colors hover:text-accent"
            >
              {title}
            </Link>
          </h3>
          <span className="shrink-0 text-sm text-muted">{year}</span>
        </div>

        {subtitle && (
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        )}

        <p className="mt-3 text-base leading-[1.6] text-muted line-clamp-2">
          {description}
        </p>

        {tags.length > 0 && (
          <p className="mt-4 text-xs text-muted">
            {tags.slice(0, 4).join(" · ")}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-5 pt-5">
          <Link
            href={`/projets/${slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
          >
            Voir le projet
            <span aria-hidden="true">→</span>
          </Link>

          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-sm text-muted transition-colors hover:text-foreground"
            >
              Code
            </a>
          )}

          {links.demo && (
            <a
              href={links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-sm text-muted transition-colors hover:text-foreground"
            >
              Démo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
