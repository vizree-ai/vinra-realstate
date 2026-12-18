import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import UnderTheStars from "@/components/UnderTheStars";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-uts-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-uts-sans",
  display: "swap",
});

const PAGE_URL = "https://www.vinraestates.com/under-the-stars";

export const metadata = {
  title: "Under The Stars Villas in North Bangalore | SSD Housing | Vinra Estates",
  description:
    "Explore Under The Stars by SSD Housing at Nellukunte, North Bengaluru. Discover premium 4 BHK villa living, lifestyle amenities, floor plans and project details with Vinra Estates.",
  keywords: [
    "Under The Stars Villas",
    "Under The Stars SSD Housing",
    "SSD Housing Villas Bangalore",
    "4 BHK Villas in North Bangalore",
    "Villas in Nellukunte",
    "Villas in Bisuvanahalli",
    "Premium Villas in North Bengaluru",
    "Villa Projects in Doddaballapur",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Under The Stars Villas in North Bangalore | SSD Housing | Vinra Estates",
    description:
      "Explore Under The Stars by SSD Housing at Nellukunte, North Bengaluru. Discover premium 4 BHK villa living, lifestyle amenities, floor plans and project details with Vinra Estates.",
    url: PAGE_URL,
    siteName: "Vinra Estates",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.vinraestates.com/under-the-stars/hero-entrance.webp",
        width: 1239,
        height: 698,
        alt: "Under The Stars 4 BHK Villa Community by SSD Housing, Promoted by Vinra Estates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Under The Stars Villas in North Bangalore | SSD Housing | Vinra Estates",
    description:
      "4 BHK boutique villa community at Nellukunte, North Bengaluru by SSD Housing, promoted by Vinra Estates.",
    images: ["https://www.vinraestates.com/under-the-stars/hero-entrance.webp"],
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Vinra Estates",
      item: "https://www.vinraestates.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Under The Stars",
      item: PAGE_URL,
    },
  ],
};

const jsonLdListing = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: "Under The Stars — Premium Villas by SSD Housing",
  description:
    "4 BHK villa community at Nellukunte, Bisuvanahalli, North Bengaluru. Phase I spans 6 acres with 55% open space within a 20-acre master plan developed by SSD Housing and promoted by Vinra Estates.",
  url: PAGE_URL,
  image: "https://www.vinraestates.com/under-the-stars/hero-entrance.webp",
  provider: {
    "@type": "Organization",
    name: "SSD Housing",
    url: "https://www.ssdhousing.in/",
  },
  offeredBy: {
    "@type": "RealEstateAgent",
    name: "Vinra Estates",
    url: "https://www.vinraestates.com/",
    telephone: "+91-6366699888",
  },
  location: {
    "@type": "Place",
    name: "Under The Stars, Nellukunte",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nellukunte, Bisuvanahalli, off State Highway SH-09",
      addressLocality: "Doddaballapur, North Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  },
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Under The Stars located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under The Stars is located at Nellukunte, Bisuvanahalli, Doddaballapur in North Bengaluru, situated just off State Highway SH-09 near Rajanukunte Railway Station, Marasandra Junction, Presidency University, and D-Mart.",
      },
    },
    {
      "@type": "Question",
      name: "Who is the developer of Under The Stars?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under The Stars is developed by SSD Housing (30+ years experience, 60+ completed projects in Bengaluru) and officially promoted by Vinra Estates.",
      },
    },
    {
      "@type": "Question",
      name: "What configurations are available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under The Stars offers 4 BHK private villas across Ground, First, and Second levels with terrace spaces, spanning 1,871 Sq.Ft. to 4,736 Sq.Ft. across 68 Phase I villas.",
      },
    },
    {
      "@type": "Question",
      name: "What is the size of the development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Phase I covers 6 acres with 55% open space as part of a larger 20-acre master development across Phases I, II, and III.",
      },
    },
    {
      "@type": "Question",
      name: "What amenities are available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Amenities confirmed in the brochure include a community clubhouse (gymnasium, multi-purpose hall, rooftop swimming pool, indoor games, table tennis, carrom, chess, PlayStation, co-working space, library), half basketball court, practice cricket pitch, pickleball court, badminton court, children's play area, zipline, 20-metre rope course, climbing wall, outdoor workstation, mini golf, arrival water feature, jogging tracks, and pet park.",
      },
    },
    {
      "@type": "Question",
      name: "How can I get the latest pricing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Connect with the Vinra Estates advisory desk on this page or call +91-6366699888 to receive verified pricing and current villa availability.",
      },
    },
    {
      "@type": "Question",
      name: "Can I request a villa floor plan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, representative Ground, First, and Second floor plans are displayed on the page and the full 68-villa CAD dossier can be requested from Vinra Estates.",
      },
    },
    {
      "@type": "Question",
      name: "How can I schedule a site visit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Book a Site Visit on this page or call Vinra Estates on +91-6366699888 to arrange a guided visit to Under The Stars at Nellukunte.",
      },
    },
  ],
};

export default async function UnderTheStarsPage() {
  const headerList = await headers();
  const rawHost = (
    headerList.get("x-forwarded-host") ||
    headerList.get("host") ||
    ""
  ).toLowerCase();
  const hostname = rawHost.startsWith("[")
    ? rawHost.slice(0, rawHost.indexOf("]") + 1)
    : rawHost.split(":")[0];
  const isLocalHost =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    hostname === "::1";

  // Keep Under The Stars local-only until ready for live launch
  if (process.env.VERCEL || !isLocalHost) {
    notFound();
  }

  return (
    <div
      className={`${cormorant.variable} ${plusJakarta.variable} uts-theme`}
      style={{
        fontFamily: "var(--font-uts-sans), system-ui, sans-serif",
      }}
    >
      <style>{`
        .uts-theme .uts-serif {
          font-family: var(--font-uts-serif), Georgia, serif;
        }
      `}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdListing) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <UnderTheStars />
    </div>
  );
}
