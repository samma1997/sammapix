// Hero della Home (rebrand 2026, tavola canvas "Home · hero — il file che si aggiusta").
// Testi corretti rispetto alla tavola: gli strumenti AI mandano una copia al server,
// quindi niente "Nothing uploaded" (vedi memoria rebrand, regola niente falsità).
import NavSearch from "@/components/layout/NavSearch";
import { TOOL_COUNT } from "@/lib/constants";

// [colonna, riga, lime?, dx, dy, ritardo] — calcolati come nel generatore del canvas (seed 4).
const PX: number[][] = [[0,0,0,-7,-5,0.02],[1,0,0,-2,1,0.03],[2,0,0,-12,-14,0.07],[3,0,0,-5,11,0.18],[4,0,0,-13,-7,0.09],[5,0,0,-3,-6,0.14],[0,1,0,12,-11,0.05],[1,1,1,-14,12,0.12],[2,1,1,-6,11,0.05],[3,1,1,-9,-5,0.05],[4,1,1,13,9,0.17],[5,1,0,13,14,0.07],[6,1,0,13,5,0.06],[0,2,0,-2,2,0.04],[1,2,1,-7,1,0.05],[2,2,1,12,13,0.17],[3,2,1,12,-5,0.0],[4,2,1,-5,4,0.13],[5,2,0,-5,13,0.14],[6,2,1,-8,-1,0.08],[7,2,0,-5,-1,0.08],[0,3,0,-7,-5,0.05],[1,3,1,11,-13,0.01],[2,3,1,0,6,0.18],[3,3,1,2,3,0.12],[4,3,1,8,-4,0.03],[5,3,0,7,-8,0.01],[6,3,0,-8,6,0.11],[7,3,0,-6,-9,0.06],[8,3,0,9,4,0.06],[0,4,0,3,-8,0.16],[1,4,1,-11,12,0.01],[2,4,1,-7,-6,0.14],[3,4,1,5,13,0.04],[4,4,1,-4,-9,0.05],[5,4,1,-14,-13,0.06],[6,4,1,-12,14,0.17],[7,4,1,-5,9,0.12],[8,4,0,-4,-14,0.06],[0,5,0,-4,-10,0.14],[1,5,1,-1,13,0.17],[2,5,1,5,7,0.15],[3,5,1,-5,5,0.03],[4,5,1,0,-5,0.02],[5,5,1,-2,5,0.17],[6,5,1,-4,4,0.0],[7,5,1,-13,0,0.03],[8,5,0,11,11,0.07],[0,6,0,-5,4,0.02],[1,6,0,-8,-1,0.16],[2,6,0,-11,-13,0.01],[3,6,0,9,-9,0.11],[4,6,0,-10,5,0.01],[5,6,0,1,4,0.04],[6,6,0,-13,-11,0.15],[7,6,0,-5,10,0.18],[8,6,0,6,-8,0.09],[0,7,0,-7,0,0.07],[1,7,0,-13,-7,0.08],[2,7,0,-7,6,0.16],[3,7,0,12,-8,0.09],[4,7,0,-13,-13,0.05],[5,7,0,-7,2,0.04],[6,7,0,-7,-1,0.16],[7,7,0,-10,-4,0.01],[8,7,0,-4,4,0.02],[0,8,0,4,-2,0.17],[1,8,0,6,6,0.16],[2,8,0,8,9,0.01],[3,8,0,-2,-12,0.08],[4,8,0,13,4,0.16],[5,8,0,-9,-4,0.05],[6,8,0,1,11,0.16],[7,8,0,-4,12,0.08],[8,8,0,-8,6,0.14],[0,9,0,11,-6,0.06],[1,9,1,-2,1,0.01],[2,9,1,-6,6,0.12],[3,9,1,-13,-2,0.16],[4,9,1,-10,10,0.17],[5,9,1,7,13,0.01],[6,9,1,-9,8,0.11],[7,9,1,4,1,0.13],[8,9,0,-2,-8,0.14],[0,10,0,-8,-9,0.0],[1,10,0,14,-6,0.02],[2,10,0,11,10,0.14],[3,10,0,14,-7,0.1],[4,10,0,14,-8,0.03],[5,10,0,5,-4,0.15],[6,10,0,3,10,0.14],[7,10,0,2,0,0.0],[8,10,0,-13,8,0.11]];
const FMT = ["RAR", "PDF", "JPG", "MP4", "APK"];

function FileIcon() {
  // unità in em: 1em = un pixel; la dimensione si cambia con font-size.
  return (
    <div aria-hidden="true" className="relative h-[11em] w-[9em] text-[10px] md:text-[16px]">
      {PX.map(([c, r, l, dx, dy, d], i) => (
        <span
          key={i}
          className="hero-px absolute"
          style={{
            left: `${c}em`, top: `${r}em`, width: "1.07em", height: "1.07em",
            background: l ? "#CCFF4D" : "#0A0A0A",
            ["--dx" as string]: `${dx / 4}em`, ["--dy" as string]: `${dy / 4}em`,
            animationDelay: `${d}s`,
          }}
        />
      ))}
      {FMT.map((f, i) => (
        <span
          key={f}
          className="hero-fmt absolute inset-x-0 flex items-center justify-center font-mono font-bold tracking-[0.06em] text-lime"
          data-first={i === 0 ? "" : undefined}
          style={{ top: "6em", height: "3em", lineHeight: 1, animationDelay: `${i * 2.4}s` }}
        >
          <span style={{ fontSize: "1.25em" }}>{f}</span>
        </span>
      ))}
    </div>
  );
}

const STEPS = ["Drop a file", "Pick what to do", "Download"];
const STEPS_IT = ["Trascina un file", "Scegli cosa fare", "Scarica"];

export default function HeroFile({ it = false }: { it?: boolean }) {
  return (
    <section className="flex flex-col items-center gap-5 bg-white px-[18px] pb-11 pt-9 text-center md:gap-7 md:px-7 md:pb-20 md:pt-16">
      <FileIcon />
      <h1 className="m-0 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] text-ink md:text-[76px]">
        {it ? "Qualsiasi file. Sistemato in pochi secondi." : "Any file. Fixed in seconds."}
        <br />
        <span className="bg-lime px-[0.12em] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">{it ? "Nessuna app da installare." : "No app to install."}</span>
      </h1>
      <p className="m-0 max-w-[620px] text-base leading-normal text-grey md:text-xl">
        {it
          ? `RAR, PDF, foto e video — ${TOOL_COUNT} strumenti. Quasi tutti lavorano nel tuo browser, così il file non esce dal tuo dispositivo.`
          : `RAR, PDF, photos and video — ${TOOL_COUNT} tools. Most run right in your browser, so your file never leaves it.`}
      </p>
      <NavSearch variant="hero" placeholder={it ? "Trascina un file o scrivi cosa ti serve" : "Drop a file or type what you need"} />
      <ol className="m-0 flex list-none items-center justify-center gap-3 p-0 md:gap-4">
        {(it ? STEPS_IT : STEPS).map((s, i) => (
          <li key={s} className="flex items-center gap-3 md:gap-4">
            {i > 0 && <span aria-hidden="true" className="hidden text-[#B5B5AE] md:inline">→</span>}
            <span className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-ink md:text-[15px]">
              <span className="inline-flex h-5 w-5 items-center justify-center bg-lime font-mono text-xs font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] md:h-6 md:w-6">{i + 1}</span>
              {s}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
