"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  QrCode,
  Download,
  RotateCcw,
  Copy,
  CheckCircle2,
  AlertCircle,
  Wifi,
  Mail,
  Type,
  Globe,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

// ── Types ─────────────────────────────────────────────────────────────────────

type PresetType = "url" | "text" | "wifi" | "email";
type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";
type UIState = "idle" | "ready" | "error";

interface WifiFields {
  ssid: string;
  password: string;
  encryption: "WPA" | "WEP" | "nopass";
  hidden: boolean;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function buildQrContent(
  preset: PresetType,
  text: string,
  wifi: WifiFields,
  email: string
): string {
  switch (preset) {
    case "wifi": {
      const enc = wifi.encryption;
      const hidden = wifi.hidden ? "H:true;" : "";
      return `WIFI:T:${enc};S:${wifi.ssid};P:${wifi.password};${hidden};`;
    }
    case "email":
      return email ? `mailto:${email}` : "";
    case "url":
    case "text":
    default:
      return text;
  }
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function QrCodeGeneratorClient() {
  const [preset, setPreset] = useState<PresetType>("url");
  const [text, setText] = useState("https://sammapix.com");
  const [email, setEmail] = useState("");
  const [wifi, setWifi] = useState<WifiFields>({
    ssid: "",
    password: "",
    encryption: "WPA",
    hidden: false,
  });

  const [size, setSize] = useState(256);
  const [ecLevel, setEcLevel] = useState<ErrorCorrectionLevel>("M");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [transparentBg, setTransparentBg] = useState(false);
  const [margin, setMargin] = useState(4);

  // Light (background) color passed to the QR encoder. Fully-transparent when the
  // "transparent background" toggle is on, so PNG/SVG export with no white fill.
  const lightColor = transparentBg ? "#00000000" : bgColor;

  const [uiState, setUiState] = useState<UIState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── QR generation ──────────────────────────────────────────────────────────

  const generateQr = useCallback(async () => {
    const content = buildQrContent(preset, text, wifi, email);
    if (!content.trim()) {
      setUiState("idle");
      return;
    }

    try {
      const QRCode = (await import("qrcode")).default;
      const canvas = canvasRef.current;
      if (!canvas) return;

      await QRCode.toCanvas(canvas, content, {
        width: size,
        margin,
        errorCorrectionLevel: ecLevel,
        color: {
          dark: fgColor,
          light: lightColor,
        },
      });

      setUiState("ready");
      setErrorMsg("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Generation failed";
      setUiState("error");
      setErrorMsg(msg);
    }
  }, [preset, text, wifi, email, size, ecLevel, fgColor, lightColor, margin]);

  // Debounced regeneration on every option change
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      generateQr();
    }, 280);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [generateQr]);

  // ── Download PNG ───────────────────────────────────────────────────────────

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "qr-code.png";
    a.click();
    trackEvent("qr_code_download", { format: "png" });
  };

  // ── Download SVG ───────────────────────────────────────────────────────────

  const downloadSvg = async () => {
    const content = buildQrContent(preset, text, wifi, email);
    if (!content.trim()) return;
    try {
      const QRCode = (await import("qrcode")).default;
      const svgString = await QRCode.toString(content, {
        type: "svg",
        margin,
        errorCorrectionLevel: ecLevel,
        color: {
          dark: fgColor,
          light: lightColor,
        },
      });
      const blob = new Blob([svgString], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "qr-code.svg";
      a.click();
      URL.revokeObjectURL(url);
      trackEvent("qr_code_download", { format: "svg" });
    } catch {
      // silently ignore
    }
  };

  // ── Copy SVG ───────────────────────────────────────────────────────────────

  const copySvg = async () => {
    const content = buildQrContent(preset, text, wifi, email);
    if (!content.trim()) return;
    try {
      const QRCode = (await import("qrcode")).default;
      const svgString = await QRCode.toString(content, {
        type: "svg",
        margin,
        errorCorrectionLevel: ecLevel,
        color: { dark: fgColor, light: lightColor },
      });
      await navigator.clipboard.writeText(svgString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // silently ignore
    }
  };

  // ── Reset ──────────────────────────────────────────────────────────────────

  const reset = () => {
    setPreset("url");
    setText("https://sammapix.com");
    setEmail("");
    setWifi({ ssid: "", password: "", encryption: "WPA", hidden: false });
    setSize(256);
    setEcLevel("M");
    setFgColor("#000000");
    setBgColor("#FFFFFF");
    setTransparentBg(false);
    setMargin(4);
    setUiState("idle");
    setErrorMsg("");
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  const presetTabs: { id: PresetType; label: string; icon: React.ReactNode }[] = [
    { id: "url",   label: "URL",    icon: <Globe className="h-3.5 w-3.5" /> },
    { id: "text",  label: "Text",   icon: <Type className="h-3.5 w-3.5" /> },
    { id: "wifi",  label: "Wi-Fi",  icon: <Wifi className="h-3.5 w-3.5" /> },
    { id: "email", label: "Email",  icon: <Mail className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-16">
      {/* ── Split-hero layout ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LEFT: Input + Options */}
        <div className="flex flex-col gap-4">

          {/* Preset tabs */}
          <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-gray-50 p-1 gap-1">
            {presetTabs.map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setPreset(id)}
                className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-150
                  ${preset === id
                    ? "bg-white text-ink shadow-sm border border-gray-200"
                    : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                {icon}
                {label}
              </button>
            ))}
          </div>

          {/* Content input */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {preset === "url" ? "URL" : preset === "text" ? "Text" : preset === "email" ? "Email address" : "Wi-Fi details"}
            </label>

            {preset === "wifi" ? (
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Network name (SSID)"
                  value={wifi.ssid}
                  onChange={(e) => setWifi((w) => ({ ...w, ssid: e.target.value }))}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 bg-white text-ink placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ink"
                />
                <input
                  type="text"
                  placeholder="Password"
                  value={wifi.password}
                  onChange={(e) => setWifi((w) => ({ ...w, password: e.target.value }))}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 bg-white text-ink placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ink"
                />
                <select
                  value={wifi.encryption}
                  onChange={(e) => setWifi((w) => ({ ...w, encryption: e.target.value as WifiFields["encryption"] }))}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-ink"
                >
                  <option value="WPA">WPA / WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">No password</option>
                </select>
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wifi.hidden}
                    onChange={(e) => setWifi((w) => ({ ...w, hidden: e.target.checked }))}
                    className="rounded border-gray-300 text-ink"
                  />
                  Hidden network
                </label>
              </div>
            ) : preset === "email" ? (
              <input
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 bg-white text-ink placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ink"
              />
            ) : (
              <textarea
                rows={preset === "text" ? 4 : 2}
                placeholder={preset === "url" ? "https://example.com" : "Enter any text…"}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 bg-white text-ink placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ink resize-none"
              />
            )}
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Options</p>

            {/* Size */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Size</span>
                <span className="text-xs font-mono text-ink">{size}px</span>
              </div>
              <input
                type="range"
                min={128}
                max={512}
                step={32}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full accent-[#0A0A0A]"
              />
            </div>

            {/* Error correction */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-gray-600">Error correction</span>
              <div className="flex gap-1">
                {(["L", "M", "Q", "H"] as ErrorCorrectionLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setEcLevel(lvl)}
                    title={{ L: "Low (7%)", M: "Medium (15%)", Q: "Quartile (25%)", H: "High (30%)" }[lvl]}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition-all
                      ${ecLevel === lvl
                        ? "bg-ink text-white"
                        : "bg-white text-gray-500 border border-gray-200 hover:border-ink hover:text-ink"
                      }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Margin */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Margin (modules)</span>
                <span className="text-xs font-mono text-ink">{margin}</span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full accent-[#0A0A0A]"
              />
            </div>

            {/* Colors */}
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                <span>Foreground</span>
                <span
                  className="w-7 h-7 rounded-lg border-2 border-gray-200 inline-block cursor-pointer overflow-hidden"
                  style={{ background: fgColor }}
                >
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="opacity-0 w-full h-full cursor-pointer"
                  />
                </span>
              </label>
              <label className={`flex items-center gap-2 text-xs text-gray-600 cursor-pointer transition-opacity ${transparentBg ? "opacity-40 pointer-events-none" : ""}`}>
                <span>Background</span>
                <span
                  className="w-7 h-7 rounded-lg border-2 border-gray-200 inline-block cursor-pointer overflow-hidden"
                  style={{ background: bgColor }}
                >
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    disabled={transparentBg}
                    className="opacity-0 w-full h-full cursor-pointer"
                  />
                </span>
              </label>
            </div>

            {/* Transparent background */}
            <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={transparentBg}
                onChange={(e) => setTransparentBg(e.target.checked)}
                className="rounded border-gray-300 text-ink accent-[#0A0A0A]"
              />
              Transparent background (PNG & SVG)
            </label>
          </div>

          {/* Reset */}
          <button
            onClick={reset}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors w-fit"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to defaults
          </button>
        </div>

        {/* RIGHT: Preview + Download */}
        <div className="flex flex-col gap-4">
          {/* Canvas preview */}
          <div className="relative flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 min-h-[280px]">
            {/* Single, always-mounted canvas — the ref must stay stable so what we
                draw into it survives re-renders (shown only once it has a QR). */}
            <canvas
              ref={canvasRef}
              className={`max-w-full rounded-lg ${uiState === "ready" ? "" : "hidden"}`}
              style={{
                imageRendering: "pixelated",
                ...(transparentBg
                  ? {
                      backgroundImage:
                        "linear-gradient(45deg,#d4d4d8 25%,transparent 25%),linear-gradient(-45deg,#d4d4d8 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#d4d4d8 75%),linear-gradient(-45deg,transparent 75%,#d4d4d8 75%)",
                      backgroundSize: "16px 16px",
                      backgroundPosition: "0 0,0 8px,8px -8px,-8px 0",
                    }
                  : {}),
              }}
            />

            {uiState === "idle" && (
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="w-16 h-16 rounded-2xl bg-lime/50 flex items-center justify-center">
                  <QrCode className="h-8 w-8 text-ink" strokeWidth={1.5} />
                </div>
                <p className="text-sm text-gray-400">
                  Enter content to generate your QR code
                </p>
              </div>
            )}

            {uiState === "error" && (
              <div className="flex flex-col items-center gap-3 text-center">
                <AlertCircle className="h-8 w-8 text-red-400" />
                <p className="text-sm text-red-500">{errorMsg}</p>
              </div>
            )}
          </div>

          {/* Download buttons */}
          <div className="flex flex-col gap-2">
            <button
              onClick={downloadPng}
              disabled={uiState !== "ready"}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-ink hover:bg-[#4F52D8] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors duration-150"
            >
              <Download className="h-4 w-4" />
              Download PNG
            </button>
            <button
              onClick={downloadSvg}
              disabled={uiState !== "ready"}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-ink hover:bg-lime/50 disabled:opacity-40 disabled:cursor-not-allowed text-ink font-semibold text-sm transition-colors duration-150"
            >
              <Download className="h-4 w-4" />
              Download SVG
            </button>
            <button
              onClick={copySvg}
              disabled={uiState !== "ready"}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-gray-600 font-medium text-sm transition-colors duration-150"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span className="text-green-600">SVG copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy SVG markup
                </>
              )}
            </button>
          </div>

          {/* Privacy note */}
          <p className="text-xs text-center text-gray-400">
            Everything runs in your browser — no data is sent to any server.
          </p>
        </div>
      </div>
    </div>
  );
}
