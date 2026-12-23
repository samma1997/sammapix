"use client";

import React, { useState, useMemo } from "react";
import Link from "@/components/ui/HoverLink";
import Image from "next/image";
import { Search, ArrowRight, X } from "lucide-react";
import { POSTS, ALL_CATEGORIES, TAG_GRADIENTS, formatDate } from "@/lib/blog-posts";
import type { PostTag } from "@/lib/blog-posts";

export default function BlogClient() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<PostTag | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.tags.includes(activeCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen bg-white text-ink">
      <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-14 md:py-14">

        {/* Header */}
        <div className="mb-10">
          <h1 className="m-0 font-display text-[40px] font-bold leading-none tracking-[-0.05em] md:text-[64px]">
            Blog
          </h1>
          <p className="m-0 mt-3 text-[16px] text-grey md:text-[18px]">
            Guides and tips for photographers
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-grey dark:text-[#737373]"
            strokeWidth={1.5}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="border-[1.5px] border-ink rounded-[10px] pl-9 pr-9 py-3 text-[15px] w-full focus:border-ink focus:outline-none bg-white dark:bg-[#1E1E1E] text-[#171717] dark:text-[#E5E5E5] placeholder:text-[#767676] dark:placeholder:text-[#737373]"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-grey dark:text-[#737373] hover:text-[#525252] dark:hover:text-[#A3A3A3] transition-colors"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>

        {/* Category filters */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-1 scrollbar-none">
          {(["All", ...ALL_CATEGORIES] as Array<PostTag | "All">).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-[13px] font-bold rounded-full border-[1.5px] transition-colors whitespace-nowrap flex-shrink-0 ${
                activeCategory === cat
                  ? "bg-lime text-ink border-ink"
                  : "border-ink text-ink hover:bg-paper"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count — only when filtering */}
        {(query || activeCategory !== "All") && filtered.length > 0 && (
          <p className="text-xs text-grey dark:text-[#737373] mb-6">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
            {activeCategory !== "All" && ` in ${activeCategory}`}
            {query && ` for "${query}"`}
          </p>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-sm text-grey dark:text-[#A3A3A3] mb-4">
              No articles found
              {query && (
                <>
                  {" "}for{" "}
                  <span className="text-[#171717] dark:text-[#E5E5E5] font-medium">
                    &ldquo;{query}&rdquo;
                  </span>
                </>
              )}
            </p>
            <button
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="text-xs text-[#525252] dark:text-[#A3A3A3] underline underline-offset-2 hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Articles grid */}
        {filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden shadow-[0_0_0_1.5px_#0A0A0A] transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:-translate-y-0.5"
              >
                {/* Cover image or gradient fallback */}
                <div className={`relative h-28 sm:h-32 bg-gradient-to-br ${TAG_GRADIENTS[post.tags[0]]} flex items-end px-4 pb-2 overflow-hidden`}>
                  {post.coverImage && (
                    <Image
                      src={post.coverImage}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 330px"
                      priority={i < 3}
                    />
                  )}
                  <span className="relative z-10 font-mono text-[10px] font-bold uppercase tracking-[0.06em] bg-lime text-ink px-2 py-0.5 border border-[#E5E5E5]/50 dark:border-[#333]/50 uppercase tracking-wide">
                    {post.tags[0]}
                  </span>
                </div>

                <div className="p-4">
                  <h2 className="font-display text-[18px] tracking-[-0.02em] font-bold text-[#171717] dark:text-[#E5E5E5] leading-snug mb-2 line-clamp-2 group-hover:text-[#404040] dark:group-hover:text-white transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-xs text-grey dark:text-[#A3A3A3] leading-relaxed mb-4 line-clamp-2">
                    {post.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <time
                      dateTime={post.date}
                      className="text-[11px] text-grey dark:text-[#737373]"
                    >
                      {formatDate(post.date)}
                    </time>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-grey dark:text-[#525252] group-hover:text-[#737373] dark:group-hover:text-[#A3A3A3] group-hover:translate-x-0.5 transition-all"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
