import type { Metadata } from "next";
import { Six_Caps, Poppins } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/data/content";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const sixCaps = Six_Caps({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-six-caps",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://arrshan-cinematographer.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteContent.seo.title,
    template: "%s | ARRSHAN — Cinematographer",
  },
  description: siteContent.seo.description,
  keywords: [
    "Arrshan Cinematographer",
    "Freelance Cinematographer Erode",
    "Cinematographer Coimbatore",
    "Brand Films Tamil Nadu",
    "Commercial Videographer",
    "Wedding Cinematography India",
    "Automotive Rolling Shots",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: siteContent.brand.fullName,
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [
      {
        url: siteContent.seo.ogImage,
        width: 1200,
        height: 630,
        alt: "Arrshan — Freelance Cinematographer portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [siteContent.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sixCaps.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#0C0C0C] text-white antialiased selection:bg-[#E59A3C] selection:text-[#0C0C0C]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#E59A3C] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0C0C0C]"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
