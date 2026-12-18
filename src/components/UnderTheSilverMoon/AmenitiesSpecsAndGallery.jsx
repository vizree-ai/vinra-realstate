"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Expand,
  HeartHandshake,
  X,
} from "lucide-react";
import {
  AMENITY_ZONES,
  SILVER_MOON_GALLERY,
  SPECIFICATION_GROUPS,
} from "./silverMoonData";

const ZONE_ICONS = {
  clubhouse: Building2,
  "active-living": Dumbbell,
  wellness: HeartHandshake,
};

const GALLERY_CATS = [
  "All",
  "Night-time Hero Architecture",
  "Villa Exteriors",
  "Community Streets",
  "Architecture & Landscape",
  "Living Room",
  "Family Lounge",
  "Primary Bedrooms",
  "Walk-in Wardrobes",
  "Guest Bedrooms",
  "Amenities",
  "Location Map",
];

export default function AmenitiesSpecsAndGallery() {
  const [openSpecs, setOpenSpecs] = useState([
    "structure",
    "doors-windows",
    "bathrooms",
  ]);
  const [galleryCat, setGalleryCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const toggleSpec = (id) => {
    setOpenSpecs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleGallery = useMemo(() => {
    if (galleryCat === "All") return SILVER_MOON_GALLERY;
    return SILVER_MOON_GALLERY.filter((g) => g.cat === galleryCat);
  }, [galleryCat]);

  return (
    <>
      {/* ================= 11. AMENITIES (POWDER SKY PASTEL) ================= */}
      <section
        id="amenities"
        className="bg-gradient-to-b from-[#EEF3FA] to-[#F3EFF8] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
              The Elements • Community Lifestyle
            </p>
            <h2 className="mt-2 utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746]">
              Experiences Beyond Your Home.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5670] leading-relaxed">
              From a rooftop terrace swimming pool and active sports courts to
              meditation pavilions and safe kids&apos; play decks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {AMENITY_ZONES.map((zone) => {
              const Icon = ZONE_ICONS[zone.id] || Building2;
              return (
                <article
                  key={zone.id}
                  className="rounded-3xl bg-white border border-[#E2DBE8] overflow-hidden shadow-xs flex flex-col justify-between hover:border-[#C49A52]/60 transition"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F3F6]">
                      <Image
                        src={zone.image}
                        alt={zone.category}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-2.5 text-[#B68B40] text-[11px] font-semibold uppercase tracking-[2px]">
                        <Icon size={15} />
                        <span>{zone.eyebrow}</span>
                      </div>
                      <h3 className="mt-2 utsm-serif text-2xl font-semibold text-[#1E2746] leading-snug">
                        {zone.category}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#4D5670] leading-relaxed">
                        {zone.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[#F0ECF5] pt-4">
                        {zone.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#1E2746]"
                          >
                            <CheckCircle2
                              size={15}
                              className="text-[#C94A7C] shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 12. SPECIFICATIONS (WARM SAND / PEARL PASTEL) ================= */}
      <section
        id="specifications"
        className="bg-[#FBF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#EAE0D2] scroll-mt-16"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
              Material &amp; Craft Standards
            </p>
            <h2 className="mt-2 utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746]">
              Designed With Thoughtful Details.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5670]">
              Detailed brochure specifications distinguishing installed
              finishes, pre-wired provisions and optional purchaser-cost items.
            </p>

            {/* PASTEL DISTINCTION LEGEND */}
            <div className="mt-5 flex flex-wrap justify-center gap-2.5 text-[11px] font-semibold">
              <span className="rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-900 px-3.5 py-1">
                Installed Feature
              </span>
              <span className="rounded-full bg-[#EEF3FA] border border-[#D4E0F2] text-[#1E2746] px-3.5 py-1">
                Provision
              </span>
              <span className="rounded-full bg-[#FDF3F6] border border-[#ECCAD8] text-[#9D2E59] px-3.5 py-1">
                Purchaser Cost
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {SPECIFICATION_GROUPS.map((group) => {
              const isOpen = openSpecs.includes(group.id);
              return (
                <div
                  key={group.id}
                  className="rounded-2xl border border-[#EAE0D2] bg-white overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleSpec(group.id)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8FC] transition cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="utsm-serif text-xl sm:text-2xl font-semibold text-[#1E2746]">
                        {group.title}
                      </h3>
                      <span className="rounded-full bg-[#FAF9FB] border border-[#E2DBE8] px-3 py-0.5 text-[11px] font-medium text-[#4D5670]">
                        {group.summaryTag}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-[#6B738D] shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-[#B68B40]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 border-t border-[#F4EFE8] space-y-2.5">
                      {group.items.map((item) => {
                        const badgeClass =
                          item.type === "Purchaser Cost"
                            ? "bg-[#FDF3F6] text-[#9D2E59] border-[#ECCAD8]"
                            : item.type.includes("Provision")
                              ? "bg-[#EEF3FA] text-[#1E2746] border-[#D4E0F2]"
                              : "bg-emerald-50 text-emerald-900 border-emerald-200";
                        return (
                          <div
                            key={item.text}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-1.5 border-b border-[#F7F3ED] last:border-b-0 text-sm text-[#3D4560]"
                          >
                            <span>{item.text}</span>
                            <span
                              className={`shrink-0 self-start sm:self-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${badgeClass}`}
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

      {/* ================= 14. PROJECT GALLERY (CATEGORIZED LIGHT PEARL GRID + LIGHTBOX) ================= */}
      <section
        id="gallery"
        className="bg-[#FAF9FB] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
              Project Gallery
            </p>
            <h2 className="mt-2 utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746]">
              Every Perspective, From Moonlit Gate to Private Suite.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5670]">
              Curated visuals directly from the 23-page Under The Silver Moon
              brochure. Filter by architectural realm or click any view to
              enlarge.
            </p>
          </div>

          {/* CATEGORY FILTER PILLS */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {GALLERY_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryCat(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  galleryCat === cat
                    ? "bg-[#1E2746] text-[#F4D99E] shadow"
                    : "bg-white text-[#4D5670] border border-[#E2DBE8] hover:bg-[#F3EFF8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* RESPONSIVE ASYMMETRIC EDITORIAL GRID */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {visibleGallery.map((item, idx) => {
              const spanClass =
                idx % 5 === 0
                  ? "md:col-span-7 aspect-[16/10]"
                  : idx % 5 === 1
                    ? "md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[280px]"
                    : "md:col-span-4 aspect-[16/10]";

              return (
                <div
                  key={`${item.cat}-${item.src}-${idx}`}
                  onClick={() => setLightboxIdx(idx)}
                  className={`${spanClass} group relative overflow-hidden rounded-3xl bg-white border border-[#E2DBE8] shadow-xs hover:shadow-xl transition-all duration-300 cursor-zoom-in`}
                >
                  <Image
                    src={item.src}
                    alt={`${item.title} — Under The Silver Moon`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151D38]/82 via-[#151D38]/15 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2 text-white">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#F4D99E]">
                        {item.cat}
                      </p>
                      <h3 className="utsm-serif text-lg sm:text-xl font-medium leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm opacity-80 group-hover:opacity-100 transition">
                      <Expand size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY LIGHTBOX */}
      {lightboxIdx !== null && visibleGallery[lightboxIdx] && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#151D38]/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery preview"
            className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1E2746] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + visibleGallery.length) %
                  visibleGallery.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#1E2746] shadow-xl cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-white border border-[#E2DBE8] shadow-2xl"
          >
            <div className="relative h-[72vh] w-full bg-[#FAF9FB]">
              <Image
                src={visibleGallery[lightboxIdx].src}
                alt={visibleGallery[lightboxIdx].title}
                fill
                sizes="100vw"
                className="object-contain p-2"
              />
            </div>
            <div className="bg-[#FAF8FC] border-t border-[#E2DBE8] px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#B68B40]">
                  {visibleGallery[lightboxIdx].cat}
                </p>
                <p className="utsm-serif text-lg sm:text-xl font-semibold text-[#1E2746]">
                  {visibleGallery[lightboxIdx].title}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#6B738D]">
                {lightboxIdx + 1} / {visibleGallery.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % visibleGallery.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#1E2746] shadow-xl cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </>
  );
}
