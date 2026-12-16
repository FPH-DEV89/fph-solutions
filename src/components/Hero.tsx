"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

const FIELDS = [
  ["De", "FPH Solutions"],
  ["Pour", "Artisans et TPE"],
  ["Contenu", "Application web, SAV, site vitrine, automatisation et IA"],
  ["Devis", "Gratuit, sans engagement"],
] as const

// Decorative barcode: fixed bar widths, no data.
const BARS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2]

function barcode() {
  const rects: ReactNode[] = []
  let x = 0
  BARS.forEach((w, i) => {
    if (i % 2 === 0) rects.push(<rect key={i} x={x} width={w} height={24} fill="currentColor" />)
    x += w + 1
  })
  return { rects, width: x }
}

export default function Hero() {
  const reduce = useReducedMotion()
  const { rects, width } = barcode()

  return (
    <section className="bg-background pt-12 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h1 className="font-serif text-[3.75rem] font-extrabold leading-[0.95] tracking-[-0.01em] text-foreground sm:text-[5.5rem] lg:text-[6rem]">
            Solutions logicielles sur mesure
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
            Applications web sur mesure avec Next.js, React et TypeScript. Solutions SAV, sites vitrine, automatisation et IA.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <motion.a
              href="#contact"
              className="stamp"
              initial={reduce ? false : { opacity: 0, scale: 1.25 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              Demander un devis
            </motion.a>
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center text-base font-medium text-foreground underline decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              Voir mes projets
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <dl className="label-sheet p-6 sm:p-8">
            {FIELDS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-border py-3 first:pt-0">
                <dt className="font-serif text-lg font-bold uppercase tracking-[0.02em] text-muted">{k}</dt>
                <dd className="text-[17px] leading-snug text-foreground">{v}</dd>
              </div>
            ))}
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${width} 24`}
              preserveAspectRatio="none"
              className="mt-6 h-12 w-full text-foreground"
            >
              {rects}
            </svg>
          </dl>
        </div>
      </div>
    </section>
  )
}
