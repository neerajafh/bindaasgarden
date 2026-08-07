import Link from "next/link";
import type { BlogPost } from "@/types";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";
import { Container, OptimizedImage, SectionHeading } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group luxury-card block overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <OptimizedImage
          src={post.cover_image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs tracking-wide text-olive-600 uppercase">
          <span>{post.category?.name}</span>
          <span className="h-1 w-1 rounded-full bg-gold-500" />
          <span>{post.reading_time} min read</span>
        </div>
        <h3 className="mt-3 font-display text-2xl text-forest-900 transition group-hover:text-forest-700">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
        {post.published_at ? (
          <p className="mt-4 text-xs text-muted">{formatDate(post.published_at)}</p>
        ) : null}
      </div>
    </Link>
  );
}

export function BlogSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="section-pad pt-0">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <SectionHeading
              eyebrow="Journal"
              title="Ideas for living with nature"
              description="Design notes, plant care, and quiet inspiration from our studio."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <Button asChild variant="secondary">
              <Link href="/blog">Read the journal</Link>
            </Button>
          </FadeIn>
        </div>

        <StaggerChildren className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <StaggerItem key={post.id}>
              <BlogCard post={post} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
