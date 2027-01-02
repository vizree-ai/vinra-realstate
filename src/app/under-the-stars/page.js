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
  "Discover Under The Stars by SSD Housing in Rajankunte, North Bangalore. 67 premium 4 BHK G+2 villas starting from ₹2 Cr onwards across 6 acres with 55% open space. Explore plans & RERA details with Vinra Group.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Under The Stars",
    "Under The Stars by SSD Housing",
    "SSD Housing Under The Stars",
    "SSD Under The Stars Bangalore",
    "Under The Stars villas Rajankunte",
    "Under The Stars SSD Housing price",
    "SSD Housing villas in Bangalore",
    "Under The Stars Vinra Group",
    "4 BHK villas in Rajankunte Bangalore",
    "4 BHK G+2 villas North Bangalore",
    "RERA approved villas in North Bangalore",
    "Vinra Estates Under The Stars",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Vinra Group",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: HERO_IMAGE,
        width: 1239,
        height: 698,
        alt: "Under The Stars by SSD Housing luxury 4 BHK villas in Rajankunte, Bangalore",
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
          name: "Vinra Group",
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
      "@type": "Organization",
      "@id": `${PAGE_URL}#ssd-housing`,
      name: "SSD Housing",
      url: "https://www.ssdhousing.in/",
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}#vinra-group`,
      name: "Vinra Group",
      alternateName: "Vinra Estates",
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
      name: "Under The Stars by SSD Housing",
      alternateName: "Under The Stars",
      description:
        "Under The Stars by SSD Housing is a gated residential community of 67 private 4 BHK G+2 villas spanning 6 acres with 55% open space in Rajankunte, North Bangalore, promoted by Vinra Group.",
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
          name: "Developer",
          value: "SSD Housing",
        },
        {
          "@type": "PropertyValue",
          name: "Promoter",
          value: "Vinra Group (Vinra Estates)",
        },
        {
          "@type": "PropertyValue",
          name: "Configuration",
          value: "4 BHK G+2 Villas",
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
        name: "Under The Stars 4 BHK G+2 Villa",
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
      name: "Under The Stars by SSD Housing — 4 BHK G+2 Villas",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      image: HERO_IMAGE,
      mainEntity: { "@id": `${PAGE_URL}#residence` },
      provider: { "@id": `${PAGE_URL}#ssd-housing` },
      offeredBy: { "@id": `${SITE_URL}#vinra-group` },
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
            text: "Under The Stars by SSD Housing is a gated residential community of 67 private 4 BHK G+2 villas in Rajankunte, North Bangalore. Spread across 6 acres with 55% open space, the project is promoted by Vinra Group (Vinra Estates).",
          },
        },
        {
          "@type": "Question",
          name: "Where is Under The Stars by SSD Housing located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars by SSD Housing is located in Rajankunte, North Bangalore, just off State Highway SH-09. The community offers convenient access to Rajanukunte Railway Station, Marasandra Junction, Presidency University, New Manipal Hospital, and D-Mart.",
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
          name: "Is Under The Stars promoted by Vinra Group?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Under The Stars by SSD Housing is officially promoted by Vinra Group (Vinra Estates), which handles buyer advisory, floor plan requests, and scheduled site visits.",
          },
        },
        {
          "@type": "Question",
          name: "How many villas are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars comprises a total of 67 private 4 BHK G+2 villas across a 6-acre gated layout with 55% open space.",
          },
        },
        {
          "@type": "Question",
          name: "What is the configuration?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every home at Under The Stars is a 4 BHK G+2 villa spanning Ground, First, and Second levels with private terrace spaces, twin covered parking bays, and built-up areas ranging from 1,871 Sq.Ft. to 4,736 Sq.Ft.",
          },
        },
        {
          "@type": "Question",
          name: "What is the RERA registration number?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars is registered under Karnataka RERA with registration number PRM/KA/RERA/1251/472/PR/290126/008434.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under The Stars by SSD Housing villas start from ₹2 Cr onwards, varying by villa dimensions and unit availability. Submit the enquiry form on this page or reach Vinra Group via the Contact Us section to receive the verified price sheet.",
          },
        },
        {
          "@type": "Question",
          name: "How can I view floor plans?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can preview representative 4 BHK floor plans directly in the Villa Configurations section on this page, or request the complete 67-villa CAD floor plan dossier through the enquiry form.",
          },
        },
        {
          "@type": "Question",
          name: "How can I schedule a site visit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can schedule a guided site visit to Under The Stars in Rajankunte, Bangalore by clicking Book a Site Visit, submitting the enquiry form on this page, or reaching Vinra Group via the Contact Us section.",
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
