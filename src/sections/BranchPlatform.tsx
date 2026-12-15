import { Check } from "lucide-react";

const branchRows = [
  { name: "Central Kitchen", category: "Documents", status: "On track", warn: false },
  { name: "North Branch", category: "Daily QC", status: "On track", warn: false },
  { name: "City Outlet", category: "Review", status: "Review", warn: true },
  { name: "West Branch", category: "Documents", status: "On track", warn: false },
];

const BranchPlatform = () => {
  return (
    <section
      id="corporate"
      className="py-14 lg:py-20 bg-white border-b border-[#EEE3E0] scroll-mt-[74px]"
    >
      <div id="audit" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-tak-maroon-gradient text-white rounded-3xl p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden shadow-[0_24px_55px_-22px_rgba(46,6,6,0.55)]">
          {/* Left Corporate Copy */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F6EAD6] text-[10.5px] font-bold uppercase tracking-[0.14em]">
              For Corporates &amp; Franchise Networks
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
              Manage Every Branch.
              <br />
              From One Centralized Platform.
            </h2>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
              Give your corporate team a consolidated view of food-safety and
              compliance activities across branches and franchise locations.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {[
                "Branch management",
                "Document oversight",
                "QC activity monitoring",
                "Log-sheet oversight",
                "Compliance visibility",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-white/90"
                >
                  <Check className="w-4 h-4 text-[#7DE0B2] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right White Branch Compliance Overview Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-5 text-[#1E1616] shadow-[0_20px_45px_rgba(0,0,0,0.28)]">
              <div className="flex items-center justify-between text-xs font-bold font-heading mb-4">
                <span>Branch Compliance Overview</span>
                <span className="inline-flex items-center gap-1.5 text-[#23966B]">
                  <span className="w-2 h-2 rounded-full bg-[#23966B] animate-pulse" />
                  Live view
                </span>
              </div>

              {/* KPI Mini Row */}
              <div className="grid grid-cols-3 gap-2.5 mb-4">
                <div className="border border-[#EEE3E0] rounded-xl p-3">
                  <div className="text-[10px] font-semibold text-[#5B5050]">
                    LOCATIONS
                  </div>
                  <div className="font-heading font-bold text-lg text-[#1E1616] mt-0.5">
                    08
                  </div>
                </div>
                <div className="border border-[#EEE3E0] rounded-xl p-3">
                  <div className="text-[10px] font-semibold text-[#5B5050]">
                    QC TRACKING
                  </div>
                  <div className="font-heading font-bold text-lg text-[#8A1414] mt-0.5">
                    94%
                  </div>
                </div>
                <div className="border border-[#EEE3E0] rounded-xl p-3">
                  <div className="text-[10px] font-semibold text-[#5B5050]">
                    REVIEW QUEUE
                  </div>
                  <div className="font-heading font-bold text-lg text-[#C98A2B] mt-0.5">
                    12
                  </div>
                </div>
              </div>

              {/* Branch Rows */}
              <div className="divide-y divide-[#EEE3E0]">
                {branchRows.map((row) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-12 items-center py-2.5 text-xs gap-2"
                  >
                    <strong className="col-span-5 text-[#1E1616] font-semibold truncate">
                      {row.name}
                    </strong>
                    <span className="col-span-4 text-[#5B5050]">
                      {row.category}
                    </span>
                    <div className="col-span-3 text-right">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${
                          row.warn
                            ? "bg-[#FCEFDF] text-[#AE7A1D]"
                            : "bg-[#E3F4EC] text-[#23966B]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[10px] text-[#5B5050]/75 mt-3">
                Illustrative interface preview — synced with live TAK Assure
                branch tracking.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchPlatform;
