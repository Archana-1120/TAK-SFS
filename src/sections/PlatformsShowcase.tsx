import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Monitor,
  Smartphone,
  CheckCircle2,
  ExternalLink,
  Download,
  Layers,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const PlatformsShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<"web" | "mobile">("web");

  const webAppUrl =
    (typeof window !== "undefined" && window.APP_CONFIG?.LOGIN_URL) ||
    "https://takapp.taksfs.com/";
  const mobileAppUrl =
    "https://play.google.com/store/apps/details?id=com.taksfs.tak_safe_food";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".platform-header",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".platform-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="platforms"
      className="relative py-20 bg-gradient-to-b from-[#fcf9f5] via-white to-[#fdfdfd] overflow-hidden"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-20 left-1/3 w-96 h-96 bg-[#91000f]/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#e5b352]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="platform-header text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbeaea] border border-[#f0d1d1] text-[#91000f] text-xs sm:text-sm font-semibold tracking-wide mb-4">
            <Sparkles className="w-4 h-4" />
            Web-First Platform + Mobile Companion
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 tracking-tight leading-tight">
            Powerful <span className="text-[#91000f]">Web App</span> for Control,{" "}
            <span className="text-[#8a5d14]">Mobile App</span> on the Go
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
            Run complete multi-outlet compliance, analytics, and audits from our
            primary Web App, while your store teams handle daily food safety
            checks on Mobile.
          </p>

          {/* Mobile Screen Switcher */}
          <div className="mt-7 flex justify-center sm:hidden">
            <div className="bg-gray-100 p-1 rounded-full flex gap-1">
              <button
                onClick={() => setActiveTab("web")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeTab === "web"
                    ? "bg-[#91000f] text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Monitor className="w-4 h-4" />
                Web App (Main)
              </button>
              <button
                onClick={() => setActiveTab("mobile")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeTab === "mobile"
                    ? "bg-[#b07d24] text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Smartphone className="w-4 h-4" />
                Mobile App
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Grid: Web App Main (7 cols) + Mobile App Secondary (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* PRIMARY: WEB APP CARD */}
          <div
            className={`platform-card lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#91000f]/20 shadow-xl shadow-[#91000f]/[0.05] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
              activeTab === "mobile" ? "hidden sm:flex" : "flex"
            }`}
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#7a111b] via-[#91000f] to-[#d99f38]" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#fbeaea] flex items-center justify-center text-[#91000f]">
                    <Monitor className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#91000f]">
                      Main Platform
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      TAK Safe Web App
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fbe2a0] text-[#5c4119] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" /> Recommended for Teams
                </span>
              </div>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
                Your centralized command center for operators, reviewers, and
                consultants—monitor compliance rates, service requests, plan
                tiers, and business categories in real time.
              </p>

              {/* Web Dashboard Visual Preview (2nd image) */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 shadow-inner mb-6 aspect-[16/9]">
                <img
                  src="/heroimages/webapp-dashboard.jpg"
                  alt="TAK Safe Web App Dashboard"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-start gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#91000f] shrink-0 mt-0.5" />
                  <span>
                    <strong>Full Compliance Analytics:</strong> Track operators,
                    approvals &amp; category health.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#91000f] shrink-0 mt-0.5" />
                  <span>
                    <strong>Service &amp; Audit Workflows:</strong> Manage
                    requests, reviewers &amp; renewals.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#91000f] shrink-0 mt-0.5" />
                  <span>
                    <strong>Multi-Outlet Control:</strong> Manage branches,
                    corporates &amp; roles cleanly.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#91000f] shrink-0 mt-0.5" />
                  <span>
                    <strong>Zero Installation:</strong> Instant access from any
                    desktop browser.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#91000f] hover:bg-[#6f000a] text-white font-semibold text-sm sm:text-base shadow-md transition-all hover:-translate-y-0.5"
              >
                Access Web App <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                to="/fbo"
                className="text-sm font-semibold text-[#91000f] hover:underline inline-flex items-center gap-1"
              >
                Explore FBO Portal <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* SECONDARY: MOBILE APP CARD */}
          <div
            className={`platform-card lg:col-span-5 bg-[#fcfaf7] rounded-3xl p-6 sm:p-8 border border-[#eadfce] shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
              activeTab === "web" ? "hidden sm:flex" : "flex"
            }`}
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#d99f38] to-[#f0c76b]" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#fbe2a0]/60 flex items-center justify-center text-[#7a4b09]">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#8a5d14]">
                      Secondary Companion
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      TAK Mobile App
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e7d4b3] text-[#7a4b09] text-xs font-semibold">
                  On the Go
                </span>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Built for kitchen supervisors and on-site staff—check your TAK
                Compliance Score, complete Daily Food Safety Checks, and track
                expiring documents anywhere.
              </p>

              {/* Mobile FBO Visual Preview (3rd image) */}
              <div className="rounded-2xl overflow-hidden border border-[#e7d8c3] bg-white shadow-sm mb-6 aspect-[16/9]">
                <img
                  src="/heroimages/fbo-dashboard.jpg"
                  alt="TAK Mobile App FBO Compliance Overview"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#b07d24] shrink-0 mt-0.5" />
                  <span>
                    <strong>Live Compliance Score:</strong> Instant progress &amp;
                    status overview.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#b07d24] shrink-0 mt-0.5" />
                  <span>
                    <strong>Daily QC Checks:</strong> Complete daily food safety
                    logs in seconds.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#b07d24] shrink-0 mt-0.5" />
                  <span>
                    <strong>Expiry Alerts:</strong> Stay ahead of renewals with
                    mobile alerts.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#eadfce] flex flex-wrap items-center justify-between gap-3">
              <a
                href={mobileAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#fbe2a0]/30 border border-[#c99b44] text-[#5c3e0f] font-semibold text-sm shadow-xs transition-all"
              >
                Get Mobile App <Download className="w-4 h-4" />
              </a>
              <span className="text-xs text-gray-500 font-medium">
                Available on Google Play
              </span>
            </div>
          </div>
        </div>

        {/* Sync Banner */}
        <div className="mt-10 bg-gradient-to-r from-[#500009] via-[#7a111b] to-[#2b1014] rounded-2xl p-6 sm:p-7 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-white/10 hidden sm:flex items-center justify-center shrink-0">
              <Layers className="w-6 h-6 text-[#f5ca6b]" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">
                Real-Time Sync Between Web &amp; Mobile
              </h4>
              <p className="text-sm text-white/80">
                Daily QC checks and uploads done on the Mobile App immediately
                update on the Web App dashboard.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link to="/enquiry">
              <button className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 transition">
                Request Demo
              </button>
            </Link>
            <a href={webAppUrl} target="_blank" rel="noopener noreferrer">
              <button className="px-5 py-2.5 rounded-lg bg-[#e5b352] hover:bg-[#d8a33e] text-[#2a1a06] text-sm font-bold shadow transition">
                Launch Web App
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformsShowcase;
