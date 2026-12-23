/**
 * Language of a translated section. The root <html> is prerendered as "en" for
 * the whole site, so the wrapper declares the real language in the HTML itself
 * and the inline script fixes <html lang> before the first paint.
 */
export default function HtmlLang({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <div lang={lang} className="contents">
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang="${lang}"` }} />
      {children}
    </div>
  );
}
