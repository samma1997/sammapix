"use client";

// /for-ai-agents · riquadro codice (tavola "Agents-A-Terminale"): MCP / REST API + copia.
import { useState } from "react";

const CODES = [
  `{
  "mcpServers": {
    "sammapix": {
      "url": "https://www.sammapix.com/api/mcp"
    }
  }
}`,
  `curl -X POST https://www.sammapix.com/api/v1/pipeline \\
  -H "Authorization: Bearer sk_live_YOUR_KEY" \\
  -F "file=@photo.jpg" \\
  -F 'steps=[
    {"op":"resize","params":{"width":1200}},
    {"op":"convert","params":{"format":"webp","quality":80}}
  ]' \\
  -o optimized.webp`,
];

const NOTES = [
  "Add this to any MCP client that supports remote servers. The first time, you sign in with Google and approve. No key to paste.",
  "Make a key in your dashboard and call any operation. Here: resize and convert in one call, 2 credits.",
];

export default function AgentConnect() {
  const [k, setK] = useState(0);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODES[k]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard non disponibile: niente */
    }
  };

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-ink shadow-[inset_0_0_0_2px_#0A0A0A]">
      <div className="flex items-center gap-1.5 border-b border-[#333] p-2.5" role="tablist" aria-label="How to connect">
        {["MCP", "REST API"].map((l, i) => (
          <button
            key={l}
            type="button"
            role="tab"
            aria-selected={k === i}
            onClick={() => setK(i)}
            className={`rounded-lg px-3.5 py-2 font-mono text-xs font-bold transition-colors duration-150 ${
              k === i ? "bg-lime text-ink" : "bg-transparent text-[#A3A3A3] hover:text-white"
            }`}
          >
            {l}
          </button>
        ))}
        <span className="flex-1" />
        <button
          type="button"
          onClick={copy}
          className="px-2 font-mono text-[11px] font-bold tracking-[0.06em] text-[#A3A3A3] transition-colors duration-150 hover:text-lime"
        >
          {copied ? "COPIED" : "COPY"}
        </button>
      </div>
      <pre className="m-0 min-h-[230px] overflow-x-auto whitespace-pre p-[18px] font-mono text-[12px] leading-relaxed text-[#E5E5E5] md:min-h-[290px] md:p-[22px] md:text-sm">
        {CODES[k]}
      </pre>
      <div className="bg-[#1A1A1A] px-[18px] py-3.5 text-[13px] leading-normal text-[#D4D4D4]">{NOTES[k]}</div>
    </div>
  );
}
