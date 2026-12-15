import { useEffect, useState } from "react";

const simpleWorkflow = [
  {
    no: "01",
    title: "Register Your Business",
    description:
      "Create your business profile and provide relevant information.",
  },
  {
    no: "02",
    title: "Set Up Your Workspace",
    description: "Organize documents, branches and compliance activities.",
  },
  {
    no: "03",
    title: "Manage & Monitor",
    description: "Maintain daily QC, log sheets, documents and audits.",
  },
  {
    no: "04",
    title: "Improve Continuously",
    description: "Identify gaps, take corrective action and monitor progress.",
  },
];

const SimpleWorkflow = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % simpleWorkflow.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="howitworks"
      className="bg-[#FBF7F2] py-14 lg:py-20 border-b border-[#EEE3E0] scroll-mt-[74px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
            Simple Workflow
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1616]">
            From Business Setup to{" "}
            <span className="text-[#8A1414]">Continuous Compliance.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
            Bring your food-safety activities into one organized digital
            environment.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          <div className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-[#DFCECA]" />

          {simpleWorkflow.map((item, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={item.no}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative text-center px-3 space-y-2 focus:outline-hidden"
              >
                <div
                  className={`w-12 h-12 rounded-full border mx-auto flex items-center justify-center font-heading font-bold text-sm relative z-10 shadow-[0_0_0_7px_#FBF7F2] transition-all duration-300 ${
                    active
                      ? "bg-[#8A1414] border-[#8A1414] text-[#C98A2B] scale-105"
                      : "bg-white border-[#E6CACA] text-[#8A1414]"
                  }`}
                >
                  {item.no}
                </div>
                <h3 className="font-heading text-sm sm:text-base font-bold text-[#1E1616] pt-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5B5050] leading-relaxed">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SimpleWorkflow;
