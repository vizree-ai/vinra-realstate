"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Building2,
  Trophy,
  Sparkles,
  Trees,
  Users,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

const amenityCategories = [
  {
    id: "clubhouse",
    label: "Clubhouse & Indoor Recreation",
    icon: Building2,
    code: "06 / The Clubhouse",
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
    code: "07 / Sport & Recreation",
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
    code: "08 / For Younger Residents",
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
    code: "09–10 / Outdoors & Leisure",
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

const specSections = [
  {
    id: "structure",
    title: "Structure",
    badge: "Included",
    items: [
      { text: "RCC framed structure – Zone 2 seismic compliance.", type: "Included" },
      { text: "Solid cement block masonry for external and internal walls.", type: "Included" },
      { text: "Anti-termite treatment below ground floor.", type: "Included" },
    ],
  },
  {
    id: "flooring",
    title: "Flooring",
    badge: "Included",
    items: [
      { text: "Living, dining, kitchen: vitrified tiles.", type: "Included" },
      { text: "Master bedroom: wood-finish vitrified tiles.", type: "Included" },
      { text: "Other bedrooms: vitrified tiles.", type: "Included" },
      { text: "Staircase: leather-finish granite.", type: "Included" },
      { text: "Balcony and utility: anti-skid tiles.", type: "Included" },
      { text: "Bathrooms: vitrified floor tiles and wall dado.", type: "Included" },
      { text: "Terrace: clay tiles and screed.", type: "Included" },
      { text: "Car parking: granite / stone pavers.", type: "Included" },
    ],
  },
  {
    id: "doors-windows",
    title: "Doors & Windows",
    badge: "Included",
    items: [
      { text: "Main door: 8 ft wood-finish engineered door and frame.", type: "Included" },
      { text: "Internal doors: 8 ft engineered door and frame.", type: "Included" },
      { text: "Terrace doors: engineered door and frame.", type: "Included" },
      { text: "Door fittings: Dorset / Archis / equivalent.", type: "Included" },
      { text: "Main-door digital biometric lock: Yale / equivalent.", type: "Included" },
      { text: "UPVC windows.", type: "Included" },
      { text: "Internal staircase and balcony: MS handrail; private terrace: MS handrail and parapet wall.", type: "Included" },
    ],
  },
  {
    id: "kitchen-utility",
    title: "Kitchen & Utility",
    badge: "Included & Provisions",
    items: [
      { text: "Utility CP fittings: Grohe / equivalent.", type: "Included" },
      { text: "Chimney exhaust provision & electrical hob-point provision.", type: "Provision" },
      { text: "Dishwasher, washing-machine & dryer provisions.", type: "Provision" },
      { text: "Water-purifier provision with drain out.", type: "Provision" },
      { text: "Gas-connection provision from utility & geyser point in utility.", type: "Provision" },
    ],
  },
  {
    id: "bathrooms",
    title: "Bathrooms",
    badge: "Included & Provisions",
    items: [
      { text: "CP fittings & sanitaryware: Kohler / Grohe / equivalent.", type: "Included" },
      { text: "Mixer divertor & granite counter for wash basin in master bathroom.", type: "Included" },
      { text: "Exhaust-fan provision across bathrooms.", type: "Provision" },
    ],
  },
  {
    id: "electrical",
    title: "Electrical",
    badge: "Included & Provisions",
    items: [
      { text: "3-phase power supply; switches & sockets: Legrand / Panasonic / equivalent.", type: "Included" },
      { text: "Fire-retardant low-smoke copper wire: Polycab / Havells / equivalent.", type: "Included" },
      { text: "TV-point provision in living; TV electrical point in family & master bedroom.", type: "Provision" },
      { text: "Air-conditioner provision in bedrooms; geyser points in bathrooms.", type: "Provision" },
      { text: "Data points and provision in living, first floor and second floor.", type: "Provision" },
      { text: "Inverter provision for lighting, fans and TV.", type: "Provision" },
      { text: "24-hour power backup for common areas, amenities, clubhouse, WTP, STP and common-area lighting.", type: "Included" },
    ],
  },
  {
    id: "automation",
    title: "Home Automation",
    badge: "Included & Upgrades",
    items: [
      { text: "Light-control automation: living and dining.", type: "Included" },
      { text: "Bluetooth speaker: kitchen and master bedroom.", type: "Included" },
      { text: "Video door-phone provision for main door.", type: "Provision" },
      { text: "Automation-upgrade provision for the entire house.", type: "Provision" },
      { text: "Home elevator: provision only; installation at additional cost.", type: "Additional Cost" },
      { text: "Heat pump: provision; at purchaser's cost.", type: "Additional Cost" },
    ],
  },
  {
    id: "parking",
    title: "Parking",
    badge: "Included",
    items: [
      { text: "Two covered parking spaces (as depicted in villa site layouts).", type: "Included" },
      { text: "Electrical charging points for cars.", type: "Provision" },
      { text: "Car parking flooring in granite / stone pavers.", type: "Included" },
    ],
  },
  {
    id: "security",
    title: "Security",
    badge: "Included",
    items: [
      { text: "Security cabin near the entrance gate.", type: "Included" },
      { text: "CCTV at high-security zones.", type: "Included" },
      { text: "Main-door digital biometric lock (Yale / equivalent) & video door-phone provision.", type: "Included" },
    ],
  },
  {
    id: "sustainability",
    title: "Sustainability",
    badge: "Infrastructure & Eco",
    items: [
      { text: "Solar-water provision for all bathrooms.", type: "Provision" },
      { text: "Community rainwater harvesting system.", type: "Included" },
      { text: "Centralised underground sump with Water Treatment Plant (WTP).", type: "Included" },
      { text: "Sewage treatment plant (STP) and high pneumatic water supply system.", type: "Included" },
    ],
  },
];

export default function AmenitiesAndSpecs() {
  const [activeAmenity, setActiveAmenity] = useState(0);
  const [openSpecIds, setOpenSpecIds] = useState(["structure", "automation"]);

  const toggleSpec = (id) => {
    setOpenSpecIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
                  alt={currentAmenity.label}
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
                        alt={`${currentAmenity.label} visual`}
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
                        alt={`${currentAmenity.label} pet park visual`}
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

      {/* ================= 10. SPECIFICATIONS ACCORDION ================= */}
      <section
        id="specifications"
        className="bg-[#FAF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
              11 / Specifications
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl font-semibold text-[#0b1322]">
              Thoughtful Details. Quality Finishes.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto">
              Every specification is drawn directly from the official brochure,
              distinguishing included features from pre-wired provisions and
              purchaser-cost options.
            </p>

            {/* LEGEND */}
            <div className="mt-5 flex flex-wrap justify-center gap-3 text-[11px] font-semibold">
              <span className="rounded-full bg-emerald-100 text-emerald-900 px-3 py-1">
                Included Specification
              </span>
              <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1">
                Pre-Wired / Structural Provision
              </span>
              <span className="rounded-full bg-stone-200 text-stone-800 px-3 py-1">
                Optional / Purchaser Cost
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {specSections.map((sec) => {
              const isOpen = openSpecIds.includes(sec.id);
              return (
                <div
                  key={sec.id}
                  className="rounded-2xl border border-stone-200/90 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleSpec(sec.id)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-stone-50/70 transition"
                  >
                    <div className="flex items-center gap-3">
                      <h3 className="uts-serif text-xl sm:text-2xl font-semibold text-[#0b1322]">
                        {sec.title}
                      </h3>
                      <span className="hidden sm:inline-block rounded-full bg-[#FAF7F2] border border-stone-200 px-2.5 py-0.5 text-[11px] font-medium text-stone-600">
                        {sec.badge}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-stone-500 transition-transform ${
                        isOpen ? "rotate-180 text-[#9b7631]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 border-t border-stone-100 space-y-2.5">
                      {sec.items.map((item, i) => {
                        const pillStyle =
                          item.type === "Additional Cost"
                            ? "bg-stone-200 text-stone-800"
                            : item.type === "Provision"
                              ? "bg-amber-100 text-amber-900"
                              : "bg-emerald-100 text-emerald-900";
                        return (
                          <div
                            key={i}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-stone-700 py-1 border-b border-stone-100 last:border-b-0"
                          >
                            <span>{item.text}</span>
                            <span
                              className={`shrink-0 self-start sm:self-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${pillStyle}`}
                            >
                              {item.type}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
