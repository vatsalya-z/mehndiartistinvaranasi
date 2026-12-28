"use client";

import { ArrowRight, BookOpen, Clock, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/layout/Container";
import {
  BLOG_CATEGORIES,
  formatBlogDate,
  type BlogCategory,
  type BlogPost,
} from "@/data/blog";
import { cn } from "@/lib/cn";

type FilterCategory = "All" | BlogCategory;

interface BlogJournalClientProps {
  posts: BlogPost[];
}

export function BlogJournalClient({ posts }: BlogJournalClientProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catOk = activeCategory === "All" || post.category === activeCategory;
      const searchOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.keyTakeaways.some((t) => t.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [posts, activeCategory, query]);

  const showFeaturedLead = activeCategory === "All" && !query.trim();
  const featuredPost = showFeaturedLead
    ? filteredPosts.find((p) => p.featured) ?? filteredPosts[0]
    : null;
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  const filterOptions: FilterCategory[] = ["All", ...BLOG_CATEGORIES];

  return (
    <section className="bg-ivory-50 py-10 sm:py-14 lg:py-16">
      <Container>
        {/* Search + Category Pills */}
        <div className="space-y-4">
          <div className="mx-auto max-w-xl">
            <label htmlFor="blog-search" className="sr-only">
              Search mehndi guides
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E7129]"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides (e.g. bridal, stain care, karwa chauth...)"
                className="min-h-[46px] w-full rounded-full border border-[#DFC291] bg-[#FFFDF9] pl-11 pr-10 text-sm text-ink-900 placeholder:text-ink-500 shadow-xs transition-colors focus:border-[#C99A45] focus:outline-none focus:ring-2 focus:ring-[#C99A45]/25"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 hover:bg-ivory-200 hover:text-maroon-900"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter journal articles by category"
            className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
          >
            {filterOptions.map((cat) => {
              const isSelected = activeCategory === cat;
              const label = cat === "All" ? "All Articles" : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200",
                    isSelected
                      ? "border-[#4B0818] bg-[#4B0818] text-ivory-50 shadow-[0_6px_14px_-6px_rgba(75,8,24,0.5)]"
                      : "border-[#DFC291] bg-[#FFFDF9] text-maroon-900 hover:border-[#C99A45] hover:bg-[#F7EBDD]"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 ? (
          <div className="mx-auto my-12 max-w-lg rounded-2xl border border-[#DFC291] bg-gradient-to-b from-[#FFFDF9] to-[#F7EBDD] p-8 text-center">
            <BookOpen
              className="mx-auto h-9 w-9 text-[#B2812E]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <h2 className="mt-3 font-serif text-2xl font-bold text-maroon-800">
              No Matching Guides Found
            </h2>
            <p className="mt-2 text-sm text-ink-700">
              Try clearing your search or selecting another journal category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="maroon-pill-gradient mt-5 inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#D4AF6D]/70 px-6 py-2 text-sm font-semibold text-white"
            >
              View All Articles
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-10 sm:mt-10">
            {/* Featured Lead Editorial Split Card */}
            {featuredPost ? (
              <article className="group overflow-hidden rounded-3xl border-[1.5px] border-[#DFC291] bg-gradient-to-br from-[#FFFDF9] to-[#F6E9D5] shadow-[0_16px_36px_-18px_rgba(63,11,23,0.22)] transition-all hover:border-[#C99A45]">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <Link
                    href={featuredPost.path}
                    className="relative block aspect-[16/10] overflow-hidden bg-ivory-200 lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
                  >
                    <Image
                      src={featuredPost.coverImage.src}
                      alt={featuredPost.coverImage.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      style={{
                        objectPosition:
                          featuredPost.coverImage.objectPosition ?? "center",
                      }}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-[#DFB565]/70 bg-[#4B0818]/92 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ivory-50">
                      Featured Guide
                    </span>
                  </Link>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink-600">
                      <span className="rounded-full border border-[#DFC291] bg-ivory-50 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9E7129]">
                        {featuredPost.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#B2812E]" aria-hidden="true" />
                        {featuredPost.readTime}
                      </span>
                      <span>&middot;</span>
                      <time dateTime={featuredPost.publishedAt}>
                        {formatBlogDate(featuredPost.publishedAt)}
                      </time>
                    </div>

                    <h2 className="mt-3 font-serif text-[clamp(1.65rem,2.9vw,2.35rem)] font-bold leading-[1.14] text-maroon-800">
                      <Link
                        href={featuredPost.path}
                        className="transition-colors hover:text-[#9E7129]"
                      >
                        {featuredPost.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-[15px]">
                      {featuredPost.excerpt}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={featuredPost.path}
                        className="maroon-pill-gradient inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF6D]/70 px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                      >
                        <span>Read Complete Guide</span>
                        <ArrowRight className="h-4 w-4 text-gold-300" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ) : null}

            {/* 3-Column Editorial Article Grid */}
            {gridPosts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#DFC291] bg-gradient-to-b from-[#FFFDF9] to-[#F8EEDF] shadow-[0_12px_26px_-16px_rgba(63,11,23,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A45]"
                  >
                    <Link
                      href={post.path}
                      className="relative block aspect-[16/10] overflow-hidden bg-ivory-200"
                    >
                      <Image
                        src={post.coverImage.src}
                        alt={post.coverImage.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        style={{
                          objectPosition:
                            post.coverImage.objectPosition ?? "center",
                        }}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-600">
                          <span className="rounded-full bg-[#4B0818] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-ivory-50">
                            {post.category}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-[#B2812E]" aria-hidden="true" />
                            {post.readTime}
                          </span>
                        </div>

                        <h2 className="mt-3 font-serif text-[21px] font-bold leading-snug text-maroon-800">
                          <Link
                            href={post.path}
                            className="transition-colors hover:text-[#9E7129]"
                          >
                            {post.title}
                          </Link>
                        </h2>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-700">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-gold-500/20 pt-3.5 text-xs">
                        <time
                          dateTime={post.publishedAt}
                          className="text-ink-500"
                        >
                          {formatBlogDate(post.publishedAt)}
                        </time>
                        <Link
                          href={post.path}
                          className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.11em] text-maroon-800 transition-colors group-hover:text-[#9E7129]"
                        >
                          Read Guide
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </Container>
    </section>
  );
}
