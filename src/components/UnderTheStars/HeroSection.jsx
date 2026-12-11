"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Home,
  Layers,
  Leaf,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Trees,
  X,
} from "lucide-react";
import UnderTheStarsEnquiry from "./UnderTheStarsEnquiry";

const navItems = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "villa-plans", label: "Villas", href: "#villa-plans" },
  { id: "amenities", label: "Amenities", href: "#amenities" },
  { id: "interiors", label: "Gallery", href: "#interiors" },
  { id: "location", label: "Location", href: "#location" },
];

export default function HeroSection() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");
  const [modalState, setModalState] = useState({
    heading: "Book a Site Visit",
    description:
      "Schedule a guided visit to Under The Stars at Nellukunte with a Vinra Estates advisor.",
    buttonText: "GET PROJECT DETAILS",
    enquiryType: "Site Visit",
  });

  useEffect(() => {
    const trackedIds = ["overview", "villa-plans", "amenities", "interiors", "location"];
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      for (let i = trackedIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(trackedIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(trackedIds[i]);
          return;
        }
      }
      setActiveNav("overview");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openEnquiryModal = (heading, description, enquiryType) => {
    setModalState({
      heading,
      description,
      buttonText: "GET PROJECT DETAILS",
      enquiryType,
    });
    setEnquiryOpen(true);
  };

  const handleAnchorClick = (e, href, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (id) setActiveNav(id);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ================= LUXURY FLOATING CAPSULE NAVBAR (TRANSPARENT ON HERO) ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? "bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#E6DED3] shadow-[0_6px_24px_rgba(43,34,27,0.06)]"
            : "bg-transparent border-b border-transparent"
          }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-4">
          {/* LEFT MAIN VINRA LOGO + DIRECT PROJECT CONTEXT */}
          <div className="flex items-center gap-3.5 shrink-0">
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
                className="w-[88px] md:w-[108px] h-auto object-contain"
              />
            </Link>

            <div className="hidden xl:flex items-center gap-3 pl-3.5 border-l border-[#D8CEC0]">
              <div className="leading-tight">
                <p className="uts-serif text-[13px] font-bold tracking-wide text-[#2B221B]">
                  Under The Stars
                </p>
                <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-[#7A6B5D]">
                  4 BHK Villas • North Bengaluru
                </p>
              </div>
            </div>
          </div>

          {/* LUXURY FROSTED CAPSULE (EXACT 6 ITEMS: OVERVIEW, VILLAS, AMENITIES, GALLERY, LOCATION, ENQUIRE) */}
          <nav
            aria-label="Under The Stars Navigation"
            className="hidden md:flex items-center gap-1 lg:gap-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#DFD4C3] p-1.5 shadow-[0_8px_28px_rgba(43,34,27,0.08)]"
          >
            {navItems.map((item) => {
              const isActive = scrolled && activeNav === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href, item.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 lg:px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-200 ${isActive
                      ? "bg-[#EFE7DA] text-[#5B432C] shadow-xs"
                      : "text-[#2B221B] hover:bg-[#F6F1E9] hover:text-[#5B432C]"
                    }`}
                >
                  {item.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={() =>
                openEnquiryModal(
                  "Enquire About Under The Stars",
                  "Share your details for direct pricing, 4 BHK floor plans & private site visit scheduling.",
                  "General Enquiry"
                )
              }
              className="ml-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#5B432C] to-[#745538] hover:brightness-110 px-5 py-2 text-[13px] font-bold tracking-wide text-white shadow-sm transition-all cursor-pointer"
            >
              <MessageSquare size={13} className="text-[#f3d997]" />
              <span>Enquire</span>
            </button>
          </nav>

          {/* MOBILE HAMBURGER TRIGGER */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Under The Stars Navigation"
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#DFD4C3] bg-white/85 backdrop-blur-md text-[#2B221B] shadow-sm cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* RESPONSIVE MOBILE HAMBURGER MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden mx-4 mb-3 rounded-2xl border border-[#DFD4C3] bg-[#FAF7F2]/98 backdrop-blur-md p-4 shadow-2xl">
            <div className="pb-3 mb-2 border-b border-[#E6DED3]">
              <p className="uts-serif text-base font-bold text-[#2B221B]">
                Under The Stars
              </p>
              <p className="text-[11px] font-medium text-[#7A6B5D]">
                4 BHK Private Villas • Nellukunte, North Bengaluru
              </p>
            </div>
            <nav
              aria-label="Mobile Under The Stars Navigation"
              className="flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href, item.id)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#2B221B] hover:bg-[#EFE7DA] transition"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiryModal(
                    "Enquire About Under The Stars",
                    "Share your details for direct pricing, 4 BHK floor plans & private site visit scheduling.",
                    "General Enquiry"
                  );
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B432C] to-[#745538] py-3 text-sm font-bold text-white shadow-sm transition cursor-pointer"
              >
                <MessageSquare size={15} className="text-[#f3d997]" />
                <span>Enquire Now</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <section
        id="hero"
        className="relative h-[100dvh] max-h-[100dvh] w-full max-w-full overflow-hidden bg-[#FAF6F0] text-[#2B221B] flex flex-col justify-between pt-16 sm:pt-[76px]"
      >
        {/* ARCHITECTURAL ENTRANCE BACKGROUNDS (DESKTOP + DEDICATED MOBILE PORTRAIT) */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Mobile Portrait Background (Uploaded Mobile Image 1) */}
          <Image
            src="/under-the-stars/hero-daylight-mobile-bg.webp"
            alt="Under The Stars by SSD Housing Sunlit Entrance Mobile View in Nellukunte, North Bengaluru"
            fill
            priority
            sizes="100vw"
            className="block md:hidden object-cover object-bottom"
          />

          {/* Desktop Background */}
          <Image
            src="/under-the-stars/ssd.png"
            alt="Under The Stars by SSD Housing Sunlit Grand Entrance in Nellukunte, North Bengaluru"
            fill
            priority
            sizes="100vw"
            className="hidden md:block object-cover object-right md:object-center"
          />
        </div>

        {/* HERO CONTENT (CENTERED IN MIDDLE WITH BALANCED TOP & BOTTOM SPACE) */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 min-h-0 flex flex-col justify-between py-3 sm:py-5 lg:py-6">
          {/* COMPACT PROJECT WORDMARK ROW */}
          <div className="flex items-center justify-start md:justify-end shrink-0">
            <div className="w-[140px] sm:w-[175px] xl:w-[195px]">
              <Image
                src="/under-the-stars/logo-under-the-stars-dark.webp"
                alt="Under The Stars — Premium Boutique Villas"
                width={806}
                height={271}
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* EDITORIAL COPY, HIGHLIGHTS & TWO SIDE-BY-SIDE ACTION PILLS */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mt-3 mb-auto md:my-auto py-2 sm:py-4 max-w-xl"
          >
            {/* EYEBROW */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-px w-6 sm:w-8 bg-[#8C6E4B]" />
              <p className="text-[10px] sm:text-xs font-bold tracking-[2.5px] sm:tracking-[3px] uppercase text-[#5B432C]">
                4 BHK PREMIUM VILLAS
              </p>
            </div>

            {/* HEADLINE */}
            <h1 className="mt-2 sm:mt-2.5 uts-serif text-[30px] sm:text-4xl lg:text-[48px] xl:text-[54px] font-semibold leading-[1.06] tracking-tight text-[#2B221B]">
              Premium 4 BHK Villas <br />
              in North Bengaluru
            </h1>

            <p className="sr-only">
              UNDER THE STARS — Room for Life. Space to Belong. A Project By SSD
              Housing, Promoted By Vinra Estates.
            </p>

            {/* SUBTITLE */}
            <p className="mt-2.5 sm:mt-3 max-w-lg text-[13px] sm:text-[15px] lg:text-base font-medium text-[#3B312A] leading-snug sm:leading-relaxed">
              Boutique villa community at Nellukunte, designed for space,
              privacy and a better family life.
            </p>

            {/* 4-COLUMN ICON HIGHLIGHTS ROW */}
            <div className="mt-4 sm:mt-6 grid grid-cols-4 divide-x divide-[#D8CEC0]/80 max-w-xl">
              <div className="flex flex-col items-center text-center py-0.5 pr-1.5 sm:pr-4">
                <Home size={16} strokeWidth={1.75} className="text-[#5B432C] mb-1 sm:mb-1.5" />
                <span className="text-[10px] sm:text-xs font-semibold text-[#2B221B] leading-tight sm:leading-snug">
                  4 BHK <br className="sm:hidden" />
                  Villas
                </span>
              </div>

              <div className="flex flex-col items-center text-center py-0.5 px-1.5 sm:px-4">
                <Leaf size={16} strokeWidth={1.75} className="text-[#5B432C] mb-1 sm:mb-1.5" />
                <span className="text-[10px] sm:text-xs font-semibold text-[#2B221B] leading-tight sm:leading-snug">
                  6 Acres <br />
                  (Phase I)
                </span>
              </div>

              <div className="flex flex-col items-center text-center py-0.5 px-1.5 sm:px-4">
                <Trees size={16} strokeWidth={1.75} className="text-[#5B432C] mb-1 sm:mb-1.5" />
                <span className="text-[10px] sm:text-xs font-semibold text-[#2B221B] leading-tight sm:leading-snug">
                  55% Open <br />
                  Space
                </span>
              </div>

              <div className="flex flex-col items-center text-center py-0.5 pl-1.5 sm:pl-4">
                <Layers size={16} strokeWidth={1.75} className="text-[#5B432C] mb-1 sm:mb-1.5" />
                <span className="text-[10px] sm:text-xs font-semibold text-[#2B221B] leading-tight sm:leading-snug">
                  30-Acre <br className="sm:hidden" />
                  Development
                </span>
              </div>
            </div>

            {/* TWO SIDE-BY-SIDE BUTTONS (BOOK A SITE VISIT + NELLUKUNTE LOCATION) */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal(
                    "Book a Site Visit",
                    "Schedule a guided visit to Under The Stars at Nellukunte with a Vinra Estates advisor.",
                    "Site Visit"
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#5B432C] hover:bg-[#46321F] px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md transition cursor-pointer whitespace-nowrap"
              >
                <Calendar size={14} className="text-[#f3d997] shrink-0" />
                <span>Book a Site Visit</span>
              </button>

              <a
                href="#location"
                onClick={(e) => handleAnchorClick(e, "#location", "location")}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/85 hover:bg-white backdrop-blur-sm border border-[#7A624B]/55 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#2B221B] shadow-sm transition whitespace-nowrap"
              >
                <MapPin size={14} className="text-[#5B432C] shrink-0" />
                <span>Nellukunte, North Bengaluru</span>
              </a>
            </div>
          </motion.div>

          {/* BOTTOM BALANCE SPACER FOR VERTICAL CENTERING */}
          <div className="hidden md:block h-4 shrink-0" aria-hidden="true" />
        </div>

                      {/* BOTTOM FROSTED ATTRIBUTION BAR MATCHING REFERENCE IMAGE 2 */}
                      <div className="relative z-10 w-full shrink-0 border-t border-[#E6DED3] bg-white/90 sm:bg-white/80 backdrop-blur-md">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-center sm:justify-between gap-4">
                          <div className="flex w-full sm:w-auto items-center justify-around sm:justify-start gap-3 sm:gap-7">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <Image
                                src="/under-the-stars/ssd-logo.webp"
                                alt="SSD Housing — Developer Logo"
                                width={90}
                                height={36}
                                className="h-5 sm:h-7 w-auto object-contain"
                              />
                              <div className="leading-tight">
                                <p className="text-[8px] sm:text-[9px] font-semibold tracking-[1.5px] sm:tracking-[1.8px] uppercase text-[#7A6B5D]">
                                  A PROJECT BY
                                </p>
                                <p className="text-xs sm:text-sm font-bold text-[#2B221B]">
                                  SSD Housing
                                </p>
                              </div>
                            </div>

                            <div className="h-6 sm:h-7 w-px bg-[#D8CEC0]" />

                            <div className="flex items-center gap-2 sm:gap-3">
                              <Image
                                src="/logo.webp"
                                alt="Vinra Estates — Official Promoter Logo"
                                width={78}
                                height={42}
                                className="h-5 sm:h-7 w-auto object-contain"
                              />
                              <div className="leading-tight">
                                <p className="text-[8px] sm:text-[9px] font-semibold tracking-[1.5px] sm:tracking-[1.8px] uppercase text-[#7A6B5D]">
                                  PROMOTED BY
                                </p>
                                <p className="text-xs sm:text-sm font-bold text-[#2B221B]">
                                  Vinra Estates
                                </p>
                              </div>
                            </div>
                          </div>

                          <a
                            href="tel:+916366699888"
                            className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-[#5B432C] hover:text-[#2B221B] transition"
                          >
                            <Phone size={13} />
                            <span>Vinra Helpline: 6366699888</span>
                          </a>
                        </div>
                      </div>
                    </section>

                    <UnderTheStarsEnquiry
                      open={enquiryOpen}
                      setOpen={setEnquiryOpen}
                      variant="popup"
                      heading={modalState.heading}
                      description={modalState.description}
                      buttonText={modalState.buttonText}
                      defaultEnquiryType={modalState.enquiryType}
                    />
                  </>
                  );
}
