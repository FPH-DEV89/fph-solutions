import { services } from "@/data/projects"

export default function ServicesSection() {
  return (
    <section id="services" className="border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
            Ce que je peux faire pour vous
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
            Du développement web aux solutions d&apos;automatisation, je couvre toute la chaîne
            de création logicielle.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {services.map((service) => (
            <div
              key={service.title}
              className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-8"
            >
              <h3 className="font-serif text-2xl font-medium tracking-[-0.01em] text-foreground sm:col-span-5">
                {service.title}
              </h3>
              <p className="text-[17px] leading-[1.6] text-muted sm:col-span-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
