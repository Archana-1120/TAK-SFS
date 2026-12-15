import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQS, WHY_CHOOSE_PILLARS } from "@/data/homeContent";

const whyChooseItems = [
  {
    title: "Unified Food Safety Management",
    description:
      "Manage food safety, audits, logs and compliance in one centralized platform.",
    icon: Monitor,
    theme: "burgundy" as const,
  },
  {
    title: "Complete Operational Visibility",
    description:
      "Get a clear, real-time view of licenses, audits, compliance and daily operations across all sites.",
    icon: FileCheck2,
    theme: "gold" as const,
  },
  {
    title: "Smarter Audit & Documentation",
    description:
      "Digitize records, conduct audits easily and keep all documentation organized and ready.",
    icon: Smartphone,
    theme: "burgundy" as const,
  },
  {
    title: "Reliable & Scalable Platform",
    description:
      "A secure, flexible and scalable solution that grows with your business needs.",
    icon: TrendingUp,
    theme: "gold" as const,
  },
];

const whatsNewItems = [
  {
    title: "Advanced Search",
    description: "Quickly find logs, records and documents.",
    icon: Search,
    iconBg: "bg-[#fcebec]",
    iconColor: "text-[#8b111d]",
  },
  {
    title: "Autofill Logsheet",
    description: "Save time with intelligent data fill.",
    icon: PenLine,
    iconBg: "bg-[#fdf3dc]",
    iconColor: "text-[#b87c1c]",
  },
  {
    title: "Draft & Print",
    description: "Save as draft and print when ready.",
    icon: Printer,
    iconBg: "bg-[#fdf3dc]",
    iconColor: "text-[#b87c1c]",
  },
  {
    title: "Smart Expiry Alerts",
    description: "Get timely alerts for document and item expiry.",
    icon: Bell,
    iconBg: "bg-[#fdf3dc]",
    iconColor: "text-[#b87c1c]",
  },
  {
    title: "Free Trial",
    description: "Try TAK Score before you subscribe.",
    icon: Crown,
    iconBg: "bg-[#fdf3dc]",
    iconColor: "text-[#b87c1c]",
  },
  {
    title: "Proactive Reminders",
    description: "Never miss key renewals, audits or compliance tasks.",
    icon: CalendarCheck,
    iconBg: "bg-[#fdf3dc]",
    iconColor: "text-[#b87c1c]",
  },
  {
    title: "Digital Audit Trail",
    description: "Maintain a transparent, time-stamped record of all actions.",
    icon: Layers,
    iconBg: "bg-[#fcebec]",
    iconColor: "text-[#8b111d]",
    fullWidth: true,
  },
];

const TrustAndSupport = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="py-14 lg:py-18 bg-[#fcf8f5]"
      id="advisors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* WHY CHOOSE TAK SCORE (First) */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="h-px w-10 bg-[#d8ba84]" />
              <span className="px-4 py-1 rounded-full bg-[#fdf4e3] border border-[#eed49d] text-[#6b460c] text-xs font-bold">
                Why TAK Score?
              </span>
              <span className="h-px w-10 bg-[#d8ba84]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#23191d] tracking-tight">
              Why Businesses Choose{" "}
              <span className="text-[#8b111d]">TAK Score?</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#524648] leading-relaxed">
              A complete, easy-to-use platform that simplifies food safety,
              compliance and operations for modern food businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              const isBurgundy = item.theme === "burgundy";

              return (
                <div
                  key={item.title}
                  className={`relative rounded-3xl overflow-hidden border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 text-center flex flex-col ${isBurgundy
                    ? "bg-gradient-to-b from-white via-[#fffafa] to-[#fdf2f3] border-[#f4dfe1]"
                    : "bg-gradient-to-b from-white via-[#fffefb] to-[#fdf6e6] border-[#f4e6c7]"
                    }`}
                >
                  {/* Soft Pastel Curved Top Accent Header */}
                  <div className="relative h-14 overflow-hidden">
                    <div
                      className={`absolute inset-0 ${isBurgundy
                        ? "bg-gradient-to-r from-[#fae4e7] via-[#f4cfd4] to-[#fae4e7]"
                        : "bg-gradient-to-r from-[#fdf1d4] via-[#fae2ac] to-[#fdf1d4]"
                        }`}
                    />
                    <svg
                      viewBox="0 0 400 40"
                      fill="none"
                      className="absolute bottom-0 inset-x-0 w-full h-6"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0 6 Q 200 42 400 6 L 400 40 L 0 40 Z"
                        fill="#ffffff"
                      />
                    </svg>
                  </div>

                  {/* Overlapping Circular Icon Badge */}
                  <div className="relative z-10 -mt-7 mx-auto">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center ring-4 ring-white shadow-sm ${isBurgundy
                        ? "bg-[#fce9eb] text-[#91000f] border border-[#f3cdd2]"
                        : "bg-[#fdf3da] text-[#b87c1c] border border-[#f2dba6]"
                        }`}
                    >
                      <Icon className="w-6 h-6" strokeWidth={1.9} />
                    </div>
                  </div>

                  {/* Card Text */}
                  <div className="px-5 pt-4 pb-7 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-[#6f000a] leading-snug mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#524648] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TAGLINE RIGHT BELOW WHY CHOOSE CARDS */}
          <div className="text-center mt-12">
            <p className="italic text-gray-500 text-sm sm:text-base">
              &ldquo;No chaos. No last-minute scrambling. Just clean, compliant
              business.&rdquo;
            </p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-[#8b1e1e]">
              Smart Food Safety. Zero Stress.
            </h3>
          </div>
        </div>

        {/* WHAT'S NEW (Below Why Choose — No Left Image) */}
        {/* WHAT'S NEW (Below Why Choose — With Left Illustration) */}
        <div className="rounded-3xl bg-gradient-to-br from-[#fcf7f2] via-[#fffdfb] to-[#fcf5ea] border border-[#efe2d3] p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* LEFT: Clean Text Only */}
            <div className="lg:col-span-4 text-center lg:text-left">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* LEFT: Text + Illustration */}
                <div className="lg:col-span-5 text-center lg:text-left">
                  <span className="inline-block px-4 py-1 rounded-full bg-[#fbe7c6] text-[#7a111b] font-bold italic text-sm mb-4">
                    What&rsquo;s New
                  </span>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#23191d] leading-[1.15] tracking-tight">
                    Explore the{" "}
                    <span className="block text-[#8b111d]">Latest Updates</span>
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-[#524648] leading-relaxed max-w-sm mx-auto lg:mx-0">
                    <p className="mt-4 text-sm sm:text-base text-[#524648] leading-relaxed max-w-md mx-auto lg:mx-0">
                      New features and improvements to make your compliance and
                      operations simpler, faster and smarter.
                    </p>

                    <div className="mt-6 rounded-2xl overflow-hidden border border-[#efe2d3]/80 shadow-sm bg-[#fcf8f3] max-w-md mx-auto lg:mx-0">
                      <img
                        src="/heroimages/whats-new-illustration.png"
                        alt="Latest Updates Preview — Autofill Complete, Expiry Alert, Audit Verified"
                        className="w-full h-auto object-contain"
                      />
                    </div>
                </div>

                {/* RIGHT: 2-Column Card Grid + Full-Width 7th Card */}
                <div className="lg:col-span-8">
                  <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {whatsNewItems.map((card) => {
                        const CardIcon = card.icon;
                        return (
                          <div
                            key={card.title}
                            className={`flex items-start gap-4 bg-white rounded-2xl border border-[#efe5dc] p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all ${card.fullWidth ? "sm:col-span-2" : ""
                              }`}
                          >
                            <div
                              className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}
                            >
                              <CardIcon
                                className={`w-5 h-5 ${card.iconColor}`}
                                strokeWidth={1.9}
                              />
                            </div>

                            <div>
                              <h3 className="text-base font-bold text-[#6f000a] leading-snug">
                                {card.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-[#5c4f51] leading-relaxed mt-1">
                                {card.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          );
};

          export default TrustAndSupport;
