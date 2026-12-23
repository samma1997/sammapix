// Home · 03 perché (rebrand 2026, tavola canvas "Home · 03 perché · A · Lo schema").
// Testi corretti rispetto alla tavola ("Your files never leave your device" era falso:
// gli strumenti AI mandano una copia al server). Lo schema mostra un caso vero:
// Open RAR apre il file nel browser (components/tools/unrar.worker.ts, unrar.wasm).
import PixelIcon from "@/components/brand/PixelIcon";

const GREEN = "#3D6B00";

function Diagram({ w, h, small, it }: { w: number; h: number; small?: boolean; it?: boolean }) {
  const devW = Math.round(w * 0.62);
  const iw = small ? 84 : 110;
  const tx = devW - 40 - iw;
  const gap = Math.round(w * 0.12);
  return (
    <div aria-hidden="true" className="relative shrink-0 text-ink" style={{ width: w, height: h }}>
      <div className="absolute left-0 top-0 box-border border-2 border-ink bg-white" style={{ width: devW, height: h }}>
        <div className={`flex justify-between whitespace-nowrap border-b border-ink font-mono font-bold ${small ? "px-2 py-2 text-[9px] tracking-[0.02em]" : "px-3.5 py-2.5 text-[11px] tracking-[0.06em]"}`}>
          <span>{it ? "IL TUO DISPOSITIVO" : "YOUR DEVICE"}</span>
          <span className="inline-flex items-center gap-1.5" style={{ color: GREEN }}>
            {it ? "CARICATI 0 B" : "UPLOADED 0 B"}<span className="why-blink h-[7px] w-[7px]" style={{ background: GREEN }} />
          </span>
        </div>
        <div className="absolute left-5 right-5 top-1/2 h-0.5 bg-[repeating-linear-gradient(90deg,#0A0A0A_0_6px,transparent_6px_12px)]" />
        <span className="absolute bottom-3.5 left-3.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-grey">IN</span>
        <span className="absolute bottom-3.5 right-3.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-grey">OUT</span>
        <div
          className="why-trip absolute left-[18px] flex flex-col items-center gap-1.5 bg-white p-1"
          style={{ ["--tx" as string]: `${tx}px`, top: `calc(50% - ${small ? 26 : 34}px)` }}
        >
          <PixelIcon kind="arch" size={small ? 36 : 45} />
          <span className="relative h-3.5 text-center font-mono text-[10px] tracking-[0.06em]" style={{ width: iw }}>
            <span className="why-a absolute inset-0 font-semibold">holiday.rar</span>
            <span className="why-b absolute inset-0 font-bold" style={{ color: GREEN }}>{it ? "124 file" : "124 files"}</span>
          </span>
        </div>
      </div>
      <div className="absolute top-1/2 h-0.5 bg-[repeating-linear-gradient(90deg,#C9C9C2_0_6px,transparent_6px_12px)]" style={{ left: devW, width: gap }} />
      <div
        className="absolute flex h-7 w-7 items-center justify-center bg-lime font-display text-lg font-bold shadow-[inset_0_0_0_2px_#0A0A0A]"
        style={{ left: devW + Math.round(w * 0.06) - 14, top: "calc(50% - 14px)" }}
      >
        ×
      </div>
      <div
        className="absolute right-0 top-1/2 box-border flex -translate-y-1/2 flex-col items-center justify-center gap-1.5 border-2 border-dashed border-[#C9C9C2] font-mono tracking-[0.06em] text-[#9A9A94]"
        style={{ width: Math.round(w * 0.24), height: Math.round(h * 0.5) }}
      >
        <span className="text-[11px] font-bold">SERVERS</span>
        <span className="text-[10px] font-semibold">{it ? "NON USATI" : "NOT USED"}</span>
      </div>
    </div>
  );
}

export default function HomeWhy({ it = false }: { it?: boolean }) {
  return (
    <section className="bg-white px-[18px] pb-11 pt-10 text-ink md:px-14 md:py-24">
      <div className="grid grid-cols-1 items-center gap-[18px] md:gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="flex flex-col gap-[18px] md:gap-[22px]">
          <h2 className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.045em] md:text-[52px]">
            {it ? "Quasi tutti i file non escono dal tuo dispositivo." : "Most files never leave your device."}
          </h2>
          <p className="m-0 hidden text-[19px] leading-[1.55] text-grey md:block">
            {it
              ? "La maggior parte dei siti carica il tuo file sui propri server, lo lavora lì e te lo rimanda. Quasi tutti gli strumenti SammaPix fanno il lavoro dentro il tuo browser, sul tuo computer o telefono. Fanno eccezione gli strumenti AI: mandano una copia a un server."
              : "Most online tools upload your file to their servers, work on it there and send it back. Most SammaPix tools do the work inside your browser, on your own computer or phone. The AI tools are the exception: they send a copy to a server."}
          </p>
          <p className="m-0 text-base leading-[1.55] text-grey md:hidden">
            {it
              ? "Gli altri siti caricano il file su un server. Quasi tutti gli strumenti SammaPix lavorano nel browser, sul tuo telefono. Gli strumenti AI mandano una copia a un server."
              : "Other sites upload your file to a server. Most SammaPix tools work inside your browser, on your phone. AI tools send a copy to a server."}
          </p>
          <a
            href="https://github.com/samma1997/sammapix"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start text-[15px] font-bold underline decoration-2 underline-offset-4 hover:decoration-lime"
          >
            {it ? "SammaPix è open source: controlla il codice" : "SammaPix is open source — check the code"}
          </a>
        </div>
        <figure className="m-0 flex flex-col gap-2.5 lg:items-end">
          <div className="hidden xl:block"><Diagram w={640} h={340} it={it} /></div>
          <div className="hidden lg:block xl:hidden"><Diagram w={520} h={290} it={it} /></div>
          <div className="hidden md:block lg:hidden"><Diagram w={560} h={300} it={it} /></div>
          <div className="md:hidden"><Diagram w={320} h={210} small it={it} /></div>
          <figcaption className="font-mono text-[10px] font-semibold tracking-[0.06em] text-grey">{it ? "ESEMPIO · APRI RAR" : "EXAMPLE · OPEN RAR"}</figcaption>
        </figure>
      </div>
    </section>
  );
}
