import { HeroSection } from "@/components/organisms/home/HeroSection";
import { StatsSection } from "@/components/organisms/home/StatsSection";
import { AboutPreviewSection } from "@/components/organisms/home/AboutPreviewSection";
import { ServicesSection } from "@/components/organisms/home/ServicesSection";
import { ProjectsSection } from "@/components/organisms/home/ProjectsSection";
import { WhyChooseSection } from "@/components/organisms/home/WhyChooseSection";
import { ProcessSection } from "@/components/organisms/home/ProcessSection";
import { TestimonialsSection } from "@/components/organisms/home/TestimonialsSection";
import { BlogSection } from "@/components/organisms/home/BlogSection";
import { CtaSection } from "@/components/organisms/home/CtaSection";
import { blogPosts, projects, services, testimonials } from "@/data/mock";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Luxury Landscaping & Garden Design",
  description:
    "Bindaas Garden — premium landscaping, terrace gardens, plant rental, and garden maintenance for villas, estates, hotels, and workplaces.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutPreviewSection />
      <ServicesSection services={services} />
      <ProjectsSection projects={projects} />
      <WhyChooseSection />
      <ProcessSection />
      <TestimonialsSection testimonials={testimonials} />
      <BlogSection posts={blogPosts} />
      <CtaSection />
    </>
  );
}
