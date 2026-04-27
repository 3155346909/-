import Link from "next/link";
import BrandMark from "./BrandMark";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <BrandMark size="sm" />
            <span className="text-base font-semibold">江老师家教平台</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-stone-600 dark:text-stone-400">
            一个专注于一对一家教经验、学习方法与亲子沟通的中文博客。
            我们相信，好的辅导不是“多做题”，而是让孩子真正学会思考。
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            导航
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-stone-600 dark:text-stone-400">
            <li>
              <Link href="/" className="hover:text-stone-900 dark:hover:text-white">
                首页
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-stone-900 dark:hover:text-white">
                全部文章
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            联系
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-stone-600 dark:text-stone-400">
            <li>邮箱：hello@jiangjiaojiao.com</li>
            <li>微信公众号：江老师家教笔记</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-200 dark:border-stone-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-stone-500 sm:flex-row dark:text-stone-500">
          <span>© {new Date().getFullYear()} 江老师家教平台 · 保留所有权利</span>
          <span>用心写每一篇文章，献给每一位努力的家长和孩子。</span>
        </div>
      </div>
    </footer>
  );
}
