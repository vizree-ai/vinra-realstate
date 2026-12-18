"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Compass,
  Expand,
  FileText,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import {
  INTERIOR_SHOWCASE,
  VILLA_FLOOR_BREAKDOWN,
} from "./silverMoonData";
import SilverMoonEnquiry from "./SilverMoonEnquiry";

const ARCH_HIGHLIGHTS = [
  "Mediterranean-inspired architectural character",
  "Distinctive curved walls and sunlit archways",
  "Textured natural wall finishes with clay tile accents",
  "Warm wooden soffits beneath generous cantilevered eaves",
  "Spacious balconies framed with bougainvillea florals",
  "Terracotta-style roof detailing across upper levels",
  "Shaded, tree-lined landscaped community avenues",
];

export default function ArchitectureVillasAndInteriors() {
  const [floorModalOpen, setFloorModalOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);

  return (
    <>
      {/* ================= 8. ARCHITECTURE AND EXTERIORS (WARM ALABASTER PASTEL) ================= */}
      <section
        id="architecture"
        className="bg-[#FBF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#EAE0D2] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* EDITORIAL ARCHITECTURE LIST */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C49A52]" />
                <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
                  The Style
                </p>
              </div>
              <h2 className="utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746] leading-[1.08]">
                A Distinctive Architectural Expression.
              </h2>
              <p className="text-sm sm:text-base text-[#4D5670] leading-relaxed">
                Evoking idyllic sunlit Mediterranean streetscapes, every façade
                balances gentle curved masonry, textured neutral finishes, warm
                timber soffits and terracotta roof eaves wrapped in lush gardens.
              </p>

              <ul className="space-y-3 pt-1">
                {ARCH_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1E2746] font-medium"
                  >
                    <CheckCircle2
                      size={17}
                      className="text-[#C49A52] shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* LARGE EDITORIAL EXTERIOR GRID */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div
                onClick={() =>
                  setLightboxImg({
                    src: "/under-the-silver-moon/street-avenue.webp",
                    title: "Sunlit Mediterranean Tree-Lined Villa Avenue",
                  })
                }
                className="sm:col-span-6 relative aspect-[3/4] sm:aspect-auto sm:min-h-[420px] overflow-hidden rounded-3xl border border-[#EAE0D2] shadow-md cursor-zoom-in group"
              >
                <Image
                  src="/under-the-silver-moon/street-avenue.webp"
                  alt="Under The Silver Moon tree-lined Mediterranean villa avenue"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1E2746] shadow">
                  <Expand size={14} />
                </span>
              </div>

              <div className="sm:col-span-6 flex flex-col gap-5">
                <div
                  onClick={() =>
                    setLightboxImg({
                      src: "/under-the-silver-moon/villa-spaces-facade.webp",
                      title: "Curved Arches, Warm Soffits & Terracotta Eaves",
                    })
                  }
                  className="relative aspect-[4/3] flex-1 overflow-hidden rounded-3xl border border-[#EAE0D2] shadow-md cursor-zoom-in group"
                >
                  <Image
                    src="/under-the-silver-moon/villa-spaces-facade.webp"
                    alt="Under The Silver Moon Villa Facade with curved walls and terracotta eaves"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div
                  onClick={() =>
                    setLightboxImg({
                      src: "/under-the-silver-moon/spec-villa-balcony.webp",
                      title: "Spacious Floral Balconies & Side-by-Side Parking",
                    })
                  }
                  className="relative aspect-[4/3] flex-1 overflow-hidden rounded-3xl border border-[#EAE0D2] shadow-md cursor-zoom-in group"
                >
                  <Image
                    src="/under-the-silver-moon/spec-villa-balcony.webp"
                    alt="Under The Silver Moon spacious villa balcony with bougainvillea"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 9. VILLA CONFIGURATIONS (SOFT LAVENDER PASTEL) ================= */}
      <section
        id="villa-configs"
        className="bg-gradient-to-b from-[#F3EFF8] to-[#FAF8FC] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
              The Spaces • 4-Bedroom Configurations
            </p>
            <h2 className="mt-2 utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746]">
              Spaces Designed Around You.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5670] leading-relaxed">
              Four-bedroom multi-level residences crafted for East and West
              orientations, offering approximately{" "}
              <strong className="text-[#1E2746]">2,535–2,575 Sq. Ft.</strong> of
              thoughtfully zoned space* — blending generous shared living areas
              with private top-floor terraces.
            </p>
          </div>

          {/* 3 SUMMARY METRIC PILLS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl bg-white border border-[#E2DBE8] p-5 flex items-center gap-3.5 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EFF8] text-[#1E2746]">
                <Layers size={20} />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A91A6]">
                  Typology
                </p>
                <p className="utsm-serif text-xl font-semibold text-[#1E2746]">
                  4-Bedroom Villas (G+2)
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E2DBE8] p-5 flex items-center gap-3.5 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF3F6] text-[#C94A7C]">
                <Maximize2 size={20} />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A91A6]">
                  Brochure Stated Area*
                </p>
                <p className="utsm-serif text-xl font-semibold text-[#1E2746]">
                  Approx. 2,535–2,575 Sq. Ft.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E2DBE8] p-5 flex items-center gap-3.5 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#1E2746]">
                <Compass size={20} />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A91A6]">
                  Orientations
                </p>
                <p className="utsm-serif text-xl font-semibold text-[#1E2746]">
                  East &amp; West Facing
                </p>
              </div>
            </div>
          </div>

          {/* GROUND / FIRST / SECOND FLOOR SPACES + FACADE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative min-h-[380px] overflow-hidden rounded-3xl border border-[#E2DBE8] shadow-md bg-white">
              <Image
                src="/under-the-silver-moon/villa-spaces-facade.webp"
                alt="Under The Silver Moon Three-Level 4 Bedroom Villa"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              {VILLA_FLOOR_BREAKDOWN.map((floor) => (
                <div
                  key={floor.level}
                  className="rounded-2xl bg-white border border-[#E2DBE8] p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F0ECF5] pb-3 mb-3.5">
                    <h3 className="utsm-serif text-2xl font-semibold text-[#1E2746]">
                      {floor.level}
                    </h3>
                    <span className="text-xs font-semibold text-[#B68B40]">
                      {floor.subtitle}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {floor.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#4D5670]"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#C94A7C] shrink-0 mt-0.5"
                        />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-[11px] text-[#6B738D] max-w-md">
                  *Stated areas of approx. 2,535–2,575 sq. ft. are taken from
                  the brochure and remain subject to final developer floor plan
                  confirmation.
                </p>
                <button
                  type="button"
                  onClick={() => setFloorModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E2746] hover:bg-[#B68B40] text-white px-7 py-3.5 text-xs font-bold uppercase tracking-[1.5px] shadow-md transition cursor-pointer"
                >
                  <FileText size={14} />
                  <span>REQUEST FLOOR PLANS</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 10. INTERIOR GALLERY (PEARL PASTEL EDITORIAL SECTIONS) ================= */}
      <section
        id="interiors"
        className="bg-[#FAF9FB] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
              The Interiors
            </p>
            <h2 className="mt-2 utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746]">
              A Quiet Kind of Luxury.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5670] leading-relaxed">
              Warm wood, soft stone textures and layered lighting come together
              across every room—restorative, personal and effortlessly bright.
            </p>
          </div>

          <div className="space-y-12">
            {INTERIOR_SHOWCASE.map((block, idx) => {
              const cardTints = [
                "bg-white",
                "bg-[#F3EFF8]/65",
                "bg-[#FDF3F6]/65",
                "bg-[#EEF3FA]/65",
                "bg-[#FBF7F2]/80",
                "bg-white",
              ];
              return (
                <div
                  key={block.id}
                  className={`rounded-3xl ${cardTints[idx % cardTints.length]} border border-[#E2DBE8] p-6 sm:p-8 lg:p-10 shadow-xs`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-4 space-y-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[2.4px] text-[#C94A7C]">
                        {block.eyebrow}
                      </p>
                      <h3 className="utsm-serif text-3xl sm:text-4xl font-semibold text-[#1E2746]">
                        {block.title}
                      </h3>
                      <p className="text-sm text-[#4D5670] leading-relaxed">
                        {block.summary}
                      </p>
                    </div>

                    <div
                      className={`lg:col-span-8 grid gap-4 ${
                        block.images.length === 1
                          ? "grid-cols-1"
                          : block.images.length === 2
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1 sm:grid-cols-3"
                      }`}
                    >
                      {block.images.map((img) => (
                        <div
                          key={img.src}
                          onClick={() =>
                            setLightboxImg({
                              src: img.src,
                              title: `${block.title} — ${img.caption}`,
                            })
                          }
                          className={`group relative overflow-hidden rounded-2xl bg-white border border-[#E2DBE8] shadow-xs cursor-zoom-in ${
                            block.images.length === 1
                              ? "aspect-[16/9]"
                              : "aspect-[4/3]"
                          }`}
                        >
                          <Image
                            src={img.src}
                            alt={`${img.caption} — Under The Silver Moon`}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#151D38]/75 via-transparent to-transparent" />
                          <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-white leading-snug">
                            {img.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIMPLE IMAGE LIGHTBOX */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#151D38]/88 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close preview"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1E2746] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-white p-3 shadow-2xl"
          >
            <div className="relative h-[74vh] w-full">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="pt-2 px-3 pb-1 text-center utsm-serif text-lg font-semibold text-[#1E2746]">
              {lightboxImg.title}
            </p>
          </div>
        </div>
      )}

      <SilverMoonEnquiry
        open={floorModalOpen}
        setOpen={setFloorModalOpen}
        variant="popup"
        heading="Request Official 4-Bedroom Floor Plans"
        description="Connect with Vinra Estates to receive confirmed floor plan dimensions, East & West orientation options & brochure PDF."
        defaultEnquiryType="Floor Plans"
      />
    </>
  );
}
