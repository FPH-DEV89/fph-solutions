export default function SocialProofSection() {
  return (
    <section className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Client Sector */}
          <div className="lg:col-span-4">
            <h2 className="text-sm text-muted">Ils me font confiance</h2>
            <p className="mt-3 font-serif text-2xl font-medium tracking-[-0.01em] text-foreground sm:text-3xl">
              Logistique &amp; Transport
            </p>
          </div>

          {/* Testimonial Quote */}
          <div className="lg:col-span-8">
            <blockquote className="border-l-2 border-accent pl-6 sm:pl-8">
              <p className="text-lg leading-[1.6] text-foreground sm:text-xl">
                «&nbsp;Trackrma nous a permis d&apos;automatiser et de simplifier considérablement le suivi de nos retours matériels. Nous avons gagné plus de 3 heures par semaine sur la saisie de données et la communication entre services. Une solution robuste et sur-mesure.&nbsp;»
              </p>
              <footer className="mt-6">
                <p className="text-sm font-medium text-foreground">
                  Responsable d&apos;Exploitation SAV
                </p>
                <p className="mt-0.5 text-sm text-muted">
                  Entreprise leader en logistique
                </p>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
