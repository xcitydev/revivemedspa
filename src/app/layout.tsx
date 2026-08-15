import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Highland Village & Highland Park, TX`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "med spa Dallas",
    "primary care Highland Village",
    "Botox Highland Park",
    "medical weight loss DFW",
    "microneedling PRP Dallas",
  ],
  openGraph: {
    title: site.name,
    description: `${site.tagline}. Concierge primary care & luxury med spa in Highland Village and Highland Park, TX. Rated ${site.googleRating}★ on Google.`,
    type: "website",
    locale: "en_US",
    siteName: site.shortName,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.tagline,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatWidget />
        </Providers>
      </body>
    </html>
  );
}
