import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css"; // Global styles
import { LanguageProvider } from "@/lib/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nik Muhamad Rafiq Shakiran | IT Specialist & System Developer Portfolio",
  description: "IT & System Specialist based in Kuala Lumpur. Crafting stable system architectures, custom WordPress development, server administration, and e-commerce solutions.",
  metadataBase: new URL("https://ais-pre-n4gfg3oamnk5dfwedrdrct-293160624232.asia-east1.run.app"), // Fallback base URL for metadata
  openGraph: {
    title: "Nik Muhamad Rafiq Shakiran | IT Specialist & System Developer Portfolio",
    description: "Kuala Lumpur-based expert in custom WordPress, PHP/Laravel, Ubuntu & Windows Server, Shopify & Onpay e-commerce, and automated marketing channels.",
    type: "website",
    locale: "en_MY",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nik Muhamad Rafiq Shakiran | IT Specialist & System Developer",
    description: "IT Specialist and System Developer based in Kuala Lumpur. Secure, ultra-fast, and custom designed solutions.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body suppressHydrationWarning className="bg-bg-dark text-slate-100 min-h-screen selection:bg-purple-500/30 selection:text-white">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
