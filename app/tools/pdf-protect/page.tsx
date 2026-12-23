import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, FileText, Shield, Lock, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import PdfProtectClient from "@/components/tools/PdfProtectClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/pdf-protect`;

export const metadata: Metadata = {
  title: "Password Protect a PDF Free: No Upload",
  description:
    "Add a password to any PDF in your browser. Encryption happens locally — your file is never uploaded. Free, no signup. If you forget the password, the file cannot be recovered.",
  keywords: [
    "password protect pdf",
    "add password to pdf",
    "encrypt pdf online",
    "protect pdf with password",
    "lock pdf",
    "pdf password free",
    "password protect pdf no upload",
    "encrypt pdf in browser",
    "secure pdf online",
    "pdf encryption free",
    "add open password pdf",
    "lock pdf file online",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Password Protect a PDF Free: No Upload",
    description:
      "Add a password to any PDF entirely in your browser. Encryption is 100% local — your document is never sent to any server.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix PDF Protect Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Password Protect a PDF Free — No Upload, No Signup",
    description: "Encrypt any PDF with a password locally in your browser. Free, instant, private.",
  },
};

const features = [
  {
    icon: <Lock className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Open-password encryption",
    description:
      "Sets an open password (user password) on the PDF so that anyone who tries to open the file must enter the correct password. The encryption is applied using @cantoo/pdf-lib entirely inside your browser tab.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully private, no upload",
    description:
      "Your PDF never leaves your device. Encryption runs locally in JavaScript. We never see your file, your password, or any of its contents. No account is needed.",
  },
  {
    icon: <FileText className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Honest about limitations",
    description:
      "We are upfront that forgetting the password means permanent loss of access. There is no reset, no backdoor, no way to recover the file. We only show this warning — we do not hide it in fine print.",
  },
];

export default function PdfProtectPage() {
  return (
    <main>
      <MetaViewContent contentName="PDF Protect" contentId="pdf-protect" />

      {/* Hero, split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("pdf-protect")}
          name="PDF Protect"
          title="Password Protect a PDF."
          sub={"Add an open-password to any PDF so it cannot be viewed without the correct key. Encryption happens locally in your browser using @cantoo/pdf-lib — your file and password are never sent to any server."}
          chips={["Requires password to open", "Encrypted in your browser", "Up to 100 MB", "100% private"]}
        />
        <ToolStage kind={toolKind("pdf-protect")} text={stageText("pdf-protect")}>
          <PdfProtectClient />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="PDF Protect"
        steps={[
          {
            title: "Drop your PDF",
            desc: "Drag and drop any PDF onto the upload area or click to browse. The tool reads the file instantly in your browser — no upload to any server.",
          },
          {
            title: "Set and confirm a password",
            desc: "Enter a strong password and confirm it. Both fields must match before you can proceed. The password will be required to open the protected file.",
          },
          {
            title: "Download the protected PDF",
            desc: "Click Protect PDF. Encryption runs locally and the password-protected file downloads to your device as a standard PDF.",
          },
        ]}
        proTip={{
          text: "Need to compress the file before protecting it? Try PDF Compress first, then protect.",
          linkLabel: "See PDF Compress",
          linkHref: "/tools/pdf-compress",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why protect PDFs in your browser?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  {f.icon}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {f.title}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What does &ldquo;password protect a PDF&rdquo; actually do?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            When you add a password to a PDF, the file&apos;s content is encrypted so that any PDF
            viewer — Acrobat, Preview, Chrome, Edge — will ask for the password before showing
            the document. This is called a <em>user password</em> or <em>open password</em>. Without
            the correct key, the encrypted content is unreadable. This tool sets that open password
            using{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">@cantoo/pdf-lib</code>
            , a pure-JavaScript fork of pdf-lib that adds encryption support without requiring
            WebAssembly or any network call.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Is it safe to password-protect a PDF online?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            It depends on whether your file is actually uploaded. Most online PDF tools upload your
            document to a server, encrypt it there, and then serve it back. That means the service
            operator sees your file — and your password — even if they claim not to store it.
            SammaPix runs the entire encryption process inside your browser tab. The file and the
            password stay on your machine. Nothing is transmitted.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            What happens if I forget the password?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            The file cannot be opened or recovered. PDF encryption is designed to be irreversible
            without the correct key. There is no &ldquo;forgot password&rdquo; feature, no backdoor,
            and no way for us to help — because we never had the password in the first place. This
            is the honest trade-off of client-side encryption, and we state it clearly before you
            protect the file.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            How strong is the encryption?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            The{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">@cantoo/pdf-lib</code>{" "}
            library applies the standard PDF encryption scheme (AES-based, compatible with the PDF
            specification). The result is a standard encrypted PDF that any compliant reader will
            recognize. The strength of the protection depends on the strength of your chosen password
            — a short, simple password is much easier to brute-force than a long, random one.
          </p>
        </div>
      </section>

      <RelatedTools toolId="pdf-protect" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Password Protect a PDF for Free",
            description:
              "Add a password to any PDF directly in your browser with SammaPix. Encryption runs locally — no upload, 100% private.",
            totalTime: "PT1M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix PDF Protect",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your PDF",
                text: "Drag and drop your PDF onto the upload area or click to browse. The file is read instantly in your browser — no server upload.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Enter and confirm your password",
                text: "Type a strong password and confirm it in the second field. Both must match. The password will be required to open the protected file.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Download the protected PDF",
                text: "Click Protect PDF. Encryption runs locally and the password-protected file downloads directly to your device.",
                url: TOOL_URL,
              },
            ],
          }),
        }}
      />

      {/* SoftwareApplication + FAQPage + BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["SoftwareApplication", "BusinessApplication"],
                name: "SammaPix PDF Protect",
                description:
                  "Add a password to any PDF in your browser. Encryption runs locally — your file and password are never uploaded to any server. Free, no signup.",
                url: TOOL_URL,
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web Browser",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
                author: {
                  "@type": "Person",
                  name: "Luca Sammarco",
                  url: "https://lucasammarco.com",
                },
                creator: {
                  "@type": "Organization",
                  name: "SammaPix",
                  url: APP_URL,
                },
                featureList: [
                  "Adds open-password (user password) encryption",
                  "Encryption runs 100% in the browser — no upload",
                  "Supports PDFs up to 100 MB",
                  "Compatible with all PDF viewers (Acrobat, Preview, Chrome)",
                  "Password confirmation to prevent typos",
                  "No signup, no watermark, completely free",
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is this PDF password tool free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup, no watermark, no upload. You can protect any PDF up to 100 MB at no cost.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are my files uploaded to a server when I add a password?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. SammaPix encrypts PDFs entirely inside your browser using the @cantoo/pdf-lib library. Your document and your chosen password never leave your device and are never stored on any server.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What happens if I forget the PDF password?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "The file cannot be recovered. PDF encryption is designed to be irreversible without the correct key. There is no reset, no backdoor, and no way to recover access. This is stated clearly before you protect the file. Store your password somewhere safe.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Which PDF viewers support the protected file?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Any standard PDF viewer will recognize the password protection: Adobe Acrobat, macOS Preview, Chrome built-in viewer, Edge, Firefox, iOS Files, and Android PDF apps. The protected file is a standard encrypted PDF.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is the difference between a user password and an owner password in a PDF?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "A user password (open password) prevents the PDF from opening without it. An owner password (permissions password) lets the file open freely but locks actions like printing or copying. This tool sets a user password — anyone trying to open the file must enter the password.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "How strong is the PDF encryption?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "The tool uses the standard PDF AES encryption scheme via @cantoo/pdf-lib. The result is a properly encrypted PDF compatible with the PDF specification. The practical security depends on your password strength — use a long, random password for best protection.",
                    },
                  },
                ],
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: APP_URL,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Tools",
                    item: `${APP_URL}/tools`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "Password Protect PDF",
                    item: TOOL_URL,
                  },
                ],
              },
            ],
          }),
        }}
      />
    </main>
  );
}
