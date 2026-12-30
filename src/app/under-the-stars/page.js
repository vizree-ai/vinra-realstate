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

const SITE_URL = "https://www.vinraestates.com";
const PAGE_URL = `${SITE_URL}/under-the-stars`;
const HERO_IMAGE = `${SITE_URL}/under-the-stars/hero-entrance.webp`;

const PAGE_TITLE =
  "Under The Stars | 4 BHK Luxury Villas in Rajankunte, North Bangalore";
const PAGE_DESCRIPTION =
  "Discover Under The Stars by SSD Housing, a gated community of 67 private 4 BHK G+2 villas in Rajankunte, North Bangalore. Explore 6 acres, 55% open space, premium amenities and spacious villa plans.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Under The Stars",
    "Under The Stars Villas",
    "Under The Stars SSD Housing",
    "4 BHK villas in Rajankunte Bangalore",
    "4 BHK villas in Rajanukunte North Bangalore",
    "Luxury villas in North Bangalore",
    "Gated community villas in Rajankunte",
    "RERA approved villas in North Bangalore",
    "4 BHK G+2 triplex villas Bangalore",
    "SSD Housing villas Bangalore",
    "Vinra Estates villas",
    "Villas off State Highway SH-09",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Vinra Estates",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: HERO_IMAGE,
        width: 1239,
        height: 698,
        alt: "Under The Stars luxury 4 BHK villa entrance in Rajankunte, North Bangalore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [HERO_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#listing` },
      about: { "@id": `${PAGE_URL}#residence` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Vinra Estates",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Under The Stars",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${PAGE_URL}#developer`,
      name: "SSD Housing",
      url: "https://www.ssdhousing.in/",
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}#promoter`,
      name: "Vinra Estates",
      url: `${SITE_URL}/`,
      telephone: "+91-6366699888",
      areaServed: {
        "@type": "City",
        name: "Bangalore",
      },
    },
    {
      "@type": "Residence",
      "@id": `${PAGE_URL}#residence`,
      name: "Under The Stars",
      description:
        "Gated residential community of 67 private 4 BHK G+2 triplex villas spanning 6 acres with 55% open space in Rajankunte, North Bangalore.",
      url: PAGE_URL,
      image: HERO_IMAGE,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Off State Highway SH-09, Rajankunte",
        addressLocality: "Rajankunte, North Bangalore",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.2221161,
        longitude: 77.5440367,
      },
      identifier: {
        "@type": "PropertyValue",
        name: "Karnataka RERA Registration Number",
        value: "PRM/KA/RERA/1251/472/PR/290126/008434",
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Configuration",
          value: "4 BHK G+2 Triplex Villas",
        },
        {
          "@type": "PropertyValue",
          name: "Total Villas",
          value: "67",
        },
        {
          "@type": "PropertyValue",
          name: "Land Area",
          value: "6 Acres",
        },
        {
          "@type": "PropertyValue",
          name: "Open Space",
          value: "55%",
        },
        {
          "@type": "PropertyValue",
          name: "Built-up Area",
          value: "1,871–4,736 Sq.Ft.",
        },
      ],
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Community Clubhouse", value: true },
        { "@type": "LocationFeatureSpecification", name: "Rooftop Swimming Pool", value: true },
        { "@type": "LocationFeatureSpecification", name: "Gymnasium", value: true },
        { "@type": "LocationFeatureSpecification", name: "Co-working Space & Library", value: true },
        { "@type": "LocationFeatureSpecification", name: "Half Basketball Court", value: true },
        { "@type": "LocationFeatureSpecification", name: "Practice Cricket Pitch", value: true },
        { "@type": "LocationFeatureSpecification", name: "Pickleball & Badminton Courts", value: true },
        { "@type": "LocationFeatureSpecification", name: "Children's Play Area & Zipline", value: true },
        { "@type": "LocationFeatureSpecification", name: "Adventure Climbing Wall", value: true },
        { "@type": "LocationFeatureSpecification", name: "Mini Golf Putting Green", value: true },
        { "@type": "LocationFeatureSpecification", name: "Outdoor Workstation", value: true },
        { "@type": "LocationFeatureSpecification", name: "Agility Pet Park", value: true },
        { "@type": "LocationFeatureSpecification", name: "Central Landscaped Park & Jogging Tracks", value: true },
      ],
      containsPlace: {
        "@type": "SingleFamilyResidence",
        name: "Under The Stars 4 BHK G+2 Triplex Villa",
        numberOfRooms: 4,
        floorSize: {
          "@type": "QuantitativeValue",
          minValue: 1871,
          maxValue: 4736,
          unitCode: "FTK",
          unitText: "Sq.Ft.",
        },
      },
    },
    {
      "@type": "RealEstateListing",
      "@id": `${PAGE_URL}#listing`,
      name: "Under The Stars — 4 BHK G+2 Triplex Villas by SSD Housing",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      image: HERO_IMAGE,
      mainEntity: { "@id": `${PAGE_URL}#residence` },
      provider: { "@id": `${PAGE_URL}#developer` },
      offeredBy: { "@id": `${SITE_URL}#promoter` },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars is a gated residential community of 67 private 4 BHK G+2 triplex villas in Rajankunte, North Bangalore. Developed by SSD Housing and promoted by Vinra Estates, the project spans 6 acres with 55% open space.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Under The Stars located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars is located at Rajankunte, North Bangalore, just off State Highway SH-09. It offers convenient access to Rajanukunte Railway Station, Marasandra Junction, Presidency University, New Manipal Hospital, and D-Mart.",
          },
        },
        {
          "@type": "Question",
          name: "Is Under The Stars RERA registered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Under The Stars is RERA registered under Karnataka RERA with registration number PRM/KA/RERA/1251/472/PR/290126/008434.",
          },
        },
        {
          "@type": "Question",
          name: "How many villas are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars comprises 67 private 4 BHK residential villas arranged along landscaped internal avenues, a central green park, and a community clubhouse.",
          },
        },
        {
          "@type": "Question",
          name: "What is the configuration of the villas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every home at Under The Stars is a 4 BHK G+2 triplex villa spanning Ground, First, and Second levels with private terrace spaces and twin covered parking bays.",
          },
        },
        {
          "@type": "Question",
          name: "What is the total project area?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars covers a total project land area of 6 acres in Rajankunte, North Bangalore.",
          },
        },
        {
          "@type": "Question",
          name: "How much open space is available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The community features 55% open space across its 6-acre site, including a central landscaped park, jogging tracks, and outdoor recreation zones.",
          },
        },
        {
          "@type": "Question",
          name: "What is the built-up area of the villas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The 4 BHK villas at Under The Stars have built-up areas ranging from 1,871 Sq.Ft. to 4,736 Sq.Ft. across multiple site dimensions.",
          },
        },
        {
          "@type": "Question",
          name: "Who is the developer of Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars is developed by SSD Housing and officially promoted by Vinra Estates.",
          },
        },
        {
          "@type": "Question",
          name: "How can I enquire or schedule a site visit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can submit the enquiry form on this page for floor plans and pricing, or call Vinra Estates on +91-6366699888 (or connect via WhatsApp) to schedule a guided site visit in Rajankunte, North Bangalore.",
          },
        },
      ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <UnderTheStars />
    </div>
  );
}
