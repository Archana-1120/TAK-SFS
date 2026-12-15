import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SimpleWorkflow from "@/sections/SimpleWorkflow";
import { SETUP_SLIDES } from "@/data/homeContent";
import { ChevronLeft, ChevronRight, Monitor, Smartphone } from "lucide-react";

interface BusinessSetupSliderProps {
  standalone?: boolean;
}

const BusinessSetupSlider = ({
  standalone = false,
}: BusinessSetupSliderProps) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = Math.min(
    SETUP_SLIDES.web.length,
    SETUP_SLIDES.mobile.length,
  );
  const activeWeb = SETUP_SLIDES.web[slideIndex];

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides, slideIndex]);

  useEffect(() => {
    if (!standalone) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [standalone]);

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % totalSlides);

  const section = (
    <section
      id="platform"
      className="bg-white py-14 lg:py-20 border-b border-[#EEE3E0] scroll-mt-[74px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
            Connected Experience
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1616]">
            One Connected Platform.{" "}
            <span className="text-[#8A1414]">Wherever You Work.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
            Centralized management through the web, with a companion mobile
            experience for on-site activities.
          </p>
        </div>

        {/* Web Platform + Mobile Application Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <article className="rounded-2xl border border-[#EEE3E0] bg-gradient-to-br from-[#F8EEEE] to-white p-7 flex flex-col justify-between">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
                Primary experience
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1E1616] mt-2 mb-2">
                Web Platform
              </h3>
              <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
                Your centralized management workspace for business and
                compliance operations.
              </p>
              <ul className="list-disc pl-5 mt-3 space-y-1.5 text-xs text-[#5B5050]">
                <li>Centralized business management</li>
                <li>Multi-branch oversight</li>
                <li>Documents, QC and log sheets</li>
                <li>Internal audits and compliance reporting</li>
              </ul>
            </div>
            <div className="h-24 rounded-xl bg-gradient-to-br from-[#F4DFDF] to-[#FBF7F2] mt-5 flex items-center justify-center text-[#8A1414]">
              <Monitor className="w-10 h-10" strokeWidth={1.7} />
            </div>
          </article>

          <article className="rounded-2xl border border-[#EEE3E0] bg-white p-7 flex flex-col justify-between">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#23966B]">
                On-site companion
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1E1616] mt-2 mb-2">
                Mobile Application
              </h3>
              <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
                Convenient access to relevant business activities while working
                on-site.
              </p>
              <ul className="list-disc pl-5 mt-3 space-y-1.5 text-xs text-[#5B5050]">
                <li>On-site QC activities</li>
                <li>Document capture and uploads</li>
                <li>Operational updates</li>
                <li>Access to relevant platform features</li>
              </ul>
            </div>
            <div className="h-24 rounded-xl bg-gradient-to-br from-[#E3F4EC] to-[#F7FCFA] mt-5 flex items-center justify-center text-[#23966B]">
              <Smartphone className="w-10 h-10" strokeWidth={1.7} />
            </div>
          </article>
        </div>

        {/* Dual-Device Side-by-Side Moving Setup Slider */}
        <div className="rounded-3xl bg-[#FBF7F2] border border-[#EEE3E0] p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#F8EEEE] text-[#8A1414] text-[10.5px] font-bold uppercase tracking-wider">
                  Step {slideIndex + 1} of {totalSlides}
                </span>
                <span className="text-[11px] font-semibold text-[#5B5050]">
                  Guided Setup Tour
                </span>
              </div>

              <h3 className="font-heading text-xl font-bold text-[#1E1616] leading-snug">
                {activeWeb.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
                {activeWeb.description}
              </p>

              <div className="space-y-1.5 pt-1">
                {SETUP_SLIDES.web.slice(0, totalSlides).map((step, idx) => (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between ${
                      slideIndex === idx
                        ? "bg-[#8A1414] border-[#8A1414] text-white"
                        : "bg-white border-[#EEE3E0] text-[#5B5050] hover:border-[#8A1414]/40"
                    }`}
                  >
                    <span className="truncate">{step.title}</span>
                    <span className="text-[10px] opacity-80 ml-2 shrink-0">
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-[#EEE3E0] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalSlides }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`View setup step ${idx + 1}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        slideIndex === idx
                          ? "w-7 bg-[#8A1414]"
                          : "w-2 bg-[#E6D9D5] hover:bg-[#C98A2B]"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous setup screen"
                    className="w-8 h-8 rounded-lg border border-[#EEE3E0] bg-white hover:bg-[#F8EEEE] text-[#1E1616] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next setup screen"
                    className="w-8 h-8 rounded-lg border border-[#EEE3E0] bg-white hover:bg-[#F8EEEE] text-[#1E1616] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl bg-white border border-[#EEE3E0] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-center gap-5">
                <div className="w-full sm:w-[73%] rounded-xl overflow-hidden border border-[#EEE3E0] bg-white shadow-sm">
                  <div className="px-3 py-1.5 bg-[#FDFAFA] border-b border-[#EEE3E0] flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
                      <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
                      <span className="w-2 h-2 rounded-full bg-[#28C840]" />
                    </div>
                    <span className="text-[10px] font-semibold text-[#5B5050]">
                      Web Setup Showcase
                    </span>
                  </div>
                  <div className="overflow-hidden aspect-[16/10] bg-white">
                    <div
                      className="flex h-full transition-transform duration-500 ease-out"
                      style={{
                        transform: `translateX(-${slideIndex * 100}%)`,
                      }}
                    >
                      {SETUP_SLIDES.web.slice(0, totalSlides).map((item) => (
                        <div
                          key={item.title}
                          className="w-full h-full shrink-0 bg-white flex items-center justify-center"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="w-[165px] sm:w-[24%] shrink-0 overflow-hidden">
                  <div className="overflow-hidden aspect-[9/17] bg-white">
                    <div
                      className="flex h-full transition-transform duration-500 ease-out"
                      style={{
                        transform: `translateX(-${slideIndex * 100}%)`,
                      }}
                    >
                      {SETUP_SLIDES.mobile.slice(0, totalSlides).map((item) => (
                        <div
                          key={item.title}
                          className="w-full h-full shrink-0 bg-white flex items-center justify-center"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  if (standalone) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-1 pt-[74px]">
          <SimpleWorkflow />
          {section}
        </main>
        <Footer />
      </div>
    );
  }

  return section;
};

export default BusinessSetupSlider;
