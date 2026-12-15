import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  LayoutDashboard,
  Monitor,
  Users,
} from "lucide-react";
import { getWebAppUrl } from "@/config/site";
import { CORPORATE_CAPABILITIES } from "@/data/homeContent";

const CorporateSection = () => {
  const [viewMode, setViewMode] = useState<"dashboard" | "team">("dashboard");
  const webAppUrl = getWebAppUrl();

  return (
    <section id="corporate" className="py-12 lg:py-20 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] sm:rounded-[44px] bg-cream-wave border border-cream-200 p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-gold-200 text-maroon text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                Corporates &amp; Franchises
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[#1E191A]">
                Manage Every Branch.{" "}
                <span className="text-maroon block sm:inline">
                  From One Centralized Platform.
                </span>
              </h2>

              <p className="text-sm text-[#52484A] leading-relaxed">
                Give your corporate team a centralized web view of documents,
                daily QC, log sheets and compliance performance across every
                outlet or franchise location.
              </p>

              <div className="rounded-2xl bg-white border border-cream-200 divide-y divide-cream-100 overflow-hidden shadow-2xs">
                {CORPORATE_CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="flex items-start gap-3 p-3.5">
                    <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-xs sm:text-sm font-bold text-[#1E191A]">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-[#6B5D5F] mt-0.5 leading-snug">
                        {cap.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-maroon hover:bg-maroon-dark text-white font-semibold text-xs sm:text-sm shadow-sm btn-lift"
                >
                  Request Corporate Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-maroon-50 border border-maroon/30 text-maroon font-semibold text-xs sm:text-sm transition"
                >
                  <Monitor className="w-4 h-4" />
                  Explore Web View
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-gold-dark uppercase tracking-wider">
                  Multi-Branch Web Preview
                </span>
                <div className="inline-flex p-1 rounded-lg bg-white border border-cream-200 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setViewMode("dashboard")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition ${
                      viewMode === "dashboard"
                        ? "bg-maroon text-white"
                        : "text-[#5E5456] hover:text-maroon"
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Dashboard UI
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("team")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition ${
                      viewMode === "team"
                        ? "bg-gold text-[#1E191A]"
                        : "text-[#5E5456] hover:text-maroon"
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    Corporate Team
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-gold-200 p-2.5 sm:p-3 shadow-card">
                <div className="rounded-xl overflow-hidden bg-cream-50 aspect-[16/10]">
                  {viewMode === "dashboard" ? (
                    <img
                      src="/heroimages/dashboard.png"
                      alt="TAK Assure Corporate Multi-Branch Web Dashboard"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <img
                      src="/images/corporate-branches.jpg"
                      alt="Corporate Quality Team Reviewing Multi-Branch Compliance"
                      className="w-full h-full object-cover object-center"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporateSection;
