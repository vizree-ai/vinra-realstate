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
  Expand,
  X,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import UnderTheStarsEnquiry from "./UnderTheStarsEnquiry";

const locationCategories = [
  {
    icon: TrainFront,
    title: "Major Roads & Railway",
    items: [
      "Just off State Highway SH-09 (Doddaballapur Road)",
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

const completedProjects = [
  { name: "Sai Optimus Gold", type: "Commercial / Bengaluru" },
  { name: "Sai Sunrise", type: "Commercial / Bengaluru" },
  { name: "Sai Celesta", type: "Commercial / Bengaluru" },
  { name: "Sai Venkatadri", type: "Residential / Bengaluru" },
  { name: "Sai Venkataram", type: "Commercial / Bengaluru" },
  { name: "Emerald Janeshwar", type: "Residential / Bengaluru" },
];

const faqs = [
  {
    q: "Where is Under The Stars located?",
    a: "Under The Stars is located at Nellukunte, Bisuvanahalli, Doddaballapur in North Bengaluru, situated just off State Highway SH-09 near Rajanukunte Railway Station, Marasandra Junction, Presidency University, and D-Mart.",
  },
  {
    q: "Who is the developer of Under The Stars?",
    a: "Under The Stars is a residential villa project developed by SSD Housing (founded by Mr. V. Purushotham in the early 1990s with 30+ years of experience and 60+ delivered projects in Bengaluru). It is officially promoted by Vinra Estates.",
  },
  {
    q: "What configurations are available?",
    a: "Under The Stars offers 4 BHK private boutique villas across Ground, First, and Second levels with individual terrace areas. Across Phase I (Sites 1–67), configurations vary by site plot dimensions, spanning from 1,871 Sq.Ft. up to 4,736 Sq.Ft.",
  },
  {
    q: "What is the size of the development?",
    a: "Phase I of Under The Stars spans 6 acres with 55% open space and forms part of a larger 30-acre master development described across Phases I, II, and III in the project brochure.",
  },
  {
    q: "What amenities are available?",
    a: "Confirmed brochure amenities include a community clubhouse (gymnasium, multi-purpose hall, rooftop swimming pool, indoor games, table tennis, carrom, chess, PlayStation, co-working space, library), an outdoor sports arena (half basketball court, practice cricket pitch, pickleball court, badminton court), a children's play area with zipline, 20-metre rope course and climbing wall, an outdoor workstation, arrival water feature, jogging tracks, mini golf putting green, and an agility pet park.",
  },
  {
    q: "How can I get the latest pricing?",
    a: "Pricing varies by site number, plot dimensions, and phase. Please submit the enquiry form above or call the Vinra Estates Real Estate Helpline at 6366699888 for verified current pricing and unit availability.",
  },
  {
    q: "Can I request a villa floor plan?",
    a: "Yes. You can view every individual Ground, First, and Second floor CAD plan in the Villa Configurations section above, or select 'Floor Plans' in the Vinra Estates enquiry form to receive the downloadable brochure set directly.",
  },
  {
    q: "How can I schedule a site visit?",
    a: "You can schedule a guided visit to Under The Stars at Nellukunte by selecting 'Site Visit' in the enquiry form, calling Vinra Estates at 6366699888, or reaching out via WhatsApp.",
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
      className="relative h-[380px] sm:h-[420px] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#0b1322] shadow-md flex items-center justify-center"
    >
      {shouldLoad ? (
        <iframe
          src="https://www.google.com/maps?q=Nellukunte,+Bisuvanahalli,+Doddaballapur,+Karnataka&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Under The Stars Location — Nellukunte, Bisuvanahalli, Doddaballapur, North Bengaluru"
        />
      ) : (
        <div className="p-6 text-center text-white">
          <MapPin className="mx-auto mb-3 h-9 w-9 text-[#c9a65b]" />
          <p className="uts-serif text-2xl font-semibold">Under The Stars</p>
          <p className="mt-1 text-xs text-slate-300">
            Nellukunte, Bisuvanahalli, Doddaballapur, North Bengaluru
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
  const [mapLightbox, setMapLightbox] = useState(false);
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
              02 / Location &amp; Connectivity
            </p>
            <h2 className="mt-2 uts-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#0b1322]">
              A Well-Connected Address in North Bengaluru.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
              Situated at{" "}
              <strong>Nellukunte, Bisuvanahalli, Doddaballapur, North Bengaluru</strong>
              , just off State Highway SH-09—surrounded by established universities,
              hospitals, railway connectivity, and daily conveniences listed in the
              official brochure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {locationCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-stone-200/90 bg-[#FAF7F2] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b1322] text-[#e6c884] mb-4">
                    <Icon size={18} />
                  </div>
                  <h3 className="uts-serif text-xl font-semibold text-[#0b1322]">
                    {cat.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-stone-700">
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

          {/* BROCHURE LOCATION DIAGRAM + INTERACTIVE MAP */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div
              onClick={() => setMapLightbox(true)}
              className="relative h-[380px] sm:h-[420px] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF7F2] shadow-md cursor-zoom-in group"
            >
              <Image
                src="/under-the-stars/location-diagram.webp"
                alt="Under The Stars Brochure Location Map — Nellukunte, Bisuvanahalli, SH-09"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#e6c884]">
                    Brochure Location Diagram (Not to Scale)
                  </p>
                  <p className="text-sm font-medium">
                    Nellukunte • SH-09 • Marasandra Junction
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#0b1322]">
                  <Expand size={12} /> Zoom
                </span>
              </div>
            </div>

            <LazyNorthBengaluruMap />
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Nellukunte+Bisuvanahalli+Doddaballapur+Karnataka"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b1322] hover:bg-[#17253d] px-7 py-3.5 text-xs sm:text-sm font-bold text-[#e6c884] shadow transition"
            >
              <MapPin size={15} />
              <span>Explore Project Location</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= 12. ABOUT SSD HOUSING & VINRA PROMOTION ================= */}
      <section
        id="developer"
        className="bg-[#FAF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 rounded-3xl border border-stone-200 bg-white p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-6">
              <div>
                <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9b7631]">
                  12 / The Developer
                </p>
                <h2 className="mt-1.5 uts-serif text-4xl sm:text-5xl font-semibold text-[#0b1322]">
                  Built on Experience.
                </h2>
                <p className="text-sm text-stone-500 mt-1">
                  SSD Housing • Bengaluru
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-3">
                <Image
                  src="/under-the-stars/ssd-logo.webp"
                  alt="SSD Housing Official Logo"
                  width={135}
                  height={54}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>

            <p className="mt-6 text-base text-stone-700 leading-relaxed">
              Founded by <strong>Mr. V. Purushotham</strong> in the early 1990s,{" "}
              <strong>SSD Housing</strong> has developed residential and
              commercial properties in Bengaluru, with a portfolio spanning
              independent homes, apartments, commercial buildings and plotted
              developments.
            </p>

            {/* LARGE TYPOGRAPHY STATS */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-stone-200 py-6">
              <div>
                <p className="uts-serif text-3xl sm:text-4xl font-semibold text-[#0b1322]">
                  30+
                </p>
                <p className="mt-1 text-xs text-stone-600 font-medium">
                  Years of Experience
                </p>
              </div>
              <div>
                <p className="uts-serif text-3xl sm:text-4xl font-semibold text-[#0b1322]">
                  60+
                </p>
                <p className="mt-1 text-xs text-stone-600 font-medium">
                  Projects Delivered
                </p>
              </div>
              <div>
                <p className="uts-serif text-3xl sm:text-4xl font-semibold text-[#0b1322]">
                  500,000+
                </p>
                <p className="mt-1 text-xs text-stone-600 font-medium">
                  Sq. Ft. Delivered
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="text-[11px] font-semibold tracking-[2px] uppercase text-[#9b7631] mb-3">
                Selected Completed Projects
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {completedProjects.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-center justify-between rounded-xl bg-[#FAF7F2] px-4 py-2.5 text-sm border border-stone-200/70"
                  >
                    <span className="font-semibold text-[#0b1322]">{p.name}</span>
                    <span className="text-xs text-stone-500">{p.type}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span>Developer: SSD Housing, Bengaluru</span>
              <a
                href="https://www.ssdhousing.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0b1322] hover:underline"
              >
                ssdhousing.in <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* PROMOTED BY VINRA ESTATES CARD */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0b1322] p-7 sm:p-10 text-white shadow-xl border border-white/10">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#c9a65b]">
                  Promoted By
                </p>
                <h3 className="mt-1 uts-serif text-3xl font-semibold text-white">
                  Vinra Estates
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  A Unit of Vinra Group • Bengaluru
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
              <strong>Under The Stars</strong>. Connect with our advisory desk for
              verified project information, Phase I villa floor plans, pricing
              guidance, and arranged site visits at Nellukunte.
            </p>

            <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-5">
              <p className="text-[10px] font-semibold tracking-[2.5px] uppercase text-[#c9a65b]">
                Vinra Estates Real Estate Helpline
              </p>
              <a
                href="tel:+916366699888"
                className="mt-1.5 inline-flex items-center gap-2.5 uts-serif text-3xl font-semibold text-white hover:text-[#e6c884] transition"
              >
                <Phone size={20} className="text-[#c9a65b]" />
                <span>6366699888</span>
              </a>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+916366699888"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a65b] hover:bg-[#d8b872] px-5 py-3 text-sm font-bold text-[#091220] transition"
              >
                <Phone size={15} />
                <span>Call 6366699888</span>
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

            <p className="mt-6 text-[11px] text-slate-400 leading-relaxed">
              Brochure RERA Reference: <code>PRM/KA/RERA/1251/472/PR/290126/008434</code>
              . Prospective buyers are advised to verify official registration details
              and final specifications with the developer prior to booking.
            </p>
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
            <UnderTheStarsEnquiry variant="section" />
          </div>
        </div>
      </section>

      {/* ================= 16. DEDICATED UNDER THE STARS PROJECT FOOTER ================= */}
      <footer className="bg-[#070d18] text-white pt-16 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* PROJECT TITLE & DUAL ATTRIBUTION */}
            <div className="md:col-span-5 space-y-5">
              <div>
                <p className="uts-serif text-2xl sm:text-3xl font-semibold tracking-wide text-white">
                  UNDER THE STARS
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#c9a65b]">
                  Premium Villa Living | Nellukunte, North Bengaluru
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <p className="text-[10px] font-semibold tracking-[2px] uppercase text-slate-400">
                    A Project By
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5 mb-2">
                    SSD HOUSING
                  </p>
                  <div className="inline-block rounded-lg bg-white px-2 py-1">
                    <Image
                      src="/under-the-stars/ssd-logo.webp"
                      alt="SSD Housing Logo"
                      width={96}
                      height={38}
                      loading="lazy"
                      className="h-6 w-auto object-contain"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#c9a65b]/30 bg-white/5 p-3.5">
                  <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#c9a65b]">
                    Promoted By
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5 mb-2">
                    VINRA ESTATES
                  </p>
                  <div className="inline-block rounded-lg bg-white/95 px-2 py-1">
                    <Image
                      src="/logo.webp"
                      alt="Vinra Estates Logo"
                      width={82}
                      height={44}
                      loading="lazy"
                      className="h-6 w-auto object-contain"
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
                  <a href="#developer" className="hover:text-white transition">
                    Developer (SSD Housing)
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
                Real Estate Enquiries
              </p>
              <a
                href="tel:+916366699888"
                className="inline-flex items-center gap-2 uts-serif text-3xl font-semibold text-white hover:text-[#e6c884] transition"
              >
                <Phone size={18} className="text-[#c9a65b]" />
                <span>6366699888</span>
              </a>

              <div className="pt-2 space-y-2 text-xs text-slate-300">
                <p>
                  Vinra Estates Portfolio:{" "}
                  <Link href="/" className="underline hover:text-white">
                    Home
                  </Link>{" "}
                  •{" "}
                  <Link href="/projects" className="underline hover:text-white">
                    Projects
                  </Link>{" "}
                  •{" "}
                  <Link href="/emicalculator" className="underline hover:text-white">
                    EMI Calculator
                  </Link>
                </p>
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
              Under The Stars is a residential project by SSD Housing, promoted by
              Vinra Estates. RERA Ref: PRM/KA/RERA/1251/472/PR/290126/008434.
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
          aria-label="Call Vinra Estates Real Estate Helpline 6366699888"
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
      <div className="fixed inset-x-0 bottom-2 z-50 px-4 pb-2 md:hidden pointer-events-none">
        {/* <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2 rounded-full bg-[#0b1322] border border-[#c9a65b]/50 p-1.5 shadow-2xl"> */}
        {/* <a
            href="tel:+916366699888"
            className="flex items-center justify-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-semibold text-white"
          >
            <Phone size={14} className="text-[#c9a65b]" />
            <span>Call</span>
          </a> */}
        <button
          type="button"
          onClick={() => setFloatingEnquiryOpen(true)}
          className="flex-1 rounded-full bg-gradient-to-r from-[#b98c3a] to-[#d7b56d] py-2.5 text-xs font-bold text-[#091220] cursor-pointer"
        >
          GET PROJECT DETAILS
        </button>
        {/* </div> */}
      </div>

      {/* BROCHURE LOCATION DIAGRAM LIGHTBOX */}
      {mapLightbox && (
        <div
          onClick={() => setMapLightbox(false)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setMapLightbox(false)}
            aria-label="Close location map"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b1322] shadow-xl cursor-pointer"
          >
            <X size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[80vh] w-full max-w-5xl rounded-2xl bg-white p-3"
          >
            <Image
              src="/under-the-stars/location-diagram.webp"
              alt="Under The Stars North Bengaluru Brochure Location Diagram"
              fill
              sizes="100vw"
              className="object-contain p-2"
            />
          </div>
        </div>
      )}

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
                : "Project layouts, renders, architectural dimensions, and specifications shown on this page are compiled from the official Under The Stars brochure by SSD Housing (Promoted by Vinra Estates). Final specifications, dimensions, and allotment terms are governed strictly by executed sale agreements and official developer records."}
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
