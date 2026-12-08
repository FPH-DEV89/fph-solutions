"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import ThemeToggle from "./ThemeToggle"

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/projets", label: "Projets" },
  { href: "/blog", label: "Blog" },
  { href: "/#about", label: "À propos" },
  { href: "/#services", label: "Services" },
  { href: "/maintenance", label: "Maintenance" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
] as const

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6"
      >
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-medium text-foreground transition-colors hover:text-accent"
        >
          <Image
            src="/images/fph-logo-sm.webp"
            alt="FPH Solutions"
            width={28}
            height={28}
            className="h-7 w-7 rounded object-cover"
          />
          <span className="font-serif text-lg font-medium tracking-[-0.01em]">
            FPH Solutions
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.filter((item) => item.href !== "/#contact").map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted transition-colors hover:text-foreground"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="ml-3 flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-surface"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={
                  href === "/#contact"
                    ? "mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                    : "inline-flex min-h-[44px] items-center border-b border-border text-base text-foreground transition-colors hover:text-accent last:border-b-0"
                }
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
