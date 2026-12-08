"use client"

import { motion, useReducedMotion } from "framer-motion"

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="bg-background pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <h1 className="font-serif font-medium text-[3.5rem] leading-[1.06] tracking-[-0.02em] text-foreground sm:text-[4.25rem] lg:text-[5rem]">
              Solutions logicielles sur mesure
            </h1>

            <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
              Applications web sur mesure avec Next.js, React et TypeScript. Solutions SAV, sites vitrine, automatisation et IA.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                Voir mes projets
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center text-base font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                Me contacter
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
