import { WHY_CHOOSE_PILLARS } from "@/data/homeContent";

const WhyChoose = () => {
  return (
    <section
      id="why-choose"
      className="bg-[#2E0606] relative overflow-hidden py-16 lg:py-20 scroll-mt-[74px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#C98A2B 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#C98A2B]/30 text-[#F6EAD6] text-[10.5px] font-bold uppercase tracking-[0.14em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C98A2B]" />
            Why Choose TAK Assure
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            More Than Document Storage. A
            <span className="block">Complete Compliance Partner.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="rounded-[24px] p-6 sm:p-7 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-[#C98A2B]/50 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-full bg-white/[0.08] text-[#C98A2B] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/65 mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
