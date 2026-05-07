import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Tag } from "lucide-react";
import { blogCategories, getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Growth Blog",
  description: "AI, careers, colleges, hiring, communication, logistics, productivity, and startup growth content from TalentXcel.",
  alternates: { canonical: absoluteUrl("/blog") }
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">SEO authority hub</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">TalentXcel AI Growth Blog</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Markdown-powered content for search authority across AI, students, careers, colleges, hiring, communication, logistics, and productivity.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {blogCategories.map((category) => (
            <span key={category} className="rounded-md border border-white/10 bg-white/7 px-3 py-1.5 text-sm text-white/70">
              {category}
            </span>
          ))}
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="glass rounded-xl p-5 transition hover:-translate-y-1 hover:bg-white/12">
              <p className="text-sm font-semibold text-electric">{post.category}</p>
              <h2 className="mt-3 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/64">{post.description}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs text-white/52">
                <span className="inline-flex items-center gap-1"><Clock size={14} /> {post.readingTime}</span>
                <span className="inline-flex items-center gap-1"><Tag size={14} /> {post.tags.slice(0, 2).join(", ")}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
