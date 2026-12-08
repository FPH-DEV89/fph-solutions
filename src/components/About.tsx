import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
            Qui se cache derrière FPH Solutions ?
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Bio & Stats (7/12 left) */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            <div className="space-y-5 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
              <p>
                Bonjour ! Je m&apos;appelle <strong className="font-medium text-foreground">Florian Philibert</strong>. Passionné de technologie et de développement informatique, j&apos;ai fondé <strong className="font-medium text-foreground">FPH Solutions</strong> pour accompagner les entreprises dans la création d&apos;applications web performantes, robustes et à forte valeur ajoutée.
              </p>
              <p>
                Fort d&apos;un parcours technique solide incluant la conception d&apos;applications logistiques critiques pour des acteurs majeurs (notamment la gestion des retours SAV), je me spécialise aujourd&apos;hui dans l&apos;écosystème <strong className="font-medium text-foreground">Next.js, React et TypeScript</strong>.
              </p>
              <p>
                Mon approche privilégie la rigueur de développement, des interfaces fluides au pixel près (inspirées du design moderne et interactif) et une architecture propre qui garantit la scalabilité de vos projets sur le long terme.
              </p>
            </div>

            {/* Key stats */}
            <dl className="grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <dt className="text-sm text-muted">Années d&apos;expérience</dt>
                <dd className="mt-1 font-serif text-3xl font-medium text-foreground sm:text-4xl">3+</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Projets livrés</dt>
                <dd className="mt-1 font-serif text-3xl font-medium text-foreground sm:text-4xl">15+</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">De satisfaction</dt>
                <dd className="mt-1 font-serif text-3xl font-medium text-foreground sm:text-4xl">100%</dd>
              </div>
            </dl>
          </div>

          {/* Portrait (5/12 right) */}
          <div className="lg:col-span-5 lg:pl-6">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md border border-border bg-surface">
              <Image
                src="/images/florian-philibert.webp"
                alt="Florian Philibert - Développeur Full-Stack"
                fill
                sizes="(max-width: 1024px) 100vw, 384px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
