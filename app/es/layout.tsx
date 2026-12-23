import HtmlLang from "@/components/layout/HtmlLang";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <HtmlLang lang="es">{children}</HtmlLang>;
}
