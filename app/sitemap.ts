import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { PROJECTS } from "@/content/projects";
import { FALLBACK_BLOG_POSTS } from "@/content/blog";

const STATIC_ROUTES = [
  "/",
  "/about",
  "/projects",
  "/resume",
  "/blog",
  "/experience",
  "/contact",
  "/connect",
  "/changelog",
  "/now",
  "/uses",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = STATIC_ROUTES.map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1 : 0.6,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_CONFIG.url}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = FALLBACK_BLOG_POSTS.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...routes, ...projectRoutes, ...blogRoutes];
}
