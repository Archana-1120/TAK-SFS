import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { AUDIT_STEPS } from "@/data/homeContent";

const statusBadgeStyles = (state: string) => {
  if (state === "Observation Added") return "bg-maroon-50 text-maroon";
  if (
    state === "In Progress" ||
    state === "Pending" ||
    state === "Ready for Review"
  ) {
    return "bg-gold-100 text-gold-deep";
  }
  return "bg-compliance-light text-compliance";
};

const AuditSection = () => {
  const [selectedStep, setSelectedStep] = useState(0);
  const current = AUDIT_STEPS[selectedStep];

  return (
    <section id="audit" className="py-14 lg:py-20 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Internal Audit Management"
          title="Build a Culture of"
          highlight="Continuous Compliance."
          description="Conduct structured inspections, document non-compliances and track corrective actions in one digital workflow."
        />

        <div className="flex overflow-x-auto lg:grid lg:grid-cols-5 gap-2.5 pb-3 mb-6">
          {AUDIT_STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = idx === selectedStep;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setSelectedStep(idx)}
                className={`text-left p-3.5 rounded-2xl border transition-all shrink-0 w-52 lg:w-auto ${
                  isSelected
                    ? "bg-cream-50 border-maroon shadow-card"
                    : "bg-white hover:bg-cream-50/50 border-cream-200"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                      isSelected
                        ? "bg-maroon text-white"
                        : "bg-gold-100 text-gold-deep"
                    }`}
                  >
                    Step {s.step}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${
                      isSelected ? "text-maroon" : "text-[#8E7F81]"
                    }`}
                  />
                </div>
                <div className="font-heading text-sm font-bold text-[#1E191A]">
                  {s.title}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl bg-cream-50/60 border border-cream-200 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[340px]">
            <img
              src="/images/audit-inspection.jpg"
              alt="Food Safety Auditor Inspecting Commercial Kitchen"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24060A]/85 via-[#24060A]/25 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="px-2.5 py-0.5 rounded-full bg-gold-bright text-[#2A070B] text-[10px] font-bold uppercase">
                Stage {selectedStep + 1} of {AUDIT_STEPS.length}
              </span>
              <h3 className="font-heading text-xl font-bold mt-1.5">
                {current.step}. {current.title}
              </h3>
              <p className="text-xs text-stone-200 mt-1">
                {current.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between space-y-4 bg-white">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#5E5456]">
                <span>{current.panelStatus}</span>
                <span className="text-maroon">Web Audit UI</span>
              </div>

              <div className="h-1.5 rounded-full bg-cream-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-maroon to-gold rounded-full transition-all duration-300"
                  style={{
                    width: `${((selectedStep + 1) / AUDIT_STEPS.length) * 100}%`,
                  }}
                />
              </div>

              <div className="space-y-2 pt-2">
                {current.checklist.map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-cream-50/70 border border-cream-200 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-[#1E191A]">
                      {row.item}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 ${statusBadgeStyles(row.state)}`}
                    >
                      {row.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-cream-100">
              <div className="flex items-center gap-2 text-xs text-[#5E5456]">
                <AlertTriangle className="w-4 h-4 text-gold-dark shrink-0" />
                <span>
                  Linked corrective actions &amp; permanent audit history.
                </span>
              </div>
              <Link
                to="/enquiry"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-maroon hover:bg-maroon-dark text-white text-xs sm:text-sm font-semibold transition shrink-0"
              >
                Explore Audit Management
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuditSection;
