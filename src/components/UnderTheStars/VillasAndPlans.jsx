"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Layers,
  FileText,
  ArrowRight,
  Images,
} from "lucide-react";
import { VILLA_FLOOR_PLANS, ARCHITECTURE_GALLERY } from "./villaData";
import UnderTheStarsEnquiry from "./UnderTheStarsEnquiry";

const CURATED_TIER_META = [
  {
    id: "sites-59-60",
    tier: "Classic 30×40 Series",
    rangeLabel: "2,519 – 3,005 Sq.Ft. Range",
  },
  {
    id: "site-28",
    tier: "Signature Estate Series",
    rangeLabel: "4,149 – 4,736 Sq.Ft. Range",
  },
];

const CURATED_FLOOR_PLANS = CURATED_TIER_META.map((meta) => {
  const match = VILLA_FLOOR_PLANS.find((p) => p.id === meta.id);
  return match ? { ...match, ...meta } : null;
}).filter(Boolean);

const GALLERY_SUBHEADINGS = {
  "Grand Community Entrance Gate":
    "Exterior Architecture • Welcoming gated arrival landmark",
  "Signature 3-Level Villa Facade":
    "Exterior Architecture • Contemporary 4 BHK G+2 elevation with terraces",
  "Boutique Villa Streetscape":
    "Exterior Architecture • Landscaped residential avenue view",
  "Aerial View of Villa Enclave":
    "Exterior Architecture • 6-acre villa enclave with 55% open space",
  "Home-Bar Concept":
    "Villa Interiors • Private hosting & entertainment lounge concept",
};

const FEATURED_GALLERY = ARCHITECTURE_GALLERY.slice(0, 5).map((item) => ({
  ...item,
  subheading:
    GALLERY_SUBHEADINGS[item.title] || `${item.cat} • Under The Stars Brochure`,
}));

export default function VillasAndPlans() {
  const [galleryLightboxIdx, setGalleryLightboxIdx] = useState(null);
  const [plansUnlocked, setPlansUnlocked] = useState(false);

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState("");
  const [enquiryType, setEnquiryType] = useState("Floor Plans");
  const [enquiryHeading, setEnquiryHeading] = useState("Request Villa Details");
  const [enquiryDesc, setEnquiryDesc] = useState(
    "Connect with Vinra Estates for official pricing, unit availability & CAD floor plans."
  );

  const openEnquiry = (
    configText,
    type = "Floor Plans",
    headingText = "Request Villa Details",
    descText = "Connect with Vinra Estates for official pricing, unit availability & CAD floor plans."
  ) => {
    setSelectedConfig(configText);
    setEnquiryType(type);
    setEnquiryHeading(headingText);
    setEnquiryDesc(descText);
    setEnquiryOpen(true);
  };

  return (
    <>
      {/* ================= 7. VILLA CONFIGURATIONS (CURATED REPRESENTATIVE FLOOR PLANS) ================= */}
      <section
        id="villa-plans"
        className="bg-[#0b1322] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 text-white scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-tight">
              Under The Stars Villa Floor Plans
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Preview 2 representative 4 BHK G+2 independent villa layouts spanning
              Ground, First, and Second levels with private terraces, or download
              the complete 67-villa architectural floor plan dossier.
            </p>
          </div>

          {/* 2 REPRESENTATIVE FLOOR PLAN CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {CURATED_FLOOR_PLANS.map((plan) => {
              const isBlurred = plan.id === "site-28" && !plansUnlocked;
              return (
                <article
                  key={plan.id}
                  className="rounded-2xl bg-[#101c30] border border-white/10 overflow-hidden flex flex-col justify-between hover:border-[#c9a65b]/50 transition"
                >
                  <div>
                    {/* ACTUAL BROCHURE FLOOR PLAN THUMBNAIL */}
                    <div
                      onClick={() =>
                        isBlurred &&
                        openEnquiry(
                          `${plan.tier} — ${plan.title} (${plan.plotSize}, ${plan.totalArea})`,
                          "Floor Plans"
                        )
                      }
                      className={`relative aspect-[16/10] w-full bg-[#FAF7F2] overflow-hidden ${isBlurred ? "cursor-pointer" : ""
                        }`}
                    >
                      <Image
                        src={plan.img}
                        alt={`Under The Stars 4 BHK villa floor plan — ${plan.tier} (${plan.plotSize}, ${plan.totalArea})`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`object-contain p-3 transition-all duration-500 ${isBlurred ? "blur-[6px] scale-[1.02]" : "blur-0 scale-100"
                          }`}
                      />
                      <span className="absolute top-3 left-3 z-10 rounded-full bg-[#0b1322]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#e6c884] shadow">
                        {plan.tier}
                      </span>
                    </div>

                    {/* EXACT DIMENSIONS & AREA SPECS */}
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                        <div>

                          <h3 className="mt-1 uts-serif text-2xl sm:text-3xl font-semibold text-white">
                            {plan.totalArea}
                          </h3>
                        </div>

                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Maximize2 size={13} className="text-[#c9a65b]" />
                          Dimensions: <strong className="text-white">{plan.plotSize}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Layers size={13} className="text-[#c9a65b]" />4 BHK G+2
                        </span>
                      </div>


                    </div>
                  </div>

                  <div className="px-6 pb-6 flex gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry(
                          `${plan.tier} — ${plan.title} (${plan.plotSize}, ${plan.totalArea})`,
                          "Floor Plans"
                        )
                      }
                      className="flex-1 rounded-xl bg-[#c9a65b] hover:bg-[#d8b872] py-2.5 text-xs font-bold text-[#091220] transition cursor-pointer"
                    >
                      Get Price &amp; Plan
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CLEAN CTA BANNER TO UNLOCK REMAINING VILLA PLANS */}
          <div className="mt-12 max-w-4xl mx-auto rounded-3xl border border-[#c9a65b]/35 bg-gradient-to-br from-[#132038] to-[#0d1729] p-7 sm:p-10 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#c9a65b]/15 border border-[#c9a65b]/40 text-[#e6c884]">
              <FileText size={20} />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#c9a65b]">
              Private Architectural Folio
            </p>
            <h3 className="mt-2 uts-serif text-2xl sm:text-3xl font-semibold text-white">
              Unlock all Custom Villa Floor Plans
            </h3>
            <p className="mt-2.5 mx-auto max-w-2xl text-sm text-slate-300 leading-relaxed">
              Shown above are 2 signature layouts—our complete villa enclave
              features bespoke corner, east/west-facing, and garden-front layouts.
              Request your personal CAD dossier to inspect and download every villa plan.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  openEnquiry(
                    "67 Villa Floor Plans",
                    "Floor Plans",
                    "Download 67 Villa Floor Plans",
                    "Tell us where to send your curated folio of 67 bespoke CAD villa floor plans & official brochure."
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a65b] hover:bg-[#d8b872] px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[1.5px] text-[#091220] shadow-lg transition cursor-pointer"
              >
                Download All Floor Plans
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 8. ARCHITECTURE & GALLERY ================= */}
      <section
        id="interiors"
        className="bg-[#FAF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
              Architecture &amp; Design Concepts
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl font-semibold text-[#0b1322]">
              Spaces Crafted Around Everyday Rituals.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Explore original exterior elevations, interior design concepts,
              living and dining sanctuaries, bespoke kitchens, private terraces,
              clubhouse views, and landscaped outdoor spaces from the Under The
              Stars brochure.
            </p>
          </div>

          {/* STARTING 5 CURATED EDITORIAL IMAGES (2 + 3 BALANCED GRID) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {FEATURED_GALLERY.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? "md:col-span-7 aspect-[16/10]"
                  : idx === 1
                    ? "md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[280px]"
                    : "md:col-span-4 aspect-[16/10]";

              return (
                <div
                  key={`${item.cat}-${item.src}-${idx}`}
                  onClick={() => setGalleryLightboxIdx(idx)}
                  className={`${spanClass} group relative overflow-hidden rounded-2xl bg-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer`}
                >
                  <Image
                    src={item.src}
                    alt={`${item.title} — Under The Stars by SSD Housing in North Bangalore`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
                    <div>
                      <h3 className="uts-serif text-xl sm:text-2xl font-semibold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] font-normal text-[#e6c884]/95 leading-snug">
                        {item.subheading}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm opacity-80 group-hover:opacity-100 transition">
                      <Expand size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA FOR COMPLETE HIGH-RES PHOTO LOOKBOOK */}
          <div className="mt-12 max-w-4xl mx-auto rounded-3xl border border-[#d9c7ae] bg-white p-7 sm:p-10 text-center shadow-sm">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#0b1322] text-[#e6c884]">
              <Images size={20} />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#9b7631]">
              Complete Visual Lookbook
            </p>
            <h3 className="mt-2 uts-serif text-2xl sm:text-3xl font-semibold text-[#0b1322]">
              Experience Every Room Before You Visit
            </h3>
            <p className="mt-2.5 mx-auto max-w-2xl text-sm text-stone-600 leading-relaxed">
              You’ve glimpsed 5 curated highlights above. Unlock our full
              high-resolution lookbook to view &amp; download every interior
              rendering—bedrooms, modular kitchens, dining lounges, private
              terraces, rooftop clubhouse, and landscaped courts.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  openEnquiry(
                    "All Gallery Images & Brochure",
                    "Download Brochure",
                    "Download Complete Visual Lookbook",
                    "Tell us where to send the high-resolution Under The Stars photo collection featuring bedrooms, kitchens, clubhouse & private terraces."
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0b1322] hover:bg-[#192842] px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[1.5px] text-[#e6c884] shadow-lg transition cursor-pointer"
              >
                Unlock &amp; Download All Photos
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY LIGHTBOX */}
      {galleryLightboxIdx !== null && FEATURED_GALLERY[galleryLightboxIdx] && (
        <div
          onClick={() => setGalleryLightboxIdx(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setGalleryLightboxIdx(null)}
            aria-label="Close gallery lightbox"
            className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b1322] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryLightboxIdx(
                (galleryLightboxIdx - 1 + FEATURED_GALLERY.length) %
                FEATURED_GALLERY.length
              );
            }}
            aria-label="Previous gallery image"
            className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0b1322] shadow-xl cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-black border border-white/15 shadow-2xl"
          >
            <div className="relative h-[70vh] w-full">
              <Image
                src={FEATURED_GALLERY[galleryLightboxIdx].src}
                alt={`${FEATURED_GALLERY[galleryLightboxIdx].title} — Under The Stars Rajankunte, Bangalore`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="bg-[#0b1322] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="uts-serif text-lg sm:text-xl font-semibold">
                  {FEATURED_GALLERY[galleryLightboxIdx].title}
                </p>
                <p className="text-xs text-[#e6c884]">
                  {FEATURED_GALLERY[galleryLightboxIdx].subheading}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-300">
                  {galleryLightboxIdx + 1} / {FEATURED_GALLERY.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setGalleryLightboxIdx(null);
                    openEnquiry(
                      "All Gallery Images & Brochure",
                      "Download Brochure",
                      "Download Complete Visual Lookbook",
                      "Tell us where to send the high-resolution Under The Stars photo collection featuring bedrooms, kitchens, clubhouse & private terraces."
                    );
                  }}
                  className="rounded-xl bg-[#c9a65b] px-4 py-2 text-xs font-bold text-[#091220] cursor-pointer"
                >
                  Download All Photos
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryLightboxIdx(
                (galleryLightboxIdx + 1) % FEATURED_GALLERY.length
              );
            }}
            aria-label="Next gallery image"
            className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0b1322] shadow-xl cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}

      <UnderTheStarsEnquiry
        open={enquiryOpen}
        setOpen={setEnquiryOpen}
        variant="popup"
        heading={enquiryHeading}
        description={enquiryDesc}
        buttonText="GET PROJECT DETAILS"
        defaultConfig={selectedConfig}
        defaultEnquiryType={enquiryType}
        onSuccess={() => setPlansUnlocked(true)}
      />
    </>
  );
}
