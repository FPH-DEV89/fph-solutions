"use client"

import { useSyncExternalStore } from "react"
import Link from "next/link"

const CONSENT_KEY = "fph-consent"

// Lecture du choix de consentement (store externe : localStorage).
// getSnapshot retourne une primitive (string | null) → comparaison par valeur stable.
function getConsentSnapshot(): string | null {
  try {
    return localStorage.getItem(CONSENT_KEY)
  } catch {
    return "refused" // stockage indisponible → pas de mesure d'audience
  }
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("fph-consent-changed", callback)
  return () => window.removeEventListener("fph-consent-changed", callback)
}

export default function CookieBanner() {
  const consent = useSyncExternalStore(subscribeConsent, getConsentSnapshot, () => null)

  // Choix déjà enregistré (accepted ou refused) → bandeau masqué.
  if (consent !== null) return null

  const handleAccept = () => {
    try {
      localStorage.setItem(CONSENT_KEY, "accepted")
    } catch {}
    window.dispatchEvent(new Event("fph-consent-changed"))
  }

  const handleRefuse = () => {
    try {
      localStorage.setItem(CONSENT_KEY, "refused")
    } catch {}
    window.dispatchEvent(new Event("fph-consent-changed"))
  }

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-md border border-border bg-surface p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-[1.55] text-muted">
          Nous utilisons uniquement des cookies techniques (préférence de thème). La mesure d&apos;audience anonyme (Vercel Analytics et Umami Analytics, sans cookie ni identifiant publicitaire) n&apos;est activée qu&apos;après votre accord.{" "}
          <Link
            href="/politique-de-cookies"
            className="text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            En savoir plus
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleRefuse}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          >
            Tout refuser
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Tout accepter
          </button>
        </div>
      </div>
    </div>
  )
}
