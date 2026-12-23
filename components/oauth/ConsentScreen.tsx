"use client";

import React, { useState } from "react";
import { Bot, ShieldCheck, Zap, Image as ImageIcon } from "lucide-react";

interface Props {
  nonce: string;
  clientName: string;
  userEmail: string;
}

export default function ConsentScreen({ nonce, clientName, userEmail }: Props) {
  const [busy, setBusy] = useState<"approve" | "deny" | null>(null);

  const decide = async (decision: "approve" | "deny") => {
    setBusy(decision);
    try {
      const res = await fetch("/api/oauth/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nonce, decision }),
      });
      const data = await res.json();
      if (data?.redirect) window.location.href = data.redirect;
      else {
        alert(data?.error_description || data?.error || "Authorization failed");
        setBusy(null);
      }
    } catch {
      setBusy(null);
    }
  };

  const approve = () => decide("approve");
  const deny = () => decide("deny");

  return (
    <main className="min-h-screen flex items-center justify-center bg-paper px-4 py-10">
      <div className="max-w-md w-full rounded-2xl bg-white p-7 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
        <div className="flex items-center gap-2 mb-5">
          <div className="h-9 w-9 bg-lime shadow-[inset_0_0_0_1.5px_#0A0A0A] flex items-center justify-center">
            <Bot className="h-5 w-5 text-ink" strokeWidth={1.5} />
          </div>
          <div>
            <p className="m-0 font-display text-[20px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">Authorize {clientName}</p>
            <p className="m-0 mt-1 text-[13px] text-grey">wants to connect to your SammaPix account</p>
          </div>
        </div>

        <p className="text-sm text-grey mb-4">
          Signed in as <span className="font-medium text-ink">{userEmail}</span>. If you approve, this application will be able to:
        </p>

        <ul className="space-y-2.5 mb-6">
          {[
            { icon: ImageIcon, text: "Run SammaPix image & PDF tools (compress, convert, resize, crop, pipelines) on files you send it" },
            { icon: Zap, text: "Spend credits from your account for each operation" },
            { icon: ShieldCheck, text: "Files are processed and immediately discarded — zero-retention" },
          ].map((row, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <row.icon className="h-4 w-4 text-grey mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <span className="text-sm text-grey">{row.text}</span>
            </li>
          ))}
        </ul>

        <div className="flex gap-2">
          <button
            onClick={deny}
            disabled={busy !== null}
            className="flex-1 rounded-[10px] px-4 py-3 text-[15px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper disabled:opacity-50"
          >
            {busy === "deny" ? "…" : "Deny"}
          </button>
          <button
            onClick={approve}
            disabled={busy !== null}
            className="flex-1 rounded-[10px] bg-ink px-4 py-3 text-[15px] font-bold text-white hover:bg-lime hover:text-ink disabled:opacity-50"
          >
            {busy === "approve" ? "Authorizing…" : "Approve"}
          </button>
        </div>

        <p className="text-[13px] text-grey text-center mt-4">Access ends after 30 days if the app does not use it. To end it sooner, disconnect SammaPix in the app.</p>
      </div>
    </main>
  );
}
