import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavbarWrapper from "@/components/NavbarWrapper";
import Footer from "@/components/Footer";
import { getVinraEstatesOrigin } from "@/lib/siteConfig";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(getVinraEstatesOrigin()),
  title: {
    default: "Vinra Estate | Properties in Bangalore",
    template: "%s | Vinra Estate",
  },
  description:
    "Explore affordable homes, apartments, plots, and real estate projects in Bangalore with Vinra Estate.",
  keywords: [
    "Vinra Estate",
    "properties in Bangalore",
    "homes in Bangalore",
    "Bangalore real estate",
    "apartments in Bangalore",
    "Hoskote apartments",
  ],
  openGraph: {
    title: "Vinra Estate | Properties in Bangalore",
    description:
      "Explore affordable homes, apartments, plots, and real estate projects in Bangalore with Vinra Estate.",
    siteName: "Vinra Estate",
    images: [
      {
        url: "/hd (1).webp",
        width: 1200,
        height: 630,
        alt: "Vinra Estate properties in Bangalore",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinra Estate | Properties in Bangalore",
    description:
      "Explore affordable homes, apartments, plots, and real estate projects in Bangalore with Vinra Estate.",
    images: ["/hd (1).webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased no-scrollbar`}
      >
        {/* Google tag (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-J2HWCK240M"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-J2HWCK240M');
          `}
        </Script>

        <NavbarWrapper />
        {children}
        <Footer />
      </body>
    </html>
  );
}
