import Link from "next/link";
import BrandMark from "./BrandMark";

const nav = [
  { href: "/", label: "首页" },
  { href: "/blog", label: "博客" },
  { href: "/blog?category=学习方法", label: "学习方法" },
  { href: "/blog?category=家长指南", label: "家长指南" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur dark:border-stone-800/70 dark:bg-stone-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <BrandMark
            size="sm"
            className="transition-transform group-hover:scale-105"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-semibold tracking-tight">
              江老师家教平台
            </span>
            <span className="text-xs text-stone-500 dark:text-stone-400">
              让每一次辅导都更有效
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-200/60 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800/60 dark:hover:text-stone-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/blog"
          className="hidden rounded-full bg-stone-900 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white sm:inline-flex"
        >
          开始阅读
        </Link>
      </div>
    </header>
  );
}
