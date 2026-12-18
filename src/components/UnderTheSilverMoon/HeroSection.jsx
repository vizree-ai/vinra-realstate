"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BedDouble,
  Maximize2,
  Compass,
  Gem,
  Calendar,
  Download,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import SilverMoonEnquiry from "./SilverMoonEnquiry";

const NAV_LINKS = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "villa-configs", label: "Villas", href: "#villa-configs" },
  { id: "amenities", label: "Amenities", href: "#amenities" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "location", label: "Location", href: "#location" },
];

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalHeading, setModalHeading] = useState("Request Project Details");
  const [modalDesc, setModalDesc] = useState(
    "Connect with Vinra Estates for Under The Silver Moon pricing, floor plans & site visit scheduling."
  );
  const [modalType, setModalType] = useState("Price Details");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 45);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openModal = (headingText, descText, type) => {
    setModalHeading(headingText);
    setModalDesc(descText);
    setModalType(type);
    setModalOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* ================= TOP NAVBAR (TRANSPARENT ON HERO, LIGHT PASTEL ON SCROLL) ================= */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-[#FAF8FC]/94 backdrop-blur-md border-b border-[#E2DBE8] shadow-sm py-2.5"
          : "bg-gradient-to-b from-[#041022]/80 via-[#041022]/35 to-transparent py-3.5"
          }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* LEFT MAIN VINRA LOGO + DIRECT PROJECT CONTEXT */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <Link
              href="/"
              title="Vinra Estates Home"
              className="flex items-center hover:opacity-90 transition"
            >
              <Image
                src="/logo.webp"
                alt="Vinra Estates"
                width={110}
                height={60}
                priority
                className="w-[62px] sm:w-[88px] md:w-[104px] h-auto object-contain"
              />
            </Link>

            <div
              className={`flex items-center gap-2.5 pl-2.5 sm:pl-3.5 border-l ${scrolled ? "border-[#D8CFE2]" : "border-white/25"
                }`}
            >
              <div className="leading-tight">
                <p
                  className={`utsm-serif text-sm sm:text-[19px] font-semibold tracking-wide ${scrolled ? "text-[#1E2746]" : "text-white"
                    }`}
                >
                  Under The Silver Moon
                </p>
                <p
                  className={`text-[9px] sm:text-[10.5px] font-semibold tracking-[1.2px] sm:tracking-[1.4px] uppercase ${scrolled ? "text-[#B68B40]" : "text-[#E6C47E]"
                    }`}
                >
                  4-Bedroom Villas
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: 5 LINKS + GOLD ENQUIRE BUTTON */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`text-[15px] xl:text-base font-medium tracking-wide transition ${scrolled
                  ? "text-[#4D5670] hover:text-[#1E2746]"
                  : "text-white/95 hover:text-[#E6C47E]"
                  }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() =>
                openModal(
                  "Enquire for Under The Silver Moon",
                  "Receive the brochure, orientation availability & private site visit scheduling from Vinra Estates.",
                  "Price Details"
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#E0BF7A] hover:bg-[#ECCD8B] text-[#111A36] px-6 py-2.5 text-sm font-bold tracking-wide shadow-md transition cursor-pointer"
            >
              <span>Enquire</span>
              <ArrowRight size={15} />
            </button>
          </nav>

          {/* MOBILE HAMBURGER + ENQUIRE BUTTON */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${scrolled
                ? "border-[#E2DBE8] bg-white text-[#1E2746]"
                : "border-white/25 bg-white/10 text-white backdrop-blur-sm"
                }`}
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
            <button
              type="button"
              onClick={() =>
                openModal(
                  "Enquire for Under The Silver Moon",
                  "Receive the brochure, orientation availability & private site visit scheduling from Vinra Estates.",
                  "Price Details"
                )
              }
              className="inline-flex items-center gap-1 rounded-full bg-[#E0BF7A] hover:bg-[#ECCD8B] text-[#111A36] px-3.5 py-2 text-[11px] font-bold shadow-md transition cursor-pointer"
            >
              <span>Enquire</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div className="lg:hidden mx-4 mt-2 rounded-2xl bg-[#FAF8FC] border border-[#E2DBE8] p-4 shadow-xl space-y-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1E2746] hover:bg-[#F3EFF8]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() =>
                openModal(
                  "Enquire for Under The Silver Moon",
                  "Receive the brochure, orientation availability & private site visit scheduling from Vinra Estates.",
                  "Price Details"
                )
              }
              className="w-full rounded-xl bg-[#E0BF7A] py-3 text-xs font-bold uppercase tracking-[1.8px] text-[#111A36] cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        )}
      </header>

      {/* ================= 4. FULL-VIEWPORT HERO (MOBILE PORTRAIT + DESKTOP LANDSCAPE) ================= */}
      <section className="relative min-h-[100dvh] lg:h-[100dvh] lg:min-h-[680px] w-full overflow-hidden bg-[#011c35] flex flex-col justify-between lg:flex-row lg:items-center pt-20 pb-6 lg:pt-20 lg:pb-6">
        {/* RESPONSIVE NIGHT VILLA BACKGROUND */}
        <div className="absolute inset-0 z-0">
          {/* MOBILE PORTRAIT BACKGROUND (2ND IMAGE) */}
          <Image
            src="/under-the-stars/moon-m.png"
            alt="Under The Silver Moon 4-bedroom Mediterranean villas under starry night sky"
            fill
            priority
            sizes="100vw"
            className="lg:hidden object-cover object-bottom"
          />
          <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#04142B]/82 via-transparent to-[#04142B]/78" />

          {/* DESKTOP WIDESCREEN BACKGROUND (UNCHANGED) */}
          <Image
            src="/under-the-stars/moon.png"
            alt="Under The Silver Moon 4-bedroom Mediterranean villas lit beneath the full moon"
            fill
            priority
            sizes="100vw"
            className="hidden lg:block object-cover object-[center_42%]"
          />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-l from-[#021933]/72 via-[#021933]/32 to-transparent" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 flex-1 lg:flex-initial flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mx-auto lg:mr-0 lg:ml-auto w-full max-w-2xl lg:w-[54%] xl:w-[50%] xl:max-w-[650px] text-white flex-1 lg:flex-initial flex flex-col justify-between lg:justify-center items-center text-center"
          >
            {/* UPPER TEXT & CTA STACK (TOP HALF ON MOBILE OVER STARRY SKY) */}
            <div className="w-full flex flex-col items-center pt-8 sm:pt-12 lg:pt-0">
              {/* EYEBROW CENTERED ACROSS TOP */}
              <div className="flex items-center justify-center gap-2.5 sm:gap-4 w-full max-w-xl">
                <span className="h-px flex-1 bg-white/35" />
                <p className="text-[9.5px] sm:text-xs font-medium uppercase tracking-[1.8px] sm:tracking-[2.8px] text-[#DCE4F5] lg:text-[#E6C47E] whitespace-nowrap">
                  A Premium Villa Address in North Bengaluru
                </p>
                <span className="h-px flex-1 bg-white/35" />
              </div>

              {/* CREST + TITLE (+ DESKTOP TAGLINE & PARA INLINE ON SM+) */}
              <div className="mt-3 sm:mt-5 flex flex-row items-center sm:items-start gap-3.5 sm:gap-6 justify-center w-full">
                <div className="w-[74px] sm:w-[114px] lg:w-[124px] shrink-0 sm:pt-1">
                  <Image
                    src="/under-the-silver-moon/crest-silver-moon-dark.png"
                    alt="Under The Silver Moon Architectural Crest"
                    width={220}
                    height={212}
                    priority
                    className="h-auto w-full object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.4)]"
                  />
                </div>

                <div className="text-left">
                  <h1 className="utsm-serif text-[36px] sm:text-5xl lg:text-[58px] xl:text-[66px] font-normal leading-[0.98] tracking-tight text-white">
                    Under The <br />
                    Silver Moon
                  </h1>
                  <p className="hidden sm:block mt-2 utsm-serif text-2xl sm:text-[26px] xl:text-[31px] italic text-[#E6C47E]">
                    Where life unfolds.
                  </p>
                  <p className="hidden lg:block mt-3 max-w-lg text-sm sm:text-[15px] text-[#DAE2F2] leading-relaxed">
                    Discover a thoughtfully designed collection of four-bedroom
                    villas where contemporary Mediterranean-inspired
                    architecture meets refined everyday living.
                  </p>
                </div>
              </div>

              {/* MOBILE-ONLY CENTERED TAGLINE */}
              <p className="sm:hidden mt-1.5 utsm-serif text-2xl italic text-[#E6C47E]">
                Where life unfolds.
              </p>

              {/* 4 DIVIDED HIGHLIGHTS (1 HORIZONTAL 4-COLUMN BAR ON BOTH MOBILE & DESKTOP) */}
              <div className="mt-4 sm:mt-6 w-full grid grid-cols-4 divide-x divide-white/25 py-1">
                <div className="flex flex-col items-center text-center px-1 sm:px-2">
                  <BedDouble
                    size={18}
                    strokeWidth={1.6}
                    className="text-[#E6C47E] mb-1 sm:mb-1.5"
                  />
                  <span className="text-[10px] sm:text-[13px] font-medium text-white leading-tight sm:leading-snug">
                    4-Bedroom <br /> Villas
                  </span>
                </div>

                <div className="flex flex-col items-center text-center px-1 sm:px-2">
                  <Maximize2
                    size={18}
                    strokeWidth={1.6}
                    className="text-[#E6C47E] mb-1 sm:mb-1.5"
                  />
                  <span className="text-[10px] sm:text-[13px] font-medium text-white leading-tight sm:leading-snug">
                    Approx. <br /> 2,535–2,575 Sq. Ft.
                  </span>
                </div>

                <div className="flex flex-col items-center text-center px-1 sm:px-2">
                  <Compass
                    size={18}
                    strokeWidth={1.6}
                    className="text-[#E6C47E] mb-1 sm:mb-1.5"
                  />
                  <span className="text-[10px] sm:text-[13px] font-medium text-white leading-tight sm:leading-snug">
                    East &amp; West <br /> Orientations
                  </span>
                </div>

                <div className="flex flex-col items-center text-center px-1 sm:px-2">
                  <Gem
                    size={18}
                    strokeWidth={1.6}
                    className="text-[#E6C47E] mb-1 sm:mb-1.5"
                  />
                  <span className="text-[10px] sm:text-[13px] font-medium text-white leading-tight sm:leading-snug">
                    Premium <br /> Villa Living
                  </span>
                </div>
              </div>

              {/* TWO ACTION BUTTONS SIDE-BY-SIDE */}
              <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full">
                <button
                  type="button"
                  onClick={() =>
                    openModal(
                      "Request Price Details",
                      "Receive official Under The Silver Moon pricing & configuration details through Vinra Estates.",
                      "Price Details"
                    )
                  }
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#091C3A]/80 hover:bg-[#112A52] border border-white/40 backdrop-blur-sm text-white px-3.5 sm:px-5 py-2.5 sm:py-3 text-[11.5px] sm:text-sm font-medium transition cursor-pointer whitespace-nowrap"
                >
                  <Download size={14} className="text-[#E6C47E]" />
                  <span>Request Price Details</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openModal(
                      "Book a Site Visit",
                      "Schedule a personal guided tour off Doddaballapur Main Road with a Vinra Estates specialist.",
                      "Site Visit"
                    )
                  }
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#091C3A]/80 hover:bg-[#112A52] border border-white/40 backdrop-blur-sm text-white px-3.5 sm:px-5 py-2.5 sm:py-3 text-[11.5px] sm:text-sm font-medium transition cursor-pointer whitespace-nowrap"
                >
                  <Calendar size={14} className="text-[#E6C47E]" />
                  <span>Book a Site Visit</span>
                </button>
              </div>
            </div>

            {/* MOBILE VILLA + MOON SHOWCASE BREATHING SPACE */}
            <div className="lg:hidden min-h-[190px] sm:min-h-[250px] w-full shrink-0" aria-hidden="true" />

            {/* DEVELOPER & PROMOTER LOGO LOCKUP + RERA (BOTTOM ON MOBILE, BELOW BUTTONS ON DESKTOP) */}
            <div className="mt-2 sm:mt-6 w-full flex flex-col items-center">
              <div className="flex items-center justify-center gap-6 sm:gap-9 w-full">
                <div className="flex flex-col items-center text-center">
                  <span className="text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[2.2px] text-[#DCE4F5]/90 mb-1.5 sm:mb-2">
                    A Project By
                  </span>
                  <div className="rounded-lg bg-white px-3.5 sm:px-4 py-1 sm:py-1.5 shadow-md">
                    <Image
                      src="/under-the-silver-moon/ssd-logo.png"
                      alt="SSD Housing Official Logo"
                      width={120}
                      height={40}
                      className="h-5 sm:h-7 w-auto object-contain"
                    />
                  </div>
                </div>

                <span className="h-11 sm:h-12 w-px bg-white/30" />

                <div className="flex flex-col items-center text-center">
                  <span className="text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[2.2px] text-[#DCE4F5]/90 mb-1.5 sm:mb-2">
                    Promoted By
                  </span>
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <Image
                      src="/logo.webp"
                      alt="Vinra Estates Logo"
                      width={38}
                      height={38}
                      className="h-7 w-7 sm:h-9 sm:w-9 object-contain"
                    />
                    <span className="text-[11px] sm:text-xs font-semibold tracking-[2px] sm:tracking-[2.4px] uppercase text-white leading-tight text-left">
                      VINRA <br /> ESTATES
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3 sm:mt-4 w-full text-center text-[10px] sm:text-xs font-medium tracking-[1.4px] sm:tracking-[1.6px] text-[#E6C47E]">
                RERA: PRM/KA/RERA/1251/472/PR/050526/008623
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <SilverMoonEnquiry
        open={modalOpen}
        setOpen={setModalOpen}
        variant="popup"
        heading={modalHeading}
        description={modalDesc}
        defaultEnquiryType={modalType}
      />
    </>
  );
}
