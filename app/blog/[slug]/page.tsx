import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getAllSlugs, getPostBySlug } from "@/app/lib/posts";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "文章未找到" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage(
  props: PageProps<"/blog/[slug]">
) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const related = all
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  return (
    <article className="bg-stone-50 dark:bg-stone-950">
      {/* Cover */}
      <header
        className="relative overflow-hidden"
        style={{ background: post.cover }}
      >
        <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 rounded-full bg-white/30 px-3 py-1 text-xs font-medium text-white backdrop-blur transition hover:bg-white/50"
          >
            ← 返回文章列表
          </Link>
          <span className="mt-6 inline-block rounded-full bg-white/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {post.category}
          </span>
          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
            {post.excerpt}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/90">
            <span className="font-medium">{post.author}</span>
            <span className="text-white/70">{post.authorRole}</span>
            <span className="text-white/70">·</span>
            <span>{post.date}</span>
            <span className="text-white/70">·</span>
            <span>{post.readMinutes} 分钟阅读</span>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-6 text-base leading-8 text-stone-800 sm:text-[17px] sm:leading-9 dark:text-stone-200">
          {post.content.map((p, i) => (
            <p key={i} className="first:first-letter:text-4xl first:first-letter:font-semibold first:first-letter:mr-1 first:first-letter:float-left first:first-letter:leading-none first:first-letter:text-orange-500">
              {p}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-12 flex flex-wrap gap-2 border-t border-stone-200 pt-8 dark:border-stone-800">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300"
            >
              #{t}
            </span>
          ))}
        </div>

        {/* Author card */}
        <aside className="mt-10 flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-rose-400 to-pink-500 text-white font-semibold">
            {post.author.slice(0, 1)}
          </span>
          <div>
            <p className="text-sm font-semibold">{post.author}</p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {post.authorRole}
            </p>
            <p className="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-400">
              如果这篇文章对你有帮助，欢迎转发给身边正在为孩子学习焦虑的家长。
            </p>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            你可能还想读
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
              >
                <div
                  className="w-32 shrink-0"
                  style={{ background: p.cover }}
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                      {p.category}
                    </span>
                    <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug group-hover:text-orange-600 dark:group-hover:text-orange-400">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
                    {p.author} · {p.readMinutes} 分钟
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
