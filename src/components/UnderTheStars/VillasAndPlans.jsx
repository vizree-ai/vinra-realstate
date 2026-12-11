"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Layers,
} from "lucide-react";
import { VILLA_FLOOR_PLANS, ARCHITECTURE_GALLERY } from "./villaData";
import UnderTheStarsEnquiry from "./UnderTheStarsEnquiry";

const FLOOR_PLAN_FILTERS = [
  { id: "all", label: "All Villa Sites (42 Layouts)" },
  { id: "boutique", label: "1,871 – 2,481 Sq.Ft." },
  { id: "classic", label: "2,519 – 3,005 Sq.Ft." },
  { id: "grand", label: "3,055 – 3,826 Sq.Ft." },
  { id: "estate", label: "4,149 – 4,736 Sq.Ft." },
];

const GALLERY_CATEGORIES = [
  "All",
  "Exterior Architecture",
  "Villa Interiors",
  "Living & Dining",
  "Bedrooms",
  "Kitchen",
  "Private Terraces",
  "Clubhouse",
  "Landscape & Outdoor Spaces",
];

export default function VillasAndPlans() {
  const [planGroup, setPlanGroup] = useState("all");
  const [showAllPlans, setShowAllPlans] = useState(false);
  const [planLightboxIdx, setPlanLightboxIdx] = useState(null);

  const [galleryCat, setGalleryCat] = useState("All");
  const [galleryLightboxIdx, setGalleryLightboxIdx] = useState(null);

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState("");
  const [enquiryType, setEnquiryType] = useState("Floor Plans");

  const filteredPlans = useMemo(() => {
    if (planGroup === "all") return VILLA_FLOOR_PLANS;
    return VILLA_FLOOR_PLANS.filter((p) => p.group === planGroup);
  }, [planGroup]);

  const visiblePlans =
    planGroup === "all" && !showAllPlans
      ? filteredPlans.slice(0, 9)
      : filteredPlans;

  const filteredGallery = useMemo(() => {
    if (galleryCat === "All") {
      // Deduplicate repeated images across categories in "All" view
      const seen = new Set();
      return ARCHITECTURE_GALLERY.filter((item) => {
        if (seen.has(item.src)) return false;
        seen.add(item.src);
        return true;
      });
    }
    return ARCHITECTURE_GALLERY.filter((item) => item.cat === galleryCat);
  }, [galleryCat]);

  const openEnquiry = (configText, type = "Floor Plans") => {
    setSelectedConfig(configText);
    setEnquiryType(type);
    setEnquiryOpen(true);
  };

  return (
    <>
      {/* ================= 7. VILLA CONFIGURATIONS (ACTUAL FLOOR PLANS) ================= */}
      <section
        id="villa-plans"
        className="bg-[#0b1322] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 text-white scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#c9a65b]">
              05 / Individual Villa Floor Plans (Sites 1–67)
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-tight">
              Homes That Give You More Space to Live.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Each villa configuration in Under The Stars features distinct plot
              dimensions and exact Floor-by-Floor areas across Ground, First, and
              Second levels with private terraces. Click any brochure floor plan
              sheet below to inspect full CAD room dimensions in high resolution.
            </p>
          </div>

          {/* SIZE TIER FILTERS */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {FLOOR_PLAN_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setPlanGroup(f.id);
                  setShowAllPlans(false);
                }}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  planGroup === f.id
                    ? "bg-[#c9a65b] text-[#091220] font-bold shadow-lg"
                    : "bg-white/5 text-slate-200 border border-white/15 hover:bg-white/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* INDIVIDUAL FLOOR PLAN CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePlans.map((plan, idx) => (
              <article
                key={plan.id}
                className="rounded-2xl bg-[#101c30] border border-white/10 overflow-hidden flex flex-col justify-between hover:border-[#c9a65b]/50 transition"
              >
                <div>
                  {/* ACTUAL BROCHURE FLOOR PLAN THUMBNAIL (CLICK TO LIGHTBOX) */}
                  <div
                    onClick={() => setPlanLightboxIdx(idx)}
                    className="relative aspect-[16/10] w-full bg-[#FAF7F2] cursor-zoom-in group overflow-hidden"
                  >
                    <Image
                      src={plan.img}
                      alt={`Under The Stars ${plan.title} 4 BHK Villa Floor Plan (${plan.plotSize}, ${plan.totalArea})`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#0b1322]/90 px-3 py-1 text-[11px] font-semibold text-[#e6c884] shadow">
                      <Expand size={12} /> Enlarge Plan
                    </span>
                  </div>

                  {/* EXACT DIMENSIONS & AREA SPECS */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3.5">
                      <div>
                        <p className="text-[11px] font-semibold tracking-widest uppercase text-[#c9a65b]">
                          {plan.title}
                        </p>
                        <h3 className="mt-1 uts-serif text-2xl font-semibold text-white">
                          {plan.totalArea}
                        </h3>
                      </div>
                      <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200">
                        {plan.totalSqm}
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-4 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 size={13} className="text-[#c9a65b]" />
                        Plot: <strong className="text-white">{plan.plotSize}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Layers size={13} className="text-[#c9a65b]" />4 BHK G+2
                      </span>
                    </div>

                    <dl className="mt-4 space-y-1.5 text-xs text-slate-300">
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-400 shrink-0">Ground Floor:</dt>
                        <dd className="text-right text-slate-100">{plan.gf}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-400 shrink-0">First Floor:</dt>
                        <dd className="text-right text-slate-100">{plan.ff}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-400 shrink-0">2nd Floor &amp; Terrace:</dt>
                        <dd className="text-right text-slate-100">{plan.sf}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPlanLightboxIdx(idx)}
                    className="flex-1 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 py-2.5 text-xs font-semibold text-white transition cursor-pointer"
                  >
                    View CAD Plan
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiry(`${plan.title} (${plan.plotSize}, ${plan.totalArea})`, "Price Details")
                    }
                    className="flex-1 rounded-xl bg-[#c9a65b] hover:bg-[#d8b872] py-2.5 text-xs font-bold text-[#091220] transition cursor-pointer"
                  >
                    Request Price
                  </button>
                </div>
              </article>
            ))}
          </div>

          {planGroup === "all" && filteredPlans.length > 9 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAllPlans((prev) => !prev)}
                className="rounded-full border border-[#c9a65b]/60 bg-white/5 hover:bg-[#c9a65b] hover:text-[#091220] px-8 py-3 text-sm font-semibold text-[#e6c884] transition cursor-pointer"
              >
                {showAllPlans
                  ? "Show Fewer Floor Plans"
                  : `View All ${filteredPlans.length} Individual Villa Plans`}
              </button>
            </div>
          )}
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

          {/* 8 BROCHURE GALLERY CATEGORIES */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryCat(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  galleryCat === cat
                    ? "bg-[#0b1322] text-[#e6c884] shadow"
                    : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ASYMMETRIC EDITORIAL IMAGE GRID */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {filteredGallery.map((item, idx) => {
              // Subtle editorial rhythm: feature every 4th card wider on desktop
              const spanClass =
                idx % 5 === 0
                  ? "md:col-span-7 aspect-[16/10]"
                  : idx % 5 === 1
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
                    alt={`${item.title} — Under The Stars 4 BHK Villas by SSD Housing`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2 text-white">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#e6c884]">
                        {item.cat}
                      </p>
                      <h3 className="uts-serif text-lg sm:text-xl font-medium leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition">
                      <Expand size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FLOOR PLAN LIGHTBOX */}
      {planLightboxIdx !== null && visiblePlans[planLightboxIdx] && (
        <div
          onClick={() => setPlanLightboxIdx(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setPlanLightboxIdx(null)}
            aria-label="Close floor plan view"
            className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b1322] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPlanLightboxIdx(
                (planLightboxIdx - 1 + visiblePlans.length) % visiblePlans.length
              );
            }}
            aria-label="Previous floor plan"
            className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0b1322] shadow-xl cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl rounded-3xl bg-white overflow-hidden shadow-2xl"
          >
            <div className="relative h-[72vh] w-full bg-[#FAF7F2]">
              <Image
                src={visiblePlans[planLightboxIdx].img}
                alt={`${visiblePlans[planLightboxIdx].title} Architectural Floor Plan`}
                fill
                sizes="100vw"
                className="object-contain p-3"
              />
            </div>
            <div className="bg-[#0b1322] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a65b]">
                  {visiblePlans[planLightboxIdx].title} • Plot:{" "}
                  {visiblePlans[planLightboxIdx].plotSize}
                </p>
                <p className="uts-serif text-xl font-semibold">
                  Total Area: {visiblePlans[planLightboxIdx].totalArea} (
                  {visiblePlans[planLightboxIdx].totalSqm})
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const p = visiblePlans[planLightboxIdx];
                  setPlanLightboxIdx(null);
                  openEnquiry(
                    `${p.title} (${p.plotSize}, ${p.totalArea})`,
                    "Floor Plans"
                  );
                }}
                className="rounded-xl bg-[#c9a65b] px-5 py-2.5 text-xs font-bold text-[#091220] cursor-pointer"
              >
                Request Details for {visiblePlans[planLightboxIdx].title}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPlanLightboxIdx((planLightboxIdx + 1) % visiblePlans.length);
            }}
            aria-label="Next floor plan"
            className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0b1322] shadow-xl cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}

      {/* GALLERY LIGHTBOX */}
      {galleryLightboxIdx !== null && filteredGallery[galleryLightboxIdx] && (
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
                (galleryLightboxIdx - 1 + filteredGallery.length) %
                  filteredGallery.length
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
            <div className="relative h-[72vh] w-full">
              <Image
                src={filteredGallery[galleryLightboxIdx].src}
                alt={filteredGallery[galleryLightboxIdx].title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="bg-[#0b1322] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#c9a65b]">
                  {filteredGallery[galleryLightboxIdx].cat}
                </p>
                <p className="uts-serif text-lg font-medium">
                  {filteredGallery[galleryLightboxIdx].title}
                </p>
              </div>
              <span className="text-xs text-slate-300">
                {galleryLightboxIdx + 1} / {filteredGallery.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryLightboxIdx(
                (galleryLightboxIdx + 1) % filteredGallery.length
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
        heading="Request Villa Details"
        description="Connect with Vinra Estates for official pricing, unit availability & CAD floor plans."
        buttonText="GET PROJECT DETAILS"
        defaultConfig={selectedConfig}
        defaultEnquiryType={enquiryType}
      />
    </>
  );
}
