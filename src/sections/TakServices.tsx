import { TAK_SERVICES } from "@/data/homeContent";

const TakServices = () => {
  return (
    <section
      id="services"
      className="py-14 lg:py-20 bg-[#FBF7F2] border-b border-[#EEE3E0] scroll-mt-[74px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-11 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C98A2B]" />
            TAK Services
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1616] leading-tight">
            Beyond Software. Complete Food
            <span className="block">Safety Support.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
            Managing compliance sometimes requires expert assistance. TAK
            connects businesses with professional food safety and regulatory
            support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TAK_SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.title}
                className="group rounded-[24px] border border-[#EEE3E0] bg-white p-6 flex items-start gap-4 transition-all duration-300 hover:border-[#8A1414]/45 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(94,12,12,0.22)]"
              >
                <div className="w-11 h-11 rounded-full bg-[#F8EEEE] text-[#8A1414] group-hover:bg-[#8A1414] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#1E1616]">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-[#5B5050] mt-1 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TakServices;
