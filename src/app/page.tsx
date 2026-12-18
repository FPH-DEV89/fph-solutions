import type { Metadata } from "next"
import { SITE_URL } from "@/lib/site"
import Hero from "@/components/HeroScroll"
import ProjectCarousel from "@/components/ProjectCarousel"
import ServicesSection from "@/components/Services"
import FAQSection from "@/components/FAQ"
import ContactForm from "@/components/ContactForm"
import AboutSection from "@/components/About"
import SocialProofSection from "@/components/SocialProof"
import MaintenanceSection from "@/components/MaintenanceSection"
import Link from "next/link"
import { projects, faqItems } from "@/data/projects"

export const metadata: Metadata = {
  title: "FPH Solutions — Solutions logicielles sur mesure",
  description:
    "Applications web sur mesure avec Next.js, React et TypeScript. Solutions SAV, sites vitrine, automatisation et IA. Portfolio de Florian Philibert.",
  alternates: { canonical: SITE_URL },
  openGraph: { url: SITE_URL },
}


const featuredProjects = [
  ...projects.filter((p) => p.slug !== "cap-sur-valencia").slice(0, 5),
  projects.find((p) => p.slug === "cap-sur-valencia")!,
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />

      {/* Projects Section */}
      <section id="projects" className="border-t border-border bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-foreground sm:text-[2.75rem]">
              Mes projets
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
              Applications métier, sites vitrine, outils de productivité — chaque
              projet est pensé pour être performant et visuellement soigné.
            </p>
          </div>
          <ProjectCarousel projects={featuredProjects} />
          <div className="mt-10 border-t border-border pt-10">
            <Link
              href="/projets"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              Voir tous mes projets
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <SocialProofSection />
      <AboutSection />
      <ServicesSection />
      <MaintenanceSection />
      <FAQSection />
      <ContactForm />
    </>
  )
}
