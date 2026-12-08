import type { SLALevel } from "@/data/sav"

interface Props {
  sla: SLALevel[]
}

export default function MaintenanceSLA({ sla }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="mb-12 max-w-2xl">
        <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
          Matrice des délais de prise en charge
        </h2>
        <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
          Le délai commence au moment ou le ticket est ouvert, pendant les horaires ouvrés.
        </p>
      </div>

      {/* Desktop : tableau */}
      <div className="hidden overflow-hidden rounded-md border border-border lg:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface">
              <th className="px-5 py-4 text-left font-medium text-foreground">Criticité</th>
              <th className="px-5 py-4 text-left font-medium text-foreground">Sérénité</th>
              <th className="px-5 py-4 text-left font-medium text-accent">Croissance</th>
              <th className="px-5 py-4 text-left font-medium text-foreground">Partenaire</th>
              <th className="px-5 py-4 text-left font-medium text-foreground">Objectif</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-background">
            {sla.map((level) => (
              <tr key={level.id}>
                <td className="px-5 py-5 align-top">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 shrink-0 rounded border px-2 py-0.5 font-mono text-xs ${
                        level.id === "P1"
                          ? "border-accent text-accent"
                          : "border-border text-muted"
                      }`}
                    >
                      {level.id}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{level.label}</p>
                      <p className="mt-1 max-w-xs text-xs leading-[1.55] text-muted">
                        {level.definition}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-5 align-top text-muted">{level.delais.serenite}</td>
                <td className="px-5 py-5 align-top font-medium text-foreground">{level.delais.croissance}</td>
                <td className="px-5 py-5 align-top text-muted">{level.delais.partenaire}</td>
                <td className="max-w-xs px-5 py-5 align-top text-xs leading-[1.55] text-muted">
                  {level.objectif}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile : liste par criticité */}
      <div className="space-y-4 lg:hidden">
        {sla.map((level) => (
          <div
            key={level.id}
            className="overflow-hidden rounded-md border border-border bg-background"
          >
            <div className="border-b border-border bg-surface px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-xs ${
                    level.id === "P1"
                      ? "border-accent text-accent"
                      : "border-border text-muted"
                  }`}
                >
                  {level.id}
                </span>
                <h3 className="font-serif text-lg font-medium text-foreground">{level.label}</h3>
              </div>
              <p className="mt-1.5 text-sm leading-[1.55] text-muted">{level.definition}</p>
            </div>
            <dl className="divide-y divide-border">
              {(["serenite", "croissance", "partenaire"] as const).map((p) => {
                const labels = {
                  serenite: "Sérénité",
                  croissance: "Croissance",
                  partenaire: "Partenaire",
                }
                return (
                  <div key={p} className="flex items-center justify-between px-5 py-3 text-sm">
                    <dt className={p === "croissance" ? "font-medium text-accent" : "text-muted"}>
                      {labels[p]}
                    </dt>
                    <dd className={p === "croissance" ? "font-medium text-foreground" : "text-foreground"}>
                      {level.delais[p]}
                    </dd>
                  </div>
                )
              })}
            </dl>
            <div className="border-t border-border bg-surface px-5 py-3">
              <p className="text-xs leading-[1.55] text-muted">{level.objectif}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
