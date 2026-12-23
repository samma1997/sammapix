"use client";

// /chrome — dalla tavola canvas "Chrome-A-Pannello" (rebrand 2026).
// Versione e voci del tasto destro come in chrome-extension/ (manifest 5.7.1, contextMenus).
import { useState } from "react";
import Link from "next/link";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import { Logo, Wordmark } from "@/components/brand/Brand";
import { TOOL_COUNT, DAY_PASS_PRICE, PRICE_PRO_MONTHLY, PRICE_PRO_YEARLY } from "@/lib/constants";

const STORE_URL = "https://chromewebstore.google.com/detail/hjapemceemgeefiojpngmnpblokkacgd";

const PANEL: [PixelKind, string, boolean, string][] = [
  ["compress", "Compress", true, "Lighter JPG or WebP. You see the new size before you save."],
  ["convert", "Convert", true, "Change to WebP, PNG or JPG."],
  ["arch", "Open RAR", true, "See the files inside and save them."],
  ["arch", "7z · ZIP", true, "Also TAR, GZ, BZ2, XZ, CBR and CBZ."],
  ["crop", "Crop", true, "Cut the image to the part you need."],
  ["watermark", "Watermark", true, "Put your name or logo on the image."],
  ["img", "Blur", true, "Hide faces, plates or text."],
  ["exif", "Clean EXIF", true, "Remove camera and location data."],
  ["dl", "From page", true, "Every image on the page you are on."],
  ["convert", "HEIC → JPG", false, "iPhone photos to JPG."],
  ["pdf", "PDF", false, "Merge or split PDF files."],
  ["list", `All ${TOOL_COUNT} tools`, false, "The whole site."],
];

const MENU: [string, string][] = [
  ["Save as JPG (remove EXIF)", "Saves a JPG copy without camera and location data."],
  ["Save as PNG (remove EXIF)", "Saves a PNG copy without camera and location data."],
  ["Save as WebP (smaller)", "Saves a WebP copy of the image."],
  ["Compress (80% quality)", "Saves a lighter JPG copy at 80% quality."],
  ["Grab all images on this page (SammaPix)", "Opens the side panel with every image on the page."],
];

const ARCHIVES = ["RAR", "7Z", "ZIP", "TAR", "GZ", "BZ2", "XZ", "CBR", "CBZ"];

const FREE: [string, string][] = [
  ["Add the extension", "Free"],
  ["Tools in the panel", "Free, no account"],
  ["Bulk actions on a page (download, convert, rename)", "Free account, 50 images a day"],
  ["Day Pass", `$${(DAY_PASS_PRICE / 100).toFixed(2)}, Pro for 24 hours`],
  ["Pro", `No daily limit · $${PRICE_PRO_MONTHLY} a month or $${PRICE_PRO_YEARLY} a year`],
];

const h2 = "m-0 font-display text-[30px] font-bold leading-none tracking-[-0.045em] text-ink md:text-[40px]";
const sec = "flex flex-col gap-7 px-[18px] py-12 md:px-14 md:py-[72px]";
const btn =
  "inline-flex h-[58px] items-center justify-center gap-2.5 rounded-xl px-[26px] text-[17px] font-bold text-ink transition-colors duration-150";

function ChromeMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  );
}

export default function ChromeLanding() {
  const [t, setT] = useState(0);
  const sel = PANEL[t];

  return (
    <main className="min-h-screen bg-white text-ink">
      {/* 01 · Testo + finestra col pannello */}
      <section className="grid grid-cols-1 items-center gap-8 px-[18px] py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:p-14">
        <div className="flex min-w-0 flex-col gap-5">
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-xs font-bold tracking-[0.06em]">CHROME EXTENSION</span>
            <span className="font-mono text-xs font-bold tracking-[0.06em] text-grey">· V5.7.1</span>
          </span>
          <h1 className="m-0 font-display text-[40px] font-bold leading-[0.98] tracking-[-0.05em] md:text-[68px]">
            SammaPix, in your Chrome side panel.
          </h1>
          <p className="m-0 max-w-[560px] text-[17px] leading-normal text-grey md:text-[19px]">
            Compress and edit images, open RAR, 7z and ZIP, and grab every image on the page you&rsquo;re on. Your images
            don&rsquo;t leave the browser.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} bg-lime shadow-[inset_0_0_0_2px_#0A0A0A] hover:bg-ink hover:text-lime`}
            >
              <ChromeMark />
              Add to Chrome · free
            </a>
            <Link href="/tools" className={`${btn} px-[22px] text-base font-semibold shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper`}>
              Use the web app
            </Link>
          </div>
        </div>

        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-[inset_0_0_0_2px_#0A0A0A]">
          <div className="flex items-center gap-2 border-b-[1.5px] border-ink bg-paper px-3.5 py-2.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2.5 w-2.5 rounded-full shadow-[inset_0_0_0_1.5px_#0A0A0A]" />
            ))}
            <span className="ml-2.5 flex h-6 flex-1 items-center rounded-md bg-white px-2.5 font-mono text-[11px] text-grey shadow-[inset_0_0_0_1px_#D4D4D0]">
              any-website.com
            </span>
          </div>
          <div className="flex items-stretch">
            <div className="hidden flex-1 flex-col gap-3.5 p-[22px] md:flex" aria-hidden="true">
              <div className="h-[18px] rounded-md bg-hair" />
              <div className="h-[150px] rounded-md bg-[#DCDCD5]" />
              <div className="h-3 rounded-md bg-[#EDEDE8]" />
              <div className="h-3 rounded-md bg-[#EDEDE8]" />
              <div className="h-[110px] rounded-md bg-[#E4E4DE]" />
            </div>
            <div className="w-full border-ink bg-paper p-3 md:w-[380px] md:border-l-[1.5px]">
              <div className="flex flex-col overflow-hidden rounded-[14px] bg-white shadow-[inset_0_0_0_2px_#0A0A0A]">
                <div className="flex items-center gap-2.5 border-b border-ink px-3.5 py-3">
                  <Logo size={24} />
                  <Wordmark size={11} className="text-ink" />
                  <span className="flex-1" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-grey">SIDE PANEL</span>
                </div>
                <div className="flex flex-col gap-3 p-3.5">
                  <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-grey">TAP A TOOL</span>
                  <div className="grid grid-cols-3 shadow-[inset_0_0_0_1px_#0A0A0A]">
                    {PANEL.map(([kind, name], i) => (
                      <button
                        key={name}
                        type="button"
                        aria-pressed={t === i}
                        onClick={() => setT(i)}
                        className={`flex flex-col items-start gap-2 p-3 text-left shadow-[inset_0_0_0_1px_#0A0A0A] transition-colors duration-150 ${
                          t === i ? "bg-lime" : "bg-white hover:bg-paper"
                        }`}
                      >
                        <PixelIcon kind={kind} size={18} />
                        <span className="text-[13px] font-bold leading-[1.15]">{name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1.5 bg-ink p-3.5 text-white" aria-live="polite">
                    <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-lime">
                      {sel[2] ? "IN THE PANEL" : "OPENS SAMMAPIX.COM"}
                    </span>
                    <span className="font-display text-xl font-bold tracking-[-0.02em]">{sel[1]}</span>
                    <span className="text-[13px] leading-[1.45] text-[#D4D4D4]">{sel[3]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Tasto destro */}
      <section className={sec}>
        <h2 className={h2}>Right-click any image</h2>
        <div className="flex flex-col">
          {MENU.map(([l, d]) => (
            <div key={l} className="flex flex-col gap-1 border-t border-ink py-3 md:flex-row md:items-baseline md:gap-5">
              <span className="text-[15px] font-bold md:w-[380px] md:shrink-0">{l}</span>
              <span className="text-sm text-grey">{d}</span>
            </div>
          ))}
          <span className="border-t border-ink pt-3 text-[13px] text-grey">
            The first time, Chrome asks you to let SammaPix read images on websites.
          </span>
        </div>
      </section>

      {/* 03 · Archivi */}
      <section className={sec}>
        <h2 className={h2}>Open RAR, 7z and ZIP</h2>
        <div className="flex flex-col gap-3.5">
          <p className="m-0 max-w-[640px] text-[17px] leading-normal text-grey">
            Drop an archive in the panel. You see every file inside and save one, or all of them. No desktop app.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ARCHIVES.map((a) => (
              <span key={a} className="px-[11px] py-[7px] font-mono text-xs font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · Cosa è gratis */}
      <section className={sec}>
        <h2 className={h2}>What&rsquo;s free</h2>
        <div>
          {FREE.map(([l, v]) => (
            <div key={l} className="flex items-baseline justify-between gap-5 border-t border-ink py-3.5">
              <span className="text-[15px]">{l}</span>
              <span className="text-right font-display text-base font-bold md:text-xl">{v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 05 · Privacy + chiusura */}
      <section className="flex flex-col gap-7 px-[18px] pb-12 pt-6 md:px-14">
        <div className="grid grid-cols-[auto_1fr] items-start gap-5 rounded-2xl bg-ink p-6 text-white md:gap-7 md:p-7">
          <span className="inline-flex self-start bg-lime p-1.5">
            <PixelIcon kind="lock" size={18} />
          </span>
          <span className="text-base leading-[1.55] md:text-lg">
            Your images are processed inside the extension and saved to your downloads. They don&rsquo;t leave the browser.
            The extension sends anonymous usage counts, with no images and no web addresses, and you can turn them off in
            the panel.
          </span>
        </div>
        <div className="flex flex-col items-start justify-between gap-[18px] rounded-[18px] bg-lime p-6 shadow-[inset_0_0_0_2px_#0A0A0A] md:flex-row md:items-center md:p-9">
          <h2 className="m-0 font-display text-[30px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">
            Put the toolbox in your browser.
          </h2>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} bg-white shadow-[inset_0_0_0_2px_#0A0A0A] hover:bg-ink hover:text-lime`}
          >
            <ChromeMark />
            Add to Chrome · free
          </a>
        </div>
      </section>
    </main>
  );
}
