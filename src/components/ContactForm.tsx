"use client"

import { useState } from "react"
import Link from "next/link"

const FIELD_CLASS =
  "w-full min-h-[44px] rounded-md border border-border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted transition-colors focus:border-accent"

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [type, setType] = useState<string>("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        setSubmitted(true)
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

  return (
    <section id="contact" className="border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left intro column */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
              Travaillons ensemble
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
              Vous avez un projet en tête ? Envoyez-moi un message et je vous
              réponds sous 24 h.
            </p>
            <div className="mt-8 border-t border-border pt-6 text-sm text-muted">
              <p>
                <a
                  href="mailto:contact@fph-solutions.com"
                  className="inline-flex min-h-[44px] items-center text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  contact@fph-solutions.com
                </a>
              </p>
              <p className="mt-1">
                <a
                  href="https://cal.com/fph-solutions.com/15min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Planifier un appel directement (15 min)
                </a>
              </p>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="rounded-md border border-border bg-surface p-8 sm:p-10">
                <h3 className="font-serif text-2xl font-medium text-foreground">
                  Message envoyé !
                </h3>
                <p className="mt-3 text-[17px] leading-[1.6] text-muted">
                  Merci ! Je vous réponds dans les plus brefs délais.
                </p>

                <div className="mt-6 border-t border-border pt-6">
                  <p className="mb-4 text-sm text-muted">
                    Vous préférez planifier un échange directement ?
                  </p>
                  <a
                    href="https://cal.com/fph-solutions.com/15min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                  >
                    Réserver un appel découverte (15 min)
                  </a>
                </div>

                <p className="mt-6 text-sm text-muted">
                  Vous pouvez aussi m&apos;écrire directement à{" "}
                  <a
                    href="mailto:contact@fph-solutions.com"
                    className="text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    contact@fph-solutions.com
                  </a>
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                action="/api/contact"
                method="POST"
                className="space-y-6"
              >
                {/* Honeypot anti-spam — invisible pour les humains, les bots le remplissent */}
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
                    className="rounded-md border border-accent bg-surface px-4 py-3 text-sm text-accent"
                  >
                    {error}
                  </p>
                )}

                {/* Section : Vos coordonnées */}
                <fieldset className="space-y-5">
                  <legend className="w-full border-b border-border pb-2 text-sm font-medium text-foreground">
                    Vos coordonnées
                  </legend>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="mb-1.5 block text-sm text-muted">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className={FIELD_CLASS}
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="mb-1.5 block text-sm text-muted">
                        Nom *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className={FIELD_CLASS}
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className={FIELD_CLASS}
                      placeholder="vous@exemple.fr"
                    />
                  </div>
                </fieldset>

                {/* Section : Vous êtes */}
                <fieldset className="space-y-5 pt-2">
                  <legend className="w-full border-b border-border pb-2 text-sm font-medium text-foreground">
                    Vous êtes
                  </legend>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <label
                      htmlFor="type-particulier"
                      className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
                        type === "particulier"
                          ? "border-accent bg-surface text-foreground"
                          : "border-border text-muted hover:border-foreground/50 hover:text-foreground"
                      }`}
                    >
                      <input
                        type="radio"
                        id="type-particulier"
                        name="type"
                        value="particulier"
                        required
                        checked={type === "particulier"}
                        onChange={(e) => setType(e.target.value)}
                        className="sr-only"
                      />
                      Particulier
                    </label>

                    <label
                      htmlFor="type-entreprise"
                      className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
                        type === "entreprise"
                          ? "border-accent bg-surface text-foreground"
                          : "border-border text-muted hover:border-foreground/50 hover:text-foreground"
                      }`}
                    >
                      <input
                        type="radio"
                        id="type-entreprise"
                        name="type"
                        value="entreprise"
                        required
                        checked={type === "entreprise"}
                        onChange={(e) => setType(e.target.value)}
                        className="sr-only"
                      />
                      Entreprise
                    </label>

                    <label
                      htmlFor="type-association"
                      className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
                        type === "association"
                          ? "border-accent bg-surface text-foreground"
                          : "border-border text-muted hover:border-foreground/50 hover:text-foreground"
                      }`}
                    >
                      <input
                        type="radio"
                        id="type-association"
                        name="type"
                        value="association"
                        required
                        checked={type === "association"}
                        onChange={(e) => setType(e.target.value)}
                        className="sr-only"
                      />
                      Association
                    </label>
                  </div>

                  {type === "entreprise" || type === "association" ? (
                    <div>
                      <label htmlFor="organization" className="mb-1.5 block text-sm text-muted">
                        Nom de la structure *
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        required
                        className={FIELD_CLASS}
                        placeholder="Nom de votre entreprise / association"
                      />
                    </div>
                  ) : null}
                </fieldset>

                {/* Section : Votre projet */}
                <fieldset className="space-y-5 pt-2">
                  <legend className="w-full border-b border-border pb-2 text-sm font-medium text-foreground">
                    Votre projet
                  </legend>

                  <div>
                    <label htmlFor="projectType" className="mb-1.5 block text-sm text-muted">
                      Type de projet *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      defaultValue=""
                      className={FIELD_CLASS}
                    >
                      <option value="" disabled>
                        Sélectionnez...
                      </option>
                      <option value="site-vitrine">Site vitrine</option>
                      <option value="ecommerce">E-commerce / boutique en ligne</option>
                      <option value="application">Application web / sur mesure</option>
                      <option value="refonte">Refonte de site existant</option>
                      <option value="automatisation">Automatisation / outils internes</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="projectDescription" className="mb-1.5 block text-sm text-muted">
                      Décrivez votre projet *
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      required
                      rows={6}
                      className={`${FIELD_CLASS} resize-y`}
                      placeholder="Décrivez votre projet le plus précisément possible : objectifs, fonctionnalités souhaitées, contenu, public visé, sites que vous aimez..."
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="budget" className="mb-1.5 block text-sm text-muted">
                        Budget estimé
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        defaultValue="unknown"
                        className={FIELD_CLASS}
                      >
                        <option value="unknown">Je ne sais pas encore</option>
                        <option value="moins-500">Moins de 500 €</option>
                        <option value="500-1500">500 € – 1 500 €</option>
                        <option value="1500-5000">1 500 € – 5 000 €</option>
                        <option value="plus-5000">Plus de 5 000 €</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="deadline" className="mb-1.5 block text-sm text-muted">
                        Délai souhaité
                      </label>
                      <select
                        id="deadline"
                        name="deadline"
                        defaultValue="flexible"
                        className={FIELD_CLASS}
                      >
                        <option value="flexible">Flexible / pas d&apos;urgence</option>
                        <option value="urgent">Urgent (moins d&apos;un mois)</option>
                        <option value="1-3-mois">1 à 3 mois</option>
                        <option value="3-6-mois">3 à 6 mois</option>
                      </select>
                    </div>
                  </div>
                </fieldset>

                <div className="flex items-start gap-3 rounded-md border border-border bg-surface px-4 py-3.5">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    value="true"
                    required
                    className="mt-1 h-4 w-4 shrink-0 accent-accent"
                  />
                  <label htmlFor="consent" className="text-sm leading-[1.5] text-muted">
                    J&apos;accepte que mes données (prénom, nom, email, type de demandeur et informations sur mon projet) soient traitées par FPH Solutions pour répondre à ma demande, conformément à la{" "}
                    <Link
                      href="/politique-de-confidentialite"
                      className="text-accent underline underline-offset-4 hover:text-accent-hover"
                    >
                      politique de confidentialité
                    </Link>
                    . Je peux retirer mon consentement à tout moment.
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-7 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
                  >
                    {loading ? "Envoi en cours..." : "Envoyer le message"}
                  </button>
                  <a
                    href="https://cal.com/fph-solutions.com/15min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
                  >
                    Planifier un appel directement (15 min)
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
