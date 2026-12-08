import Link from "next/link"

export default function MaintenanceHero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-4 sm:pb-24">
      <div className="max-w-3xl">
        <h1 className="font-serif text-[2.75rem] font-medium leading-[1.08] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[4rem]">
          Votre site est livré.
          <br />
          Je reste responsable de la suite.
        </h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
          Un site livré n&apos;est pas un site abandonné. Je prends en charge les mises à jour,
          les sauvegardes, la surveillance et les corrections, avec un délai de prise en charge
          qui s&apos;adapte à l&apos;urgence de votre situation.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <Link
            href="#ticket"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Ouvrir un ticket
          </Link>
          <Link
            href="#formules"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
          >
            Voir les formules
          </Link>
        </div>
      </div>
    </section>
  )
}
