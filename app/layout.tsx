import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/data/content";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://varviz-studio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteContent.seo.title,
    template: "%s | VARVIZ — Visual Production Studio",
  },
  description: siteContent.seo.description,
  icons: {
    icon: "/assets/logo/varviz-mark-dark.jpg",
    apple: "/assets/logo/varviz-mark-light.jpg",
  },
  keywords: [
    "VARVIZ",
    "VARVIZ Studio",
    "Visual Production Studio Erode",
    "Cinematography Studio Coimbatore",
    "Brand Films Tamil Nadu",
    "Commercial Video Production",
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
        alt: "VARVIZ — Visual Production & Creative Studio preview",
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
      className={`${bebasNeue.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#101010] text-[#F2EFE6] antialiased selection:bg-[#4F5D34] selection:text-[#F2EFE6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#4F5D34] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F2EFE6]"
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
