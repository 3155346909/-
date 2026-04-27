import Link from "next/link";
import { getAllPosts } from "@/app/lib/posts";
import BrandMark from "@/app/components/BrandMark";

export default function Home() {
  const posts = getAllPosts();
  const featured = posts[0];
  const recent = posts.slice(1, 4);

  return (
    <div className="bg-stone-50 dark:bg-stone-950">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_10%,rgba(251,146,60,0.18),transparent),radial-gradient(40%_50%_at_90%_20%,rgba(244,114,182,0.18),transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/70 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              一个写给家长和家教老师的博客
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-stone-900 sm:text-5xl md:text-6xl dark:text-stone-50">
              让每一次辅导，
              <br className="hidden sm:block" />
              都<span className="bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">真正发生学习</span>。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 sm:text-lg dark:text-stone-400">
              这里没有“鸡娃秘籍”，只有十年一线家教整理出的真实经验：
              如何挑选老师、如何讲透一道题、如何让孩子从“被催着学”变成“自己安排学”。
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/blog"
                className="inline-flex h-12 items-center justify-center rounded-full bg-stone-900 px-6 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
              >
                浏览全部文章
              </Link>
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-flex h-12 items-center justify-center rounded-full border border-stone-300 bg-white/60 px-6 text-sm font-medium text-stone-800 backdrop-blur transition hover:bg-white dark:border-stone-700 dark:bg-stone-900/60 dark:text-stone-100 dark:hover:bg-stone-900"
              >
                先看本周精选 →
              </Link>
            </div>

            <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-stone-200 pt-8 dark:border-stone-800">
              <div>
                <dt className="text-xs text-stone-500 dark:text-stone-400">原创文章</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">120+</dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 dark:text-stone-400">辅导经验</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">10 年</dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 dark:text-stone-400">服务家庭</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">300+</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* About 江老师 */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid items-center gap-8 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm sm:p-12 md:grid-cols-[auto_1fr] dark:border-stone-800 dark:bg-stone-900">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <BrandMark size="lg" />
            <div className="text-center md:text-left">
              <p className="text-lg font-semibold tracking-tight">江老师</p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                数学 / 物理 · 一对一辅导
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-orange-600 dark:text-orange-400">
              关于平台
            </p>
            <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              我是江老师，10 年一线家教经验，带过 300 多个家庭。
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base sm:leading-8 dark:text-stone-400">
              这个平台不是机构，是我多年带学生时整理下来的笔记和方法论。
              我相信好的辅导不是“多做题”，而是帮孩子把错题真正变成会的题，
              帮家长在焦虑的时候有一份可依靠的判断标准。
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 text-sm sm:max-w-md">
              <div className="rounded-xl bg-stone-50 px-4 py-3 dark:bg-stone-800/60">
                <p className="text-base font-semibold">10 年</p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  教学经验
                </p>
              </div>
              <div className="rounded-xl bg-stone-50 px-4 py-3 dark:bg-stone-800/60">
                <p className="text-base font-semibold">300+</p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  服务家庭
                </p>
              </div>
              <div className="rounded-xl bg-stone-50 px-4 py-3 dark:bg-stone-800/60">
                <p className="text-base font-semibold">数学/物理</p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  主攻学科
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">本周精选</h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              编辑挑选，最值得花十分钟读完的一篇。
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden text-sm font-medium text-stone-700 hover:text-stone-900 sm:inline-flex dark:text-stone-300 dark:hover:text-white"
          >
            查看更多 →
          </Link>
        </div>

        <Link
          href={`/blog/${featured.slug}`}
          className="mt-8 grid overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md md:grid-cols-2 dark:border-stone-800 dark:bg-stone-900"
        >
          <div
            className="aspect-[16/10] w-full md:aspect-auto md:h-full"
            style={{ background: featured.cover }}
          />
          <div className="flex flex-col justify-between p-8 md:p-10">
            <div>
              <span className="inline-flex rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                {featured.category}
              </span>
              <h3 className="mt-5 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-stone-600 dark:text-stone-400">
                {featured.excerpt}
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
              <span>
                {featured.author} · {featured.authorRole}
              </span>
              <span>
                {featured.date} · {featured.readMinutes} 分钟阅读
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Recent */}
      <section className="mx-auto max-w-6xl px-6 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">最新文章</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {recent.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
            >
              <div
                className="aspect-[16/9] w-full"
                style={{ background: post.cover }}
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="self-start rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                  {post.category}
                </span>
                <h3 className="mt-4 line-clamp-2 text-lg font-semibold leading-snug group-hover:text-orange-600 dark:group-hover:text-orange-400">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600 dark:text-stone-400">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between pt-6 text-xs text-stone-500 dark:text-stone-400">
                  <span>{post.author}</span>
                  <span>{post.readMinutes} 分钟</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-20 max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 p-10 text-stone-100 sm:p-14 dark:from-stone-100 dark:via-white dark:to-stone-100 dark:text-stone-900">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                想第一时间收到新文章？
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-300 dark:text-stone-600">
                每两周一封邮件，只发原创内容，不发广告，不卖课。随时取消订阅。
              </p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="h-12 flex-1 rounded-full bg-white/10 px-5 text-sm text-white placeholder:text-stone-400 outline-none ring-1 ring-white/20 backdrop-blur transition focus:ring-2 focus:ring-orange-400 dark:bg-stone-900/10 dark:text-stone-900 dark:ring-stone-900/20 dark:placeholder:text-stone-500"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-orange-500 px-6 text-sm font-medium text-white transition hover:bg-orange-400"
              >
                免费订阅
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
