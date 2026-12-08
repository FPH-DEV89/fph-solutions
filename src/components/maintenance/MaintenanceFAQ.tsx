import type { FAQItem } from "@/data/sav"

interface Props {
  items: FAQItem[]
}

export default function MaintenanceFAQ({ items }: Props) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, i) => (
        <details key={i} className="group py-2">
          <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-left select-none [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-xl font-medium text-foreground sm:text-[22px]">
              {item.question}
            </span>
            <svg
              className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </summary>
          <div className="pb-5 pr-8">
            <p className="text-[17px] leading-[1.6] text-muted">
              {item.reponse}
            </p>
          </div>
        </details>
      ))}
    </div>
  )
}
