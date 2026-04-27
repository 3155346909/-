import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/app/lib/posts";

export const metadata: Metadata = {
  title: "全部文章",
  description: "浏览所有关于一对一家教、学习方法、家长指南与教学心得的文章。",
};

const categories = ["全部", "学习方法", "家长指南", "学科辅导", "教学心得"] as const;

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const all = getAllPosts();

  const activeCategory =
    category && (categories as readonly string[]).includes(category)
      ? category
      : "全部";

  const filtered = all.filter((p) => {
    const matchCategory =
      activeCategory === "全部" ? true : p.category === activeCategory;
    const matchQuery = q
      ? (p.title + p.excerpt + p.tags.join(" ")).includes(q)
      : true;
    return matchCategory && matchQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
          全部文章
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          家教这件事，没那么玄学
        </h1>
        <p className="mt-4 text-base leading-8 text-stone-600 dark:text-stone-400">
          这里收录了每一篇我们写过的文章。试试按分类筛选，或者用关键词搜索你正在头疼的话题。
        </p>
      </header>

      {/* Filters */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const isActive = c === activeCategory;
            const href = c === "全部" ? "/blog" : `/blog?category=${encodeURIComponent(c)}`;
            return (
              <Link
                key={c}
                href={href}
                className={
                  "rounded-full px-4 py-1.5 text-sm font-medium transition " +
                  (isActive
                    ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                    : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-800 dark:hover:bg-stone-800")
                }
              >
                {c}
              </Link>
            );
          })}
        </div>

        <form className="flex w-full max-w-sm">
          <input
            type="search"
            name="q"
            defaultValue={q ?? ""}
            placeholder="搜索文章、关键词或标签…"
            className="h-11 w-full rounded-full bg-white px-5 text-sm text-stone-800 ring-1 ring-stone-200 outline-none transition focus:ring-2 focus:ring-orange-400 dark:bg-stone-900 dark:text-stone-100 dark:ring-stone-800"
          />
          {activeCategory !== "全部" && (
            <input type="hidden" name="category" value={activeCategory} />
          )}
        </form>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center text-stone-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400">
          没有找到匹配的文章。试试换个关键词，或浏览
          <Link href="/blog" className="ml-1 font-medium text-orange-600 hover:underline dark:text-orange-400">
            全部文章
          </Link>
          。
        </div>
      ) : (
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
              >
                <div
                  className="aspect-[16/9] w-full"
                  style={{ background: post.cover }}
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-stone-100 px-2.5 py-1 font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                      {post.category}
                    </span>
                    <span className="text-stone-500 dark:text-stone-400">
                      {post.date}
                    </span>
                  </div>
                  <h2 className="mt-4 line-clamp-2 text-lg font-semibold leading-snug group-hover:text-orange-600 dark:group-hover:text-orange-400">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600 dark:text-stone-400">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-6 text-xs text-stone-500 dark:text-stone-400">
                    <span>{post.author}</span>
                    <span>{post.readMinutes} 分钟阅读</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
