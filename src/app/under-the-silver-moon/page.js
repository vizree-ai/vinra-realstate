import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import UnderTheSilverMoon from "@/components/UnderTheSilverMoon";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-utsm-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-utsm-sans",
  display: "swap",
});

const PAGE_URL = "https://www.vinraestates.com/under-the-silver-moon";

export const metadata = {
  title:
    "Under The Silver Moon Villas in North Bangalore | SSD Housing | Vinra Estates",
  description:
    "Explore Under The Silver Moon by SSD Housing, featuring premium 4-bedroom villas off Doddaballapur Main Road, North Bengaluru. Discover villa layouts, amenities and project details with Vinra Estates.",
  keywords: [
    "Under The Silver Moon",
    "Under The Silver Moon SSD Housing",
    "Under The Silver Moon Villas",
    "SSD Housing Villas",
    "4 Bedroom Villas in North Bangalore",
    "Villas on Doddaballapur Main Road",
    "Premium Villas in North Bengaluru",
    "Luxury Villa Projects in Bangalore",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title:
      "Under The Silver Moon Villas in North Bangalore | SSD Housing | Vinra Estates",
    description:
      "Explore Under The Silver Moon by SSD Housing, featuring premium 4-bedroom villas off Doddaballapur Main Road, North Bengaluru. Discover villa layouts, amenities and project details with Vinra Estates.",
    url: PAGE_URL,
    siteName: "Vinra Estates",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.vinraestates.com/under-the-silver-moon/hero-moonlight-cover.webp",
        width: 1031,
        height: 1650,
        alt: "Under The Silver Moon 4-Bedroom Villas by SSD Housing, Promoted by Vinra Estates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Under The Silver Moon Villas in North Bangalore | SSD Housing | Vinra Estates",
    description:
      "4-bedroom Mediterranean-inspired villas off Doddaballapur Main Road, North Bengaluru by SSD Housing, promoted by Vinra Estates.",
    images: [
      "https://www.vinraestates.com/under-the-silver-moon/hero-moonlight-cover.webp",
    ],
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
      name: "Under The Silver Moon",
      item: PAGE_URL,
    },
  ],
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Vinra Estates",
  url: "https://www.vinraestates.com/",
  logo: "https://www.vinraestates.com/logo.webp",
  telephone: "+91-6366699888",
};

const jsonLdListing = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: "Under The Silver Moon — Premium 4-Bedroom Villas by SSD Housing",
  description:
    "Four-bedroom Mediterranean-inspired villa community off Doddaballapur Main Road, North Bengaluru, developed by SSD Housing and promoted by Vinra Estates.",
  url: PAGE_URL,
  image:
    "https://www.vinraestates.com/under-the-silver-moon/hero-moonlight-cover.webp",
  provider: {
    "@type": "RealEstateAgent",
    name: "Vinra Estates",
    telephone: "+91-6366699888",
    url: "https://www.vinraestates.com/",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Off Doddaballapur Main Road",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Under The Silver Moon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under The Silver Moon is a Mediterranean-inspired 4-bedroom luxury villa community off Doddaballapur Main Road, North Bengaluru, developed by SSD Housing and promoted by Vinra Estates.",
      },
    },
    {
      "@type": "Question",
      name: "Who is the developer of Under The Silver Moon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under The Silver Moon is developed by SSD Housing (SS Developers), founded by Mr. V. Purushotham with 30+ years of Bengaluru development experience and 60+ delivered projects, and officially promoted by Vinra Estates.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Under The Silver Moon located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under The Silver Moon is located off Doddaballapur Main Road in North Bengaluru, with connectivity toward Kempegowda International Airport, Satellite Town Ring Road (STRR), Yelahanka and Hebbal.",
      },
    },
    {
      "@type": "Question",
      name: "What villa configurations are available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The project comprises 4-bedroom multi-level villas spanning Ground, First and Second floors with side-by-side parking, living/dining, kitchen, utility, guest bedroom, first-floor family lounge connecting two primary suites with walk-in wardrobes, a fourth bedroom, and a private open terrace.",
      },
    },
    {
      "@type": "Question",
      name: "What is the approximate villa area?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The official project brochure states approximate villa areas of 2,535 sq. ft. to 2,575 sq. ft., subject to final developer confirmation.",
      },
    },
    {
      "@type": "Question",
      name: "Are East-facing and West-facing villas available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Under The Silver Moon offers both East-facing and West-facing 4-bedroom villas, with East-facing villas featuring a dedicated Pooja alcove.",
      },
    },
    {
      "@type": "Question",
      name: "What amenities are provided?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Amenities include The Clubhouse Zone (reception lobby, multipurpose hall, gym, yoga area, terrace swimming pool, kids play area), Active Living (calisthenics gym, cricket net practice pitch, multipurpose court, half basketball, pickleball, badminton), and Wellness spaces (meditation pavilion, yoga lawn, elders zones, kids play on EPDM decking).",
      },
    },
    {
      "@type": "Question",
      name: "What are the specifications of the villas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Specifications include Zone 2 seismic RCC structure, clay tile cladding, vitrified & wood-finish vitrified master flooring, black leather-finish granite staircases, 8 ft engineered doors with Yale digital biometric lock, UPVC windows, Kohler/Grohe/equivalent bathroom fixtures, EV charging points provision, elevator provision, home automation and rainwater harvesting.",
      },
    },
    {
      "@type": "Question",
      name: "How can I get the latest pricing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pricing and unit availability are provided directly by Vinra Estates. Use the enquiry desk on this page or call +91-6366699888.",
      },
    },
    {
      "@type": "Question",
      name: "How can I schedule a site visit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Select Site Visit in the Vinra Estates enquiry form on this page or call +91-6366699888 to arrange a guided tour.",
      },
    },
  ],
};

export default async function UnderTheSilverMoonPage() {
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

  // Keep Under The Silver Moon local-only until approved for live launch
  if (process.env.VERCEL || !isLocalHost) {
    notFound();
  }

  return (
    <div
      className={`${cormorant.variable} ${plusJakarta.variable} utsm-theme`}
      style={{
        fontFamily: "var(--font-utsm-sans), system-ui, sans-serif",
      }}
    >
      <style>{`
        .utsm-theme .utsm-serif {
          font-family: var(--font-utsm-serif), Georgia, serif;
        }
      `}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdListing) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <UnderTheSilverMoon />
    </div>
  );
}
