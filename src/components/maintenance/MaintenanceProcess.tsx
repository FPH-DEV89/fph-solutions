import type { ProcessStep } from "@/data/sav"

interface Props {
  steps: ProcessStep[]
}

export default function MaintenanceProcess({ steps }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="mb-12 max-w-2xl">
        <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
          Du ticket à la clôture, en 5 étapes
        </h2>
      </div>

      <ol className="divide-y divide-border border-y border-border">
        {steps.map((step, i) => (
          <li
            key={step.titre}
            className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8"
          >
            <div className="flex items-baseline gap-4 sm:col-span-5">
              <span className="text-sm text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-2xl font-medium text-foreground">
                {step.titre}
              </h3>
            </div>
            <p className="text-[17px] leading-[1.6] text-muted sm:col-span-7">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
