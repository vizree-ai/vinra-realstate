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
  "Under The Stars by SSD Housing | 4 BHK Villas in Bangalore";
const PAGE_DESCRIPTION =
  "Explore Under The Stars by SSD Housing in Rajankunte, North Bangalore. Discover 67 premium 4 BHK villas across 6 acres with floor plans, amenities and project details at Vinra Estates.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Under The Stars",
    "Under The Stars SSD",
    "Under The Stars by SSD Housing",
    "SSD Housing Under The Stars",
    "SSD Under The Stars Bangalore",
    "Under The Stars Bangalore",
    "Under The Stars villas",
    "Under The Stars SSD Housing Bangalore",
    "SSD Housing Under The Stars villas",
    "Under The Stars Vinra Estates",
    "Under The Stars Doddaballapur",
    "SSD Housing villas",
    "Under The Stars villas Bangalore",
    "Luxury villas in North Bangalore",
    "4 BHK villas in North Bangalore",
    "Premium villas in Bangalore",
    "Independent villas in Bangalore",
    "Gated community villas in Bangalore",
    "4 BHK independent villas Bangalore",
    "Luxury gated community villas Bangalore",
    "New villa projects in Bangalore",
    "Villas for sale in North Bangalore",
    "Villas in Doddaballapur",
    "Villas in Nellukunte",
    "Villas near Rajankunte",
    "Villas near Yelahanka",
    "Luxury villas near Doddaballapur Road",
    "4 BHK villas near Rajankunte",
    "Gated community villas in North Bangalore",
    "Under The Stars price",
    "Under The Stars villa price",
    "Under The Stars floor plan",
    "Under The Stars brochure",
    "Under The Stars master plan",
    "Under The Stars amenities",
    "Under The Stars RERA number",
    "SSD Housing villa price",
    "SSD Housing project Bangalore",
    "Under The Stars site visit",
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
        alt: "Under The Stars by SSD Housing 4 BHK villas in North Bangalore",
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
      "@type": "Organization",
      "@id": `${SITE_URL}#vinra-estates`,
      name: "Vinra Estates",
      url: `${SITE_URL}/`,
      telephone: "+91-6366699888",
      areaServed: {
        "@type": "City",
        name: "Bangalore",
      },
    },
    {
      "@type": "Organization",
      "@id": `${PAGE_URL}#ssd-housing`,
      name: "SSD Housing",
      url: "https://www.ssdhousing.in/",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: `${SITE_URL}/`,
      name: "Vinra Estates",
      publisher: { "@id": `${SITE_URL}#vinra-estates` },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}#website` },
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
          name: "Under The Stars by SSD Housing",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Residence",
      "@id": `${PAGE_URL}#residence`,
      name: "Under The Stars by SSD Housing",
      alternateName: "Under The Stars",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      image: HERO_IMAGE,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Off State Highway SH-09, Rajankunte",
        addressLocality: "Rajankunte, Bangalore",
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
          name: "Developer",
          value: "SSD Housing",
        },
        {
          "@type": "PropertyValue",
          name: "Promoter",
          value: "Vinra Estates",
        },
        {
          "@type": "PropertyValue",
          name: "Configuration",
          value: "4 BHK Villas (G+2)",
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
        {
          "@type": "PropertyValue",
          name: "Starting Price",
          value: "₹2 Cr Onwards",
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
        name: "Under The Stars 4 BHK Villa",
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
      name: "Under The Stars by SSD Housing — 4 BHK Villas",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      image: HERO_IMAGE,
      mainEntity: { "@id": `${PAGE_URL}#residence` },
      provider: { "@id": `${PAGE_URL}#ssd-housing` },
      offeredBy: { "@id": `${SITE_URL}#vinra-estates` },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Under The Stars by SSD Housing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars by SSD Housing is a gated residential community of 67 private 4 BHK villas spanning 6 acres with 55% open space in Rajankunte, Bangalore, promoted by Vinra Estates.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Under The Stars located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars is located at Rajankunte, Bangalore, just off State Highway SH-09 near Yelahanka, with convenient access to Rajanukunte Railway Station, Marasandra Junction, Presidency University, New Manipal Hospital, and D-Mart.",
          },
        },
        {
          "@type": "Question",
          name: "How many villas are available at Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars features a total of 67 private 4 BHK residential villas planned around landscaped avenues, a central green park, outdoor sports courts, and a community clubhouse.",
          },
        },
        {
          "@type": "Question",
          name: "What is the total land area of Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars spans 6 acres in Rajankunte, Bangalore, with 55% open space dedicated to parks, pathways, and outdoor amenities.",
          },
        },
        {
          "@type": "Question",
          name: "What configurations are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every home at Under The Stars is a 4 BHK G+2 independent villa spanning Ground, First, and Second levels with private terrace spaces, twin covered parking bays, and built-up areas ranging from 1,871 Sq.Ft. to 4,736 Sq.Ft.",
          },
        },
        {
          "@type": "Question",
          name: "What is the RERA registration number of Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars is registered under Karnataka RERA with registration number PRM/KA/RERA/1251/472/PR/290126/008434.",
          },
        },
        {
          "@type": "Question",
          name: "How can I get the Under The Stars floor plan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can preview representative 4 BHK floor plans in the Villa Configurations section on this page and click Get Price & Plan or Download All Floor Plans to receive the complete 67-villa CAD floor plan set.",
          },
        },
        {
          "@type": "Question",
          name: "How can I request the Under The Stars brochure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can request the official Under The Stars brochure by submitting the enquiry form on this page or clicking Download Full Specs / Unlock & Download All Photos.",
          },
        },
        {
          "@type": "Question",
          name: "How can I arrange a site visit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can schedule a guided site visit to Under The Stars in Rajankunte, Bangalore by clicking Book a Site Visit, submitting the enquiry form on this page, or connecting with Vinra Estates via WhatsApp or the Contact Us section.",
          },
        },
        {
          "@type": "Question",
          name: "Who is the developer of Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars is developed by SSD Housing.",
          },
        },
        {
          "@type": "Question",
          name: "Who is the promoter of Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars by SSD Housing is officially promoted by Vinra Estates.",
          },
        },
        {
          "@type": "Question",
          name: "Are there 4 BHK villas in North Bangalore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Under The Stars by SSD Housing offers 67 independent 4 BHK gated community villas in Rajankunte, North Bangalore, starting from ₹2 Cr onwards.",
          },
        },
        {
          "@type": "Question",
          name: "What amenities are available at Under The Stars?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Verified amenities include a community clubhouse with gymnasium, rooftop swimming pool, co-working space and library, half basketball court, practice cricket pitch, pickleball and badminton courts, jogging tracks, children's play area with zipline and adventure climbing wall, mini golf putting green, outdoor workstation, agility pet park, and a central landscaped park.",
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
