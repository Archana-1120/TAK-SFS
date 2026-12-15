import { useEffect, useState } from "react";
import {
  AlertCircle,
  BellRing,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Lock,
  Send,
  ShieldCheck,
} from "lucide-react";

type DocStatus = "valid" | "expiring" | "expired" | "review";

interface LockerDoc {
  name: string;
  cat: "Licenses" | "Testing" | "Certificates" | "Agreements";
  expiry: string;
  status: DocStatus;
}

const lockerDocs: LockerDoc[] = [
  { name: "FSSAI License", cat: "Licenses", expiry: "14 Aug 2027", status: "valid" },
  { name: "Water Testing Report", cat: "Testing", expiry: "23 Dec 2026", status: "expiring" },
  { name: "Pest Control Agreement", cat: "Agreements", expiry: "02 Mar 2027", status: "valid" },
  { name: "Food Testing Report", cat: "Testing", expiry: "30 Nov 2026", status: "expired" },
  { name: "FoSTaC Certificates", cat: "Certificates", expiry: "18 Jun 2027", status: "review" },
  { name: "Employee Medical Certificates", cat: "Certificates", expiry: "05 Jan 2027", status: "expiring" },
  { name: "Equipment Calibration Report", cat: "Certificates", expiry: "21 Sep 2027", status: "valid" },
  { name: "Approved Vendor List", cat: "Agreements", expiry: "10 Feb 2027", status: "valid" },
];

const docCategories = [
  "All",
  "Licenses",
  "Testing",
  "Certificates",
  "Agreements",
] as const;

const statusStyles: Record<
  DocStatus,
  { label: string; cls: string; icon: typeof CheckCircle2 }
> = {
  valid: {
    label: "Valid",
    cls: "bg-[#E3F4EC] text-[#23966B]",
    icon: CheckCircle2,
  },
  expiring: {
    label: "Expiring soon",
    cls: "bg-[#FCEFDF] text-[#D9822B]",
    icon: Clock,
  },
  expired: {
    label: "Expired",
    cls: "bg-[#FDECEC] text-[#C62828]",
    icon: AlertCircle,
  },
  review: {
    label: "Under review",
    cls: "bg-[#F6EAD6] text-[#8D5F17]",
    icon: Eye,
  },
};

const TakSafe = () => {
  const [selectedCat, setSelectedCat] =
    useState<(typeof docCategories)[number]>("All");
  const [isLockerPaused, setIsLockerPaused] = useState(false);

  useEffect(() => {
    if (isLockerPaused) return;
    const catTimer = window.setInterval(() => {
      setSelectedCat((prev) => {
        const idx = docCategories.indexOf(prev);
        return docCategories[(idx + 1) % docCategories.length];
      });
    }, 4800);
    return () => window.clearInterval(catTimer);
  }, [isLockerPaused]);

  const filteredDocs =
    selectedCat === "All"
      ? lockerDocs
      : lockerDocs.filter((doc) => doc.cat === selectedCat);

  const counts = lockerDocs.reduce(
    (acc, doc) => {
      acc[doc.status] = (acc[doc.status] || 0) + 1;
      return acc;
    },
    {} as Record<DocStatus, number>,
  );

  return (
    <section
      id="taksafe"
      className="py-14 lg:py-20 bg-white border-b border-[#EEE3E0] scroll-mt-[74px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          id="score"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Left Description Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
              TAK Safe • Document Management
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight text-[#1E1616]">
              Your Digital
              <span className="block text-[#8A1414]">Compliance Safe.</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#5B5050] leading-relaxed">
              Important food safety documents deserve a better home than
              scattered folders, email attachments and physical files. TAK Safe
              gives every outlet an organized, secure locker to store, monitor
              and maintain compliance documents.
            </p>

            <div className="space-y-4 pt-1">
              {[
                {
                  icon: Send,
                  title: "Upload once",
                  sub: "Every license, report and certificate in one categorized vault.",
                },
                {
                  icon: BellRing,
                  title: "Never miss an expiry",
                  sub: "Validity monitoring and renewal alerts before deadlines hit.",
                },
                {
                  icon: Eye,
                  title: "Review status, tracked",
                  sub: "Know which documents are approved, pending or need action.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#F8EEEE] text-[#8A1414] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm sm:text-base text-[#1E1616]">
                        {item.title}
                      </div>
                      <div className="text-xs sm:text-[13px] text-[#5B5050] mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive TAK Safe Document Locker Card */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setIsLockerPaused(true)}
            onMouseLeave={() => setIsLockerPaused(false)}
          >
            <div className="bg-white rounded-2xl overflow-hidden border border-[#EEE3E0] shadow-[0_24px_60px_-24px_rgba(94,12,12,0.18)]">
              {/* Header */}
              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#EEE3E0]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#8A1414] text-[#C98A2B] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-base text-[#1E1616]">
                      TAK Safe
                    </div>
                    <div className="text-xs text-[#5B5050]">
                      Hotel Annapoorna • Main Branch
                    </div>
                  </div>
                </div>

                {/* Summary Status Counters */}
                <div className="flex items-center gap-2">
                  {(["valid", "expiring", "expired"] as const).map((key) => {
                    const tone = statusStyles[key];
                    return (
                      <div
                        key={key}
                        className={`text-center px-3 py-1.5 rounded-xl ${tone.cls}`}
                      >
                        <div className="font-heading font-bold text-sm leading-tight">
                          {counts[key] || 0}
                        </div>
                        <div className="text-[10px] font-semibold">
                          {tone.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Filter Category Tabs */}
              <div className="flex items-center gap-2 px-5 py-3 bg-[#FDFAFA] border-b border-[#EEE3E0] overflow-x-auto">
                {docCategories.map((cat) => {
                  const active = selectedCat === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCat(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                        active
                          ? "bg-[#8A1414] text-white border-[#8A1414]"
                          : "bg-white text-[#5B5050] border-[#EEE3E0] hover:border-[#8A1414]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Filtered Document List */}
              <div className="px-3 py-2 min-h-[300px] divide-y divide-[#EEE3E0]/50">
                {filteredDocs.map((doc) => {
                  const st = statusStyles[doc.status];
                  const StIcon = st.icon;
                  return (
                    <div
                      key={doc.name}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#FBF7F2] transition-colors animate-fade-up"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F8EEEE] text-[#8A1414] flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-[#1E1616] truncate">
                          {doc.name}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#5B5050] mt-0.5">
                          <Calendar className="w-3 h-3 shrink-0" />
                          <span>Valid till {doc.expiry}</span>
                          <span className="hidden sm:inline text-[#BBAEAE]">
                            • {doc.cat}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${st.cls}`}
                      >
                        <StIcon className="w-3 h-3 shrink-0" />
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Footer Note */}
              <div className="px-5 py-3 border-t border-[#EEE3E0] bg-[#FDFAFA] flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#5B5050]">
                  <ShieldCheck className="w-4 h-4 text-[#23966B]" />
                  Sample data for illustration
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TakSafe;
