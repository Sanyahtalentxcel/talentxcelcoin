import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { relatedPosts, getPost, getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: absoluteUrl(`/blog/${post.slug}`) },
    openGraph: { title: post.title, description: post.description, type: "article" }
  };
}

function markdownToHtml(markdown: string) {
  return markdown
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^\- (.*$)/gim, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)/gims, "<ul>$1</ul>")
    .split(/\n{2,}/)
    .map((block) => (block.startsWith("<") ? block : `<p>${block}</p>`))
    .join("");
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = relatedPosts(post);

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">{post.category}</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">{post.title}</h1>
        <p className="mt-5 text-white/58">{post.readingTime} · {new Date(post.date).toLocaleDateString("en-IN")}</p>
        <div className="markdown mt-10" dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }} />
      </article>
      {related.length ? (
        <div className="mx-auto mt-16 max-w-5xl">
          <h2 className="text-2xl font-semibold">Related posts</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="glass rounded-xl p-4 hover:bg-white/12">
                <p className="text-sm text-electric">{item.category}</p>
                <p className="mt-2 font-semibold">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </main>
  );
}
