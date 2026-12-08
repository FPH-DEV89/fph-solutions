interface Props {
  inclus: string[]
  exclus: string[]
}

export default function MaintenanceInclusions({ inclus, exclus }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="mb-12 max-w-2xl">
        <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
          Ce qui est couvert — et ce qui ne l&apos;est pas
        </h2>
        <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
          La maintenance a un périmètre clair. Pas de surprise, pas de refus non motivé.
        </p>
      </div>

      <div className="grid gap-10 border-t border-border pt-10 sm:grid-cols-2 lg:gap-16">
        {/* Inclusions */}
        <div>
          <h3 className="font-serif text-2xl font-medium text-foreground">
            Ce qui est inclus
          </h3>
          <ul className="mt-6 space-y-3">
            {inclus.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-[1.6] text-foreground">
                <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exclusions */}
        <div>
          <h3 className="font-serif text-2xl font-medium text-foreground">
            Hors périmètre
          </h3>
          <p className="mt-2 text-sm leading-[1.55] text-muted">
            Ces sujets se traitent par devis séparé. Tout est transparent avant de commencer.
          </p>
          <ul className="mt-5 space-y-3">
            {exclus.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-[1.6] text-muted">
                <span className="mt-0.5 shrink-0 text-muted" aria-hidden="true">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
