import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/mock";
import { fetchBlogPost, fetchBlogPosts } from "@/lib/api";
import { articleSchema, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { BlogCard } from "@/components/organisms/home/BlogSection";
import {
  Container,
  OptimizedImage,
  SectionHeading,
} from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);
  if (!post) {
    return buildMetadata({ title: "Article not found", noIndex: true });
  }
  return buildMetadata({
    title: post.seo?.meta_title || post.title,
    description: post.seo?.meta_description || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover_image,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);
  if (!post) notFound();

  const all = await fetchBlogPosts();
  const related = all
    .filter(
      (p) =>
        p.slug !== post.slug && p.category?.slug === post.category?.slug
    )
    .slice(0, 3);
  const relatedFallback =
    related.length > 0
      ? related
      : all.filter((p) => p.slug !== post.slug).slice(0, 3);

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const article = articleSchema({
    title: post.title,
    excerpt: post.excerpt,
    cover_image: post.cover_image,
    published_at: post.published_at,
    author: post.author,
    path: `/blog/${post.slug}`,
  });

  const paragraphs = (post.content || post.excerpt).split("\n\n");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      <PageHero
        eyebrow={post.category?.name || "Journal"}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Journal", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article className="section-pad">
        <Container narrow>
          <FadeIn>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
              {post.author ? <span>{post.author.name}</span> : null}
              {post.published_at ? (
                <>
                  <span className="h-1 w-1 rounded-full bg-gold-500" />
                  <time dateTime={post.published_at}>
                    {formatDate(post.published_at)}
                  </time>
                </>
              ) : null}
              {post.reading_time ? (
                <>
                  <span className="h-1 w-1 rounded-full bg-gold-500" />
                  <span>{post.reading_time} min read</span>
                </>
              ) : null}
            </div>
          </FadeIn>

          <FadeIn delay={0.05} className="mt-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem]">
              <OptimizedImage
                src={post.cover_image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 840px) 100vw, 840px"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-12 space-y-6">
            {paragraphs.map((para) => (
              <p
                key={para.slice(0, 40)}
                className="text-base leading-relaxed text-forest-800 md:text-lg"
              >
                {para}
              </p>
            ))}
          </FadeIn>

          <FadeIn className="mt-14 border-t border-[var(--line)] pt-8">
            <Link
              href="/blog"
              className="text-sm font-medium text-forest-700 hover:underline"
            >
              ← Back to journal
            </Link>
          </FadeIn>
        </Container>
      </article>

      {relatedFallback.length ? (
        <section className="section-pad pt-0">
          <Container>
            <FadeIn>
              <SectionHeading
                eyebrow="Keep reading"
                title="Related articles"
              />
            </FadeIn>
            <StaggerChildren className="mt-12 grid gap-6 md:grid-cols-3">
              {relatedFallback.map((item) => (
                <StaggerItem key={item.id}>
                  <BlogCard post={item} />
                </StaggerItem>
              ))}
            </StaggerChildren>
          </Container>
        </section>
      ) : null}
    </>
  );
}
