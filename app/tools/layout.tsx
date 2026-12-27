import ArticleAd from "@/components/ads/ArticleAd";
import TopLeaderboardAd from "@/components/ads/TopLeaderboardAd";

/**
 * NIENTE annunci ai lati (tolti il 27 dic 2026): il sito nuovo e' a tutta larghezza e le
 * colonne fisse coprivano i pulsanti dei tool ("Compress all", "Download").
 *
 * Layout condiviso di tutte le pagine /tools/*.
 * Aggiunge un annuncio SOTTO il contenuto del tool (solo utenti anonimi, con
 * invito a registrarsi). Non tocca il design del tool: l'annuncio sta in fondo,
 * dopo che l'utente ha gia' usato lo strumento. La versione loggata dei tool sta
 * su /dashboard/tools/* (path diverso), quindi non riceve annunci.
 */
export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TopLeaderboardAd />
      {children}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-10">
        <ArticleAd />
      </div>
    </>
  );
}
