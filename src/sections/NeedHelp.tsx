import { useState } from "react";
import { Mail, Minus, Phone, Plus } from "lucide-react";
import { FAQS } from "@/data/homeContent";
import { CONTACT_INFO } from "@/config/site";

const NeedHelp = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FBF7F2] border-b border-[#EEE3E0]">
      {/* Frequently Asked Questions */}
      <div id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Header + Still have questions Contact Card */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6EAD6] text-[#8D5F17] text-[11px] font-bold uppercase tracking-[0.14em]">
                FAQs
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1E1616] leading-tight">
                Frequently Asked{" "}
                <span className="text-[#8A1414] block">Questions</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
                Everything you need to know about TAK Assure, TAK Safe and TAK
                Score.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#EEE3E0] shadow-2xs space-y-3">
              <div>
                <div className="font-heading font-bold text-sm text-[#1E1616]">
                  Still have questions?
                </div>
                <p className="text-xs text-[#5B5050] mt-0.5">
                  Our team will walk you through the platform.
                </p>
              </div>
              <div className="space-y-1.5 text-xs sm:text-sm text-[#1E1616]">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2 hover:text-[#8A1414] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8A1414] shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2 hover:text-[#8A1414] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8A1414] shrink-0" />
                  <span>+91 93858 11239</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion Stack */}
          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl bg-white border overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? "border-[#E6CACA] shadow-xs"
                      : "border-[#EEE3E0] hover:border-[#E6CACA]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FDFAFA] transition-colors"
                  >
                    <span
                      className={`font-heading text-sm sm:text-[15px] font-semibold transition-colors ${
                        isOpen ? "text-[#8A1414]" : "text-[#1E1616]"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span className="text-[#8A1414] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#5B5050] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeedHelp;
