"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { Key, Copy, Check, Trash2, Plus, Zap, Bot, Terminal, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";

interface KeyMeta {
  id: string;
  createdAt: number;
  label: string;
}

export default function ApiKeysPage() {
  const { status } = useSession();
  const [keys, setKeys] = useState<KeyMeta[]>([]);
  const [balance, setBalance] = useState<number | null>(null);
  const [newKey, setNewKey] = useState<string | null>(null);
  const [freeGranted, setFreeGranted] = useState(0);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [tab, setTab] = useState<"mcp" | "rest">("mcp");

  const refresh = useCallback(async () => {
    try {
      const [k, b] = await Promise.all([
        fetch("/api/v1/keys").then((r) => r.json()),
        fetch("/api/credits/balance").then((r) => r.json()).catch(() => null),
      ]);
      if (k?.keys) setKeys(k.keys);
      const bal = b?.credits ?? b?.balance;
      if (typeof bal === "number") setBalance(bal);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated") refresh();
  }, [status, refresh]);

  const createKey = async () => {
    setCreating(true);
    setNewKey(null);
    try {
      const res = await fetch("/api/v1/keys", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label: "default" }) });
      const data = await res.json();
      if (data?.key) {
        setNewKey(data.key);
        setFreeGranted(data.freeCreditsGranted ?? 0);
        await refresh();
      } else {
        alert(data?.detail ?? "Could not create key");
      }
    } finally {
      setCreating(false);
    }
  };

  const revoke = async (id: string) => {
    if (!confirm("Revoke this key? Apps using it will stop working.")) return;
    await fetch(`/api/v1/keys?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    setKeys((prev) => prev.filter((k) => k.id !== id));
  };

  const copy = (text: string, tag: string) => {
    navigator.clipboard.writeText(text);
    setCopied(tag);
    setTimeout(() => setCopied(null), 1500);
  };

  const KEY_PLACEHOLDER = newKey ?? "sk_live_YOUR_KEY";
  const mcpConfig = `{
  "mcpServers": {
    "sammapix": {
      "url": "${APP_URL}/api/mcp",
      "headers": { "Authorization": "Bearer ${KEY_PLACEHOLDER}" }
    }
  }
}`;
  const curlExample = `curl -X POST ${APP_URL}/api/v1/pipeline \\
  -H "Authorization: Bearer ${KEY_PLACEHOLDER}" \\
  -F "file=@photo.jpg" \\
  -F 'steps=[{"op":"resize","params":{"width":1200}},{"op":"convert","params":{"format":"webp","quality":80}}]' \\
  -o out.webp`;

  if (status === "loading" || (loading && status === "authenticated")) {
    return <div className="p-8 text-sm text-grey">Loading…</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-xl font-semibold text-ink flex items-center gap-2">
            <Bot className="h-5 w-5 text-ink" strokeWidth={1.5} /> API &amp; MCP for AI Agents
          </h1>
          <p className="text-sm text-grey mt-1 max-w-xl">
            Let AI agents run SammaPix image &amp; PDF tools directly. Generate a key, drop it into your agent, and it can compress, convert, resize, crop and chain operations. Files are processed and discarded (zero-retention).
          </p>
        </div>
        <div className="flex-shrink-0 text-right">
          <div className="text-xs text-grey/70 uppercase tracking-wide">Credits</div>
          <div className="text-2xl font-semibold text-ink">{balance ?? "—"}</div>
          <Link href="/dashboard/credits" className="text-xs text-ink hover:underline">Buy more</Link>
        </div>
      </div>

      {/* Newly created key banner */}
      {newKey && (
        <div className="mb-6 rounded-lg border border-ink bg-lime/50 p-4">
          <p className="text-sm font-medium text-ink mb-1 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-ink" strokeWidth={1.5} /> Your new key — copy it now
          </p>
          <p className="text-xs text-grey mb-3">
            This is the only time it is shown. {freeGranted > 0 && <span className="text-[#16a34a] font-medium">+{freeGranted} free credits added. </span>}Store it somewhere safe.
          </p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs font-mono bg-white border border-hair rounded px-3 py-2 overflow-x-auto">{newKey}</code>
            <button onClick={() => copy(newKey, "newkey")} className="flex-shrink-0 inline-flex items-center gap-1 text-xs bg-ink text-white rounded px-3 py-2 hover:bg-ink/85">
              {copied === "newkey" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy
            </button>
          </div>
        </div>
      )}

      {/* Keys list */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-sm font-semibold text-ink">Your API keys</h2>
          <button onClick={createKey} disabled={creating} className="inline-flex items-center gap-1.5 text-sm bg-ink text-white rounded-md px-3 py-1.5 hover:bg-ink/85 disabled:opacity-50">
            <Plus className="h-3.5 w-3.5" strokeWidth={2} /> {creating ? "Generating…" : "Generate key"}
          </button>
        </div>
        {keys.length === 0 ? (
          <div className="rounded-lg border border-dashed border-hair p-6 text-center text-sm text-grey/70">
            <Key className="h-5 w-5 mx-auto mb-2 text-grey/70" strokeWidth={1.5} />
            No keys yet. Generate one to get <span className="text-[#16a34a] font-medium">50 free credits + 25 free ops/day</span> and start calling the API.
          </div>
        ) : (
          <div className="space-y-2">
            {keys.map((k) => (
              <div key={k.id} className="flex items-center justify-between rounded-md border border-hair bg-white px-3 py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Key className="h-4 w-4 text-grey/70 flex-shrink-0" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <code className="text-xs font-mono text-ink">{k.id}…</code>
                    <span className="text-xs text-grey/70 ml-2">{k.label}</span>
                  </div>
                </div>
                <button onClick={() => revoke(k.id)} className="flex-shrink-0 text-grey/70 hover:text-red-500 transition-colors" title="Revoke">
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Usage */}
      <section>
        <h2 className="font-display text-sm font-semibold text-ink mb-3">How to use it</h2>
        <div className="flex gap-1 mb-3">
          <button onClick={() => setTab("mcp")} className={`inline-flex items-center gap-1.5 text-sm rounded-md px-3 py-1.5 ${tab === "mcp" ? "bg-ink text-white" : "text-grey hover:bg-paper"}`}>
            <Bot className="h-3.5 w-3.5" strokeWidth={1.5} /> MCP (AI agents)
          </button>
          <button onClick={() => setTab("rest")} className={`inline-flex items-center gap-1.5 text-sm rounded-md px-3 py-1.5 ${tab === "rest" ? "bg-ink text-white" : "text-grey hover:bg-paper"}`}>
            <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} /> REST API
          </button>
        </div>
        <div className="rounded-lg border border-hair bg-[#0A0A0A] p-4 relative">
          <button onClick={() => copy(tab === "mcp" ? mcpConfig : curlExample, tab)} className="absolute top-3 right-3 inline-flex items-center gap-1 text-xs text-grey/70 hover:text-white">
            {copied === tab ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
          <pre className="text-xs font-mono text-[#E5E5E5] overflow-x-auto whitespace-pre">{tab === "mcp" ? mcpConfig : curlExample}</pre>
        </div>
        <p className="text-xs text-grey/70 mt-3 flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-ink" strokeWidth={1.5} />
          {tab === "mcp"
            ? "Add this to your agent's MCP config. The agent discovers 20+ tools including a pipeline that chains operations in one call."
            : "Every op costs credits (1 for most, 2 for AI vision ops, 1/step for pipelines). A failed op is refunded automatically."}
        </p>
      </section>

      {/* Buy credits CTA */}
      <div className="mt-8 flex items-center justify-between rounded-lg border border-hair p-4">
        <div>
          <p className="text-sm font-medium text-ink">Need more credits?</p>
          <p className="text-xs text-grey">Credits are shared across the website and the API/MCP.</p>
        </div>
        <Link href="/dashboard/credits" className="inline-flex items-center gap-1.5 bg-ink text-white rounded-md px-4 py-2 text-sm hover:bg-ink/85">
          Buy credits <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
