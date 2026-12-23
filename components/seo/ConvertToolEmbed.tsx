"use client";

// Pagine /convert/[pair]: il tool vero della conversione, dentro la pagina, nello stesso
// riquadro delle pagine tool (ToolStage). Si carica solo il tool che serve.
import dynamic from "next/dynamic";
import ToolStage from "@/components/tool-ui/ToolStage";
import { toolKind, stageText } from "@/lib/tool-kind";

const TOOLS = {
  compress: dynamic(() => import("@/components/tools/CompressClient"), { ssr: false }),
  "convert-video": dynamic(() => import("@/components/tools/ConvertVideoClient"), { ssr: false }),
  "extract-audio": dynamic(() => import("@/components/tools/ExtractAudioClient"), { ssr: false }),
  heic: dynamic(() => import("@/components/tools/HeicClient"), { ssr: false }),
  jxl: dynamic(() => import("@/components/tools/JxlConverterClient"), { ssr: false }),
  "raw-converter": dynamic(() => import("@/components/tools/RawClient"), { ssr: false }),
  webp: dynamic(() => import("@/components/tools/WebpClient"), { ssr: false }),
} as const;

export type ConvertToolId = keyof typeof TOOLS;

export default function ConvertToolEmbed({ id }: { id: ConvertToolId }) {
  const Tool = TOOLS[id];
  return (
    <ToolStage kind={toolKind(id)} text={stageText(id)}>
      <Tool />
    </ToolStage>
  );
}
