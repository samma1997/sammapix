import ArticleAd from "@/components/ads/ArticleAd";
import TopLeaderboardAd from "@/components/ads/TopLeaderboardAd";

/**
 * NIENTE annunci ai lati (tolti il 27 dic 2026): il sito nuovo e' a tutta larghezza e le
 * colonne fisse coprivano i pulsanti dei tool ("Compress all", "Download").
 *
 * Layout condiviso del cluster /passport-photo/*.
 * Stesso trattamento ads di /tools/* (commit 17-18 lug): banner in alto su
 * desktop + un annuncio SOTTO il contenuto, SOLO per utenti anonimi. Questi
 * cluster ad alto traffico (resize/compress-to/crop/...) prima non avevano ads:
 * traffico one-shot che non compra abbonamenti, monetizzabile con AdSense.
 * L'AdUnit si auto-nasconde se lo slot non viene riempito, quindi zero rischio.
 */
export default function ClusterAdsLayout({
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
