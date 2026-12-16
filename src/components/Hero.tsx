"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="bg-background pt-12 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <h1 className="font-serif text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[4rem] lg:text-[4.75rem]">
            Solutions logicielles sur mesure
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
            Applications web sur mesure avec Next.js, React et TypeScript. Solutions SAV, sites vitrine, automatisation et IA.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center rounded-lg bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Demander un devis gratuit
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center text-base font-medium text-foreground underline decoration-border decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
            >
              Voir mes projets
            </a>
          </div>
        </div>

        <motion.figure
          className="mt-14 sm:mt-16"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/projets/trackrma"
            className="block overflow-hidden rounded-xl border border-border bg-surface shadow-[0_24px_60px_-24px_rgba(14,23,39,0.35)]"
          >
            <div className="flex items-center gap-2 border-b border-border px-4 py-3" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
            </div>
            <Image
              src="/projects/trackrma.webp"
              alt="Trackrma, application SAV développée par FPH Solutions"
              width={1600}
              height={900}
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="h-auto w-full"
            />
          </Link>
          <figcaption className="mt-3 text-sm text-muted">
            Trackrma, application SAV. Un projet réel livré par FPH Solutions.
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
