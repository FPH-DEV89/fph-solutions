import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-12">
          {/* Brand */}
          <div className="sm:col-span-5">
            <div className="mb-4 flex items-center gap-2.5">
              <Image
                src="/images/fph-logo-sm.webp"
                alt="FPH Solutions"
                width={28}
                height={28}
                className="h-7 w-7 rounded object-cover"
              />
              <span className="font-serif text-lg font-medium text-foreground">
                FPH Solutions
              </span>
            </div>
            <p className="max-w-sm text-sm leading-[1.6] text-muted">
              Solutions logicielles sur mesure. Next.js, React, TypeScript.
            </p>
          </div>

          {/* Navigation */}
          <div className="sm:col-span-3">
            <h3 className="mb-4 text-sm font-medium text-foreground">
              Navigation
            </h3>
            <ul className="space-y-0.5 text-sm text-muted">
              <li>
                <Link href="/" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/projets" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent">
                  Projets
                </Link>
              </li>
              <li>
                <Link href="/#about" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/#services" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/maintenance" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent">
                  Maintenance
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-4">
            <h3 className="mb-4 text-sm font-medium text-foreground">
              Contact
            </h3>
            <ul className="space-y-0.5 text-sm text-muted">
              <li>
                <a
                  href="mailto:contact@fph-solutions.com"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent"
                >
                  contact@fph-solutions.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/FPH-DEV89"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-accent"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/florian-philibert"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {currentYear} FPH Solutions. Tous droits réservés.</p>
            <p>Propulsé par Next.js · Hébergé sur Vercel</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/mentions-legales" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent hover:underline">
              Mentions légales
            </Link>
            <Link href="/politique-de-confidentialite" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent hover:underline">
              Politique de confidentialité
            </Link>
            <Link href="/politique-de-cookies" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent hover:underline">
              Politique de cookies
            </Link>
            <Link href="/cgu" className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent hover:underline">
              CGU
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
