import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import BlogClient from "./BlogClient";
import { ChipCloud } from "@/components/seo/SeoParts";

export const metadata: Metadata = {
  title: "Blog - Image Optimization Tips & Photography Guides",
  description:
    "Learn how to compress images, optimize for SEO, remove EXIF data, sort photos by GPS, and more. Free guides for photographers and web developers.",
  alternates: {
    canonical: `${APP_URL}/blog`,
    languages: { en: `${APP_URL}/blog`, it: `${APP_URL}/it/blog`, "x-default": `${APP_URL}/blog` },
  },
  openGraph: {
    title: "SammaPix Blog - Image Optimization & Photography Guides",
    description:
      "Practical guides on image compression, WebP conversion, EXIF privacy, AI renaming and photography workflows.",
    url: `${APP_URL}/blog`,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
};

export default function BlogPage() {
  return (
    <>
      <BlogClient />

      <ChipCloud
        title="In other languages"
        items={[
          { label: "Italiano: tutte le guide", href: "/it/blog" },
          { label: "Deutsch: Biometrisches Passbild & Bewerbungsfoto", href: "/de/blog/biometrisches-passbild-bewerbungsfoto" },
          { label: "Deutsch: EU AI Act: KI-Inhalte kennzeichnen? Guide 2026", href: "/de/blog/eu-ai-act-ki-inhalte-kennzeichnen" },
          { label: "Deutsch: Made-with-AI-Label zu Bildern hinzufügen", href: "/de/blog/made-with-ai-label-hinzufuegen" },
          { label: "Français: AI Act: faut-il étiqueter le contenu IA? Guide 2026", href: "/fr/blog/ai-act-etiqueter-contenu-ia" },
          { label: "Français: Ajouter un label Made with AI aux images", href: "/fr/blog/ajouter-label-made-with-ai" },
          { label: "Français: Photo d'identité: taille, format et règles", href: "/fr/blog/photo-identite-taille-regles" },
          { label: "Español: Añadir una etiqueta Made with AI a imágenes", href: "/es/blog/anadir-etiqueta-made-with-ai" },
          { label: "Español: Foto para DNI y pasaporte: tamaño y reglas", href: "/es/blog/foto-dni-pasaporte-tamano" },
          { label: "Español: Ley de IA: hay que etiquetar el contenido IA? 2026", href: "/es/blog/ley-ia-etiquetar-contenido-ia" },
        ]}
      />

      {/* JSON-LD BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${APP_URL}`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Blog",
                item: `${APP_URL}/blog`,
              },
            ],
          }),
        }}
      />

      {/* JSON-LD CollectionPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "SammaPix Blog - Image Optimization Tips & Photography Guides",
            description:
              "Learn how to compress images, optimize for SEO, remove EXIF data, sort photos by GPS, and more. Free guides for photographers and web developers.",
            url: `${APP_URL}/blog`,
            publisher: {
              "@type": "Organization",
              name: "SammaPix",
              url: APP_URL,
            },
          }),
        }}
      />
    </>
  );
}
