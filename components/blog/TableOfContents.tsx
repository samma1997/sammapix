"use client";

import { useEffect, useState, useCallback } from "react";
import { ChevronDown } from "lucide-react";
import PixelIcon from "@/components/brand/PixelIcon";

export type TOCHeading = {
  id: string;
  title: string;
};

interface TableOfContentsProps {
  headings: TOCHeading[];
  title?: string;
}

export default function TableOfContents({ headings, title = "In this article" }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [headings]);

  const handleClick = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setIsOpen(false);
    },
    []
  );

  if (headings.length === 0) return null;

  return (
    <>
      <nav className="hidden lg:block" aria-label={title}>
        <p className="m-0 mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">{title}</p>
        <ul className="m-0 list-none p-0">
          {headings.map(({ id, title }) => (
            <li key={id}>
              <button
                onClick={() => handleClick(id)}
                className={`block w-full border-l-2 py-2 pl-3.5 text-left text-[14px] leading-[1.35] transition-colors duration-150 ${
                  activeId === id ? "border-lime font-bold text-ink" : "border-hair text-grey hover:text-ink"
                }`}
              >
                {title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <details
        className="rounded-xl bg-white shadow-[inset_0_0_0_1.5px_#0A0A0A] lg:hidden"
        open={isOpen}
        onToggle={(e) => setIsOpen((e.target as HTMLDetailsElement).open)}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[14px] font-bold select-none">
          <span className="flex items-center gap-2"><PixelIcon kind="list" size={16} />{title}</span>
          <ChevronDown size={16} strokeWidth={2} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </summary>
        <ul className="m-0 list-none px-4 pb-3">
          {headings.map(({ id, title }) => (
            <li key={id}>
              <button
                onClick={() => handleClick(id)}
                className={`block w-full border-l-2 py-2 pl-3.5 text-left text-[14px] leading-[1.35] transition-colors duration-150 ${
                  activeId === id ? "border-lime font-bold text-ink" : "border-hair text-grey hover:text-ink"
                }`}
              >
                {title}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
