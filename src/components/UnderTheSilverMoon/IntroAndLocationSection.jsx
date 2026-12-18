"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Expand,
  X,
  ArrowRight,
  Plane,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import { CONNECTIVITY_GROUPS } from "./silverMoonData";
import SilverMoonEnquiry from "./SilverMoonEnquiry";

const TAB_ICONS = {
  "airport-roads": Plane,
  employment: Briefcase,
  education: GraduationCap,
  "healthcare-lifestyle": HeartPulse,
};

export default function IntroAndLocationSection() {
  const [activeLocTab, setActiveLocTab] = useState("airport-roads");
  const [mapZoomOpen, setMapZoomOpen] = useState(false);
  const [gateZoomOpen, setGateZoomOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTitle, setEnquiryTitle] = useState("Get Location Details");
  const [enquiryDesc, setEnquiryDesc] = useState(
    "Receive the verified North Bengaluru location guide and route map from Vinra Estates."
  );
  const [enquiryType, setEnquiryType] = useState("General Enquiry");

  const openEnquiry = (title, desc, type) => {
    setEnquiryTitle(title);
    setEnquiryDesc(desc);
    setEnquiryType(type);
    setEnquiryOpen(true);
  };

  const currentTab =
    CONNECTIVITY_GROUPS.find((g) => g.id === activeLocTab) ||
    CONNECTIVITY_GROUPS[0];

  return (
    <>
      {/* ================= 5. PROJECT INTRODUCTION (SOFT LAVENDER PEARL PASTEL) ================= */}
      <section
        id="overview"
        className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FC] via-[#F3EFF8] to-[#FAF8FC] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        {/* Subtle floral bougainvillea accent */}
        <div className="pointer-events-none absolute -bottom-4 right-0 w-44 sm:w-56 opacity-85">
          <Image
            src="/under-the-silver-moon/bougainvillea-sprig.png"
            alt=""
            width={358}
            height={253}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* EDITORIAL MOON POETIC COPY */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C49A52]" />
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
                The Essence
              </p>
            </div>

            <h2 className="utsm-serif text-4xl sm:text-5xl md:text-[54px] font-semibold text-[#1E2746] leading-[1.08]">
              A Different Way to Experience Life.
            </h2>

            <p className="text-base sm:text-lg text-[#3D4560] leading-relaxed">
              Moonlight has always held a unique fascination. It represents
              quiet moments, privacy and the freedom to pause, reflect and
              simply be.
            </p>

            <p className="text-sm sm:text-base text-[#545D78] leading-relaxed">
              <strong>Under The Silver Moon</strong> brings this feeling into
              everyday living through thoughtfully designed 4-bedroom villas,
              serene Mediterranean-inspired architecture and harmonious family
              spaces that allow loved ones to enjoy both togetherness and
              personal moments.
            </p>

            <div className="pt-2 flex items-center gap-5">
              <Image
                src="/under-the-silver-moon/logo-silver-moon-light.png"
                alt="Under The Silver Moon Editorial Crest"
                width={140}
                height={170}
                className="h-24 w-auto object-contain"
              />
              <blockquote className="border-l-2 border-[#C49A52] pl-4 text-sm italic text-[#4D5670]">
                &ldquo;One that brings together the poetic, the tranquil, and the
                deeply personal — and gives it a form we can inhabit.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* ORIGINAL GOLDEN MOON VISUAL ARTWORK */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg rounded-3xl bg-white/85 border border-[#E2DBE8] p-6 sm:p-8 shadow-[0_24px_65px_rgba(30,39,70,0.06)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white">
                <Image
                  src="/under-the-silver-moon/golden-moon.webp"
                  alt="Golden Full Moon Artwork from Under The Silver Moon Brochure"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-[#6B738D]">
                <span>A Project by SSD Housing</span>
                <span className="font-semibold text-[#B68B40]">
                  Promoted by Vinra Estates
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. LOCATION SECTION (POWDER SKY PASTEL) ================= */}
      <section
        id="location"
        className="bg-gradient-to-b from-[#EEF3FA] via-[#F4F7FC] to-[#FAF8FC] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            {/* TEXT STORY */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
                Off Doddaballapur Main Road • North Bengaluru
              </p>
              <h2 className="utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746] leading-tight">
                The Location Story.
              </h2>
              <p className="text-sm sm:text-base text-[#4D5670] leading-relaxed">
                Nestled just off <strong>Doddaballapur Main Road</strong>, Under
                The Silver Moon is set in one of North Bengaluru&apos;s
                emerging growth corridors—shaped by expanding infrastructure,
                evolving employment hubs, and peaceful residential serenity.
              </p>
              <p className="text-sm text-[#545D78] leading-relaxed">
                Positioned with connectivity toward Kempegowda International
                Airport, Yelahanka, the Satellite Town Ring Road (STRR),
                proposed Metro connectivity towards Bashettihalli, universities,
                healthcare centres and lifestyle resorts.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry(
                      "Get Location Details",
                      "Connect with Vinra Estates for site directions, exact neighbourhood guide & a guided site visit.",
                      "Site Visit"
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E2746] hover:bg-[#B68B40] text-white px-7 py-3.5 text-xs font-bold uppercase tracking-[1.5px] shadow-md transition cursor-pointer"
                >
                  <MapPin size={15} />
                  <span>GET LOCATION DETAILS</span>
                </button>
              </div>
            </div>

            {/* ARCHITECTURAL LOCATION BUILDING IMAGE */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[#DCE3F0] shadow-lg bg-white">
                <Image
                  src="/under-the-silver-moon/villa-daylight-facade.webp"
                  alt="Under The Silver Moon daytime villa architecture off Doddaballapur Main Road"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* INTERACTIVE CONNECTIVITY CATEGORIES + OFFICIAL BROCHURE LOCATION MAP */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: CATEGORY TABS + VERIFIED DESTINATIONS */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E2DBE8] p-6 sm:p-8 shadow-xs">
              <h3 className="utsm-serif text-2xl sm:text-3xl font-semibold text-[#1E2746]">
                North Bengaluru Connectivity
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6B738D]">
                Destinations and corridors shown on the official brochure
                location map (schematic reference; not to scale).
              </p>

              {/* TABS */}
              <div className="mt-5 flex flex-wrap gap-2">
                {CONNECTIVITY_GROUPS.map((group) => {
                  const Icon = TAB_ICONS[group.id] || MapPin;
                  const active = activeLocTab === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveLocTab(group.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "bg-[#1E2746] text-[#F4D99E] shadow"
                          : "bg-[#F3EFF8] text-[#4D5670] hover:bg-[#E7E0F2]"
                      }`}
                    >
                      <Icon size={14} />
                      <span>{group.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* DESTINATION LIST */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentTab.items.map((place) => (
                  <div
                    key={place}
                    className="flex items-center gap-2.5 rounded-xl border border-[#ECE7F2] bg-[#FAF9FB] px-4 py-3 text-xs sm:text-sm font-medium text-[#1E2746]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#C49A52] shrink-0" />
                    <span>{place}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: ACTUAL BROCHURE LOCATION MAP (CLICK TO ENLARGE) */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E2DBE8] p-4 sm:p-5 shadow-xs">
              <div
                onClick={() => setMapZoomOpen(true)}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F4F3F6] cursor-zoom-in group"
              >
                <Image
                  src="/under-the-silver-moon/location-map.webp"
                  alt="Official Under The Silver Moon North Bengaluru Location Map off Doddaballapur Main Road"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#1E2746]/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#F4D99E] shadow">
                  <Expand size={12} /> View Larger Map
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. MASTER PLAN PHILOSOPHY (SOFT BLUSH PASTEL) ================= */}
      <section
        id="master-plan"
        className="bg-gradient-to-b from-[#FDF5F8] to-[#FAF8FC] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
              <Sparkles size={13} /> Master Plan Concept
            </p>
            <h2 className="mt-2 utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746]">
              The Shape of Life.
            </h2>
            <p className="mt-1.5 utsm-serif text-xl sm:text-2xl italic text-[#C94A7C]">
              Freedom in Experience.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#4D5670] leading-relaxed">
              Designed around harmony among contrasting elements—bringing
              together lively activity pockets, green landscaped swathes, social
              interaction areas and structured private residential zones.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              onClick={() => setGateZoomOpen(true)}
              className="lg:col-span-7 relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#ECDDE4] shadow-md bg-white cursor-zoom-in group"
            >
              <Image
                src="/under-the-silver-moon/community-front-panorama.webp"
                alt="Under The Silver Moon Curved Front Community Facade and Gated Entry"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#1E2746] shadow">
                <Expand size={12} /> Enlarge Elevation
              </span>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#ECDDE4] p-7 sm:p-8 flex flex-col justify-between shadow-xs">
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl mb-5">
                  <Image
                    src="/under-the-silver-moon/entrance-gate.webp"
                    alt="Under The Silver Moon Grand Arched Community Entrance Gate"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="utsm-serif text-2xl font-semibold text-[#1E2746]">
                  Official Master Plan &amp; Plot Layout
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#4D5670] leading-relaxed">
                  Request the confirmed community master plan layout sheet from
                  Vinra Estates to explore individual East/West villa orientation
                  zones, avenue widths and open-space pockets.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  openEnquiry(
                    "Request Master Plan Layout",
                    "Receive the confirmed Under The Silver Moon site layout & East/West villa orientation details from Vinra Estates.",
                    "Brochure"
                  )
                }
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E2746] hover:bg-[#B68B40] text-white py-3.5 text-xs font-bold uppercase tracking-[1.5px] transition cursor-pointer"
              >
                <span>Request Master Plan Dossier</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAP LIGHTBOX */}
      {mapZoomOpen && (
        <div
          onClick={() => setMapZoomOpen(false)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#151D38]/85 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setMapZoomOpen(false)}
            aria-label="Close location map"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1E2746] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[86vh] w-full max-w-3xl rounded-3xl bg-white p-4 shadow-2xl"
          >
            <Image
              src="/under-the-silver-moon/location-map.webp"
              alt="Under The Silver Moon Location Map Full View"
              fill
              sizes="100vw"
              className="object-contain p-3"
            />
          </div>
        </div>
      )}

      {/* COMMUNITY ELEVATION LIGHTBOX */}
      {gateZoomOpen && (
        <div
          onClick={() => setGateZoomOpen(false)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#151D38]/85 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setGateZoomOpen(false)}
            aria-label="Close community elevation view"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1E2746] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[76vh] w-full max-w-6xl rounded-3xl bg-white p-3 shadow-2xl overflow-hidden"
          >
            <Image
              src="/under-the-silver-moon/community-front-panorama.webp"
              alt="Under The Silver Moon Front Community Elevation Full View"
              fill
              sizes="100vw"
              className="object-contain p-2"
            />
          </div>
        </div>
      )}

      <SilverMoonEnquiry
        open={enquiryOpen}
        setOpen={setEnquiryOpen}
        variant="popup"
        heading={enquiryTitle}
        description={enquiryDesc}
        defaultEnquiryType={enquiryType}
      />
    </>
  );
}
