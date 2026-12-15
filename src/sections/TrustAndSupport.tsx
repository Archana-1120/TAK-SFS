import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { WHY_CHOOSE_PILLARS } from "@/data/homeContent";

const TrustAndSupport = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="advisors" className="py-14 lg:py-22 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <SectionHeader
            eyebrow="Why Choose TAK Assure"
            title="More Than Document Storage."
            highlight="A Complete Compliance Partner."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-cream-50/50 hover:bg-white border border-cream-200 hover:border-gold p-5 card-hover"
                >
                  <div className="w-10 h-10 rounded-full bg-maroon-50 border border-maroon-200/70 text-maroon flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#1E191A] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E5456] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div
          id="faq"
          className="rounded-3xl bg-cream-wave border border-cream-200 p-5 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gold-200 text-maroon text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5" />
                FAQs
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1E191A] leading-tight">
                Questions About{" "}
                <span className="text-maroon">TAK Assure?</span>
              </h3>
              <p className="text-sm text-[#52484A]">
                Clear answers about our web platform, companion mobile app, TAK
                Safe, internal audits and TAK Score.
              </p>

              <Link
                to="/helpform"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-maroon hover:underline pt-1"
              >
                Visit Support Center
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-2.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-xl bg-white border transition-all ${
                      isOpen ? "border-maroon/40 shadow-xs" : "border-cream-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-3.5 text-left"
                    >
                      <span className="font-heading text-sm font-semibold text-[#1E191A]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-maroon" : "text-gold-dark"
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#5E5456] leading-relaxed border-t border-cream-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustAndSupport;
