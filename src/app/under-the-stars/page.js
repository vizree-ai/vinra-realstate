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
    "Explore Under The Stars by SSD Housing at Rajankunte, Bangalore. Discover premium 4 BHK villa living, lifestyle amenities, floor plans and project details with Vinra Estates.",
  keywords: [
    "Under The Stars Villas",
    "Under The Stars SSD Housing",
    "SSD Housing Villas Bangalore",
    "4 BHK Villas in North Bangalore",
    "Villas in Rajankunte",
    "Villas in Rajankunte Bangalore",
    "Premium Villas in North Bengaluru",
    "4 BHK Villas in Rajankunte",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Under The Stars Villas in North Bangalore | SSD Housing | Vinra Estates",
    description:
      "Explore Under The Stars by SSD Housing at Rajankunte, Bangalore. Discover premium 4 BHK villa living, lifestyle amenities, floor plans and project details with Vinra Estates.",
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
      "4 BHK boutique villa community at Rajankunte, Bangalore by SSD Housing, promoted by Vinra Estates.",
    images: ["https://www.vinraestates.com/under-the-stars/hero-entrance.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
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
    "4 BHK villa community at Rajankunte, Bangalore spanning 6 acres with 55% open space, developed by SSD Housing and promoted by Vinra Estates.",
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
    name: "Under The Stars, Rajankunte",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rajankunte, off State Highway SH-09",
      addressLocality: "Rajankunte, Bangalore",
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
        text: "Under The Stars is located at Rajankunte, Bangalore, situated just off State Highway SH-09 near Rajanukunte Railway Station, Marasandra Junction, Presidency University, and D-Mart.",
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
        text: "Under The Stars offers 4 BHK private villas across Ground, First, and Second levels with terrace spaces, spanning 1,871 Sq.Ft. to 4,736 Sq.Ft. across 67 villas.",
      },
    },
    {
      "@type": "Question",
      name: "What is the size of the development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under The Stars covers 6 acres with 55% open space as part of a larger 20-acre master development.",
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
        text: "Yes, representative Ground, First, and Second floor plans are displayed on the page and the full 67-villa CAD dossier can be requested from Vinra Estates.",
      },
    },
    {
      "@type": "Question",
      name: "How can I schedule a site visit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Book a Site Visit on this page or call Vinra Estates on +91-6366699888 to arrange a guided visit to Under The Stars at Rajankunte, Bangalore.",
      },
    },
  ],
};

export default function UnderTheStarsPage() {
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
