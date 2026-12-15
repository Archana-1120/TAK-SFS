import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  UserCheck,
  FileText,
  TrendingUp,
  Bell,
  ArrowRight,
  ShieldCheck,
  Clock,
  FileCheck,
  Headphones,
  Globe,
  Wrench,
  Users,
  Folder,
} from "lucide-react";

export default function FBOPortal() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Site Global Header */}
      <Header />

      {/* Main Container with top padding for fixed header */}
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          {/* HERO SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] font-bold text-[#91000f] uppercase tracking-widest">
                Food Safety / Compliance / Simplified
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Food Safety Compliance, <br />
                <span className="text-[#91000f]">
                  Simplified for Every FBO
                </span>
              </h1>
              <p className="text-gray-600 text-base leading-relaxed max-w-xl">
                TAK SFS is a single digital platform for Food Business Operators (FBOs) such as restaurants, hotels, dairies, food manufacturers, and other food businesses to manage their food safety and compliance requirements with ease.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('portal-view');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-full bg-[#91000f] hover:bg-[#6f000a] text-white font-semibold text-sm transition shadow-sm flex items-center gap-2 hover:-translate-y-0.5 duration-300"
                >
                  Register as FBO <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="http://takapp.taksfs.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full border border-gray-300 bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 transition flex items-center gap-2 hover:-translate-y-0.5 duration-300"
                >
                  Login <ArrowRight className="w-4 h-4 text-gray-400" />
                </a>
              </div>
            </div>

            {/* Hero Visual: Compliance Journey Stepper Card */}
            <div className="lg:col-span-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-shadow duration-300">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Workflow Experience</p>
                  <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] font-bold">Automated</span>
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-5">Your Complete Compliance Journey</h3>

                <div className="space-y-5 relative">
                  {/* Connecting vertical line */}
                  <div className="absolute top-2 bottom-2 left-5 w-0.5 border-l-2 border-dashed border-gray-200 -z-0"></div>

                  {/* Step 1 */}
                  <div className="relative z-10 flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 rounded-full bg-[#fbeaea] border border-[#f4c7c8] flex items-center justify-center text-[#91000f] shadow-sm">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm font-bold text-gray-900">1. Onboard</p>
                      <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Register business details & complete streamlined verification.</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative z-10 flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shadow-sm">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm font-bold text-gray-900">2. Upload Docs</p>
                      <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Submit required FSSAI certificates, licenses & calibration reports.</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative z-10 flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm font-bold text-gray-900">3. Track Status</p>
                      <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Monitor real-time compliance health score & pending renewals.</p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative z-10 flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 rounded-full bg-green-50 border border-green-100 flex items-center justify-center text-green-600 shadow-sm">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm font-bold text-gray-900">4. Smart Notifications</p>
                      <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Instant alerts via App & SMS for zero penalty risks.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* WHY CHOOSE TAK SFS SECTION */}
          <div className="space-y-10">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <p className="text-xs font-bold text-[#91000f] uppercase tracking-widest">Why Choose TAK SFS?</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Your Complete Food Safety Partner</h2>
              <p className="text-sm text-gray-500">
                We make food safety compliance simple, efficient and stress-free for every FBO.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: "01",
                  icon: ShieldCheck,
                  title: "Secure & Reliable",
                  desc: "Your data is safe with us. We ensure high security and real-time accessibility.",
                },
                {
                  num: "02",
                  icon: Clock,
                  title: "Save Time & Effort",
                  desc: "Automate your compliance processes and focus on what matters most — your business.",
                },
                {
                  num: "03",
                  icon: FileCheck,
                  title: "Stay Compliant",
                  desc: "Meet all food safety standards and regulatory requirements with ease.",
                },
                {
                  num: "04",
                  icon: Headphones,
                  title: "Expert Support",
                  desc: "Get dedicated support from our team whenever you need help.",
                },
              ].map(({ num, icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="relative bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] space-y-3 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="absolute top-4 right-5 text-3xl font-extrabold text-gray-100 select-none">{num}</span>
                  <div className="w-10 h-10 rounded-lg bg-[#fbeaea] text-[#91000f] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* WEB & MOBILE APP SECTION */}
          <div className="relative bg-gradient-to-br from-[#fdeeee] to-[#fff8f2] p-8 sm:p-10 rounded-3xl border border-[#f4c7c8] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
              {/* Left: heading + CTA */}
              <div className="lg:col-span-5 flex flex-col">
                <p className="text-[11px] font-bold text-[#91000f] uppercase tracking-widest whitespace-nowrap mb-3">
                  Access. Manage. Stay Connected.
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
                  Web & <span className="text-[#91000f]">Mobile App</span>
                </h2>
                <p className="text-sm text-gray-600 mt-4 max-w-sm">
                  TAK SFS — Your complete digital workspace, available wherever your work takes you.
                </p>
                <span className="inline-block mt-5 px-4 py-2 rounded-full bg-[#fbdada] text-[#91000f] text-[11px] font-bold uppercase tracking-wider w-fit">
                  Everything you need, right at your fingertips
                </span>
                <button className="mt-6 px-6 py-3 rounded-full bg-[#91000f] hover:bg-[#6f000a] text-white font-semibold text-sm transition inline-flex items-center gap-2 w-fit hover:-translate-y-0.5 duration-300">
                  Explore TAK SFS <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right: 2x3 feature grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                {[
                  { icon: Globe, title: "Anytime, Anywhere Access", desc: "Access TAK SFS seamlessly from desktop, tablet, or mobile." },
                  { icon: FileText, title: "Smart Document Management", desc: "Upload, access, organize, and track important documents with ease." },
                  { icon: Bell, title: "Real-Time Updates", desc: "Stay informed with instant notifications, alerts, and important updates." },
                  { icon: Users, title: "Connected User Experience", desc: "Keep your activities, requests, and information connected in one place." },
                  { icon: Wrench, title: "Faster Service Management", desc: "Raise requests, track progress, and manage services without unnecessary steps." },
                  { icon: ShieldCheck, title: "Secure & Reliable", desc: "Your business information stays protected with secure access and controlled permissions." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="w-11 h-11 flex-shrink-0 rounded-full bg-[#fbdada] flex items-center justify-center text-[#91000f]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{title}</p>
                      <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PROJECT BRANDED CTA BANNER */}
          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
            <div className="px-6 sm:px-10 py-10 sm:py-12 text-center space-y-6">
              <p className="text-[11px] font-bold text-[#c98a8a] uppercase tracking-widest">
                Your Business. Your Compliance. Our Support.
              </p>

              <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                <span className="text-gray-900">Ready to Simplify Your</span><br />
                <span className="text-[#91000f]">Food Safety Compliance?</span>
              </h3>

              <p className="text-sm text-gray-500 max-w-xl mx-auto">
                Register your business with TAK SFS and manage your complete compliance journey from one portal.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 max-w-4xl mx-auto pt-4 text-left sm:divide-x sm:divide-gray-100">
                {[
                  { icon: FileText, title: "Easy Registration", desc: "Create and manage your business profile in minutes." },
                  { icon: Folder, title: "Complete Management", desc: "Handle documents, requests, inspections and renewals in one place." },
                  { icon: ShieldCheck, title: "Stay Compliant", desc: "Get timely alerts and updates to stay inspection-ready." },
                  { icon: Users, title: "Dedicated Support", desc: "We're with you at every step of your compliance journey." },
                ].map(({ icon: Icon, title, desc }, idx) => (
                  <div key={title} className={`flex items-start gap-3 ${idx > 0 ? "sm:pl-4" : ""}`}>
                    <div className="w-11 h-11 flex-shrink-0 rounded-full bg-[#fbdada] flex items-center justify-center text-[#91000f]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{title}</p>
                      <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="http://takapp.taksfs.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-[#91000f] hover:bg-[#6f000a] text-white rounded-full font-semibold text-sm transition inline-flex items-center gap-2 shadow-sm hover:-translate-y-0.5 duration-300"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Site Global Footer */}
      <Footer />
    </div>
  );
}