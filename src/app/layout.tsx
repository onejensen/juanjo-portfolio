// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import Header from "./components/Header";
import { LanguageProvider } from "./context/LanguageContext";
import { FooterCopy } from "./components/FooterCopy";
import ScrollMotion from "./components/ScrollMotion";
import { SITE_URL } from "./site";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: "Juanjo Coll — Graphic Designer & Software Developer",
    description: "Especializado en interfaces elegantes y sistemas eficientes.",
    alternates: { canonical: "./" },
    openGraph: { type: "website", siteName: "Juanjo Coll", locale: "es_ES", url: "./" },
    twitter: { card: "summary" },
};

const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Juanjo Coll",
    url: SITE_URL,
    jobTitle: "Graphic Designer & Software Developer",
    sameAs: ["https://github.com/onejensen", "https://www.linkedin.com/in/juanjo-coll/"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es" className="dark">
            <body className="min-h-screen bg-black text-white selection:bg-blue-500/30">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
                <LanguageProvider>
                    <ScrollMotion />
                    <Header />
                    <main className="mx-auto max-w-5xl px-6 py-24 sm:py-32">{children}</main>
                    <footer className="mx-auto max-w-5xl px-6 py-12 border-t border-zinc-900 text-sm text-zinc-500 flex justify-between items-center">
                        <FooterCopy />
                        <div className="flex gap-6">
                            <a href="https://github.com/onejensen" target="_blank" className="hover:text-white transition-colors">GitHub</a>
                            <a href="/contact" className="hover:text-white transition-colors">Contacto</a>
                        </div>
                    </footer>
                </LanguageProvider>
            </body>
        </html>
    );
}
