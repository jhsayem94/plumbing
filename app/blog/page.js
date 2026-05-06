import { blogs } from "@/lib/blog-content";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/sections/page-hero";
import { BlogCard } from "@/components/shared/blog-card";

export const metadata = {
  title: "Blog | LutonPlumb"
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Blog"
        title="Plumbing Tips & Guides"
        description="Expert advice, seasonal tips and helpful guides from Luton&apos;s trusted plumbers."
      />
      <section className="py-24">
        <Container className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.slug} blog={blog} />
          ))}
        </Container>
      </section>
    </>
  );
}
