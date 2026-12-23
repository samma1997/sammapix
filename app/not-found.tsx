import type { Metadata } from "next";
import Snake404 from "@/components/notfound/Snake404";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

// Tavola «404 · C Snake a tutto schermo»: niente footer (lo nasconde la regola in globals.css).
export default function NotFound() {
  return <Snake404 />;
}
