"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import type { Project } from "@/data/projects"

interface ProjectCarouselProps {
  projects: Project[]
}

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const track = useRef<HTMLUListElement>(null)
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 })

  if (!projects || projects.length === 0) return null

  // Touch swipe is native (scroll-snap); mouse needs this handler.
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || !track.current) return
    drag.current = { active: true, moved: false, startX: e.clientX, startLeft: track.current.scrollLeft }
    track.current.style.scrollSnapType = "none"
  }
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current
    if (!d.active || !track.current) return
    const dx = e.clientX - d.startX
    if (Math.abs(dx) > 5) d.moved = true
    track.current.scrollLeft = d.startLeft - dx
  }
  const endDrag = () => {
    if (!drag.current.active || !track.current) return
    drag.current.active = false
    track.current.style.scrollSnapType = ""
  }
  const blockClickAfterDrag = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      drag.current.moved = false
    }
  }
  const step = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <div role="region" aria-roledescription="carrousel" aria-label="Projets">
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Faire défiler les projets"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={blockClickAfterDrag}
        className="-mx-6 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <li
            key={project.slug}
            className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[48%]"
          >
            <article className="select-none">
              <Link
                href={`/projets/${project.slug}`}
                draggable={false}
                className="block overflow-hidden rounded-xl border border-border bg-surface"
              >
                <div className="relative aspect-video w-full">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 60vw, 560px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-muted">
                      {project.title}
                    </div>
                  )}
                </div>
              </Link>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl font-semibold tracking-[-0.02em] text-foreground">
                  {project.title}
                </h3>
                <span className="text-sm text-muted">{project.year}</span>
              </div>
              <p className="mt-1 text-[17px] leading-[1.5] text-muted">{project.subtitle}</p>
              <Link
                href={`/projets/${project.slug}`}
                draggable={false}
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
              >
                Voir le projet
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex gap-3">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => step(dir)}
            aria-label={dir === -1 ? "Projet précédent" : "Projet suivant"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-surface"
          >
            <span aria-hidden="true">{dir === -1 ? "←" : "→"}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
