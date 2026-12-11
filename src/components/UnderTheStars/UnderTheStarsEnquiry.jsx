"use client";

import { useState, useEffect, useRef } from "react";
import {
  User,
  Phone,
  Mail,
  Building2,
  ClipboardList,
  CheckCircle2,
  X,
  ShieldCheck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { supabase } from "@/lib/supabase";

const CONFIGURATION_OPTIONS = [
  "Boutique 4 BHK Villa (1,871 – 2,481 Sq.Ft.)",
  "Classic 30×40 / 30×45 4 BHK Villa (2,519 – 3,005 Sq.Ft.)",
  "Grand 30×50 4 BHK Villa (3,055 – 3,826 Sq.Ft.)",
  "Estate 4 BHK Villa (4,149 – 4,736 Sq.Ft.)",
  "Help Me Choose a Configuration",
];

const ENQUIRY_TYPES = [
  "Price Details",
  "Floor Plans",
  "Download Brochure",
  "Site Visit",
  "General Enquiry",
];

function formatLocalTimestamp() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = String(now.getFullYear()).slice(-2);
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const strHours = String(hours).padStart(2, "0");
  return `${day}-${month}-${year}, ${strHours}:${minutes} ${ampm}`;
}

export default function UnderTheStarsEnquiry({
  open = false,
  setOpen,
  variant = "popup",
  heading,
  description,
  buttonText,
  defaultConfig = "",
  defaultEnquiryType = "Price Details",
  onSuccess,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [config, setConfig] = useState(defaultConfig);
  const [enquiryType, setEnquiryType] = useState(defaultEnquiryType);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const submittingRef = useRef(false);
  const submittedRef = useRef(false);
  const lastSubmissionKeyRef = useRef("");

  useEffect(() => {
    if (defaultConfig) setConfig(defaultConfig);
    if (defaultEnquiryType) setEnquiryType(defaultEnquiryType);
  }, [defaultConfig, defaultEnquiryType, open]);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setErrorMsg("");
      submittedRef.current = false;
    }
  }, [open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (submittingRef.current || submittedRef.current) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const chosenConfig = config || "4 BHK Villa (All Sizes)";
    const chosenType = enquiryType || "General Enquiry";

    const submissionKey = `${cleanPhone}_UNDER_THE_STARS_${chosenType}_${chosenConfig}`;
    if (lastSubmissionKeyRef.current === submissionKey) {
      setSubmitted(true);
      return;
    }

    submittingRef.current = true;
    setLoading(true);

    // Structured metadata preserving Vinra CRM schema without creating extra DB tables
    const metaParts = [
      "Project: UNDER THE STARS",
      "Source: Vinra Estates Website",
      `Type: ${chosenType}`,
      `Config: ${chosenConfig}`,
    ];
    if (cleanEmail) {
      metaParts.push(`Email: ${cleanEmail}`);
    }

    const payload = {
      name: cleanName,
      phone: cleanPhone,
      bhk: metaParts.join(" | "),
      local_time: formatLocalTimestamp(),
    };

    try {
      const { error } = await supabase.from("kbr-enquiries").insert([payload]);
      if (error) throw error;

      submittedRef.current = true;
      lastSubmissionKeyRef.current = submissionKey;
      setSubmitted(true);
      setLoading(false);

      if (typeof onSuccess === "function") {
        onSuccess();
      }

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          event_category: "form",
          event_label: "UNDER THE STARS - Vinra Estates Website",
        });
      }

      setName("");
      setPhone("");
      setEmail("");
    } catch (error) {
      submittingRef.current = false;
      setLoading(false);
      setErrorMsg(
        error?.message ||
          "Unable to process your request right now. Please call Vinra Estates Helpline: 6366699888."
      );
      console.error("Under The Stars lead submission error:", error);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg("");
    submittedRef.current = false;
    submittingRef.current = false;
    if (setOpen) setOpen(false);
  };

  if (variant === "popup" && !open) return null;

  const SuccessPanel = ({ dark = false }) => (
    <div
      className={`rounded-2xl p-6 text-center ${
        dark
          ? "bg-[#111b2e] border border-[#c9a65b]/35 text-white"
          : "bg-[#FAF7F2] border border-[#c9a65b]/40 text-[#0d1626]"
      }`}
    >
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
        <CheckCircle2 size={28} />
      </div>
      <h4 className="uts-serif text-2xl font-semibold">Thank You for Enquiring</h4>
      <p
        className={`mt-2 text-sm leading-relaxed ${
          dark ? "text-slate-300" : "text-stone-600"
        }`}
      >
        Your request for <strong>Under The Stars</strong> has been routed to{" "}
        <strong>Vinra Estates</strong>. Our senior advisor will share current
        pricing, floor plans &amp; site visit availability shortly.
      </p>
      <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="https://wa.me/916366699888?text=Hi%20Vinra%20Estates%2C%20I%20just%20submitted%20an%20enquiry%20for%20Under%20The%20Stars%20(Villas%20by%20SSD%20Housing).%20Please%20share%20pricing%20and%20floor%20plans."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f8a4c] hover:bg-[#19723e] px-5 py-2.5 text-sm font-semibold text-white transition"
        >
          <FaWhatsapp size={16} />
          <span>Connect on WhatsApp</span>
        </a>
        {variant === "section" && (
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              submittedRef.current = false;
              submittingRef.current = false;
            }}
            className={`rounded-xl px-4 py-2.5 text-xs font-semibold border transition cursor-pointer ${
              dark
                ? "border-white/20 text-white/80 hover:bg-white/10"
                : "border-stone-300 text-stone-700 hover:bg-stone-100"
            }`}
          >
            Send Another Enquiry
          </button>
        )}
      </div>
    </div>
  );

  if (variant === "section") {
    return (
      <div className="rounded-3xl bg-[#0b1322] p-7 sm:p-10 text-white shadow-2xl border border-white/10">
        <p className="text-[11px] font-semibold tracking-[3px] uppercase text-[#c9a65b]">
          Promoted by Vinra Estates
        </p>
        <h3 className="mt-2 uts-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
          {heading || "Your Dream Home Could Be Closer Than You Think."}
        </h3>
        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
          {description ||
            "Interested in Under The Stars? Connect with Vinra Estates to explore villa configurations, pricing, floor plans and site visit availability."}
        </p>

        <div className="mt-7">
          {submitted ? (
            <SuccessPanel dark />
          ) : (
            <form
              onSubmit={handleSubmit}
              className={`space-y-4 ${loading ? "pointer-events-none opacity-80" : ""}`}
            >
              <div className="relative">
                <User
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c9a65b] pointer-events-none"
                />
                <input
                  suppressHydrationWarning
                  type="text"
                  placeholder="Full Name*"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/15 bg-white/5 pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none focus:border-[#c9a65b] transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c9a65b] pointer-events-none"
                  />
                  <input
                    suppressHydrationWarning
                    type="tel"
                    placeholder="Mobile Number*"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    pattern="[6-9]{1}[0-9]{9}"
                    maxLength={10}
                    minLength={10}
                    title="Enter a valid 10-digit Indian mobile number."
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/5 pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none focus:border-[#c9a65b] transition"
                  />
                </div>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c9a65b] pointer-events-none"
                  />
                  <input
                    suppressHydrationWarning
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none focus:border-[#c9a65b] transition"
                  />
                </div>
              </div>

              <div className="relative">
                <Building2
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c9a65b] pointer-events-none"
                />
                <select
                  suppressHydrationWarning
                  value={config}
                  onChange={(e) => setConfig(e.target.value)}
                  className={`w-full rounded-xl border border-white/15 bg-[#101c30] pl-11 pr-8 py-3 text-sm outline-none focus:border-[#c9a65b] appearance-none cursor-pointer transition ${
                    config ? "text-white font-medium" : "text-slate-400"
                  }`}
                >
                  <option value="">Preferred Villa Configuration (Optional)</option>
                  {CONFIGURATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#0b1322] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#c9a65b]">
                  ▼
                </span>
              </div>

              <div className="relative">
                <ClipboardList
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c9a65b] pointer-events-none"
                />
                <select
                  suppressHydrationWarning
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#101c30] pl-11 pr-8 py-3 text-sm text-white font-medium outline-none focus:border-[#c9a65b] appearance-none cursor-pointer transition"
                >
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#0b1322] text-white">
                      Enquiry Type: {type}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#c9a65b]">
                  ▼
                </span>
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-500/40 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <button
                suppressHydrationWarning
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-[#b98c3a] via-[#d7b56d] to-[#b98c3a] py-3.5 text-sm font-bold tracking-wider uppercase text-[#091324] shadow-lg hover:brightness-105 active:scale-[0.99] transition cursor-pointer disabled:opacity-60"
              >
                {loading ? "Submitting..." : buttonText || "GET PROJECT DETAILS"}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck size={13} className="text-[#c9a65b]" />
                <span>Direct Advisory via Vinra Estates • Helpline: 6366699888</span>
              </p>
            </form>
          )}
        </div>
      </div>
    );
  }

  // POPUP MODAL VARIANT
  return (
    <div
      onClick={resetAndClose}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-stone-200"
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close enquiry modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#0b1322] text-white hover:bg-[#1a2742] transition cursor-pointer"
        >
          <X size={16} />
        </button>

        <p className="text-center text-[11px] font-bold tracking-[2.5px] text-[#9b7631] uppercase">
          Under The Stars • A Project By SSD Housing
        </p>
        <p className="text-center text-[10px] font-semibold tracking-[1.8px] text-stone-500 uppercase mt-0.5">
          Promoted By Vinra Estates
        </p>

        <h3 className="mt-2.5 text-center uts-serif text-3xl font-semibold text-[#0b1322]">
          {heading || "Request Project Details"}
        </h3>
        <p className="mt-1 mb-5 text-center text-xs sm:text-sm text-stone-600">
          {description ||
            "Connect with Vinra Estates for pricing, individual floor plans & site visits."}
        </p>

        {submitted ? (
          <SuccessPanel />
        ) : (
          <form
            onSubmit={handleSubmit}
            className={`space-y-3 ${loading ? "pointer-events-none opacity-80" : ""}`}
          >
            <input
              suppressHydrationWarning
              type="text"
              placeholder="Full Name*"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0b1322] placeholder:text-stone-500 outline-none focus:border-[#9b7631]"
            />

            <input
              suppressHydrationWarning
              type="tel"
              placeholder="Mobile Number*"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              pattern="[6-9]{1}[0-9]{9}"
              maxLength={10}
              minLength={10}
              title="Enter a valid 10-digit Indian mobile number."
              required
              className="w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0b1322] placeholder:text-stone-500 outline-none focus:border-[#9b7631]"
            />

            <input
              suppressHydrationWarning
              type="email"
              placeholder="Email Address (Optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0b1322] placeholder:text-stone-500 outline-none focus:border-[#9b7631]"
            />

            <div className="relative">
              <select
                suppressHydrationWarning
                value={config}
                onChange={(e) => setConfig(e.target.value)}
                className={`block w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-4 py-3 text-sm outline-none focus:border-[#9b7631] appearance-none cursor-pointer ${
                  config ? "text-[#0b1322] font-medium" : "text-stone-500"
                }`}
              >
                <option value="">Preferred Villa Configuration (Optional)</option>
                {CONFIGURATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-stone-500">
                ▼
              </span>
            </div>

            <div className="relative">
              <select
                suppressHydrationWarning
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                className="block w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0b1322] font-medium outline-none focus:border-[#9b7631] appearance-none cursor-pointer"
              >
                {ENQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    Enquiry Type: {type}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-stone-500">
                ▼
              </span>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {errorMsg}
              </p>
            )}

            <button
              suppressHydrationWarning
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#0b1322] hover:bg-[#16243d] py-3.5 text-sm font-bold tracking-wider uppercase text-[#e6c884] shadow-lg transition cursor-pointer disabled:opacity-60"
            >
              {loading ? "Submitting..." : buttonText || "GET PROJECT DETAILS"}
            </button>

            <p className="text-center text-[11px] text-stone-500">
              Vinra Estates Real Estate Helpline: 6366699888
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
