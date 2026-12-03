import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "./globals.css";

const title = "Soufiane Mejahed, ingénieur logiciel data et IA";
const description =
  "Ingénieur logiciel à Paris : pipelines de données, APIs backend et agents IA. Créateur de Plein du Jour, Prêt Civique et Préfecto.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://soufianemejahed.com"),
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "profile", url: "/", locale: "fr_FR", images: ["/badge_pic.png"] },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans bg-page text-[#ABABAB] antialiased">{children}</body>
    </html>
  );
}
