import blogs from "@/data/blogs.json";
import gallery from "@/data/gallery.json";
import reviews from "@/data/reviews.json";
import services from "@/data/services.json";
import site from "@/data/site.json";

export { blogs, gallery, reviews, services, site };

export function getBlogBySlug(slug) {
  return blogs.find((item) => item.slug === slug);
}

export function getServiceBySlug(slug) {
  return services.find((item) => item.slug === slug);
}
