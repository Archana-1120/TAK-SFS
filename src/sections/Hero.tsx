import { ArrowRight, Check, Play } from "lucide-react";
import { getWebAppUrl, MOBILE_APP_URL } from "@/config/site";

const platformHighlights = [
  "Web-Based Platform",
  "Companion Mobile App",
  "Multi-Branch Ready",
  "Digital Audits",
];

const Hero = () => {
  const webAppUrl = getWebAppUrl();

  return (
    <section id="hero" className="relative bg-white pt-[74px] overflow-x-clip">
      <div
        id="top"
        className="relative bg-[#FBF7F2] border-b border-[#EEE3E0] overflow-hidden lg:min-h-[calc(100vh-74px)] flex items-center"
      >
        {/* Bold Decorative Full Right Maroon Backdrop with Smooth Left Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -top-[18%] -bottom-[18%] right-0 w-[44%] lg:w-[43%] rounded-l-[999px] bg-[#8A1414]"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
            {/* Left Editorial Typography & CTAs */}
            <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8A1414]">
                Food Safety &amp; Compliance Platform
              </div>

              <h1 className="font-heading text-[38px] sm:text-[48px] lg:text-[50px] xl:text-[56px] font-extrabold leading-[1.03] tracking-tight text-[#1E1616]">
                Food
                <br />
                Safety.
                <br />
                Compliance.
                <span className="block text-[#8A1414]">
                  Complete
                  <br />
                  Control.
                </span>
              </h1>

              <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed max-w-md mx-auto lg:mx-0">
                Your FSS documents in a secure digital locker, daily QC and log
                sheets in one place, and internal audits that actually close the
                loop — across every kitchen, outlet and branch.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href={MOBILE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1E1616] hover:bg-[#8A1414] text-white font-semibold text-xs sm:text-sm shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Explore App Platform
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#FBF7F2]/90 hover:bg-white border border-[#D8C7BA] hover:border-[#8A1414]/50 text-[#1E1616] font-semibold text-xs sm:text-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span className="w-4 h-4 rounded-full bg-[#1E1616] text-white flex items-center justify-center shrink-0">
                    <Play className="w-2 h-2 fill-current ml-0.5" />
                  </span>
                  Explore the Platform
                </a>
              </div>

              {/* Bottom 4 Platform Highlights */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 pt-2">
                {platformHighlights.map((label) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#1E1616]"
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F6EAD6] text-[#C98A2B] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Web Laptop + Mobile Phone Composition over Crimson Circle */}
            <div className="lg:col-span-7 relative px-1 sm:px-3 lg:pl-2">
              <div className="relative mx-auto w-full max-w-[720px] pb-6 md:pb-8">
                {/* Web Platform Laptop Mockup */}
                <div className="w-full md:w-[89%]">
                  <a
                    href={webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Explore TAK Assure Web Platform"
                    className="block group"
                  >
                    <div className="bg-[#181619] rounded-t-[18px] p-2 sm:p-3 border border-stone-700/80 shadow-[0_32px_68px_-16px_rgba(30,22,22,0.42)]">
                      <div className="flex justify-center mb-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-stone-600" />
                      </div>
                      <div className="bg-white rounded-[6px] overflow-hidden aspect-[16/10] border border-black/10">
                        <img
                          src="/heroimages/webapp-dashboard.jpg"
                          alt="TAK Assure Web Platform Dashboard"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                        />
                      </div>
                    </div>

                    {/* Laptop Aluminum Base */}
                    <div className="-mx-[4.5%] h-3 sm:h-3.5 bg-gradient-to-b from-stone-200 via-stone-300 to-stone-400 rounded-b-xl shadow-md flex items-start justify-center">
                      <div className="w-20 h-1 bg-stone-500/80 rounded-b-md" />
                    </div>
                  </a>
                </div>

                {/* Overlapping Companion Mobile App Phone */}
                <a
                  href={MOBILE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Explore TAK Assure Mobile App"
                  className="hidden md:block absolute -bottom-2 right-0 lg:right-2 w-[165px] xl:w-[186px] z-20 group animate-float-slow"
                >
                  <div className="relative bg-[#181619] rounded-[28px] p-2 border border-stone-600 shadow-[0_26px_55px_rgba(30,22,22,0.45)] transition-transform duration-300 group-hover:scale-[1.02]">
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 w-10 h-2 bg-black rounded-full" />
                    <div className="bg-white rounded-[21px] overflow-hidden aspect-[9/17]">
                      <img
                        src="/heroimages/mobile-fbo-dashboard.png"
                        alt="TAK Assure Mobile App Dashboard"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
