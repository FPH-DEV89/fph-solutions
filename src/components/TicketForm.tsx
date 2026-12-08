"use client"

import { useState } from "react"
import Link from "next/link"
import { sla } from "@/data/sav"
import type { PalierId, CriticitéId } from "@/data/sav"

const PALIER_OPTIONS = [
  { value: "serenite", label: "Sérénité" },
  { value: "croissance", label: "Croissance" },
  { value: "partenaire", label: "Partenaire" },
  { value: "non_client", label: "Je ne suis pas encore client" },
] as const

const CRITICITE_OPTIONS = [
  { value: "P1", label: "P1 Critique" },
  { value: "P2", label: "P2 Majeure" },
  { value: "P3", label: "P3 Mineure (par défaut)" },
  { value: "P4", label: "P4 Evolution" },
] as const

function getDelaiForPalier(palier: string, criticite: string): string | null {
  const level = sla.find((s) => s.id === (criticite as CriticitéId))
  if (!level || palier === "non_client") return null
  return level.delais[palier as PalierId] ?? null
}

const INPUT_CLASS =
  "w-full min-h-[44px] rounded-md border border-border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted transition-colors focus:border-accent"

export default function TicketForm() {
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [palier, setPalier] = useState<string>("")
  const [criticite, setCriticite] = useState<string>("P3")
  const [showCriticiteHelp, setShowCriticiteHelp] = useState(false)

  const delaiInfo = palier ? getDelaiForPalier(palier, criticite) : null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch("/api/ticket", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        const data = await response.json()
        setReference(data.reference ?? "")
      } else {
        const data = await response.json()
        setError(
          data.errors
            ? data.errors.map((err: { message: string }) => err.message).join(", ")
            : "Une erreur est survenue lors de l'envoi."
        )
      }
    } catch {
      setError("Erreur réseau. Veuillez réessayer.")
    } finally {
      setLoading(false)
    }
  }

  if (reference !== null) {
    return (
      <div className="rounded-md border border-border bg-background p-8 sm:p-10">
        <h3 className="font-serif text-2xl font-medium text-foreground">
          Ticket ouvert !
        </h3>
        {reference && (
          <p className="mt-4 inline-block rounded border border-border bg-surface px-3 py-1.5 font-mono text-sm text-foreground">
            {reference}
          </p>
        )}
        <p className="mt-4 text-base leading-[1.6] text-muted">
          Un accusé de réception vous a été envoyé par email. Pour toute communication,
          utilisez cette référence en répondant au mail ou en écrivant à{" "}
          <a
            href="mailto:ticket@fph-solutions.com"
            className="text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            ticket@fph-solutions.com
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} action="/api/ticket" method="POST" className="space-y-6">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {error && (
        <p
          role="alert"
          className="rounded-md border border-accent bg-background px-4 py-3 text-sm text-accent"
        >
          {error}
        </p>
      )}

      {/* Coordonnées */}
      <fieldset className="space-y-5">
        <legend className="w-full border-b border-border pb-2 text-sm font-medium text-foreground">
          Vos coordonnées
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="tf-nom" className="mb-1.5 block text-sm text-muted">
              Nom et prénom *
            </label>
            <input type="text" id="tf-nom" name="nom" required className={INPUT_CLASS} placeholder="Votre nom" />
          </div>
          <div>
            <label htmlFor="tf-email" className="mb-1.5 block text-sm text-muted">
              Email *
            </label>
            <input type="email" id="tf-email" name="email" required className={INPUT_CLASS} placeholder="vous@exemple.fr" />
          </div>
        </div>

        <div>
          <label htmlFor="tf-organisation" className="mb-1.5 block text-sm text-muted">
            Organisation <span>(facultatif)</span>
          </label>
          <input type="text" id="tf-organisation" name="organisation" className={INPUT_CLASS} placeholder="Nom de votre entreprise" />
        </div>
      </fieldset>

      {/* Site + Palier */}
      <fieldset className="space-y-5 pt-2">
        <legend className="w-full border-b border-border pb-2 text-sm font-medium text-foreground">
          Votre demande
        </legend>

        <div>
          <label htmlFor="tf-site" className="mb-1.5 block text-sm text-muted">
            Site concerné (URL) *
          </label>
          <input type="url" id="tf-site" name="site" required className={INPUT_CLASS} placeholder="https://monsite.fr" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="tf-palier" className="mb-1.5 block text-sm text-muted">
              Votre palier *
            </label>
            <select
              id="tf-palier"
              name="palier"
              required
              defaultValue=""
              onChange={(e) => setPalier(e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="" disabled>Sélectionnez...</option>
              {PALIER_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tf-criticite" className="mb-1.5 block text-sm text-muted">
              Criticité *
            </label>
            <select
              id="tf-criticite"
              name="criticite"
              value={criticite}
              onChange={(e) => setCriticite(e.target.value)}
              className={INPUT_CLASS}
            >
              {CRITICITE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Délai dynamique */}
        {delaiInfo && (
          <p className="text-sm text-muted">
            Prise en charge sous <strong className="font-medium text-foreground">{delaiInfo}</strong> selon votre palier.
          </p>
        )}

        {/* Aide criticité */}
        <div>
          <button
            type="button"
            onClick={() => setShowCriticiteHelp((v) => !v)}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
            aria-expanded={showCriticiteHelp}
          >
            <svg
              className={`h-4 w-4 transition-transform ${showCriticiteHelp ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
            Comment choisir la criticité ?
          </button>
          {showCriticiteHelp && (
            <div className="mt-2 space-y-2.5 rounded-md border border-border bg-background p-4">
              {sla.map((level) => (
                <div key={level.id} className="text-sm leading-[1.55] text-muted">
                  <span className="font-medium text-foreground">
                    {level.id} — {level.label} :
                  </span>{" "}
                  {level.definition}
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="tf-sujet" className="mb-1.5 block text-sm text-muted">
            Sujet *
          </label>
          <input type="text" id="tf-sujet" name="sujet" required className={INPUT_CLASS} placeholder="Résumez votre demande en une ligne" />
        </div>

        <div>
          <label htmlFor="tf-description" className="mb-1.5 block text-sm text-muted">
            Description *
          </label>
          <textarea
            id="tf-description"
            name="description"
            required
            rows={6}
            className={`${INPUT_CLASS} resize-y`}
            placeholder="Décrivez le problème ou la demande : quand c'est apparu, comment le reproduire, l'impact sur votre activité..."
          />
        </div>
      </fieldset>

      {/* Consentement */}
      <div className="flex items-start gap-3 rounded-md border border-border bg-background px-4 py-3.5">
        <input
          type="checkbox"
          id="tf-consent"
          name="consent"
          value="true"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-accent"
        />
        <label htmlFor="tf-consent" className="text-sm leading-[1.5] text-muted">
          J&apos;accepte que mes données (nom, email, site, description) soient traitées par FPH Solutions dans le cadre de ma demande SAV, conformément à la{" "}
          <Link
            href="/politique-de-confidentialite"
            className="text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            politique de confidentialité
          </Link>
          .
        </label>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-7 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          {loading ? "Envoi en cours..." : "Ouvrir le ticket"}
        </button>
      </div>
    </form>
  )
}
