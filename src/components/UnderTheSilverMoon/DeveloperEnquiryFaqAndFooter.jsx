"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Phone, Award, Building2, CheckCircle2, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SILVER_MOON_FAQS } from "./silverMoonData";
import SilverMoonEnquiry from "./SilverMoonEnquiry";

export default function DeveloperEnquiryFaqAndFooter() {
  const [openFaq, setOpenFaq] = useState(0);
  const [policyModal, setPolicyModal] = useState(null);

  return (
    <>
      {/* ================= 13. ABOUT THE DEVELOPER (SOFT LAVENDER PASTEL) ================= */}
      <section
        id="developer"
        className="bg-gradient-to-b from-[#F3EFF8] to-[#FAF8FC] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl bg-white border border-[#E2DBE8] p-7 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="rounded-2xl bg-[#FAF8FC] border border-[#E2DBE8] p-5 mb-5">
                <Image
                  src="/under-the-silver-moon/ssd-logo.png"
                  alt="SSD Housing Official Developer Logo"
                  width={220}
                  height={82}
                  className="h-14 w-auto object-contain"
                />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
                A Project By SSD Housing
              </p>
              <h2 className="mt-2 utsm-serif text-3xl sm:text-4xl font-semibold text-[#1E2746] leading-tight">
                Experience That Shapes Every Detail.
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                <div className="rounded-2xl bg-[#F3EFF8] border border-[#E2DBE8] p-4">
                  <p className="utsm-serif text-3xl font-semibold text-[#1E2746]">
                    30+ Yrs
                  </p>
                  <p className="text-[11px] font-medium text-[#4D5670] mt-1">
                    Bengaluru Development Legacy
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FDF3F6] border border-[#ECCAD8] p-4">
                  <p className="utsm-serif text-3xl font-semibold text-[#1E2746]">
                    60+
                  </p>
                  <p className="text-[11px] font-medium text-[#4D5670] mt-1">
                    Projects Delivered
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#4D5670] leading-relaxed">
              <p>
                <strong className="text-[#1E2746]">SS Developers (SSD Housing)</strong>{" "}
                is a Bengaluru-based real estate development company with over
                30 years of experience in building residential and commercial
                spaces across the city.
              </p>
              <p>
                Founded by <strong className="text-[#1E2746]">Mr. V. Purushotham</strong>,
                the company has delivered over 60 projects spanning residential
                apartments, commercial buildings, independent homes and plotted
                developments.
              </p>
              <p>
                Over the years, SS Developers has built a reputation for quality
                construction, timely delivery and transparent business practices.
                Today led by Mr. Purushotham and Venkat Purushotham, every
                development reflects thoughtful planning, strong execution and
                long-term customer respect.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FA] border border-[#DCE3F0] px-4 py-1.5 text-xs font-semibold text-[#1E2746]">
                  <Award size={14} className="text-[#B68B40]" /> Quality Construction
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF3F6] border border-[#ECCAD8] px-4 py-1.5 text-xs font-semibold text-[#1E2746]">
                  <CheckCircle2 size={14} className="text-[#C94A7C]" /> Timely Delivery
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF7F2] border border-[#EAE0D2] px-4 py-1.5 text-xs font-semibold text-[#1E2746]">
                  <Building2 size={14} className="text-[#B68B40]" /> Transparent Practices
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 15. ENQUIRY SECTION (POWDER SKY PASTEL CONVERSION) ================= */}
      <section
        id="contact"
        className="bg-gradient-to-b from-[#EEF3FA] to-[#FAF8FC] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT PROMOTER ADVISORY COLUMN */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.webp"
                alt="Vinra Estates Promoter Logo"
                width={46}
                height={46}
                className="h-11 w-11 object-contain"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#B68B40]">
                  Promoted By
                </p>
                <p className="text-sm font-bold text-[#1E2746]">
                  VINRA ESTATES
                </p>
              </div>
            </div>

            <h2 className="utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746] leading-tight">
              Speak Directly With Vinra Estates Advisory.
            </h2>

            <p className="text-sm sm:text-base text-[#4D5670] leading-relaxed">
              Every customer enquiry for <strong>Under The Silver Moon</strong>{" "}
              is handled directly by Vinra Estates—helping you evaluate East &amp;
              West orientations, request pricing, review specifications, and
              schedule a private guided visit off Doddaballapur Main Road.
            </p>

            {/* HELPLINE CARD */}
            <div className="rounded-3xl bg-white border border-[#E2DBE8] p-6 sm:p-7 shadow-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#B68B40]">
                Vinra Estates Real Estate Helpline
              </p>
              <a
                href="tel:6366699888"
                className="mt-2 inline-flex items-center gap-3 text-3xl sm:text-4xl font-bold text-[#1E2746] hover:text-[#B68B40] transition"
              >
                <Phone size={26} className="text-[#C49A52]" />
                <span>6366699888</span>
              </a>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="tel:6366699888"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E2746] hover:bg-[#2C3760] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition"
                >
                  <Phone size={14} /> Click to Call
                </a>
                <a
                  href="https://wa.me/916366699888?text=Hi%20Vinra%20Estates%2C%20I%20would%20like%20details%20for%20Under%20The%20Silver%20Moon%204-Bedroom%20Villas."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1FB658] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition"
                >
                  <FaWhatsapp size={15} /> WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT LEAD FORM */}
          <div className="lg:col-span-7">
            <SilverMoonEnquiry
              variant="inline"
              heading="Your Life Under The Silver Moon Begins Here."
              description="Explore thoughtfully designed four-bedroom villas with Vinra Estates. Request pricing, floor plans, brochure details or arrange a personal site visit."
              buttonText="GET PROJECT DETAILS"
            />
          </div>
        </div>
      </section>

      {/* ================= 17. FAQ SECTION – AEO (PEARL PASTEL ACCORDION) ================= */}
      <section
        id="faq"
        className="bg-[#FAF9FB] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E2DBE8] scroll-mt-16"
      >
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B68B40]">
              Project Guide &amp; Answers
            </p>
            <h2 className="mt-2 utsm-serif text-4xl sm:text-5xl font-semibold text-[#1E2746]">
              Frequently Asked Questions.
            </h2>
          </div>

          <div className="space-y-3">
            {SILVER_MOON_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[#E2DBE8] bg-white overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left hover:bg-[#F3EFF8]/45 transition cursor-pointer"
                  >
                    <h3 className="text-sm sm:text-base font-semibold text-[#1E2746]">
                      {item.q}
                    </h3>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#6B738D] transition-transform ${
                        isOpen ? "rotate-180 text-[#B68B40]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#4D5670] leading-relaxed border-t border-[#F4EFF8]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 19. LIGHT PASTEL LAVENDER FOOTER ================= */}
      <footer className="bg-gradient-to-b from-[#F3EFF8] to-[#ECE6F4] text-[#1E2746] pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-[#DFD6EA]">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DFD6EA]">
            {/* PROJECT IDENTITY + DUAL OFFICIAL LOGOS */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-4">
                <Image
                  src="/under-the-silver-moon/logo-silver-moon-light.png"
                  alt="Under The Silver Moon Official Logo"
                  width={120}
                  height={145}
                  className="h-20 w-auto object-contain"
                />
                <div>
                  <p className="text-xs font-bold tracking-[2.5px] uppercase text-[#1E2746]">
                    UNDER THE SILVER MOON
                  </p>
                  <p className="utsm-serif text-lg italic text-[#B68B40]">
                    Where life unfolds.
                  </p>
                  <p className="mt-1 text-xs text-[#4D5670]">
                    Off Doddaballapur Main Road, North Bengaluru
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="rounded-xl bg-white border border-[#E2DBE8] px-4 py-2.5">
                  <span className="block text-[9px] font-bold uppercase tracking-[1.8px] text-[#8A91A6] mb-1">
                    A Project By
                  </span>
                  <Image
                    src="/under-the-silver-moon/ssd-logo.png"
                    alt="SSD Housing Official Logo"
                    width={110}
                    height={38}
                    className="h-6 w-auto object-contain"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#E2DBE8] px-4 py-2.5 flex items-center gap-2.5">
                  <Image
                    src="/logo.webp"
                    alt="Vinra Estates Logo"
                    width={32}
                    height={32}
                    className="h-7 w-7 object-contain"
                  />
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-[1.8px] text-[#B68B40]">
                      Promoted By
                    </span>
                    <span className="text-xs font-bold text-[#1E2746]">
                      VINRA ESTATES
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* PROJECT LINKS */}
            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#B68B40] mb-3">
                Explore Project
              </p>
              <ul className="space-y-2 text-[#4D5670]">
                <li>
                  <a href="#overview" className="hover:text-[#1E2746] transition">
                    Project Overview
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-[#1E2746] transition">
                    Architecture
                  </a>
                </li>
                <li>
                  <a href="#villa-configs" className="hover:text-[#1E2746] transition">
                    Villa Details
                  </a>
                </li>
                <li>
                  <a href="#amenities" className="hover:text-[#1E2746] transition">
                    Amenities
                  </a>
                </li>
                <li>
                  <a href="#location" className="hover:text-[#1E2746] transition">
                    Location
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#1E2746] transition">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#1E2746] transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* ENQUIRIES & VINRA PORTFOLIO LINKS */}
            <div className="md:col-span-4 space-y-3 text-sm">
              <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#B68B40]">
                Real Estate Enquiries
              </p>
              <a
                href="tel:6366699888"
                className="block text-2xl font-bold text-[#1E2746] hover:text-[#B68B40] transition"
              >
                6366699888
              </a>
              <p className="text-xs text-[#4D5670]">
                Marketing Promoter: Vinra Estates, Bengaluru
              </p>

              <div className="pt-3 border-t border-[#DFD6EA]">
                <p className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#8A91A6] mb-2">
                  More from Vinra Estates
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#1E2746]">
                  <Link href="/" className="hover:text-[#B68B40]">
                    Home
                  </Link>
                  <Link href="/projects" className="hover:text-[#B68B40]">
                    All Projects
                  </Link>
                  <Link href="/kbr-prime" className="hover:text-[#B68B40]">
                    KBR Prime
                  </Link>
                  <Link href="/BMR_velverde" className="hover:text-[#B68B40]">
                    BMR Velverde
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#545D78]">
            <p>
              Note: Brochure images are artist&apos;s impressions. Stated areas
              (~2,535–2,575 sq. ft.), RERA registration, pricing &amp; possession
              schedules are subject to developer confirmation from SSD Housing.
            </p>
            <div className="flex items-center gap-5 shrink-0 font-semibold text-[#1E2746]">
              <button
                type="button"
                onClick={() => setPolicyModal("privacy")}
                className="hover:text-[#B68B40] cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal("terms")}
                className="hover:text-[#B68B40] cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= FLOATING CONVERSION ELEMENTS ================= */}
      {/* FLOATING RIGHT-SIDE CIRCULAR WHATSAPP & CALL BUTTONS (MOBILE + DESKTOP) */}
      <div className="flex fixed right-4 sm:right-5 bottom-5 sm:bottom-6 z-40 flex-col gap-3">
        <a
          href="https://wa.me/916366699888?text=Hi%20Vinra%20Estates%2C%20I%20am%20enquiring%20about%20Under%20The%20Silver%20Moon%20villas."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Vinra Estates"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition"
        >
          <FaWhatsapp size={22} />
        </a>
        <a
          href="tel:6366699888"
          aria-label="Call Vinra Estates Helpline 6366699888"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E2746] text-[#F4D99E] border border-[#E2DBE8] shadow-lg hover:scale-105 transition"
        >
          <Phone size={19} />
        </a>
      </div>

      {/* PRIVACY / TERMS MODAL */}
      {policyModal && (
        <div
          onClick={() => setPolicyModal(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#151D38]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-[#FAF8FC] border border-[#E2DBE8] p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              aria-label="Close legal notice"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1E2746] border border-[#E2DBE8] cursor-pointer"
            >
              <X size={16} />
            </button>
            <h3 className="utsm-serif text-2xl font-semibold text-[#1E2746]">
              {policyModal === "privacy"
                ? "Privacy Policy"
                : "Terms & Conditions"}
            </h3>
            <p className="mt-3 text-sm text-[#4D5670] leading-relaxed">
              {policyModal === "privacy"
                ? "Information submitted through this page is received directly by Vinra Estates solely to share official Under The Silver Moon project brochures, pricing details, floor plans and private site visit coordination. Customer information is never sold to external third parties."
                : "Under The Silver Moon is a residential villa project by SSD Housing, marketed and promoted by Vinra Estates. Architectural renders, interiors, stated approximate areas (~2,535–2,575 sq. ft.) and schematic maps from the project brochure are indicative representations and subject to formal developer confirmation and allotment agreements."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
