"use client";

import { useState, useEffect, useRef } from "react";
import {
  User,
  Phone,
  Mail,
  Compass,
  ClipboardList,
  CheckCircle2,
  X,
  ShieldCheck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { supabase } from "@/lib/supabase";

const ORIENTATION_OPTIONS = [
  "East Facing (4-Bedroom Villa)",
  "West Facing (4-Bedroom Villa)",
  "Not Sure / Help Me Choose",
];

const ENQUIRY_TYPES = [
  "Price Details",
  "Floor Plans",
  "Brochure",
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

export default function SilverMoonEnquiry({
  open = false,
  setOpen,
  variant = "popup",
  heading,
  description,
  buttonText,
  defaultOrientation = "",
  defaultEnquiryType = "Price Details",
  onSuccess,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [orientation, setOrientation] = useState(defaultOrientation);
  const [enquiryType, setEnquiryType] = useState(defaultEnquiryType);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const submittingRef = useRef(false);
  const submittedRef = useRef(false);
  const lastSubmissionKeyRef = useRef("");

  useEffect(() => {
    if (defaultOrientation) setOrientation(defaultOrientation);
    if (defaultEnquiryType) setEnquiryType(defaultEnquiryType);
  }, [defaultOrientation, defaultEnquiryType, open]);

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
    const cleanPhone = phone.replace(/\D/g, "").slice(-10);
    const cleanEmail = email.trim();

    if (!cleanName) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone) && !/^\d{10}$/.test(cleanPhone)) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    const chosenOrientation =
      orientation || "East / West (Open to Suggestions)";
    const chosenType = enquiryType || "General Enquiry";

    const submissionKey = `${cleanPhone}_UNDER_THE_SILVER_MOON_${chosenType}_${chosenOrientation}`;
    if (lastSubmissionKeyRef.current === submissionKey) {
      setSubmitted(true);
      return;
    }

    submittingRef.current = true;
    setLoading(true);

    // Reuse existing Vinra CRM Supabase table (`kbr-enquiries`) with separate identifier
    const metaParts = [
      "Project: UNDER THE SILVER MOON",
      "Identifier: under-the-silver-moon",
      "Source: Vinra Estates Website",
      `Type: ${chosenType}`,
      `Orientation: ${chosenOrientation}`,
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
          event_label: "UNDER THE SILVER MOON - Vinra Estates Website",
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
      console.error("Under The Silver Moon lead submission error:", error);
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

  const successMarkup = (
    <div className="flex flex-col items-center text-center py-6 sm:py-8">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
        <CheckCircle2 size={30} />
      </div>
      <h4 className="utsm-serif text-2xl sm:text-3xl font-semibold text-[#1E2746]">
        Thank You from Vinra Estates
      </h4>
      <p className="mt-2.5 max-w-md text-sm text-[#4D5670] leading-relaxed">
        Your enquiry for <strong>UNDER THE SILVER MOON</strong> has been received.
        Our Vinra Estates advisor will connect with you shortly with verified
        pricing, floor plans &amp; site visit scheduling.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href="tel:6366699888"
          className="inline-flex items-center gap-2 rounded-full bg-[#1E2746] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2A355C] transition"
        >
          <Phone size={14} /> Call 6366699888
        </a>
        <a
          href="https://wa.me/916366699888?text=Hi%20Vinra%20Estates%2C%20I%20would%20like%20details%20about%20Under%20The%20Silver%20Moon%204-Bedroom%20Villas."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1FB658] transition"
        >
          <FaWhatsapp size={15} /> WhatsApp Vinra
        </a>
      </div>

      {variant === "popup" ? (
        <button
          type="button"
          onClick={resetAndClose}
          className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#B68B40] hover:underline cursor-pointer"
        >
          Close Window
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            submittedRef.current = false;
            submittingRef.current = false;
          }}
          className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#B68B40] hover:underline cursor-pointer"
        >
          Send Another Enquiry
        </button>
      )}
    </div>
  );

  if (variant === "inline") {
    return (
      <div className="rounded-3xl bg-white border border-[#E2DBE8] p-7 sm:p-10 shadow-[0_24px_65px_rgba(30,39,70,0.08)]">
        <div className="mb-6">
          <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#B68B40]">
            Promoted by Vinra Estates • Official Enquiry Desk
          </p>
          <h3 className="mt-1.5 utsm-serif text-3xl sm:text-4xl font-semibold text-[#1E2746]">
            {heading || "Your Life Under The Silver Moon Begins Here."}
          </h3>
          <p className="mt-2 text-sm text-[#4D5670] leading-relaxed">
            {description ||
              "Explore thoughtfully designed four-bedroom villas with Vinra Estates. Request pricing, floor plans, brochure details or arrange a personal site visit."}
          </p>
        </div>

        {submitted ? (
          successMarkup
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5670] mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C49A52]"
                  />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#E2DBE8] bg-[#FAF9FB] py-3 pl-10 pr-4 text-sm text-[#1E2746] placeholder:text-[#8E95A8] focus:border-[#C49A52] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5670] mb-1.5">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C49A52]"
                  />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-[#E2DBE8] bg-[#FAF9FB] py-3 pl-10 pr-4 text-sm text-[#1E2746] placeholder:text-[#8E95A8] focus:border-[#C49A52] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5670] mb-1.5">
                  Email Address (Optional)
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C49A52]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E2DBE8] bg-[#FAF9FB] py-3 pl-10 pr-4 text-sm text-[#1E2746] placeholder:text-[#8E95A8] focus:border-[#C49A52] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5670] mb-1.5">
                  Preferred Orientation
                </label>
                <div className="relative">
                  <Compass
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C49A52]"
                  />
                  <select
                    value={orientation}
                    onChange={(e) => setOrientation(e.target.value)}
                    className="w-full rounded-xl border border-[#E2DBE8] bg-[#FAF9FB] py-3 pl-10 pr-4 text-sm text-[#1E2746] focus:border-[#C49A52] focus:bg-white focus:outline-none"
                  >
                    <option value="">East / West / Not Sure</option>
                    {ORIENTATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5670] mb-1.5">
                Enquiry Type
              </label>
              <div className="relative">
                <ClipboardList
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C49A52]"
                />
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full rounded-xl border border-[#E2DBE8] bg-[#FAF9FB] py-3 pl-10 pr-4 text-sm text-[#1E2746] focus:border-[#C49A52] focus:bg-white focus:outline-none"
                >
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {errorMsg && (
              <p className="rounded-xl bg-[#FDF3F6] border border-[#C94A7C]/30 px-4 py-2.5 text-xs font-medium text-[#9D2E59]">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#1E2746] via-[#283358] to-[#1E2746] hover:from-[#C49A52] hover:to-[#B68B40] py-4 text-xs sm:text-sm font-bold tracking-[2px] uppercase text-white shadow-lg transition-all cursor-pointer disabled:opacity-60"
            >
              {loading ? "SUBMITTING..." : buttonText || "GET PROJECT DETAILS"}
            </button>

            <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-[#6B738D]">
              <ShieldCheck size={14} className="text-[#C49A52]" />
              <span>
                Enquiries routed directly to Vinra Estates • Helpline: 6366699888
              </span>
            </div>
          </form>
        )}
      </div>
    );
  }

  // POPUP MODAL VARIANT
  return (
    <div
      onClick={resetAndClose}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#1E2746]/65 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl bg-[#FAF9FB] border border-[#E2DBE8] p-6 sm:p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close enquiry modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1E2746] border border-[#E2DBE8] hover:bg-[#F3EFF8] cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="mb-5 pr-8">
          <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#B68B40]">
            UNDER THE SILVER MOON • Vinra Estates
          </p>
          <h3 className="mt-1 utsm-serif text-2xl sm:text-3xl font-semibold text-[#1E2746]">
            {heading || "Request Project Details"}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#4D5670] leading-relaxed">
            {description ||
              "Connect with Vinra Estates for pricing, 4-bedroom villa floor plans, brochure & site visit scheduling."}
          </p>
        </div>

        {submitted ? (
          successMarkup
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name *"
              className="w-full rounded-xl border border-[#E2DBE8] bg-white px-4 py-3 text-sm text-[#1E2746] placeholder:text-[#8E95A8] focus:border-[#C49A52] focus:outline-none"
            />
            <input
              type="tel"
              required
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="10-Digit Mobile Number *"
              className="w-full rounded-xl border border-[#E2DBE8] bg-white px-4 py-3 text-sm text-[#1E2746] placeholder:text-[#8E95A8] focus:border-[#C49A52] focus:outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address (Optional)"
              className="w-full rounded-xl border border-[#E2DBE8] bg-white px-4 py-3 text-sm text-[#1E2746] placeholder:text-[#8E95A8] focus:border-[#C49A52] focus:outline-none"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value)}
                className="w-full rounded-xl border border-[#E2DBE8] bg-white px-3.5 py-3 text-sm text-[#1E2746] focus:border-[#C49A52] focus:outline-none"
              >
                <option value="">Preferred Orientation</option>
                {ORIENTATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>

              <select
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                className="w-full rounded-xl border border-[#E2DBE8] bg-white px-3.5 py-3 text-sm text-[#1E2746] focus:border-[#C49A52] focus:outline-none"
              >
                {ENQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {errorMsg && (
              <p className="rounded-xl bg-[#FDF3F6] border border-[#C94A7C]/30 px-3.5 py-2 text-xs font-medium text-[#9D2E59]">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#1E2746] to-[#2C3760] hover:from-[#C49A52] hover:to-[#B68B40] py-3.5 text-xs sm:text-sm font-bold tracking-[1.5px] uppercase text-white shadow-md transition-all cursor-pointer disabled:opacity-60"
            >
              {loading ? "SUBMITTING..." : buttonText || "GET PROJECT DETAILS"}
            </button>

            <p className="text-center text-[11px] text-[#6B738D]">
              Vinra Estates Helpline:{" "}
              <a
                href="tel:6366699888"
                className="font-semibold text-[#1E2746] hover:underline"
              >
                6366699888
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
