import type { Metadata } from "next";
import { fetchBlogPosts } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { BlogCard } from "@/components/organisms/home/BlogSection";
import { Container } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Journal",
  description:
    "Design notes, plant care, and quiet inspiration from the Bindaas Garden studio.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await fetchBlogPosts();

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Ideas for living with nature"
        description="Design notes, plant care, and quiet inspiration from our studio."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Journal" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <FadeIn>
            <p className="max-w-2xl text-muted">
              Essays and guides from our designers and horticulturists —
              practical beauty for gardens and interiors.
            </p>
          </FadeIn>

          <StaggerChildren className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <StaggerItem key={post.id}>
                <BlogCard post={post} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>
    </>
  );
}
