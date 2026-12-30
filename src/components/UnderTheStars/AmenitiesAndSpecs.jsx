"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Building2,
  Trophy,
  Sparkles,
  Trees,
  Users,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Cpu,
  CarFront,
  FileSpreadsheet,
  ArrowRight,
} from "lucide-react";
import UnderTheStarsEnquiry from "./UnderTheStarsEnquiry";

const amenityCategories = [
  {
    id: "clubhouse",
    label: "Clubhouse & Indoor Recreation",
    icon: Building2,
    code: "The Clubhouse",
    subtitle:
      "A fully equipped community clubhouse anchoring recreation and daily social connection.",
    image: "/under-the-stars/amenity-clubhouse.webp",
    items: [
      "Fully equipped gymnasium",
      "Multi-purpose hall",
      "Rooftop swimming pool",
      "Indoor games",
      "Table tennis",
      "Carrom",
      "Chess",
      "PlayStation",
      "Co-working space",
      "Library",
    ],
  },
  {
    id: "sports",
    label: "Fitness & Sports",
    icon: Trophy,
    code: "Sport & Recreation",
    subtitle:
      "An outdoor sports arena bringing quick practice sessions and evening matches right inside the community.",
    image: "/under-the-stars/amenity-sports-arena.webp",
    items: [
      "Half basketball court",
      "Practice cricket pitch",
      "Pickleball court",
      "Badminton court",
      "Jogging tracks",
      "Fully equipped gymnasium (Clubhouse)",
    ],
  },
  {
    id: "family",
    label: "Family & Kids",
    icon: Sparkles,
    code: "For Younger Residents",
    subtitle:
      "Active outdoor play areas crafted around slides, climbing adventures, and open skies.",
    image: "/under-the-stars/amenity-kids-play.webp",
    secondaryImage: "/under-the-stars/amenity-adventure-wall.webp",
    items: [
      "Children's play area (slides, swings & spring riders)",
      "20-metre rope climbing and balancing course",
      "Interactive kids zone",
      "Zipline",
      "Adventure climbing-wall concept",
    ],
  },
  {
    id: "outdoor",
    label: "Outdoor Living",
    icon: Trees,
    code: "Outdoors & Leisure",
    subtitle:
      "Shaded workspaces, putting greens, and dedicated pet spaces designed for everyday outdoor rituals.",
    image: "/under-the-stars/amenity-outdoor-workstation.webp",
    secondaryImage: "/under-the-stars/amenity-mini-golf.webp",
    tertiaryImage: "/under-the-stars/amenity-pet-park.webp",
    items: [
      "Outdoor workstation with shaded seating for reading, studying & remote work",
      "Mini golf landscaped putting green",
      "Pet park with agility features, open play areas, soft sand flooring & shaded owner seating",
    ],
  },
  {
    id: "community",
    label: "Community Spaces",
    icon: Users,
    code: "Shared Landscapes",
    subtitle:
      "Arrival waterscapes, landscaped gardens, and tree-lined avenues uniting the enclave.",
    image: "/under-the-stars/amenity-water-feature.webp",
    secondaryImage: "/under-the-stars/boulevard-avenue.webp",
    items: [
      "Arrival sculptural water feature",
      "Landscaped gardens & central green park",
      "Jogging tracks & paved internal avenues",
      "Designer landscaping across common areas",
    ],
  },
];

const specHighlights = [
  {
    icon: Layers,
    title: "Structure & Finishes",
    summary:
      "Zone 2 seismic RCC framed structure, vitrified living flooring, wood-finish master tiles & UPVC windows.",
  },
  {
    icon: ShieldCheck,
    title: "Doors, Bath & Fittings",
    summary:
      "8 ft engineered main door with Yale biometric lock, Kohler / Grohe bathroom fittings & Dorset hardware.",
  },
  {
    icon: Cpu,
    title: "Smart & Electrical",
    summary:
      "Legrand / Panasonic switches, Polycab wiring, living/dining light automation & Bluetooth audio.",
  },
  {
    icon: CarFront,
    title: "Parking & Eco Infra",
    summary:
      "Two covered car bays with EV charging provision, STP, WTP, rainwater harvesting & 24h common backup.",
  },
];

export default function AmenitiesAndSpecs() {
  const [activeAmenity, setActiveAmenity] = useState(0);
  const [specEnquiryOpen, setSpecEnquiryOpen] = useState(false);

  const currentAmenity = amenityCategories[activeAmenity];

  return (
    <>
      {/* ================= 9. LIFESTYLE & AMENITIES ================= */}
      <section
        id="amenities"
        className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
              Lifestyle &amp; Amenities
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#0b1322]">
              Every Day Comes With Something More.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
              Curated community spaces across the clubhouse, outdoor courts,
              children&apos;s play trails, landscaped putting green, and pet park—all
              confirmed in the Under The Stars brochure.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {amenityCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveAmenity(idx)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                    activeAmenity === idx
                      ? "bg-[#0b1322] text-[#e6c884] shadow-md"
                      : "bg-[#FAF7F2] text-stone-700 border border-stone-200 hover:bg-stone-100"
                  }`}
                >
                  <Icon size={15} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl bg-[#FAF7F2] border border-stone-200/80 overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col gap-3">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
                <Image
                  src={currentAmenity.image}
                  alt={`Under The Stars clubhouse and community amenities — ${currentAmenity.label} in Rajankunte, North Bangalore`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              {(currentAmenity.secondaryImage || currentAmenity.tertiaryImage) && (
                <div
                  className={`grid gap-3 ${
                    currentAmenity.tertiaryImage ? "grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {currentAmenity.secondaryImage && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
                      <Image
                        src={currentAmenity.secondaryImage}
                        alt={`Under The Stars community amenities — ${currentAmenity.label} view`}
                        fill
                        loading="lazy"
                        sizes="350px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  {currentAmenity.tertiaryImage && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
                      <Image
                        src={currentAmenity.tertiaryImage}
                        alt="Under The Stars agility pet park and outdoor community amenities in Rajankunte"
                        fill
                        loading="lazy"
                        sizes="350px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 p-7 sm:p-10 bg-white flex flex-col justify-center">
              <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#9b7631]">
                {currentAmenity.code}
              </p>
              <h3 className="mt-2 uts-serif text-3xl font-semibold text-[#0b1322]">
                {currentAmenity.label}
              </h3>
              <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                {currentAmenity.subtitle}
              </p>

              <ul className="mt-6 space-y-2.5">
                {currentAmenity.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#0b1322]"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#9b7631] shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 10. SPECIFICATIONS (CONCISE HIGHLIGHTS + UNLOCK FULL SHEET) ================= */}
      <section
        id="specifications"
        className="bg-[#FAF7F2] py-18 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
              Specifications
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl font-semibold text-[#0b1322]">
              Thoughtful Details. Quality Finishes.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600">
              Engineered for longevity with trusted architectural brands across every level.
            </p>
          </div>

          {/* 4 DIRECT HIGHLIGHT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {specHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs hover:border-[#c9a65b]/60 transition"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b1322] text-[#e6c884]">
                    <Icon size={18} />
                  </div>
                  <h3 className="uts-serif text-xl font-semibold text-[#0b1322]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CLEVER CTA TO REQUEST FULL 10-SECTION SPEC BOOK */}
          <div className="mt-10 max-w-4xl mx-auto rounded-3xl border border-[#d9c7ae] bg-white p-6 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-center md:text-left max-w-xl">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[2.5px] text-[#9b7631]">
                <FileSpreadsheet size={14} /> Complete Architectural Specification Sheet
              </p>
              <h3 className="mt-1.5 uts-serif text-2xl sm:text-3xl font-semibold text-[#0b1322]">
                Want Every Detail, Brand &amp; Provision?
              </h3>
              <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                Get the complete 10-point technical specification booklet—including
                kitchen provisions, home-lift upgrades, heat pump &amp; automation specs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSpecEnquiryOpen(true)}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0b1322] hover:bg-[#192842] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[1.5px] text-[#e6c884] shadow-lg transition cursor-pointer"
            >
              <span>Download Full Specs</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <UnderTheStarsEnquiry
        open={specEnquiryOpen}
        setOpen={setSpecEnquiryOpen}
        variant="popup"
        heading="Receive Complete Villa Specifications"
        description="Tell us where to send the official 10-point technical booklet covering every included material, fixture brand & optional upgrade."
        buttonText="Send Specification Sheet"
        defaultConfig="Complete 10-Point Villa Specifications"
        defaultEnquiryType="Download Brochure"
      />
    </>
  );
}
