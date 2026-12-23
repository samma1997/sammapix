import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const SLUG = "foto-dni-pasaporte-tamano";
const URL = `${APP_URL}/es/blog/${SLUG}`;

export const metadata: Metadata = {
  title: "Foto para DNI y pasaporte: tamaño y reglas (2026)",
  description:
    "Medidas exactas de la foto para el DNI español (32 x 26 mm) y el pasaporte (35 x 45 mm), requisitos de fondo, motivos de rechazo y cómo hacerla gratis en el navegador sin subir tus documentos.",
  alternates: {
    canonical: URL,
    languages: {
      es: `https://www.sammapix.com/es/blog/${SLUG}`,
      "x-default": `https://www.sammapix.com/es/blog/${SLUG}`,
    },
  },
  keywords: [
    "foto dni tamaño",
    "medidas foto dni",
    "foto pasaporte tamaño",
    "foto carnet en línea",
    "foto dni fondo",
    "hacer foto dni gratis",
  ],
  openGraph: {
    title: "Foto para DNI y pasaporte: tamaño y reglas (2026)",
    description:
      "Medidas exactas, requisitos de fondo y paso a paso para hacer tu foto de DNI o pasaporte gratis en el navegador. Sin subir documentos de identidad a ningún servidor.",
    url: URL,
    type: "article",
    locale: "es_ES",
    publishedTime: "2026-08-09",
    authors: ["https://lucasammarco.com"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Foto para DNI y pasaporte: tamaño y reglas (2026)",
    description:
      "DNI español: 32 x 26 mm. Pasaporte: 35 x 45 mm. Requisitos, motivos de rechazo y cómo hacerla gratis en el navegador sin subir tus datos.",
    creator: "@lucasammarco",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  inLanguage: "es",
  headline: "Foto para DNI y pasaporte: tamaño y reglas (2026)",
  description:
    "Guía completa sobre las medidas de la foto para el DNI español (32 x 26 mm) y el pasaporte (35 x 45 mm): requisitos oficiales de fondo, expresión y encuadre, motivos de rechazo más frecuentes y un paso a paso para preparar la foto gratis en el navegador sin subir documentos a ningún servidor.",
  url: URL,
  datePublished: "2026-08-09",
  dateModified: "2026-08-09",
  author: {
    "@type": "Person",
    name: "Luca Sammarco",
    url: "https://www.sammapix.com/about",
    image: "https://www.sammapix.com/luca-sammarco.jpg",
    sameAs: ["https://lucasammarco.com", "https://github.com/samma1997"],
  },
  publisher: {
    "@type": "Organization",
    name: "SammaPix",
    url: APP_URL,
    logo: { "@type": "ImageObject", url: "https://sammapix.com/og-image.png" },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${APP_URL}` },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${APP_URL}/es/blog` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Foto para DNI y pasaporte: tamaño y reglas",
      item: URL,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "es",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Qué tamaño tiene la foto del DNI español?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La foto para el DNI español mide 32 x 26 mm (alto x ancho). Este formato es propio del documento nacional de identidad español y difiere del formato internacional estándar que se usa para el pasaporte. La imagen debe mostrar el rostro de frente sobre fondo uniforme claro, preferiblemente blanco o gris muy claro.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué tamaño tiene la foto del pasaporte?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La foto para el pasaporte español mide 35 x 45 mm (ancho x alto), siguiendo el estándar internacional ICAO. Este formato también se acepta en la mayoría de trámites consulares y visados internacionales. La diferencia con la foto del DNI es importante: no uses la misma imagen sin ajustar las medidas.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo hacer la foto del DNI en casa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, es posible hacerla en casa siempre que cumpla todos los requisitos: fondo uniforme claro, buena iluminación, rostro de frente, sin gafas de sol, sin sombreros ni complementos que oculten el rostro, expresión neutra con la boca cerrada, y ojos bien abiertos. Una foto hecha con un móvil moderno ante una pared blanca puede superar la calidad de muchas fotos de cabina si se aplican bien las normas.",
      },
    },
    {
      "@type": "Question",
      name: "¿Es gratis preparar la foto con SammaPix?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Si. La herramienta Passport Photo de SammaPix es gratuita para el uso básico. Permite ajustar el encuadre, limpiar el fondo y preparar la foto con las medidas correctas directamente en el navegador, sin necesidad de crear una cuenta. Las funciones avanzadas de exportación en lote están disponibles en el plan Pro.",
      },
    },
    {
      "@type": "Question",
      name: "¿Se suben mis fotos a algún servidor al usar la herramienta?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. SammaPix procesa las imágenes completamente en el navegador, en tu dispositivo. Ningún archivo se transmite a servidores externos durante el procesado. Esto es especialmente relevante cuando se trata de documentos de identidad, que contienen datos personales sensibles. Tus fotos nunca salen de tu navegador.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué fondo debe tener la foto del DNI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El fondo debe ser uniforme y claro, preferiblemente blanco o gris muy claro. No se admiten fondos de colores llamativos, estampados, con sombras marcadas o con otros elementos visibles. La herramienta Passport Photo de SammaPix puede limpiar y uniformizar el fondo de tu foto directamente en el navegador.",
      },
    },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  inLanguage: "es",
  name: "Como preparar la foto del DNI o pasaporte gratis en el navegador",
  description:
    "Pasos para obtener una foto de DNI o pasaporte con las medidas correctas y fondo adecuado usando las herramientas gratuitas de SammaPix, sin subir archivos a ningún servidor.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Tomar la foto base",
      text: "Fotografíate frente a una pared clara con buena iluminación natural. Mantén el rostro de frente, expresión neutra, boca cerrada y ojos bien abiertos. Usa una cámara o el móvil en modo retrato.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Ajustar el encuadre y el fondo",
      text: "Abre la herramienta Passport Photo de SammaPix en sammapix.com/tools/passport-photo. Sube la foto, selecciona el país (España) y el tipo de documento (DNI o pasaporte). La herramienta aplicará automáticamente las medidas correctas y puede limpiar el fondo.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Ajustar las dimensiones en píxeles si es necesario",
      text: "Si necesitas un tamaño específico en píxeles para un formulario digital, usa la herramienta ResizePack de SammaPix para definir las dimensiones exactas sin perder calidad.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Reducir el peso del archivo si hay límite de subida",
      text: "Para formularios online que exigen un archivo de menos de 200 KB o 500 KB, usa la herramienta Compress de SammaPix para reducir el peso sin degradar la imagen de forma visible.",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Descargar e imprimir o adjuntar",
      text: "Descarga la imagen preparada. Si la necesitas impresa, lleva el archivo a una copistería o imprímela en casa en papel fotográfico. Si la necesitas en formato digital, adjúntala directamente al formulario oficial.",
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <BlogArticleLayout
        locale="es"
        title="Foto para DNI y pasaporte: tamaño y reglas (2026)"
        slug={SLUG}
        description="La foto del DNI español mide 32 x 26 mm. La del pasaporte mide 35 x 45 mm. Son dos formatos distintos con requisitos distintos, y confundirlos es uno de los motivos de rechazo más comunes en las oficinas de expedición. Esta guía cubre las medidas exactas, los requisitos de fondo y expresión, los errores que provocan rechazo, y como preparar la foto correctamente gratis en el navegador sin subir tus documentos a ningún servidor."
        date="2026-08-09"
        dateFormatted="9 de agosto de 2026"
        tags={["Tools", "Workflow", "Privacy"]}
        readingTime={8}
        headings={[
          { id: "diferencia-dni-pasaporte", title: "DNI y pasaporte: dos formatos distintos" },
          { id: "medidas-dni", title: "Medidas de la foto del DNI español" },
          { id: "medidas-pasaporte", title: "Medidas de la foto del pasaporte" },
          { id: "requisitos-fondo", title: "Requisitos de fondo, iluminación y encuadre" },
          { id: "motivos-rechazo", title: "Motivos de rechazo más frecuentes" },
          { id: "como-hacerla-gratis", title: "Cómo hacer la foto gratis en el navegador" },
          { id: "paso-a-paso", title: "Paso a paso con SammaPix" },
          { id: "faq", title: "Preguntas frecuentes" },
        ]}
        summary={[
          "La foto del DNI español mide 32 x 26 mm (alto x ancho), un formato propio que difiere del estándar internacional.",
          "La foto del pasaporte español mide 35 x 45 mm (ancho x alto), siguiendo el estándar ICAO usado en la mayoría de países.",
          "El fondo debe ser uniforme y claro (blanco o gris muy claro), sin sombras, estampados ni elementos extraños.",
          "Rostro de frente, expresión neutra, boca cerrada, sin gafas de sol, sin sombreros ni complementos que oculten el rostro.",
          "La herramienta Passport Photo de SammaPix ajusta el encuadre y limpia el fondo directamente en el navegador, sin subir archivos.",
          "Ningún archivo sale de tu dispositivo durante el procesado: privacidad total para tus documentos de identidad.",
        ]}
        heroImage={
          <figure>
            <Link href="/portfolio">
              <img
                src="/luca-sammarco.jpg"
                alt="Foto de Luca Sammarco, fundador de SammaPix, trabajando con herramientas de edición de imagen en el navegador"
                className="w-full rounded-lg"
                loading="eager"
              />
            </Link>
            <figcaption className="text-xs text-grey/70 mt-2 text-center">
              Preparar una foto de DNI o pasaporte no requiere ir a una cabina fotográfica. Con las
              herramientas correctas basta con el móvil y el navegador. Foto del{" "}
              <Link href="/portfolio" className="underline">
                portfolio
              </Link>
              .
            </figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-paper border border-hair rounded-md p-6">
            <h3 className="font-display text-base font-semibold text-gray-900 mb-2">
              Prepara tu foto de DNI o pasaporte gratis
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              La herramienta Passport Photo de SammaPix ajusta las medidas, limpia el fondo y
              prepara la imagen lista para imprimir o adjuntar. Todo en el navegador, sin subir
              documentos a ningún servidor y sin registro obligatorio.
            </p>
            <Link
              href="/tools/passport-photo"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
            >
              Preparar foto gratis
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        {/* ------------------------------------------------------------------ */}
        {/* DNI Y PASAPORTE: DOS FORMATOS DISTINTOS                             */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="diferencia-dni-pasaporte"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          DNI y pasaporte: dos formatos distintos que se confunden con frecuencia
        </h2>
        <p>
          Uno de los errores más comunes al preparar documentación oficial es asumir que la foto del
          DNI y la foto del pasaporte son intercambiables. No lo son. El DNI español utiliza un
          formato propio que no coincide con el estándar internacional, y presentar la foto
          equivocada es un motivo de rechazo directo en las oficinas de la Policía Nacional y en los
          consulados.
        </p>
        <p>
          Si lo que necesitas es pasar a la acción de inmediato:{" "}
          <Link href="/tools/passport-photo" className="underline">
            la herramienta Passport Photo de SammaPix
          </Link>{" "}
          te permite seleccionar el tipo de documento y el país, y aplica automáticamente las medidas
          correctas. El proceso ocurre completamente en tu navegador, sin subir ninguna imagen a
          servidores externos. Tus documentos de identidad no salen de tu dispositivo.
        </p>
        <p className="text-xs text-gray-500 border-l-2 border-gray-200 pl-3 mt-4">
          Nota: esta guía ofrece información de carácter general basada en los requisitos publicados
          por las autoridades competentes. Los requisitos oficiales pueden actualizarse. Verifica
          siempre en la web de la Policía Nacional o del Ministerio de Asuntos Exteriores antes de
          presentar tu solicitud.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* MEDIDAS DNI                                                          */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="medidas-dni"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          Medidas de la foto del DNI español
        </h2>
        <p>
          La foto para el <strong>DNI español</strong> tiene unas dimensiones de{" "}
          <strong>32 mm de alto por 26 mm de ancho</strong>. Este formato es específico del
          documento nacional de identidad español y no coincide con el estándar ICAO que se emplea
          en los pasaportes. La razón histórica es que el DNI español tiene un tamaño de tarjeta
          más compacto, lo que condiciona el espacio disponible para la fotografía.
        </p>
        <p>
          En la práctica, si vas a imprimir la foto en papel fotográfico, necesitas que el laboratorio
          o la copistería aplique exactamente esas dimensiones. Si presentas la foto de forma digital
          en un formulario online (por ejemplo, para la renovación con cita previa o para algunos
          trámites consulares), el archivo debe tener las proporciones correctas y respetar el límite
          de peso que indique el formulario.
        </p>
        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Tamaño en píxeles equivalente
        </h3>
        <p>
          Para uso digital, las medidas físicas se convierten en píxeles según la resolución de
          impresión deseada. A 300 ppp (la resolución estándar para impresión de calidad), 32 x 26
          mm equivalen aproximadamente a{" "}
          <strong>378 x 307 píxeles</strong>. Algunos formularios electrónicos especifican
          directamente el tamaño en píxeles, por lo que conviene revisar las instrucciones del
          portal donde vayas a presentar la solicitud.
        </p>
        <p>
          Si necesitas ajustar las dimensiones de la imagen a un valor concreto en píxeles, la
          herramienta{" "}
          <Link href="/tools/resizepack" className="underline">
            ResizePack de SammaPix
          </Link>{" "}
          te permite definir ancho y alto exactos sin perder calidad. Funciona en el navegador y no
          requiere registro.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* MEDIDAS PASAPORTE                                                    */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="medidas-pasaporte"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          Medidas de la foto del pasaporte
        </h2>
        <p>
          La foto para el <strong>pasaporte español</strong> sigue el estándar internacional ICAO
          (Organización de Aviación Civil Internacional): <strong>35 mm de ancho por 45 mm de alto</strong>.
          Es un formato vertical más grande que el del DNI, con proporciones distintas. Este mismo
          formato se exige en la mayoría de países europeos y en los trámites de visado de Estados
          Unidos, Canada, Reino Unido, Australia y muchos otros destinos, lo que lo convierte en el
          formato de facto para la documentación de viaje internacional.
        </p>
        <p>
          Una diferencia practica importante: en la foto del pasaporte el rostro debe ocupar entre
          el 70 y el 80 por ciento del alto total de la imagen, lo que significa que hay poco margen
          en la parte superior (por encima de la cabeza) y en la parte inferior (por debajo de la
          barbilla). El encuadre es más ajustado que en otras fotos de carnet.
        </p>
        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Tamaño en píxeles equivalente para el pasaporte
        </h3>
        <p>
          A 300 ppp, 35 x 45 mm equivalen a aproximadamente <strong>413 x 531 píxeles</strong>. Al
          igual que con el DNI, algunos portales de solicitud online especifican el tamaño en píxeles
          directamente. La herramienta{" "}
          <Link href="/tools/passport-photo" className="underline">
            Passport Photo de SammaPix
          </Link>{" "}
          aplica automáticamente las proporciones correctas al seleccionar el tipo de documento,
          eliminando el riesgo de error en los cálculos manuales.
        </p>
        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Tabla comparativa DNI frente a pasaporte
        </h3>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left font-semibold p-3 border border-gray-200">
                  Documento
                </th>
                <th className="text-left font-semibold p-3 border border-gray-200">
                  Medidas físicas
                </th>
                <th className="text-left font-semibold p-3 border border-gray-200">
                  Píxeles aprox. (300 ppp)
                </th>
                <th className="text-left font-semibold p-3 border border-gray-200">
                  Estándar
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 border border-gray-200 font-medium">
                  DNI español
                </td>
                <td className="p-3 border border-gray-200">
                  32 mm alto x 26 mm ancho
                </td>
                <td className="p-3 border border-gray-200">
                  378 x 307 px
                </td>
                <td className="p-3 border border-gray-200">
                  Propio (español)
                </td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border border-gray-200 font-medium">
                  Pasaporte español
                </td>
                <td className="p-3 border border-gray-200">
                  35 mm ancho x 45 mm alto
                </td>
                <td className="p-3 border border-gray-200">
                  413 x 531 px
                </td>
                <td className="p-3 border border-gray-200">
                  ICAO (internacional)
                </td>
              </tr>
              <tr>
                <td className="p-3 border border-gray-200 font-medium">
                  Visado EE.UU. (DS-160)
                </td>
                <td className="p-3 border border-gray-200">
                  51 mm x 51 mm (cuadrada)
                </td>
                <td className="p-3 border border-gray-200">
                  600 x 600 px (mínimo)
                </td>
                <td className="p-3 border border-gray-200">
                  ICAO (variante EE.UU.)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* REQUISITOS DE FONDO, Iluminación Y ENCUADRE                         */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="requisitos-fondo"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          Requisitos de fondo, iluminación y encuadre
        </h2>
        <p>
          Las medidas son solo una parte de los requisitos. Los criterios visuales sobre el fondo,
          la iluminación y el encuadre son igualmente importantes y son la causa de rechazo más
          frecuente cuando la foto se hace en casa sin prestar atención a los detalles.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          El fondo: uniforme y claro
        </h3>
        <p>
          Tanto para el DNI como para el pasaporte, el fondo debe ser{" "}
          <strong>uniforme y de color claro</strong>: blanco o gris muy claro son las opciones
          aceptadas. No se admiten fondos de color, estampados, con texturas visibles ni con
          sombras pronunciadas. Una pared blanca bien iluminada es la solución más sencilla.
        </p>
        <p>
          Si la foto que tienes tiene el fondo incorrecto, no necesitas repetir la sesión. La
          herramienta{" "}
          <Link href="/tools/passport-photo" className="underline">
            Passport Photo de SammaPix
          </Link>{" "}
          puede limpiar y uniformizar el fondo directamente en el navegador, sustituyéndolo por
          blanco o por el color que requiera el documento de destino.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          La iluminación: uniforme y sin sombras en la cara
        </h3>
        <p>
          La cara debe estar iluminada de forma uniforme, sin sombras en las mejillas, la nariz o
          la frente. Evita fuentes de luz directa que generen reflejos en la piel o en las gafas.
          La luz natural difusa (cerca de una ventana sin sol directo) suele dar los mejores
          resultados para una foto de carnet en casa. Si usas luz artificial, coloca dos fuentes a
          ambos lados del rostro para eliminar las sombras laterales.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          El encuadre: rostro centrado y bien proporcionado
        </h3>
        <p>
          El rostro debe estar <strong>centrado horizontalmente</strong> y mirando directamente a la
          cámara, con los hombros ligeramente visibles en la parte inferior. La cabeza no debe estar
          inclinada hacia ningún lado. En el pasaporte, el rostro debe ocupar entre el 70 y el 80
          por ciento del alto de la imagen: si la cabeza queda muy pequeña o hay demasiado espacio
          vacío alrededor, la foto será rechazada.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          La expresión y los elementos del rostro
        </h3>
        <p>
          La expresión debe ser <strong>neutra</strong>: ni sonrisa amplia ni ceño fruncido. La boca
          debe estar cerrada. Los ojos deben estar bien abiertos y mirando directamente al objetivo.
          No se permiten gafas de sol ni lentes de colores. Las gafas de graduación pueden ser
          aceptadas en algunos trámites (especialmente para el DNI) siempre que no generen reflejos
          ni oculten los ojos, aunque la recomendación general es quitárselas para evitar problemas.
          Los sombreros y tocados están prohibidos salvo por motivos religiosos documentados.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* MOTIVOS DE RECHAZO                                                   */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="motivos-rechazo"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          Motivos de rechazo más frecuentes
        </h2>
        <p>
          Las oficinas de expedición del DNI y los consulados tienen criterios claros, y cuando la
          foto no los cumple el rechazo es inmediato. Estos son los motivos que aparecen con más
          frecuencia:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          <li>
            <strong>Medidas incorrectas:</strong> usar la foto del pasaporte para el DNI o viceversa
            es el error más común. Las proporciones son distintas y se detectan de inmediato.
          </li>
          <li>
            <strong>Fondo incorrecto:</strong> fondo de color, con estampado, con sombras marcadas
            o con otros elementos visibles detrás de la persona.
          </li>
          <li>
            <strong>Foto antigua:</strong> la imagen debe ser reciente y reflejar el aspecto actual
            del solicitante. No hay un periodo máximo definido por ley, pero la orientación general
            es que no tenga más de seis meses.
          </li>
          <li>
            <strong>Gafas de sol o lentes de colores:</strong> están expresamente prohibidas. Las
            gafas de graduación pueden causar problemas por reflejos incluso cuando están
            permitidas.
          </li>
          <li>
            <strong>Rostro parcialmente oculto:</strong> flequillo que cubre un ojo, sombrero,
            bufanda o cualquier elemento que impida ver el rostro completo.
          </li>
          <li>
            <strong>Expresión no neutra:</strong> sonrisa con los dientes visibles, boca abierta o
            expresión exagerada.
          </li>
          <li>
            <strong>Ojos cerrados o semicerrados:</strong> en el proceso de lectura biométrica, los
            ojos cerrados imposibilitan la identificación.
          </li>
          <li>
            <strong>Baja calidad o imagen borrosa:</strong> una foto de baja resolución, pixelada
            o fuera de foco no supera el control de calidad automático de muchos sistemas.
          </li>
          <li>
            <strong>Archivo demasiado pesado o demasiado ligero:</strong> los formularios digitales
            suelen tener un límite de peso (habitualmente entre 200 KB y 2 MB). Una imagen
            excesivamente comprimida también puede ser rechazada por pérdida de calidad.
          </li>
        </ul>
        <p className="mt-3">
          Si necesitas reducir el peso de la foto sin perder calidad visible, la herramienta{" "}
          <Link href="/tools/compress" className="underline">
            Compress de SammaPix
          </Link>{" "}
          te permite ajustar el nivel de compresión directamente en el navegador y ver el resultado
          antes de descargar el archivo.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* COMO HACERLA GRATIS EN EL NAVEGADOR                                 */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="como-hacerla-gratis"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          Cómo hacer la foto del DNI o pasaporte gratis en el navegador
        </h2>
        <p>
          El proceso de preparar una foto de carnet en casa ha mejorado enormemente con las
          herramientas disponibles en el navegador. Ya no es necesario ir a una cabina fotográfica
          ni instalar software especializado. Con un móvil moderno o una cámara digital y las
          herramientas adecuadas, el resultado puede superar en calidad a una foto de cabina.
        </p>
        <p>
          La ventaja principal de usar una herramienta de navegador como{" "}
          <Link href="/tools/passport-photo" className="underline">
            Passport Photo de SammaPix
          </Link>{" "}
          frente a servicios online convencionales es la <strong>privacidad</strong>. Cuando subes
          la foto de tu DNI o tu pasaporte a un servicio web tradicional, esa imagen viaja a un
          servidor externo y puede ser almacenada o procesada por terceros. Con SammaPix, el
          procesado ocurre completamente en tu dispositivo: ningún archivo sale de tu navegador.
          Para documentos de identidad, esto no es un detalle menor.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Que necesitas antes de empezar
        </h3>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li>
            Un móvil con cámara decente (la mayoría de smartphones de los ultimos cinco años son
            suficientes) o una cámara digital.
          </li>
          <li>
            Un fondo claro: una pared blanca o gris claro bien iluminada. Si no tienes una pared
            adecuada, la herramienta puede limpiar el fondo después.
          </li>
          <li>
            Buena iluminación: luz natural difusa o dos lámparas situadas a ambos lados del rostro.
            Evita la luz directa de flash frontal, que aplana las facciones y genera sombras duras
            en la pared.
          </li>
          <li>
            Un trípode o alguien que te haga la foto. Las selfies generan distorsión óptica por la
            proximidad de la cámara y no suelen superar los controles de calidad.
          </li>
        </ul>

        {/* ------------------------------------------------------------------ */}
        {/* PASO A PASO CON SAMMAPIX                                            */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="paso-a-paso"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          Paso a paso con SammaPix
        </h2>
        <p>
          A continuación, el proceso completo para obtener una foto de DNI o pasaporte lista para
          presentar, usando las herramientas gratuitas de SammaPix. Todo ocurre en el navegador, sin
          registro obligatorio para el uso básico y sin subir imágenes a ningún servidor externo.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Paso 1: hacer la foto base
        </h3>
        <p>
          Fotografíate frente a una pared clara con buena iluminación. Mantén el rostro de frente,
          expresión neutra (boca cerrada, ojos bien abiertos), sin gafas de sol y sin sombreros ni
          bufandas. Usa la cámara trasera del móvil (no el modo selfie) con alguien que te haga la
          foto desde una distancia de entre 1 y 1,5 metros. Si tienes trípode y temporizador, aun
          mejor.
        </p>
        <p>
          Asegúrate de que la imagen sea nítida y de que no haya motion blur. Haz varias tomas y
          quédate con la que tenga mejor iluminación en el rostro.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Paso 2: ajustar encuadre y fondo con Passport Photo
        </h3>
        <p>
          Abre{" "}
          <Link href="/tools/passport-photo" className="underline">
            sammapix.com/tools/passport-photo
          </Link>{" "}
          en tu navegador. Sube la foto (arrastra el archivo o toca para seleccionarlo desde la
          galería). Selecciona el país (España) y el tipo de documento (DNI o Pasaporte). La
          herramienta detectará automáticamente el rostro, aplicará el encuadre correcto y podrá
          limpiar el fondo para dejarlo uniforme.
        </p>
        <p>
          Revisa la vista previa antes de descargar. Comprueba que el rostro este centrado, que los
          ojos estén a la altura correcta y que el fondo sea limpio y uniforme.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Paso 3: ajustar las dimensiones en píxeles si el formulario lo requiere
        </h3>
        <p>
          Si el portal donde vas a presentar la solicitud exige un tamaño específico en píxeles (por
          ejemplo, 413 x 531 px para el pasaporte a 300 ppp), abre{" "}
          <Link href="/tools/resizepack" className="underline">
            sammapix.com/tools/resizepack
          </Link>{" "}
          y define las dimensiones exactas. La herramienta redimensiona la imagen sin deteriorar la
          calidad de forma visible.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Paso 4: reducir el peso si hay límite de subida
        </h3>
        <p>
          Muchos formularios oficiales limitan el peso del archivo a 200 KB, 500 KB o 1 MB. Si tu
          imagen supera ese límite, abre{" "}
          <Link href="/tools/compress" className="underline">
            sammapix.com/tools/compress
          </Link>
          , sube la foto y ajusta el nivel de compresión hasta obtener el peso deseado. La
          herramienta muestra la vista previa del resultado y el peso resultante antes de que
          descargues el archivo, para que puedas decidir el equilibrio calidad/peso adecuado.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          Paso 5: descargar e imprimir o adjuntar
        </h3>
        <p>
          Si necesitas la foto en formato físico, descarga el archivo en JPG o PNG y llévalo a una
          copistería o imprímelo en casa en papel fotográfico. Indica al técnico las medidas exactas
          (32 x 26 mm para el DNI, 35 x 45 mm para el pasaporte) para que las aplique correctamente.
        </p>
        <p>
          Si la necesitas en formato digital para adjuntarla a un formulario online, descarga el
          archivo directamente y adjúntalo según las instrucciones del portal. No es necesario
          ningún paso adicional.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* NOTA SOBRE Verificación OFICIAL                                     */}
        {/* ------------------------------------------------------------------ */}
        <h2 className="font-display text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight">
          Donde verificar los requisitos oficiales
        </h2>
        <p>
          Los requisitos de la foto pueden variar según el trámite concreto, el consulado o el país
          de destino para visados. Antes de presentar cualquier solicitud, conviene verificar los
          requisitos actualizados en las fuentes oficiales:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          <li>
            <a
              href="https://www.policia.es/dni/requisitos_foto.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Policía Nacional: requisitos de la foto del DNI
            </a>
          </li>
          <li>
            <a
              href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Pasaporte.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Ministerio de Asuntos Exteriores: renovación del pasaporte español
            </a>
          </li>
        </ul>
        <p className="mt-3">
          Para trámites de visado en destinos concretos (EE.UU., Canada, Reino Unido, Schengen, etc.),
          consulta siempre el portal de visados del consulado o embajada correspondiente, ya que los
          requisitos de formato pueden diferir de los del pasaporte español.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* FAQ                                                                 */}
        {/* ------------------------------------------------------------------ */}
        <h2
          id="faq"
          className="text-xl font-semibold text-gray-900 mt-10 mb-3 tracking-tight"
        >
          Preguntas frecuentes
        </h2>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          ¿Qué tamaño tiene la foto del DNI español?
        </h3>
        <p>
          La foto del DNI español mide <strong>32 mm de alto por 26 mm de ancho</strong>. Este
          formato es propio del documento nacional de identidad español y no coincide con el
          estándar ICAO del pasaporte. A 300 ppp equivale a aproximadamente 378 x 307 píxeles.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          ¿Qué tamaño tiene la foto del pasaporte español?
        </h3>
        <p>
          La foto del pasaporte español mide <strong>35 mm de ancho por 45 mm de alto</strong>,
          siguiendo el estándar internacional ICAO. Este mismo formato se acepta en la mayoría de
          trámites consulares y solicitudes de visado internacionales. A 300 ppp equivale a
          aproximadamente 413 x 531 píxeles.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          ¿Puedo hacer la foto del DNI en casa?
        </h3>
        <p>
          Sí, siempre que cumpla todos los requisitos: fondo uniforme claro, buena iluminación sin
          sombras en el rostro, expresión neutra, boca cerrada, ojos bien abiertos, sin gafas de
          sol ni sombreros. Una foto hecha con un smartphone moderno frente a una pared blanca puede
          superar la calidad de muchas fotos de cabina si se aplican correctamente las indicaciones.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          ¿Es gratis hacer la foto del DNI con SammaPix?
        </h3>
        <p>
          Si. La herramienta{" "}
          <Link href="/tools/passport-photo" className="underline">
            Passport Photo de SammaPix
          </Link>{" "}
          es gratuita para el uso básico. Permite ajustar el encuadre, limpiar el fondo y preparar
          la imagen con las medidas correctas directamente en el navegador, sin necesidad de crear
          una cuenta.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          ¿Se suben mis fotos a algún servidor al usar la herramienta?
        </h3>
        <p>
          No. SammaPix procesa todas las imágenes completamente en tu navegador, en tu dispositivo.
          Ningún archivo se transmite a servidores externos durante el procesado. Para documentos de
          identidad que contienen datos personales sensibles, esta arquitectura de privacidad es
          especialmente relevante: tus fotos nunca salen de tu navegador.
        </p>

        <h3 className="font-display text-base font-semibold text-gray-900 mt-6 mb-2">
          ¿Qué fondo debe tener la foto del DNI?
        </h3>
        <p>
          El fondo debe ser <strong>uniforme y claro</strong>, preferiblemente blanco o gris muy
          claro. No se admiten fondos de colores vivos, estampados, con texturas visibles, con
          sombras pronunciadas ni con otros elementos detrás de la persona. Si tu foto tiene un
          fondo incorrecto, la herramienta Passport Photo puede limpiarlo y uniformizarlo
          directamente en el navegador.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* Guías RELACIONADAS                                                  */}
        {/* ------------------------------------------------------------------ */}
        <h2 className="font-display text-lg font-semibold text-gray-900 mt-8 mb-3">
          Guías relacionadas
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <Link href="/tools/passport-photo" className="underline">
              Herramienta Passport Photo de SammaPix
            </Link>
          </li>
          <li>
            <Link href="/tools/resizepack" className="underline">
              Redimensionar imagen: ajustar ancho y alto en píxeles
            </Link>
          </li>
          <li>
            <Link href="/tools/compress" className="underline">
              Comprimir imagen: reducir el peso del archivo
            </Link>
          </li>
          <li>
            <Link href="/tools/croproatio" className="underline">
              Recortar imagen con proporción personalizada
            </Link>
          </li>
          <li>
            <Link href="/es/blog/ley-ia-etiquetar-contenido-ia" className="underline">
              Ley de IA: ¿hay que etiquetar el contenido generado por IA?
            </Link>
          </li>
        </ul>
      </BlogArticleLayout>
    </>
  );
}
