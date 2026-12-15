import { useEffect, useState } from "react";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileSpreadsheet,
  FolderLock,
  SearchCheck,
  Trophy,
} from "lucide-react";
import { PLATFORM_MODULES } from "@/data/homeContent";

const moduleCards = [
  {
    num: "MODULE 01",
    icon: FolderLock,
    title: "Document Management",
    description:
      "Centralized document storage, organized categories, expiry monitoring and review-status tracking.",
    iconTone: "bg-[#F8EEEE] text-[#8A1414]",
    moduleIdx: 0,
  },
  {
    num: "MODULE 02",
    icon: ClipboardCheck,
    title: "Daily QC Management",
    description:
      "Digital QC checklists, hygiene monitoring, daily activity recording and completion tracking.",
    iconTone: "bg-[#E3F4EC] text-[#23966B]",
    moduleIdx: 1,
  },
  {
    num: "MODULE 03",
    icon: FileSpreadsheet,
    title: "Digital Log Sheets",
    description:
      "Maintain structured operational records with centralized access and improved traceability.",
    iconTone: "bg-[#F6EAD6] text-[#8D5F17]",
    moduleIdx: 2,
  },
  {
    num: "MODULE 04",
    icon: Building2,
    title: "Corporate & Branch Management",
    description:
      "Oversee multiple locations with branch-wise document, QC and log-sheet visibility.",
    iconTone: "bg-[#F8EEEE] text-[#8A1414]",
    moduleIdx: 5,
  },
  {
    num: "MODULE 05",
    icon: SearchCheck,
    title: "Internal Audit Management",
    description:
      "Conduct structured inspections, record findings and track non-compliances and corrective actions.",
    iconTone: "bg-[#E3F4EC] text-[#23966B]",
    moduleIdx: 3,
  },
  {
    num: "MODULE 06",
    icon: Trophy,
    title: "TAK Score",
    description:
      "View an analytical indication of compliance reliability and preparedness based on relevant records and practices.",
    iconTone: "bg-[#F8EEEE] text-[#8A1414]",
    moduleIdx: 4,
  },
];

const sliderModules = PLATFORM_MODULES.slice(0, -1);

const Features = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = sliderModules.length;
  const currentModule = sliderModules[activeSlide];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % totalSlides);

  return (
    <section
      id="modules"
      className="py-14 lg:py-20 bg-[#FBF7F2] border-b border-[#EEE3E0] relative z-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
            The Platform
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1616] tracking-tight">
            Everything You Need to{" "}
            <span className="text-[#8A1414]">Manage Food Safety.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
            Six connected modules to organize documentation, daily operations,
            audits and compliance activities in one place.
          </p>
        </div>

        {/* Clean 3-Column Connected Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {moduleCards.map((mod) => {
            const Icon = mod.icon;
            const isSelected = activeSlide === mod.moduleIdx;
            return (
              <button
                key={mod.num}
                type="button"
                onClick={() => setActiveSlide(mod.moduleIdx)}
                className={`card-corporate text-left rounded-2xl bg-white border p-6 transition-all flex flex-col justify-between min-h-[195px] ${isSelected
                  ? "border-[#8A1414] ring-2 ring-[#8A1414]/15"
                  : "border-[#EEE3E0]"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10.5px] font-bold tracking-[0.12em] text-[#C98A2B]">
                      {mod.num}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] font-bold text-[#8A1414] bg-[#F8EEEE] px-2 py-0.5 rounded-full">
                        Previewing
                      </span>
                    )}
                  </div>

                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${mod.iconTone}`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.9} />
                  </div>

                  <h3 className="font-heading text-base font-bold text-[#1E1616] mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-[#5B5050] leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Moving Screen Preview synced with Module Grid */}
        <div className="rounded-3xl bg-white border border-[#EEE3E0] p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Realistic Laptop Mockup Slider */}
            <div className="lg:col-span-6">
              <div className="w-full max-w-[520px] mx-auto">
                <div className="bg-[#181619] rounded-t-[16px] p-2 sm:p-2.5 border border-stone-700/80 shadow-[0_20px_42px_-16px_rgba(30,22,22,0.28)]">
                  <div className="flex justify-center mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-600" />
                  </div>
                  <div className="overflow-hidden aspect-[16/10] bg-white rounded-[5px] border border-black/10">
                    <div
                      className="flex h-full transition-transform duration-500 ease-out"
                      style={{
                        transform: `translateX(-${activeSlide * 100}%)`,
                      }}
                    >
                      {sliderModules.map((m) => (
                        <div
                          key={m.id}
                          className="w-full h-full shrink-0 bg-white flex items-center justify-center"
                        >
                          <img
                            src={m.image}
                            alt={m.caption}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="-mx-[4.5%] h-2.5 sm:h-3 bg-gradient-to-b from-stone-200 via-stone-300 to-stone-400 rounded-b-xl shadow-sm flex items-start justify-center">
                  <div className="w-16 h-0.5 bg-stone-500/80 rounded-b" />
                </div>
              </div>
            </div>

            {/* Right Module Details & Bullet List */}
            <div
              key={currentModule.id}
              className="lg:col-span-6 space-y-3.5 animate-fade-up"
            >
              <span className="inline-flex px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[#8A1414] text-[10.5px] font-bold uppercase tracking-wider">
                {currentModule.badge}
              </span>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1E1616] leading-snug">
                {currentModule.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
                {currentModule.description}
              </p>

              <ul className="space-y-2 pt-1">
                {currentModule.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#1E1616] font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A1414] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Full-Width Bottom Dots & Prev/Next Strip */}
          <div className="mt-7 pt-5 border-t border-[#EEE3E0] flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              {sliderModules.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Select ${m.label}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx
                      ? "w-6 bg-[#8A1414]"
                      : "w-2 bg-[#E6D9D5] hover:bg-[#C98A2B]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous module screen"
                onClick={prevSlide}
                className="w-9 h-9 rounded-full border border-[#EEE3E0] bg-white hover:bg-[#F8EEEE] hover:border-[#8A1414]/40 text-[#1E1616] flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next module screen"
                onClick={nextSlide}
                className="w-9 h-9 rounded-full border border-[#EEE3E0] bg-white hover:bg-[#F8EEEE] hover:border-[#8A1414]/40 text-[#1E1616] flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
