import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBookOpen, faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { Card } from "@/components/ui/card";
import { BlogFavoriteToggle } from "@/components/shared/blog-favorite-toggle";

const categoryMap = {
  "Tips & Tricks": "bg-blue-50 text-blue-600 border-blue-100",
  Installation: "bg-violet-50 text-violet-600 border-violet-100",
  Maintenance: "bg-amber-50 text-amber-600 border-amber-100",
  "How-To Guides": "bg-emerald-50 text-emerald-600 border-emerald-100",
  Emergency: "bg-rose-50 text-rose-600 border-rose-100"
};

export function BlogCard({ blog }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex h-64 items-center justify-center bg-slate-100 text-slate-300">
        <FontAwesomeIcon icon={faBookOpen} className="h-12 w-12" />
      </div>
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className={`rounded-full border px-3 py-1 font-medium ${categoryMap[blog.category] || "bg-slate-50 text-slate-600 border-slate-100"}`}>
              {blog.category}
            </span>
            <span className="inline-flex items-center gap-2">
              <FontAwesomeIcon icon={faCalendarDays} className="h-3 w-3" />
              {blog.date}
            </span>
          </div>
          <BlogFavoriteToggle slug={blog.slug} />
        </div>
        <h3 className="line-clamp-2 text-3xl font-semibold leading-tight text-ink">{blog.title}</h3>
        <p className="mt-4 line-clamp-3 text-lg leading-8 text-slate-500">{blog.metaDescription || blog.excerpt}</p>
        <Link href={`/blog/${blog.slug}`} className="mt-6 inline-flex items-center gap-3 text-lg font-semibold text-primary">
          Read More
          <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
        </Link>
      </div>
    </Card>
  );
}
