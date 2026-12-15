import { Building2, ClipboardCheck, Settings, Utensils } from "lucide-react";

const stakeholderCards = [
  {
    icon: Utensils,
    title: "Food Business Operators",
    description:
      "Manage business documents, compliance requirements, daily QC activities and digital log sheets.",
  },
  {
    icon: Building2,
    title: "Corporate & Franchise Teams",
    description:
      "Oversee multiple branches and monitor compliance activities across locations.",
  },
  {
    icon: ClipboardCheck,
    title: "Internal Auditors",
    description:
      "Conduct audits, document observations and manage corrective-action records.",
  },
  {
    icon: Settings,
    title: "TAK Administration",
    description:
      "Coordinate platform activities, manage business users and oversee service requests.",
  },
];

const UserTypes = () => {
  return (
    <section id="roles" className="py-14 lg:py-20 bg-[#FBF7F2] border-b border-[#EEE3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
            Who It&apos;s For
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1616]">
            Designed for Every{" "}
            <span className="text-[#8A1414]">Food-Safety Stakeholder.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
            A connected platform that supports the people responsible for
            managing, monitoring and improving food safety.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stakeholderCards.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group relative rounded-2xl border border-[#EEE3E0] bg-white p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-24px_rgba(94,12,12,0.28)] hover:border-[#E6CACA]"
              >
                <div className="absolute top-0 left-6 h-1 w-10 rounded-b bg-[#C98A2B] transition-all duration-300 group-hover:w-[calc(100%-48px)]" />

                <div className="w-11 h-11 rounded-full bg-[#F8EEEE] text-[#8A1414] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" strokeWidth={1.9} />
                </div>

                <h3 className="font-heading text-sm sm:text-base font-bold text-[#1E1616] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5B5050] leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UserTypes;
