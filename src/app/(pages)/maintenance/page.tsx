import type { Metadata } from "next"
import Link from "next/link"
import { SITE_URL } from "@/lib/site"
import { paliers, sla, inclus, exclus, process, faq, horsForfait, reprise, horaires } from "@/data/sav"
import TicketForm from "@/components/TicketForm"
import MaintenanceHero from "@/components/maintenance/MaintenanceHero"
import MaintenanceReperes from "@/components/maintenance/MaintenanceReperes"
import MaintenancePaliers from "@/components/maintenance/MaintenancePaliers"
import MaintenanceInclusions from "@/components/maintenance/MaintenanceInclusions"
import MaintenanceSLA from "@/components/maintenance/MaintenanceSLA"
import MaintenanceProcess from "@/components/maintenance/MaintenanceProcess"
import MaintenanceFAQ from "@/components/maintenance/MaintenanceFAQ"

export const metadata: Metadata = {
  title: "Maintenance et SAV",
  description:
    "Mises à jour, sauvegardes, surveillance et corrections incluses. Trois formules de maintenance pour votre site, avec un délai de prise en charge garanti.",
  alternates: { canonical: `${SITE_URL}/maintenance` },
  openGraph: { url: `${SITE_URL}/maintenance` },
}

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 pb-4 pt-10 sm:pt-14">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden="true">←</span>
          Retour à l&apos;accueil
        </Link>
      </div>

      <MaintenanceHero />
      <MaintenanceReperes />

      <section id="formules" className="py-20 sm:py-28">
        <MaintenancePaliers paliers={paliers} />
      </section>

      <section className="border-t border-border bg-surface py-20 sm:py-24">
        <MaintenanceInclusions inclus={inclus} exclus={exclus} />
      </section>

      <section id="sla" className="border-t border-border py-20 sm:py-28">
        <MaintenanceSLA sla={sla} />
      </section>

      <section className="border-t border-border bg-surface py-20 sm:py-24">
        <MaintenanceProcess steps={process} />
      </section>

      {/* Reprise de site existant + Horaires & Hors forfait */}
      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
                Vous arrivez avec un site existant ?
              </h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
                {reprise.detail}
              </p>
              <div className="mt-6 flex flex-wrap items-baseline gap-4 border-t border-border pt-6">
                <span className="font-serif text-3xl font-medium text-foreground">
                  {reprise.prix}
                </span>
                <span className="text-sm text-muted">{reprise.label}</span>
              </div>
              <Link
                href="#ticket"
                className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                Demander un audit de prise en main
              </Link>
            </div>

            <div className="divide-y divide-border border-y border-border lg:col-span-5">
              <div className="py-6">
                <h3 className="font-serif text-2xl font-medium text-foreground">Horaires</h3>
                <p className="mt-2 text-base leading-[1.6] text-muted">
                  {horaires}
                </p>
              </div>
              <div className="py-6">
                <h3 className="font-serif text-2xl font-medium text-foreground">Hors forfait</h3>
                <p className="mt-2 font-serif text-2xl font-medium text-accent">
                  {horsForfait.tauxHoraire}
                </p>
                <p className="mt-2 text-base leading-[1.6] text-muted">
                  {horsForfait.precision}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
                Vos questions
              </h2>
            </div>
            <div className="lg:col-span-8">
              <MaintenanceFAQ items={faq} />
            </div>
          </div>
        </div>
      </section>

      <section id="ticket" className="border-t border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
                Ouvrir un ticket
              </h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
                Un seul formulaire, tout est tracé. Je reviens vers vous dans le délai de votre palier.
              </p>
            </div>
            <div className="lg:col-span-8">
              <TicketForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
