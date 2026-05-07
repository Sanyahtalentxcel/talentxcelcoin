import fs from "node:fs";
import path from "node:path";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  content: string;
  readingTime: string;
};

const blogDir = path.join(process.cwd(), "content", "blog");

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const data: Record<string, string> = {};
  match[1].split("\n").forEach((line) => {
    const index = line.indexOf(":");
    if (index > -1) data[line.slice(0, index).trim()] = line.slice(index + 1).trim();
  });

  return { data, content: match[2].trim() };
}

export function getPosts(): BlogPost[] {
  if (!fs.existsSync(blogDir)) return [];

  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(blogDir, file), "utf8");
      const { data, content } = parseFrontmatter(raw);
      const words = content.split(/\s+/).filter(Boolean).length;

      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title || "Untitled",
        description: data.description || "",
        date: data.date || new Date().toISOString(),
        category: data.category || "AI",
        tags: (data.tags || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        content,
        readingTime: `${Math.max(1, Math.ceil(words / 220))} min read`
      };
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}

export function relatedPosts(post: BlogPost) {
  return getPosts()
    .filter((item) => item.slug !== post.slug)
    .filter((item) => item.category === post.category || item.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 3);
}

export const blogCategories = [
  "AI",
  "Careers",
  "Startups",
  "Students",
  "Colleges",
  "Hiring",
  "Productivity",
  "Logistics",
  "Communication"
];
