"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  Expand,
  Home,
  Sparkles,
  Trees,
  X,
} from "lucide-react";
import UnderTheStarsEnquiry from "./UnderTheStarsEnquiry";

const overviewStats = [
  { figure: "6 ACRES", label: "Villa Development" },
  { figure: "4 BHK", label: "Villa Living" },
  { figure: "55%", label: "Open Space" }
];

const quickFacts = [
  { label: "Project Name", value: "Under The Stars" },
  { label: "Configuration", value: "4 BHK G+2 Triplex Villas" },
  { label: "Total Villas", value: "67" },
  { label: "Land Area", value: "6 Acres" },
  { label: "Open Space", value: "55%" },
  { label: "Built-up Area", value: "1,871–4,736 Sq.Ft." },
  { label: "Location", value: "Rajankunte, North Bangalore" },
  { label: "RERA Number", value: "PRM/KA/RERA/1251/472/PR/290126/008434" },
  { label: "Developer", value: "SSD Housing" },
  { label: "Promoter", value: "Vinra Estates" },
];

const masterPlanZones = [
  {
    icon: Home,
    code: "67 Villas",
    title: "67 Private 4 BHK Villas",
    desc: "Organized along shaded internal avenues with twin covered parking bays, home-lift provisions, and private rooftop terraces.",
  },
  {
    icon: Trees,
    code: "Park & Greens",
    title: "Central Landscaped Park & Greens",
    desc: "55% open-to-sky living anchoring botanical lawns, tranquil walking tracks, and shaded outdoor seating.",
  },
  {
    icon: Building2,
    code: "Clubhouse",
    title: "Multi-Level Community Clubhouse",
    desc: "Equipped with rooftop swimming pool, gymnasium, indoor games, library, PlayStation lounge, and co-working spaces.",
  },
  {
    icon: Sparkles,
    code: "Recreation",
    title: "Sports Arena, Mini Golf & Pet Park",
    desc: "Dedicated half basketball, pickleball, badminton & cricket courts alongside kids play zipline and agility pet park.",
  },
];

export default function CommunityAndMasterPlan() {
  const [zoomMasterPlan, setZoomMasterPlan] = useState(false);
  const [masterPlanUnlocked, setMasterPlanUnlocked] = useState(false);
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);

  const handleMasterPlanClick = () => {
    if (masterPlanUnlocked) {
      setZoomMasterPlan(true);
    } else {
      setUnlockModalOpen(true);
    }
  };

  return (
    <>
      {/* ================= 5 & 6. PROJECT OVERVIEW + ABOUT COMBINED ================= */}
      <section
        id="overview"
        className="bg-[#FAF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
              Project Overview
            </p>
            <h2 className="mt-3 uts-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#0b1322] leading-[1.08]">
              A Community Designed Around Life.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-stone-700 leading-relaxed">
              Planned by <strong>SSD Housing</strong> and promoted by{" "}
              <strong>Vinra Estates</strong>, Under The Stars is envisioned as a
              low-density residential sanctuary where private four-bedroom villa
              living meets generous landscaped greens and shared neighbourhood
              spaces.
            </p>
          </div>

          {/* THREE PROMINENT EDITORIAL STATISTICS (LARGE TYPOGRAPHY, MINIMAL HAIRLINES) */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 border-y border-stone-300/80 divide-y sm:divide-y-0 sm:divide-x divide-stone-300/80">
            {overviewStats.map((stat, idx) => (
              <div key={idx} className="py-7 sm:py-10 px-2 sm:px-8 sm:first:pl-0">
                <p className="uts-serif text-4xl sm:text-5xl xl:text-[56px] font-semibold tracking-tight text-[#0b1322]">
                  {stat.figure}
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-medium tracking-wide text-stone-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* PROJECT QUICK FACTS */}
          <div className="mt-12 rounded-2xl border border-stone-200/90 bg-white overflow-hidden shadow-xs">
            <div className="border-b border-stone-200/80 bg-[#FAF7F2]/60 px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#9b7631]">
                  Verified Project Specifications
                </p>
                <h3 className="mt-0.5 uts-serif text-2xl sm:text-3xl font-semibold text-[#0b1322]">
                  Project Quick Facts
                </h3>
              </div>
              <span className="text-xs font-medium text-stone-500">
                Rajankunte, North Bangalore
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Specification</th>
                    <th scope="col">Information</th>
                  </tr>
                </thead>
                <tbody className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-x-0">
                  {quickFacts.map((fact) => (
                    <tr
                      key={fact.label}
                      className="flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 border-b border-stone-100 md:odd:border-r md:odd:border-stone-100 text-xs sm:text-sm"
                    >
                      <th
                        scope="row"
                        className="font-medium text-stone-500 shrink-0"
                      >
                        {fact.label}
                      </th>
                      <td className="font-semibold text-[#0b1322] text-right break-all sm:break-normal">
                        {fact.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* COMBINED ABOUT SUB-SECTION (PRESERVES #about ID & ALL CONTENT) */}
          <div
            id="about"
            className="pt-16 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-mt-20"
          >
            <div className="lg:col-span-5 space-y-6">
              <h2 className="uts-serif text-4xl sm:text-5xl font-semibold text-[#0b1322] leading-[1.1]">
                More Room for Everything That Matters.
              </h2>
              <div className="h-[2px] w-16 bg-[#c9a65b]" />
              <p className="text-base text-stone-700 leading-relaxed">
                Under The Stars brings together spacious four-bedroom villas,
                landscaped outdoor spaces and lifestyle amenities. Located at
                Rajankunte, Bangalore, this residential community is designed around family
                life, offering space for shared experiences and private moments.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed">
                The enclave comprises 67 private 4 BHK villas nestled along shaded internal
                avenues, a central green park, outdoor sports courts, and a dedicated
                community clubhouse—giving every household unhurried privacy without
                losing the warmth of a gated neighbourhood.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-12 relative aspect-[16/9] overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/under-the-stars/community-aerial.webp"
                  alt="Under The Stars luxury 4 BHK gated villa enclave aerial view in Rajankunte, North Bangalore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-5 relative aspect-[766/732] overflow-hidden rounded-2xl shadow-md">
                <Image
                  src="/under-the-stars/villa-exterior.webp"
                  alt="Under The Stars luxury 4 BHK villa exterior in Rajankunte, North Bangalore"
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-7 relative min-h-[220px] overflow-hidden rounded-2xl shadow-md">
                <Image
                  src="/under-the-stars/villa-streetscape.webp"
                  alt="Under The Stars 4 BHK villa streetscape and landscaped avenues in Rajankunte, North Bangalore"
                  fill
                  sizes="(max-width: 1024px) 50vw, 34vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MASTER PLAN (KBR STRATEGY + CLICK TO UNLOCK FORM) ================= */}
      <section
        id="master-plan"
        className="bg-gradient-to-b from-[#f8f5f0] to-[#efe7dd] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          {/* TOP EDITORIAL HEADER (KBR STYLE) */}
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
            <p className="text-[#9b7631] uppercase tracking-[4px] text-xs md:text-sm font-semibold mb-3">
              Crafted for Modern Families
            </p>
            <h2 className="uts-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#2B221B] leading-tight">
              Master Plan <span className="text-[#b88a44]">&amp;</span> Community Layout
            </h2>
            <p className="mt-4 text-stone-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Every detail at <strong>Under The Stars</strong> is thoughtfully planned
              around <strong>55% open space</strong> across <strong>6 acres</strong>—bringing
              67 private 4 BHK villas, wide landscaped avenues, a central green park,
              and a multi-level clubhouse together for elevated family living.
            </p>

            {/* TRUST TAGS */}
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mt-7">
              {[
                "67 Private 4 BHK Villas",
                "Central Landscaped Park",
                "Clubhouse & Rooftop Pool"
              ].map((tag) => (
                <span
                  key={tag}
                  className="bg-white border border-[#d9c7ae] text-[#5b3d2e] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium shadow-xs"
                >
                  ✦ {tag}
                </span>
              ))}
            </div>
          </div>

          {/* KBR-STYLE FULL-WIDTH MASTER PLAN CARD (BLURRED UNTIL FORM SUBMITTED) */}
          <div className="max-w-6xl mx-auto">
            <div className="mb-4 px-1">
              <h3 className="uts-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-[#2B221B]">
                Master Plan
              </h3>
            </div>

            <div
              onClick={handleMasterPlanClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleMasterPlanClick();
                }
              }}
              aria-label={
                masterPlanUnlocked
                  ? "View full-resolution Master Plan"
                  : "Click image to unlock and view HD Master Plan"
              }
              className="relative rounded-[24px] md:rounded-[34px] overflow-hidden shadow-[0_25px_75px_rgba(0,0,0,0.18)] border border-white/60 bg-white cursor-pointer group"
            >
              <div className="relative w-full h-[360px] sm:h-[460px] md:h-[600px]">
                <Image
                  src="/under-the-stars/master-plan.webp"
                  alt="Under The Stars master plan showing 67 luxury 4 BHK villas and clubhouse across 6 acres in Rajankunte, North Bangalore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className={`object-cover md:object-contain transition-all duration-700 ${masterPlanUnlocked
                    ? "blur-0 scale-100 group-hover:scale-[1.02]"
                    : "blur-[5px] group-hover:blur-[2px] scale-105"
                    }`}
                />

                {/* KBR DARK GRADIENT OVERLAY + GOLD AMBIENCE */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,180,131,0.22),transparent_40%)]" />

                {/* DIRECT OVERLAY COPY + CTA BUTTON (KBR STRATEGY) */}
                <div className="absolute inset-0 flex flex-col justify-end items-start p-5 sm:p-8 md:p-14">
                  <p className="uppercase tracking-[3px] md:tracking-[4px] text-[#d4b483] text-[10px] sm:text-xs md:text-sm font-semibold mb-2">
                    {masterPlanUnlocked
                      ? "HD Blueprint Ready"
                      : "Exclusive Architectural Preview"}
                  </p>

                  <h4 className="text-white uts-serif text-2xl sm:text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
                    Thoughtfully Crafted <br />
                    4 BHK Villa Community
                  </h4>

                  <p className="mt-3 text-white/90 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl">
                    67 private 4 BHK villas, central green park, community clubhouse,
                    shaded internal avenues, and dedicated sports courts across 6
                    acres.{" "}
                    {!masterPlanUnlocked &&
                      "Tap anywhere on the blueprint to unlock crystal-clear villa numbering, HD Master Plan download & custom floor plans."}
                  </p>

                  <div className="mt-5 md:mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMasterPlanClick();
                      }}
                      className="inline-flex items-center gap-2 bg-[#b88a44] hover:bg-[#5B432C] text-white px-7 py-3 rounded-full text-xs sm:text-sm font-bold shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                      {masterPlanUnlocked ? (
                        <>
                          <Expand size={15} />
                          <span>View Full-Size Master Plan</span>
                        </>
                      ) : (
                        <span>Download</span>
                      )}
                    </button>

                    {masterPlanUnlocked && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-300/40 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 backdrop-blur-sm">
                        <CheckCircle2 size={14} /> Unlocked
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CLEAR STRUCTURED ZONING TEXT GUIDE BELOW */}
          <div className="max-w-6xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {masterPlanZones.map((zone) => {
              const Icon = zone.icon;
              return (
                <div
                  key={zone.code}
                  className="rounded-2xl border border-[#e3d9ca] bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2B221B] text-[#e6c884]">
                      <Icon size={17} />
                    </div>
                    <span className="rounded-full bg-[#FAF7F2] border border-[#e3d9ca] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5B432C]">
                      {zone.code}
                    </span>
                  </div>
                  <h4 className="uts-serif text-lg font-semibold text-[#2B221B]">
                    {zone.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
                    {zone.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <UnderTheStarsEnquiry
        open={unlockModalOpen}
        setOpen={setUnlockModalOpen}
        variant="popup"
        heading="Unlock & Download HD Master Plan"

        buttonText="Unlock & View Master Plan"
        defaultEnquiryType="Download Brochure"
        onSuccess={() => {
          setMasterPlanUnlocked(true);
          setUnlockModalOpen(false);
          setZoomMasterPlan(true);
        }}
      />

      {zoomMasterPlan && (
        <div
          onClick={() => setZoomMasterPlan(false)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setZoomMasterPlan(false)}
            aria-label="Close master plan preview"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b1322] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[88vh] w-full max-w-5xl rounded-2xl bg-white p-3"
          >
            <Image
              src="/under-the-stars/master-plan.webp"
              alt="Under The Stars full-resolution master plan layout in Rajankunte, North Bangalore"
              fill
              sizes="100vw"
              className="object-contain p-2"
            />
          </div>
        </div>
      )}
    </>
  );
}
