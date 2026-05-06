import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCalendarDays, faUser } from "@fortawesome/free-solid-svg-icons";
import { blogs, getBlogBySlug } from "@/lib/content";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { BlogFavoriteToggle } from "@/components/shared/blog-favorite-toggle";

export async function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }) {
  const resolved = await params;
  const blog = getBlogBySlug(resolved.slug);

  if (!blog) {
    return {};
  }

  return {
    title: `${blog.title} | LutonPlumb`,
    description: blog.metaDescription
  };
}

export default async function BlogDetailPage({ params }) {
  const resolved = await params;
  const blog = getBlogBySlug(resolved.slug);

  if (!blog) {
    notFound();
  }

  return (
    <section className="py-16 md:py-20">
      <Container className="max-w-4xl">
        <div className="space-y-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <Link href="/blog" className="inline-flex items-center gap-2 transition hover:text-primary">
              <FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />
              Back to Blog
            </Link>
            <span className="rounded-full border border-stroke px-3 py-1 lowercase text-ink">{blog.category}</span>
          </div>

          <div className="space-y-5 border-b border-stroke pb-8">
            <h1 className="max-w-4xl font-serif text-5xl leading-tight text-ink md:text-7xl">{blog.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-lg text-slate-500">
              <span className="inline-flex items-center gap-2">
                <FontAwesomeIcon icon={faCalendarDays} className="h-4 w-4" />
                {blog.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <FontAwesomeIcon icon={faUser} className="h-4 w-4" />
                {blog.author}
              </span>
              <BlogFavoriteToggle slug={blog.slug} />
            </div>
          </div>

          <article className="space-y-8 text-lg leading-9 text-ink">
            {blog.body.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-3xl font-semibold text-ink">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-xl leading-9 text-slate-700">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </article>

          <div className="rounded-[28px] border border-stroke bg-secondary p-10 text-center shadow-soft">
            <h3 className="text-4xl font-semibold text-ink">Need Help With Your Plumbing?</h3>
            <p className="mx-auto mt-4 max-w-2xl text-xl leading-9 text-slate-500">
              Our expert team in Luton is ready to assist you.
            </p>
            <Button href="/contact" className="mt-6">
              Book a Plumber
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
