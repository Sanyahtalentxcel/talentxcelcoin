import type { MetadataRoute } from "next";
import { campaigns, platforms } from "@/lib/ecosystem";
import { getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";
import { chunkedSeoSitemaps } from "@/lib/programmatic-seo";
import { viralTools } from "@/lib/growth-machine";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "partners", "demo", "waitlist", "careers", "blog", "about", "contact", "community", "launch", "outreach", "seo", "tools"];
  const routes = [
    ...staticRoutes.map((route) => absoluteUrl(`/${route}`)),
    ...platforms.map((platform) => absoluteUrl(`/${platform.slug}`)),
    ...campaigns.map((campaign) => absoluteUrl(`/campaigns/${campaign.slug}`)),
    ...getPosts().map((post) => absoluteUrl(`/blog/${post.slug}`)),
    ...viralTools.map((tool) => absoluteUrl(`/tools/${tool.slug}`)),
    ...chunkedSeoSitemaps().map((chunk) => absoluteUrl(`/sitemaps/${chunk.id}`))
  ];

  return routes.map((url) => ({
    url,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: url.endsWith(".com/") ? 1 : 0.8
  }));
}
