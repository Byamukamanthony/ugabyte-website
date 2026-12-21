import React, { useState, useEffect } from "react";
import {
  X,
  Store,
  CheckCircle2,
  Send,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import {
  BRAND_CONFIG,
  GOBASH_WEB_APP_URL,
  GOBASH_SOCIALS,
  GOBASH_HANDLE,
} from "../config/brand";
import { supabase } from "../services/liveFeed";

interface PartnerInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function sanitizeInput(val: string, maxLen = 100): string {
  return val
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function isValidPhone(raw: string): boolean {
  const compact = raw.replace(/[\s\-()]/g, "");
  // Supports Ugandan (+2567..., 07..., 03..., 02...) and standard E.164 numbers
  return /^(\+?256|0)[237]\d{8}$/.test(compact) || /^\+?[1-9]\d{8,14}$/.test(compact);
}

export const PartnerInquiryModal: React.FC<PartnerInquiryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [hub, setHub] = useState("Kampala Central");
  const [category, setCategory] = useState("Food & Dining");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedToCloud, setSavedToCloud] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanName = sanitizeInput(businessName, 80);
  const cleanPhone = sanitizeInput(phone, 24);
  const partnerSummary = `${BRAND_CONFIG.brandName} Merchant Partner Request — Business: ${cleanName} | Category: ${category} | Area: ${hub} | WhatsApp: ${cleanPhone}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (cleanName.length < 2) {
      setErrorMsg("Enter a valid business name.");
      return;
    }

    if (!isValidPhone(cleanPhone)) {
      setErrorMsg("Enter a valid WhatsApp number (e.g. +256 770 000000).");
      return;
    }

    setSubmitting(true);
    let recorded = false;

    try {
      const { error } = await supabase.from("partner_inquiries").insert([
        {
          business_name: cleanName,
          phone: cleanPhone,
          campus_hub: hub,
          category,
          source: "gobash-website",
        },
      ]);
      if (!error) {
        recorded = true;
      }
    } catch {
      recorded = false;
    }

    setSavedToCloud(recorded);
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(partnerSummary);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
    >
      <div
        className="bg-[#141414] border border-[#242424] rounded-2xl max-w-md w-full p-4 sm:p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 text-[#A1A1AA] hover:text-[#FFFFFF] p-1.5 rounded-lg focus:outline-none min-w-[36px] min-h-[36px] flex items-center justify-center"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#D7B050]/15 border border-[#D7B050]/30 flex items-center justify-center text-[#D7B050]">
                <Store className="w-4 h-4" />
              </div>
              <h3
                id="partner-modal-title"
                className="text-base sm:text-lg font-bold text-[#FFFFFF]"
              >
                Partner with {BRAND_CONFIG.brandName}
              </h3>
            </div>
            <p className="text-xs text-[#A1A1AA] mb-4 leading-relaxed">
              Enter store details or publish directly in the Web App.
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mb-3.5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div>
                <label
                  htmlFor="partner-business-name"
                  className="block text-xs font-semibold text-[#A1A1AA] mb-1"
                >
                  Business / Store Name *
                </label>
                <input
                  id="partner-business-name"
                  type="text"
                  required
                  maxLength={80}
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Acacia Bistro & Grill"
                  className="w-full bg-[#1B1B1B] border border-[#242424] rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-[#FFFFFF] focus:outline-none focus:border-[#D7B050]"
                />
              </div>

              <div>
                <label
                  htmlFor="partner-phone"
                  className="block text-xs font-semibold text-[#A1A1AA] mb-1"
                >
                  Contact Number (WhatsApp) *
                </label>
                <input
                  id="partner-phone"
                  type="tel"
                  required
                  maxLength={24}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +256 770 000000"
                  className="w-full bg-[#1B1B1B] border border-[#242424] rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-[#FFFFFF] focus:outline-none focus:border-[#D7B050]"
                />
              </div>

              <div>
                <label
                  htmlFor="partner-hub"
                  className="block text-xs font-semibold text-[#A1A1AA] mb-1"
                >
                  Primary City / Area
                </label>
                <select
                  id="partner-hub"
                  value={hub}
                  onChange={(e) => setHub(e.target.value)}
                  className="w-full bg-[#1B1B1B] border border-[#242424] rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-[#FFFFFF] focus:outline-none focus:border-[#D7B050]"
                >
                  <option value="Kampala Central">Kampala Central / Nakasero</option>
                  <option value="Kololo / Acacia">Kololo / Acacia / Kamwokya</option>
                  <option value="Ntinda / Bukoto">Ntinda / Bukoto / Kiwatule</option>
                  <option value="Bugolobi / Nakawa">Bugolobi / Nakawa</option>
                  <option value="Makerere / Wandegeya">Makerere / Wandegeya / Kikoni</option>
                  <option value="Kyambogo / Banda">Kyambogo / Banda / Kireka</option>
                  <option value="Entebbe / Wakiso">Entebbe / Wakiso</option>
                  <option value="Other Uganda Area">Other Uganda Area</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="partner-category"
                  className="block text-xs font-semibold text-[#A1A1AA] mb-1"
                >
                  Category
                </label>
                <select
                  id="partner-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#1B1B1B] border border-[#242424] rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-[#FFFFFF] focus:outline-none focus:border-[#D7B050]"
                >
                  <option value="Food & Dining">Food, Cafés &amp; Drinks</option>
                  <option value="Tech & Electronics">Electronics &amp; Gadgets</option>
                  <option value="Fashion & Retail">Fashion, Beauty &amp; Retail</option>
                  <option value="Property & Rentals">Rooms, Apartments &amp; Rentals</option>
                  <option value="Printing & Business">Printing &amp; Business Services</option>
                  <option value="Jobs & Gigs">Jobs, Internships &amp; Gigs</option>
                  <option value="Services">Repairs &amp; Local Services</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 min-h-[46px] rounded-xl bg-[#D7B050] text-[#080808] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md disabled:opacity-60"
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
                  <span>{submitting ? "Preparing..." : "Continue Merchant Setup"}</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-3 space-y-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#D7B050]/20 border border-[#D7B050] text-[#D7B050] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#FFFFFF]">
                {savedToCloud ? "Request Logged" : "Details Ready"}
              </h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Post immediately in the Web App or DM <strong className="text-[#FFFFFF]">{GOBASH_HANDLE}</strong> for verification.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#1B1B1B] border border-[#242424] text-[11px] text-[#E4E4E7] font-mono break-words">
              {partnerSummary}
            </div>

            <div className="space-y-2.5">
              <a
                href={GOBASH_WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 min-h-[44px] rounded-xl bg-[#D7B050] text-[#080808] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-105 transition-all"
              >
                <span>Post in Web App</span>
                <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="py-2.5 px-3 min-h-[42px] rounded-xl bg-[#1B1B1B] border border-[#242424] hover:border-[#D7B050]/50 text-xs font-bold text-[#FFFFFF] flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D7B050]" />
                      <span className="text-[#D7B050]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#D7B050]" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>

                <a
                  href={GOBASH_SOCIALS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 min-h-[42px] rounded-xl bg-[#1B1B1B] border border-[#242424] hover:border-[#D7B050]/50 text-xs font-bold text-[#FFFFFF] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>DM {GOBASH_HANDLE}</span>
                  <ExternalLink className="w-3 h-3 text-[#D7B050]" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
