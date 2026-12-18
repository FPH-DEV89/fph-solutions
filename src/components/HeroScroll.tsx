"use client"

import { useRef } from "react"
import Image from "next/image"
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"
import Hero from "./Hero"
import { projects } from "@/data/projects"

// Vrais projets, vraies captures : le défilement fait avancer la vitrine.
const SLUGS = ["trackrma", "cmz", "gestion-epi", "sobe-plomberie"]
const slides = SLUGS.map((s) => projects.find((p) => p.slug === s)!)
const N = slides.length
const START = 0.28 // le défilement avant ce seuil sert à l'entrée de la fenêtre

function useSlideOpacity(p: MotionValue<number>, i: number) {
  const a = START + ((1 - START) * i) / N
  const b = START + ((1 - START) * (i + 1)) / N
  const f = 0.04
  // première slide visible dès le départ, dernière jamais masquée
  return useTransform(
    p,
    [a - f, a, b - f, b],
    [i === 0 ? 1 : 0, 1, 1, i === N - 1 ? 1 : 0],
  )
}

function Slide({ p, i }: { p: MotionValue<number>; i: number }) {
  const opacity = useSlideOpacity(p, i)
  const s = slides[i]
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <Image
        src={s.image!}
        alt={`${s.title}, ${s.subtitle}`}
        fill
        priority={i === 0}
        sizes="(max-width: 1152px) 100vw, 1152px"
        className="object-cover object-top"
      />
    </motion.div>
  )
}

export default function HeroScroll() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  // Relais volontaire : framer accélère en CSS un useTransform branché directement sur le scroll,
  // et ce mapping natif est faux dans un conteneur sticky (opacité qui remonte au défilement).
  const p = useMotionValue(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => p.set(v))

  const rotateX = useTransform(p, [0, START], [24, 0])
  const scale = useTransform(p, [0, START], [0.86, 1])
  const y = useTransform(p, [0, START], ["34vh", "0vh"])
  const headOpacity = useTransform(p, [0, START * 0.6], [1, 0])
  const headY = useTransform(p, [0, START * 0.6], [0, -48])

  if (reduce) return <Hero />

  return (
    <section ref={ref} className="relative h-[420vh] bg-background">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
        <motion.div
          className="absolute inset-x-0 top-[14vh] mx-auto max-w-3xl px-6 text-center"
          style={{ opacity: headOpacity, y: headY }}
        >
          <h1 className="font-serif text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[4rem] lg:text-[4.75rem]">
            Solutions logicielles sur mesure
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-[1.6] text-muted">
            Applications web avec Next.js, React et TypeScript. Solutions SAV, sites vitrine, automatisation et IA.
          </p>
          <a
            href="#contact"
            className="mt-7 inline-flex min-h-[48px] items-center rounded-lg bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Demander un devis gratuit
          </a>
        </motion.div>

        <div className="w-full max-w-5xl" style={{ perspective: 1400 }}>
          <motion.div style={{ rotateX, scale, y, transformOrigin: "50% 100%" }}>
            <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-surface shadow-[0_24px_60px_-24px_rgba(14,23,39,0.35)]">
              <div className="absolute inset-x-0 top-0 z-10 flex gap-2 border-b border-border bg-surface px-4 py-3" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>
              <div className="absolute inset-x-0 bottom-0 top-[37px]">
                {slides.map((_, i) => (
                  <Slide key={i} p={p} i={i} />
                ))}
              </div>
            </div>
            <div className="relative h-10">
              {slides.map((_, i) => (
                <SlideCaption key={i} p={p} i={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function SlideCaption({ p, i }: { p: MotionValue<number>; i: number }) {
  const opacity = useSlideOpacity(p, i)
  const s = slides[i]
  return (
    <motion.p className="absolute inset-x-0 top-0 pt-3 text-sm text-muted" style={{ opacity }}>
      <span className="font-semibold text-foreground">{s.title}</span>, {s.subtitle}
    </motion.p>
  )
}
