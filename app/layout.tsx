import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import ChristmasLights from "@/components/ChristmasLights";
import { JsonLd, organizationGraph } from "@/components/JsonLd";
import Snowfall from "@/components/Snowfall";
import {
  ogImagePath,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
} from "@/lib/site";
import "../styles/globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} antialiased bg-[#f5f7fa] text-slate-900`}
        suppressHydrationWarning
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("splashShown")==="true"){document.documentElement.classList.add("splash-skip")}}catch(e){}`,
          }}
        />
        <JsonLd data={organizationGraph()} />
        <ChristmasLights />
        <Snowfall />
        {children}
      </body>
    </html>
  );
}
