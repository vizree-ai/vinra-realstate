"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  TrainFront,
  Phone,
  ChevronDown,
  X,
  MessageSquare,
} from "lucide-react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import UnderTheStarsEnquiry from "./UnderTheStarsEnquiry";

const locationCategories = [
  {
    icon: TrainFront,
    title: "Major Roads & Railway",
    items: [
      "Just off State Highway SH-09, Rajankunte",
      "Rajanukunte Railway Station",
      "Marasandra Junction",
    ],
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    items: [
      "Presidency University",
      "Sai Vidya Engineering College",
      "RL Jalappa Engineering College",
      "Suman Group of Institutions",
    ],
  },
  {
    icon: HeartPulse,
    title: "Hospitals & Healthcare",
    items: [
      "New Manipal Hospital",
      "Seven Hills Hospital",
      "Chiguru Multi Speciality Hospital",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Shopping & Civic Hubs",
    items: ["D-Mart", "North Bangalore DC Office"],
  },
];

const faqs = [
  {
    q: "What is Under The Stars by SSD Housing?",
    a: "Under The Stars by SSD Housing is a gated residential community of 67 private 4 BHK villas spanning 6 acres with 55% open space in Rajankunte, Bangalore, promoted by Vinra Estates.",
  },
  {
    q: "Where is Under The Stars located?",
    a: "Under The Stars is located at Rajankunte, Bangalore, just off State Highway SH-09 near Yelahanka, with convenient access to Rajanukunte Railway Station, Marasandra Junction, Presidency University, New Manipal Hospital, and D-Mart.",
  },
  {
    q: "How many villas are available at Under The Stars?",
    a: "Under The Stars features a total of 67 private 4 BHK residential villas planned around landscaped avenues, a central green park, outdoor sports courts, and a community clubhouse.",
  },
  {
    q: "What is the total land area of Under The Stars?",
    a: "Under The Stars spans 6 acres in Rajankunte, Bangalore, with 55% open space dedicated to parks, pathways, and outdoor amenities.",
  },
  {
    q: "What configurations are available?",
    a: "Every home at Under The Stars is a 4 BHK G+2 independent villa spanning Ground, First, and Second levels with private terrace spaces, twin covered parking bays, and built-up areas ranging from 1,871 Sq.Ft. to 4,736 Sq.Ft.",
  },
  {
    q: "What is the RERA registration number of Under The Stars?",
    a: "Under The Stars is registered under Karnataka RERA with registration number PRM/KA/RERA/1251/472/PR/290126/008434.",
  },
  {
    q: "How can I get the Under The Stars floor plan?",
    a: "You can preview representative 4 BHK floor plans in the Villa Configurations section on this page and click Get Price & Plan or Download All Floor Plans to receive the complete 67-villa CAD floor plan set.",
  },
  {
    q: "How can I request the Under The Stars brochure?",
    a: "You can request the official Under The Stars brochure by submitting the enquiry form on this page or clicking Download Full Specs / Unlock & Download All Photos.",
  },
  {
    q: "How can I arrange a site visit?",
    a: "You can schedule a guided site visit to Under The Stars in Rajankunte, Bangalore by clicking Book a Site Visit, submitting the enquiry form on this page, or connecting with Vinra Estates via WhatsApp or the Contact Us section.",
  },
  {
    q: "Who is the developer of Under The Stars?",
    a: "Under The Stars is developed by SSD Housing.",
  },
  {
    q: "Who is the promoter of Under The Stars?",
    a: "Under The Stars by SSD Housing is officially promoted by Vinra Estates.",
  },
  {
    q: "Are there 4 BHK villas in North Bangalore?",
    a: "Yes, Under The Stars by SSD Housing offers 67 independent 4 BHK gated community villas in Rajankunte, North Bangalore, starting from ₹2 Cr onwards.",
  },
  {
    q: "What amenities are available at Under The Stars?",
    a: "Verified amenities include a community clubhouse with gymnasium, rooftop swimming pool, co-working space and library, half basketball court, practice cricket pitch, pickleball and badminton courts, jogging tracks, children's play area with zipline and adventure climbing wall, mini golf putting green, outdoor workstation, agility pet park, and a central landscaped park.",
  },
];

function LazyNorthBengaluruMap() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || shouldLoad) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="relative h-[360px] sm:h-[420px] lg:h-full lg:min-h-[420px] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#0b1322] shadow-md flex items-center justify-center"
    >
      {shouldLoad ? (
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3883.25!2d77.5414618!3d13.2221161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae2112fb15cc89%3A0xfacb1df779e61811!2sUNDER%20THE%20STARS%3AVILLAS%20BY%20SSD!5e0!3m2!1sen!2sin!4v1716190000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Under The Stars by SSD Housing — Rajankunte, Bangalore"
        />
      ) : (
        <div className="p-6 text-center text-white">
          <MapPin className="mx-auto mb-3 h-9 w-9 text-[#c9a65b]" />
          <p className="uts-serif text-2xl font-semibold">Under The Stars</p>
          <p className="mt-1 text-xs text-slate-300">
            Rajankunte, Bangalore
          </p>
          <button
            type="button"
            onClick={() => setShouldLoad(true)}
            className="mt-4 rounded-full bg-[#c9a65b] px-5 py-2 text-xs font-bold text-[#091220] cursor-pointer"
          >
            Load Map View
          </button>
        </div>
      )}
    </div>
  );
}

export default function DeveloperLocationAndContact() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [floatingEnquiryOpen, setFloatingEnquiryOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState(null);

  return (
    <>
      {/* ================= 11. LOCATION & CONNECTIVITY ================= */}
      <section
        id="location"
        className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
              Location &amp; Connectivity
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#0b1322]">
              Under The Stars Location – Rajankunte, Bangalore
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
              Situated at <strong>Rajankunte, Bangalore</strong>, just off
              State Highway SH-09—surrounded by established universities,
              hospitals, railway connectivity, and daily conveniences listed in
              the official brochure.
            </p>
          </div>

          {/* MAP (LEFT) & CONNECTIVITY TEXT (RIGHT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6">
              <LazyNorthBengaluruMap />
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {locationCategories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-stone-200/90 bg-[#FAF7F2] p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b1322] text-[#e6c884] mb-3">
                      <Icon size={18} />
                    </div>
                    <h3 className="uts-serif text-xl font-semibold text-[#0b1322]">
                      {cat.title}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-stone-700">
                      {cat.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#9b7631] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>


        </div>
      </section>

      {/* ================= 12. VINRA PROMOTION CARD (CENTERED) ================= */}
      <section
        id="developer"
        className="bg-[#FAF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-2xl">
          {/* PROMOTED BY VINRA ESTATES CARD */}
          <div className="rounded-3xl bg-[#0b1322] p-7 sm:p-10 text-white shadow-xl border border-white/10">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#c9a65b]">
                  Why Choose Under The Stars by SSD Housing?
                </p>
                <h2 className="mt-1 uts-serif text-3xl font-semibold text-white">
                  Vinra Estates
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Official Promoter • A Unit of Vinra Group
                </p>
              </div>
              <div className="rounded-xl bg-white p-2">
                <Image
                  src="/logo.webp"
                  alt="Vinra Estates — Official Promoter Logo"
                  width={92}
                  height={50}
                  loading="lazy"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-300 leading-relaxed">
              <strong>Vinra Estates</strong> is the official promoter for{" "}
              <a
                href="#overview"
                className="text-[#c9a65b] underline underline-offset-4 hover:text-white transition"
              >
                Under The Stars by SSD Housing
              </a>
              , featuring 67 private 4 BHK villas across 6 acres with 55% open
              space at Rajankunte, Bangalore. Connect with our advisory desk for
              verified project information, villa floor plans, pricing guidance,
              and arranged site visits.
            </p>



            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+916366699888"
                aria-label="Call Vinra Estates Advisory Desk"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a65b] hover:bg-[#d8b872] px-5 py-3 text-sm font-bold text-[#091220] transition"
              >
                <Phone size={15} />
                <span>Call Advisor</span>
              </a>
              <a
                href="https://wa.me/916366699888?text=Hi%20Vinra%20Estates%2C%20I%20would%20like%20details%20for%20Under%20The%20Stars%204%20BHK%20Villas%20by%20SSD%20Housing."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 hover:bg-white/15 px-5 py-3 text-sm font-semibold text-white transition"
              >
                <FaWhatsapp size={17} className="text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold tracking-[2px] uppercase text-[#c9a65b]">
                Under The Stars RERA Registration Details
              </h3>
              <p className="mt-1.5 text-[11px] text-slate-400 leading-relaxed">
                Karnataka RERA Registration Number:{" "}
                <code>PRM/KA/RERA/1251/472/PR/290126/008434</code>. Prospective
                buyers are advised to verify official registration details and
                final specifications with SSD Housing or Vinra Estates prior to
                booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 13 & 15. LEAD GENERATION + 8-ITEM FAQ ================= */}
      <section
        id="contact"
        className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: 8-ITEM FAQ ACCORDION */}
          <div id="faq" className="lg:col-span-7 scroll-mt-20">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl font-semibold text-[#0b1322]">
              Project Information &amp; Advisory.
            </h2>
            <div className="mt-8 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-stone-200 bg-[#FAF7F2] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#0b1322] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={17}
                        className={`shrink-0 text-stone-500 transition-transform ${isOpen ? "rotate-180 text-[#9b7631]" : ""
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-stone-200/70">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: LEAD GENERATION FORM */}
          <div className="lg:col-span-5">
            <h3 className="mb-3 uts-serif text-2xl font-semibold text-[#0b1322]">
              Book a Site Visit for Under The Stars
            </h3>
            <UnderTheStarsEnquiry variant="section" />
          </div>
        </div>
      </section>

      {/* ================= 16. DEDICATED UNDER THE STARS PROJECT FOOTER ================= */}
      <footer className="bg-[#070d18] text-white pt-16 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* PROJECT TITLE & DEVELOPER ATTRIBUTION */}
            <div className="md:col-span-5 space-y-5">
              <div>
                <p className="uts-serif text-2xl sm:text-3xl font-semibold tracking-wide text-white">
                  UNDER THE STARS
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#c9a65b]">
                  4 BHK Villas | Rajankunte, Bangalore
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 max-w-[400px] pt-2">
                <div className="flex flex-col items-center justify-between text-center rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[2px] uppercase text-slate-400">
                      A Project By
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5 mb-2.5">
                      SSD HOUSING
                    </p>
                  </div>
                  <div className="w-full h-[72px] rounded-xl bg-white flex items-center justify-center px-3 py-1.5">
                    <Image
                      src="/under-the-stars/ssd-logo.webp"
                      alt="SSD Housing Logo"
                      width={80}
                      height={32}
                      loading="lazy"
                      className="h-5 sm:h-6 w-auto object-contain"
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between text-center rounded-2xl border border-[#c9a65b]/35 bg-white/5 p-3.5">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#c9a65b]">
                      Promoted By
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5 mb-2.5">
                      VINRA ESTATES
                    </p>
                  </div>
                  <div className="w-full h-[72px] rounded-xl bg-white flex items-center justify-center px-2 py-1">
                    <Image
                      src="/logo.webp"
                      alt="Vinra Estates Logo"
                      width={180}
                      height={96}
                      loading="lazy"
                      className="h-14 sm:h-16 w-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PROJECT LINKS (INCLUDES MOVED DEVELOPER & FAQ LINKS) */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold tracking-[2.5px] uppercase text-[#c9a65b]">
                Explore Project
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <a href="#overview" className="hover:text-white transition">
                    Overview &amp; About
                  </a>
                </li>
                <li>
                  <a href="#master-plan" className="hover:text-white transition">
                    Master Plan
                  </a>
                </li>
                <li>
                  <a href="#villa-plans" className="hover:text-white transition">
                    Villa Configurations
                  </a>
                </li>
                <li>
                  <a href="#amenities" className="hover:text-white transition">
                    Amenities
                  </a>
                </li>
                <li>
                  <a href="#specifications" className="hover:text-white transition">
                    Specifications
                  </a>
                </li>
                <li>
                  <a href="#location" className="hover:text-white transition">
                    Location
                  </a>
                </li>

                <li>
                  <a href="#faq" className="hover:text-white transition">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* VINRA LINKS & ENQUIRIES */}
            <div className="md:col-span-4 space-y-4">
              <p className="text-xs font-semibold tracking-[2.5px] uppercase text-[#c9a65b]">
                Contact Us
              </p>
              <a
                href="tel:+916366699888"
                aria-label="Call Vinra Estates Advisory Desk"
                className="inline-flex items-center gap-2 uts-serif text-2xl font-semibold text-white hover:text-[#e6c884] transition"
              >
                <Phone size={18} className="text-[#c9a65b]" />
                <span>Call Advisory Desk</span>
              </a>

              <div className="pt-2 space-y-2 text-xs text-slate-300">
                <div className="flex gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setPolicyModal("privacy")}
                    className="underline hover:text-white cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => setPolicyModal("terms")}
                    className="underline hover:text-white cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 text-[11px] text-slate-400 flex flex-col sm:flex-row justify-between gap-3">
            <p>
              Under The Stars is a Residential Villa Project by SSD Housing, promoted by Vinra Estates.
            </p>
            <p>© {new Date().getFullYear()} Vinra Estates. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* ================= 14. FLOATING CONVERSION ELEMENTS ================= */}
      {/* DESKTOP & GENERAL FLOATING CALL + WHATSAPP + ENQUIRE CTA */}
      <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-3 md:bottom-8 md:right-6">


        <a
          href="tel:+916366699888"
          aria-label="Call Vinra Estates Advisory Desk"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b1322] border border-[#c9a65b]/50 text-[#e6c884] shadow-xl hover:scale-105 transition"
        >
          <FaPhoneAlt className="text-base" />
        </a>

        <a
          href="https://wa.me/916366699888?text=Hi%20Vinra%20Estates%2C%20I%20am%20interested%20in%20Under%20The%20Stars%204%20BHK%20Villas."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Vinra Estates"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 transition"
        >
          <FaWhatsapp className="text-2xl" />
        </a>
        <button
          type="button"
          onClick={() => setFloatingEnquiryOpen(true)}
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#0b1322] border border-[#c9a65b]/60 px-4 py-2.5 text-xs font-bold text-[#e6c884] shadow-xl hover:bg-[#16243d] transition cursor-pointer"
        >
          <MessageSquare size={14} />
          <span>Get Project Details</span>
        </button>
      </div>

      {/* MOBILE STICKY ENQUIRY CTA */}
      <div className="fixed inset-x-0 bottom-3 z-50 px-4 md:hidden pointer-events-none flex justify-center">
        <button
          type="button"
          onClick={() => setFloatingEnquiryOpen(true)}
          className="pointer-events-auto w-full max-w-xs rounded-full bg-gradient-to-r from-[#b98c3a] to-[#d7b56d] py-2.5 text-xs font-bold text-[#091220] shadow-xl cursor-pointer"
        >
          GET PROJECT DETAILS
        </button>
      </div>

      {/* PRIVACY / TERMS MODAL FOR FOOTER LINKS */}
      {policyModal && (
        <div
          onClick={() => setPolicyModal(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 text-[#0b1322] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-[#0b1322] cursor-pointer"
            >
              <X size={16} />
            </button>
            <h3 className="uts-serif text-2xl font-semibold">
              {policyModal === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
            </h3>
            <p className="mt-3 text-sm text-stone-600 leading-relaxed">
              {policyModal === "privacy"
                ? "Contact details submitted through this page are received by Vinra Estates solely to provide official Under The Stars project information, floor plans, pricing updates, and scheduled site visit coordination. Your information is never sold to third-party brokers."
                : "Project layouts, renders, architectural dimensions, and specifications shown on this page are compiled from the official Under The Stars brochure by SSD Housing, Promoted by Vinra Estates. Final specifications, dimensions, and allotment terms are governed strictly by executed sale agreements and official developer records."}
            </p>
          </div>
        </div>
      )}

      <UnderTheStarsEnquiry
        open={floatingEnquiryOpen}
        setOpen={setFloatingEnquiryOpen}
        variant="popup"
      />
    </>
  );
}
