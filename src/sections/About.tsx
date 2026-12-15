import { Check, ShieldCheck } from "lucide-react";

const highlights = [
  "Centralized records",
  "Daily QC monitoring",
  "Audit workflows",
  "Branch visibility",
];

const About = () => {
  return (
    <section id="about" className="py-14 lg:py-20 bg-white border-b border-[#EEE3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Warm Cream Shield Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#F8EEEE] via-[#FBF7F2] to-white border border-[#EEE3E0] p-8 sm:p-10 min-h-[290px] overflow-hidden shadow-2xs flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 rounded-full border border-[#E6CACA]"
              />

              <div className="relative z-10 w-20 h-22 rounded-2xl bg-gradient-to-br from-[#8A1414] to-[#5E0C0C] text-white flex items-center justify-center shadow-[0_14px_26px_rgba(94,12,12,0.28)] mb-6">
                <ShieldCheck className="w-10 h-10 text-[#C98A2B]" strokeWidth={1.9} />
              </div>

              <div className="relative z-10 space-y-2">
                <div className="font-heading text-xl sm:text-2xl font-bold text-[#1E1616] leading-snug max-w-[270px]">
                  Food Safety.
                  <br />
                  <span className="text-[#8A1414]">
                    Compliance. Complete Control.
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#5B5050]">
                  A connected digital environment for everyday compliance
                  operations.
                </p>
              </div>
            </div>
          </div>

          {/* Right Reference Copy & 2x2 Check Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
              About TAK Assure
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1616] leading-tight">
              Bring Every Food-Safety Activity{" "}
              <span className="text-[#8A1414]">Together.</span>
            </h2>

            <p className="text-sm text-[#5B5050] leading-relaxed">
              Food safety management involves more than maintaining documents.
              It requires consistent monitoring, organized record-keeping,
              operational discipline and continuous improvement.
            </p>

            <p className="text-sm text-[#5B5050] leading-relaxed">
              TAK Assure brings these activities together through a centralized
              digital platform designed to improve organization, transparency
              and operational visibility—from individual food outlets to
              multi-location businesses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#1E1616]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#E3F4EC] text-[#23966B] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
