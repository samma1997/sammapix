// Pagina tool · parte bassa (rebrand 2026, tavola "Pagina tool · B"):
// guida in due colonne e "Also useful" a griglia con le icone pixel.
import Link from "next/link";
import PixelIcon from "@/components/brand/PixelIcon";
import { getRelatedTools } from "@/lib/tools-metadata";
import { toolKind } from "@/lib/tool-kind";

export function ToolGuide({ blocks }: { blocks: { h: string; body: React.ReactNode }[] }) {
  return (
    <section className="bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
      <div className="grid gap-5 md:grid-cols-2 md:gap-x-16 md:gap-y-12">
        {blocks.map((b) => (
          <div key={b.h} className="flex flex-col gap-3">
            <h2 className="m-0 font-display text-[22px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[30px]">{b.h}</h2>
            <div className="text-[15px] leading-[1.65] text-[#3A3A3A] md:text-[17px] [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_p]:m-0 [&_p+p]:mt-3">{b.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ToolRelated({ toolId, names }: { toolId: string; names?: Record<string, string> }) {
  const list = getRelatedTools(toolId, 6);
  if (!list.length) return null;
  return (
    <section className="bg-white px-[18px] py-9 text-ink md:px-14 md:py-[72px]">
      <h2 className="m-0 font-display text-[26px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">Also useful</h2>
      <div className="mt-4 grid grid-cols-2 border-l border-t border-ink md:mt-7 md:grid-cols-3 lg:grid-cols-6">
        {list.map((t) => (
          <Link
            key={t.id}
            href={t.slug}
            className="flex flex-col gap-3 border-b border-r border-ink p-3.5 text-ink transition-colors duration-150 hover:bg-lime md:p-5"
          >
            <PixelIcon kind={toolKind(t.id)} size={27} className="md:hidden" />
            <PixelIcon kind={toolKind(t.id)} size={36} className="hidden md:block" />
            <span className="text-sm font-bold md:text-base">{names?.[t.id] ?? t.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
