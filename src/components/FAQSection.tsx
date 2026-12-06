import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { UGABYTE_HANDLE } from "../config/ugabyte";

export const FAQSection: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const faqs = [
    {
      q: "What is UgaByte?",
      a: "Uganda's platform for verified local food and lifestyle deals, a zero-fee peer marketplace, live events, and freelance gigs—built for everyday locals and university students alike.",
    },
    {
      q: "Which areas in Uganda are supported?",
      a: "Live across Greater Kampala—including Central, Kololo, Ntinda, Bugolobi, and uni hubs around Makerere, MUBS Nakawa, and Kyambogo—with Entebbe, Mukono, and Mbarara expanding.",
    },
    {
      q: "Are there marketplace fees?",
      a: "No. Personal peer-to-peer listings cost UGX 0 with 0% commission.",
    },
    {
      q: "How do merchants post offers?",
      a: "Click 'Partner with UgaByte' above to register your business details or publish offers directly inside the Web App.",
    },
    {
      q: "How do I install the full UgaByte App?",
      a: "Tap 'Install App' anywhere on this site to open UgaByte directly in Google Chrome, then choose Install (or ⋮ → Add to Home screen → Install, not Create shortcut) so it runs full-screen with no browser bar.",
    },
    {
      q: "How do I contact UgaByte?",
      a: `Message ${UGABYTE_HANDLE} on X, Instagram, TikTok, or Facebook.`,
    },
  ];

  const allExpanded = openIndices.length === faqs.length;

  const toggle = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(faqs.map((_, i) => i));
    }
  };

  return (
    <section
      className="py-16 sm:py-24 scroll-mt-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
      id="faq"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-[11px] font-bold text-[#cef11c] uppercase tracking-widest">
            FAQ
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight text-balance">
            Common Questions
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="self-center sm:self-auto text-xs font-semibold text-[#A1A1AA] hover:text-[#cef11c] transition-colors py-1 hover:underline"
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="border-y border-[#242424] divide-y divide-[#242424]">
        {faqs.map((faq, idx) => {
          const isOpen = openIndices.includes(idx);
          const panelId = `faq-panel-${idx}`;
          const buttonId = `faq-button-${idx}`;
          return (
            <div key={faq.q}>
              <button
                id={buttonId}
                type="button"
                onClick={() => toggle(idx)}
                className="w-full py-4 sm:py-5 min-h-[52px] text-left flex items-center justify-between text-sm sm:text-base font-semibold text-[#FFFFFF] hover:text-[#cef11c] transition-colors focus:outline-none focus-visible:text-[#cef11c]"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 sm:w-5 sm:h-5 text-[#A1A1AA] transition-transform duration-200 shrink-0 ml-4 ${
                    isOpen ? "rotate-180 text-[#cef11c]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-5 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed pr-8"
                >
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
