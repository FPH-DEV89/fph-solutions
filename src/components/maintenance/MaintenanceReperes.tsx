const REPERES = [
  {
    chiffre: "48 h ouvrées",
    label: "de prise en charge maximum, même sur le premier palier",
  },
  {
    chiffre: "1 a 8 h",
    label: "d'intervention incluses chaque mois selon la formule",
  },
  {
    chiffre: "30 jours",
    label: "de sauvegardes conservées, restauration sur demande",
  },
  {
    chiffre: "Sans astreinte le week-end",
    label: "c'est ce qui garde le tarif accessible",
    small: true,
  },
]

export default function MaintenanceReperes() {
  return (
    <section className="border-y border-border bg-surface py-14">
      <div className="mx-auto max-w-6xl px-6">
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REPERES.map((r) => (
            <div key={r.label} className="border-l border-border pl-5">
              <dd
                className={`font-serif font-medium text-foreground ${
                  r.small ? "text-xl leading-snug" : "text-3xl leading-none"
                }`}
              >
                {r.chiffre}
              </dd>
              <dt className="mt-2.5 text-sm leading-[1.55] text-muted">{r.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
