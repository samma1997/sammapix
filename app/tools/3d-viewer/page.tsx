import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import ThreeDViewerClient from "@/components/tools/ThreeDViewerClient";
import RelatedTools from "@/components/tools/RelatedTools";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/3d-viewer`;

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "3D Model Viewer and Converter. Free, No Upload",
  description:
    "View STL, OBJ, GLB, GLTF and PLY files in your browser. Interactive WebGL viewer with orbit controls, mesh stats, and export to STL, OBJ, GLB, PLY. 100% client-side, nothing is ever uploaded.",
  keywords: [
    "stl viewer online",
    "view stl",
    "stl to glb",
    "stl to obj",
    "obj to stl",
    "glb viewer",
    "3d model converter",
    "ply viewer",
    "gltf viewer online",
    "obj viewer online",
    "3d file viewer browser",
    "stl file viewer free",
    "convert stl to obj",
    "3d model viewer no upload",
    "webgl 3d viewer",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "3D Model Viewer and Converter. Free, No Upload",
    description:
      "Drop an STL, OBJ, GLB, GLTF or PLY file. View it in WebGL, inspect triangle count and bounding box, then export to any supported format. 100% in your browser, nothing uploaded.",
    url: TOOL_URL,
    type: "website",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix — free browser tools, no upload" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "3D Model Viewer and Converter. Free, No Upload",
    description:
      "View and convert STL, OBJ, GLB, GLTF, PLY files in your browser. Mesh stats, orbit controls, export to any format. Nothing is ever uploaded.",
  },
};

// ── JSON-LD Schemas ───────────────────────────────────────────────────────────

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "3D Model Viewer and Converter",
  description:
    "Interactive WebGL-powered 3D model viewer and converter that runs entirely in the browser. Load STL, OBJ, GLB, GLTF and PLY files, inspect mesh statistics (triangle count, bounding box, volume, surface area), rotate and zoom with orbit controls, take screenshots, and export to STL, OBJ, GLB or PLY. No server upload, no account required.",
  url: TOOL_URL,
  applicationCategory: "DesignApplication",
  operatingSystem: "Web Browser",
  browserRequirements: "Requires JavaScript and WebGL",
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
    "View STL (binary and ASCII), OBJ, GLB, GLTF and PLY files in WebGL",
    "Interactive orbit controls: rotate, zoom, pan",
    "Neutral studio lighting with grid ground plane",
    "Mesh statistics: triangle count, bounding box (mm/inch), approximate volume, surface area",
    "Export to STL, OBJ, GLB and PLY",
    "Screenshot to PNG (canvas capture)",
    "100% client-side: your 3D files never leave your browser",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Are my 3D files uploaded to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. This tool is 100% client-side. Your 3D files are loaded directly in your browser using JavaScript (Three.js). Nothing is ever sent to any server, and no data leaves your device.",
      },
    },
    {
      "@type": "Question",
      name: "What 3D file formats are supported?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can open STL (both binary and ASCII), OBJ, GLB, GLTF and PLY files. For export you can convert to STL, OBJ, GLB and PLY using the built-in exporters. 3MF is not currently supported.",
      },
    },
    {
      "@type": "Question",
      name: "Is the 3D viewer free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, completely free. No account required, no file size limit imposed by the server (your browser memory is the only limit), no watermark on screenshots or exported files.",
      },
    },
    {
      "@type": "Question",
      name: "How do I convert STL to OBJ or GLB?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Drop your STL file onto the viewer. Once it loads, click the OBJ or GLB button in the export row below the canvas. The converted file downloads immediately to your device. No upload, no waiting.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate are the volume and surface area calculations?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Volume is computed via the divergence theorem applied to each triangle (signed volume summation), which gives an exact result for closed watertight meshes. Surface area is the sum of all triangle areas. For open meshes or meshes with holes, the volume figure may differ from the true enclosed volume. Units can be toggled between millimeters and inches.",
      },
    },
    {
      "@type": "Question",
      name: "How do I take a screenshot of my 3D model?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "After loading a model, click the Screenshot button in the toolbar above the canvas. The tool uses the WebGL canvas toBlob API to capture the current view and download it as a PNG file. Rotate the model to the angle you want before clicking.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "3D Model Viewer", item: TOOL_URL },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to view and convert a 3D model online for free",
  description:
    "Open STL, OBJ, GLB, GLTF or PLY files in your browser, inspect the mesh, and export to a different format. No upload, no account needed.",
  totalTime: "PT60S",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Load your 3D file",
      text: "Drop an STL, OBJ, GLB, GLTF or PLY file onto the drop zone, or click to open a file picker. The file is read locally in your browser using Three.js. Nothing is uploaded.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Inspect and navigate the model",
      text: "Drag to rotate, scroll to zoom, right-drag to pan. The stats panel on the right shows the triangle count, bounding box dimensions (mm or inch), approximate volume and surface area. Toggle the unit between mm and inch with the button in the panel header.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Export or screenshot",
      text: "Click STL, OBJ, GLB or PLY in the export row to download the model in that format. Click Screenshot to capture the current canvas view as a PNG. All processing happens locally — no server involved.",
    },
  ],
};

// ── Inline hero icon ──────────────────────────────────────────────────────────

function Icon3dViewerSmall() {
  const accent = "#0A0A0A";
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M24 4 L44 16 L44 32 L24 44 L4 32 L4 16 Z" stroke={accent} strokeWidth="2" fill={accent} fillOpacity="0.1" strokeLinejoin="round"/>
      <path d="M24 4 L24 44 M4 16 L44 16 M4 32 L44 32 M24 4 L4 16 M24 4 L44 16 M24 44 L4 32 M24 44 L44 32" stroke={accent} strokeWidth="1.25" strokeOpacity="0.4" strokeLinejoin="round"/>
    </svg>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ThreeDViewerPage() {
  return (
    <main>
      <MetaViewContent contentName="3D Model Viewer" contentId="3d-viewer" />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* ============================================================ */}
      {/*  HERO — Split layout                                          */}
      {/* ============================================================ */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("3d-viewer")}
          name="3D Model Viewer"
          title="3D Model Viewer and Converter."
          sub={"Open STL, OBJ, GLB, GLTF and PLY files directly in your browser. Rotate, zoom, inspect mesh stats (triangles, bounding box, volume), then export to any supported format. Powered by Three.js WebGL. No server, no upload, no account."}
          chips={["100% in your browser", "Nothing uploaded", "Free forever", "STL to OBJ, GLB, PLY"]}
        />
        <ToolStage kind={toolKind("3d-viewer")} text={stageText("3d-viewer")}>
          <ThreeDViewerClient />
        </ToolStage>
      </section>

      {/* ── Related tools ── */}
      <div className="max-w-6xl mx-auto px-[18px] md:px-14 pb-8">
        <RelatedTools toolId="3d-viewer" />
      </div>

      {/* ============================================================ */}
      {/*  SEO content                                                  */}
      {/* ============================================================ */}
      <div className="bg-white border-t border-ink">
        <div className="max-w-[760px] px-[18px] md:px-14 py-12 space-y-10">

          {/* About */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              View 3D models without installing software
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-3">
              This tool uses{" "}
              <span className="font-medium">Three.js</span> loaded directly in your browser tab. When you
              drop a file, it is read locally via the{" "}
              <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">File API</code>{" "}
              and parsed by the matching Three.js loader (STLLoader, OBJLoader, GLTFLoader, PLYLoader).
              No bytes are ever sent to a remote server.
            </p>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              The WebGL renderer provides real-time orbit controls (rotate, zoom, pan), studio lighting,
              and a ground grid. Mesh statistics are computed directly from the vertex buffer without any
              server-side processing.
            </p>
          </section>

          {/* Use cases */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Common use cases
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Preview STL before 3D printing",
                  desc: "Inspect a slicer export to check for obvious geometry issues, verify dimensions in mm or inch, and confirm the model is watertight before sending it to print.",
                },
                {
                  title: "Convert STL to OBJ or GLB",
                  desc: "Drop an STL file and click OBJ or GLB to export a converted version instantly. Useful when a tool or game engine requires a specific format.",
                },
                {
                  title: "Quick sanity-check for GLTF assets",
                  desc: "Open a GLB or GLTF exported from Blender to verify mesh appearance, orientation and scale without launching the full DCC suite.",
                },
                {
                  title: "Measure approximate model dimensions",
                  desc: "The bounding box panel shows X, Y, Z extents in millimeters or inches, plus approximate volume and surface area — handy for design review without a CAD application.",
                },
              ].map(({ title, desc }) => (
                <div key={title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">{title}</p>
                  <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related tools */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Related tools
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { href: "/tools/svg-to-png", label: "SVG to PNG", desc: "Rasterize SVG vectors to PNG at any resolution" },
                { href: "/tools/image-to-base64", label: "Image to Base64", desc: "Encode any image as a Base64 Data URI" },
                { href: "/tools/json-formatter", label: "JSON Formatter", desc: "Beautify and validate JSON, error line shown" },
              ].map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
                >
                  <p className="text-[13px] md:text-sm font-semibold text-ink mb-0.5">{t.label}</p>
                  <p className="text-[13px] text-grey">{t.desc}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-hair">
              {faqSchema.mainEntity.map((q) => (
                <details key={q.name} className="group py-4">
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-[15px] md:text-base font-bold text-ink transition-colors [&::-webkit-details-marker]:hidden">
                    {q.name}
                    <span className="flex-shrink-0 text-grey group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] md:text-base text-grey leading-[1.65] pr-8">
                    {q.acceptedAnswer.text}
                  </p>
                </details>
              ))}
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
