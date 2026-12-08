import Link from "next/link"
import type { Palier } from "@/data/sav"

interface Props {
  paliers: Palier[]
}

export default function MaintenancePaliers({ paliers }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="mb-12 max-w-2xl">
        <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
          Choisissez votre niveau de sérénité
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {paliers.map((palier) => (
          <div
            key={palier.id}
            className={`flex flex-col rounded-md border p-6 sm:p-7 ${
              palier.highlight
                ? "border-accent bg-surface"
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
                Ou {palier.prixAnnuel} € HT / an —{" "}
                <span className="font-medium text-accent">2 mois offerts</span>
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-border py-4 text-xs">
              <div>
                <dt className="text-muted">Heures incluses</dt>
                <dd className="mt-0.5 font-medium text-foreground">{palier.heuresIncluses}</dd>
              </div>
              <div>
                <dt className="text-muted">Prise en charge</dt>
                <dd className="mt-0.5 font-medium text-foreground">{palier.reactivite}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-muted">Engagement</dt>
                <dd className="mt-0.5 font-medium text-foreground">{palier.engagement}</dd>
              </div>
            </dl>

            <ul className="mt-6 flex-1 space-y-2.5">
              {palier.inclus.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.55] text-muted">
                  <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="#ticket"
              className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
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
    </div>
  )
}
