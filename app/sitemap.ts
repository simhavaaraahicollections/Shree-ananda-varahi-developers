import { MetadataRoute } from "next";
import { company, projects, services, posts } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = company.url;

  const staticPages = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/pricing",
    "/careers",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/blog",
    "/projects/maa-srinivasam-isnapur",
    "/projects/vinayakas-serene-meadows",
    "/projects/ayodhya-villas",
    "/projects/yaadaadri-nestila",
    "/projects/platinum-vista",
    "/projects/platinum-avenue",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectPages = projects.map((project) => ({
    url: `${baseUrl}/case-study/${project.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const servicePages = services.map((service) => ({
    url: `${baseUrl}/service/${service.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date).toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...projectPages, ...servicePages, ...blogPages];
}
