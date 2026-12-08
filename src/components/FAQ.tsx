import { faqItems } from "@/data/projects"
import Link from "next/link"

// Routes internes citées en texte dans les réponses de la FAQ : on les rend
// cliquables pour éviter une référence morte (ex. « page /maintenance »).
const INTERNAL_ROUTES = ["/maintenance", "/projets", "/blog"]

function renderAnswer(text: string) {
  return text.split(/(\/maintenance|\/projets|\/blog)/g).map((part, i) =>
    INTERNAL_ROUTES.includes(part) ? (
      <Link
        key={i}
        href={part}
        className="text-accent underline underline-offset-4 hover:text-accent-hover"
      >
        {part}
      </Link>
    ) : (
      part
    )
  )
}

export default function FAQSection() {
  return (
    <section id="faq" className="border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
              Questions fréquentes
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
              Tout ce que vous devez savoir avant de démarrer un projet.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border lg:col-span-8">
            {faqItems.map((item, index) => (
              <details key={index} className="group py-2">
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
                    {renderAnswer(item.answer)}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
