import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "./providers";
import { themeScript } from "@/lib/theme";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const title = "João Victor Martins — Back-end Engineer · Fintech & Pagamentos";
const description =
  "Engenheiro de software back-end especializado em pagamentos, carteiras digitais, KYC e plataformas multi-tenant. PHP/Laravel, Go, Node.js, Kafka, Redis e AWS. Disponível para novas oportunidades.";

export const metadata: Metadata = {
  metadataBase: new URL("https://joao-dev-portifolio.vercel.app"),
  title,
  description,
  keywords: [
    "back-end",
    "desenvolvedor back-end",
    "Go",
    "PHP",
    "Laravel",
    "Node.js",
    "fintech",
    "pagamentos",
    "iGaming",
    "multi-tenant",
    "Kafka",
    "Redis",
    "AWS",
    "Belo Horizonte",
  ],
  authors: [{ name: "João Victor Martins", url: "https://github.com/jaovic" }],
  openGraph: {
    title,
    description,
    url: "https://joao-dev-portifolio.vercel.app",
    siteName: "João Victor Martins",
    type: "profile",
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080a" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
