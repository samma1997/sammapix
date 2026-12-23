// Pagina tool · testa (rebrand 2026, tavola "Pagina tool · B · Passo 1 e passo 2 affiancati"):
// percorso in mono, titolo grande, sottotitolo grigio, chip con i dati veri del tool a destra.
import Link from "next/link";
import { KIND_LABEL, KIND_LABEL_IT, type ToolKind } from "@/lib/tool-kind";

export default function ToolHero({ kind, name, title, sub, chips, it = false }: { kind: ToolKind; name: string; title: string; sub: React.ReactNode; chips: string[]; it?: boolean }) {
  return (
    <div className="flex flex-col gap-3 md:gap-5">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-grey md:text-xs">
        <Link href={it ? "/it" : "/tools"} className="hover:text-ink">{it ? "Strumenti" : "Tools"}</Link>
        <span aria-hidden="true">/</span>
        <span>{(it ? KIND_LABEL_IT : KIND_LABEL)[kind]}</span>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{name}</span>
      </nav>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="flex flex-col gap-2 md:gap-3">
          <h1 className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.045em] md:text-[60px] md:tracking-[-0.05em]">{title}</h1>
          <p className="m-0 max-w-[640px] text-[15px] leading-[1.5] text-grey md:text-lg">{sub}</p>
        </div>
        {chips.length > 0 && <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0 md:gap-2 lg:max-w-[440px] lg:justify-end">
          {chips.map((c) => (
            <li key={c} className="px-2 py-[5px] font-mono text-[10px] font-bold uppercase tracking-[0.04em] shadow-[inset_0_0_0_1.5px_#0A0A0A] md:px-2.5 md:py-[7px] md:text-[11px]">
              {c}
            </li>
          ))}
        </ul>}
      </div>
    </div>
  );
}
