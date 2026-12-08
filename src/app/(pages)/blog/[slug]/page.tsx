import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import {
  getAllSlugs,
  getPostBySlug,
  formatPostDate,
  readingTime,
} from "@/lib/posts";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const imageUrl = post.image
    ? (post.image.startsWith("http")
        ? post.image
        : `${SITE_URL}${post.image.startsWith("/") ? "" : "/"}${post.image}`)
    : `${SITE_URL}/og-default.png`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `${SITE_URL}/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/blog/${slug}`,
      siteName: "FPH Solutions",
      locale: "fr_FR",
      publishedTime: post.date,
      images: [
        {
          url: imageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // JSON.stringify n'échappe pas <, >, &, U+2028/U+2029 : un titre contenant "</script>"
  // casserait la balise et ouvrirait une faille XSS. On échappe explicitement.
  const safeJson = (obj: unknown) =>
    JSON.stringify(obj)
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/&/g, "\\u0026")
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://fph-solutions.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://fph-solutions.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Florian Philibert",
    },
    publisher: {
      "@type": "Organization",
      name: "FPH Solutions",
      url: "https://fph-solutions.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://fph-solutions.com/blog/${post.slug}`,
    },
  };

  return (
    <article className="min-h-screen bg-background text-foreground">
      {/* Back link & JSON-LD */}
      <div className="mx-auto max-w-4xl px-6 pt-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJson(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJson(articleSchema) }}
        />
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden="true">←</span>
          Retour au blog
        </Link>
      </div>

      {/* Hero / Header */}
      <header className="mx-auto max-w-4xl px-6 pb-8 pt-6">
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-surface px-2.5 py-0.5 text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-foreground sm:text-5xl">
          {post.title}
        </h1>

        <div className="mt-4 flex items-center gap-3 text-sm text-muted">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime(post.contentHtml)}</span>
        </div>
      </header>

      {/* Hero Image */}
      {post.image?.startsWith("/") && !post.image?.startsWith("//") && (
        <section className="mx-auto max-w-4xl px-6 pb-12">
          <div className="relative aspect-video overflow-hidden rounded-md border border-border bg-surface">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
        </section>
      )}

      {/* Markdown Content */}
      <div className="mx-auto max-w-4xl px-6 pb-24">
        <div
          className="blog-prose border-t border-border pt-8"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </div>
    </article>
  );
}
