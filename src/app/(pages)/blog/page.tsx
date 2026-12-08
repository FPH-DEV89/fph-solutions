import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { getPosts, formatPostDate, readingTime } from "@/lib/posts";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPosts();
  const latestPost = posts[0];
  const imageUrl = latestPost?.image
    ? (latestPost.image.startsWith("http")
        ? latestPost.image
        : `${SITE_URL}${latestPost.image.startsWith("/") ? "" : "/"}${latestPost.image}`)
    : `${SITE_URL}/og-default.png`;

  const title = "Blog";
  const description =
    "Articles sur l'IA, l'automatisation et la technologie — FPH Solutions";

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/blog` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_URL}/blog`,
      siteName: "FPH Solutions",
      locale: "fr_FR",
      images: [
        {
          url: imageUrl,
          alt: latestPost?.title ?? "FPH Solutions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
          <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-foreground sm:text-5xl">
            Le blog
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
            IA, automatisation, technologie — des retours d&apos;expérience
            concrets, avec des chiffres réels.
          </p>
        </div>
      </section>

      {/* Posts List */}
      <section className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
        {posts.length === 0 ? (
          <p className="text-muted">
            Aucun article pour le moment. Revenez bientôt !
          </p>
        ) : (
          <div className="divide-y divide-border border-b border-border">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block py-8 first:pt-2"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <time dateTime={post.date}>
                    {formatPostDate(post.date)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{readingTime(post.contentHtml)}</span>
                </div>

                <h2 className="mt-2.5 font-serif text-2xl font-medium leading-snug tracking-[-0.01em] text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                  {post.title}
                </h2>

                <p className="mt-2.5 text-base leading-[1.6] text-muted">
                  {post.description}
                </p>

                {post.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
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
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
