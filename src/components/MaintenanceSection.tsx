import Link from "next/link"
import { paliers } from "@/data/sav"

export default function MaintenanceSection() {
  return (
    <section className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
            Votre site livré, je reste disponible
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
            Mises à jour, sauvegardes, corrections, petites évolutions — je m&apos;occupe
            de la maintenance pendant que vous vous concentrez sur votre activité.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {paliers.map((palier) => (
            <div
              key={palier.id}
              className={`flex flex-col rounded-md border p-6 sm:p-7 ${
                palier.highlight
                  ? "border-accent bg-background"
                  : "border-border bg-background"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl font-medium tracking-[-0.01em] text-foreground">
                  {palier.nom}
                </h3>
                {palier.highlight && palier.highlightLabel && (
                  <span className="text-xs font-medium text-accent">
                    {palier.highlightLabel}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm leading-[1.6] text-muted">
                {palier.accroche}
              </p>

              <div className="mt-6 border-t border-border pt-5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl font-medium text-foreground">
                    {palier.prixMensuel} €
                  </span>
                  <span className="text-sm text-muted">HT / mois</span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Ou {palier.prixAnnuel} € HT / an (2 mois offerts)
                </p>
              </div>

              <p className="mt-4 text-sm text-muted">
                Prise en charge : <strong className="font-medium text-foreground">{palier.reactivite}</strong>
              </p>

              <Link
                href="/maintenance#ticket"
                className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                  palier.highlight
                    ? "bg-accent text-accent-foreground hover:bg-accent-hover"
                    : "border border-border text-foreground hover:border-foreground hover:bg-surface"
                }`}
              >
                Ouvrir un ticket
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/maintenance"
            className="inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
          >
            Voir toutes les formules et le détail des SLA
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
