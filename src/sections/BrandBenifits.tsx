import {
  ShieldCheck,
  Users,
  Scale,
  CheckCircle2,
} from "lucide-react";

const cardData = [
  {
    icon: ShieldCheck,
    prefix: "For Your ",
    highlight: "Brand",
    desc: "Your brand = your reputation.\n One failed inspection = viral damage.",
    points: [
      "Track all compliance docs",
      "Get smart expiry alerts",
      "Stay inspection-ready 24/7",
      "Look professional & scalable",
    ],
    footer: "Because compliance is the new flex.",
    theme: "burgundy" as const,
  },
  {
    icon: Users,
    prefix: "For Your ",
    highlight: "Customers",
    desc: "Safe food = loyal customers.\n When your compliance is tight, they feel safe.",
    points: [
      "Fewer complaints",
      "Better ratings",
      "Stronger trust",
      "FSSAI standard alignment",
    ],
    footer: "Safe every bite. Every time.",
    theme: "gold" as const,
  },
  {
    icon: Scale,
    prefix: "For ",
    highlight: "FSSAI & Legal Peace",
    desc: "Compliance isn't optional.\n Miss deadlines = heavy penalties.",
    points: [
      "Tracks expiry automatically",
      "Organizes Schedule IV docs",
      "Alerts before trouble hits",
      "Digital compliance officer",
    ],
    footer: "Zero risk. Total control.",
    theme: "burgundy" as const,
  },
];

const themeStyles = {
  burgundy: {
    card: "bg-gradient-to-br from-white via-[#fdf5f5] to-[#fae9eb] border-[#f2d6d8]",
    iconBg: "bg-[#fce6e8] text-[#91000f]",
    highlight: "text-[#91000f]",
    divider: "border-[#f1dcde]",
    footer: "text-[#8b1e1e]",
  },
  gold: {
    card: "bg-gradient-to-br from-[#fffefb] via-[#fdf7e8] to-[#fcedcc] border-[#f2deb4]",
    iconBg: "bg-[#fdeec9] text-[#91000f]",
    highlight: "text-[#91000f]",
    divider: "border-[#efe2c4]",
    footer: "text-[#8a5812]",
  },
};

const BrandBenefits = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {cardData.map((card, index) => {
            const Icon = card.icon;
            const styles = themeStyles[card.theme];

            return (
              <div
                key={index}
                className={`relative overflow-hidden rounded-2xl shadow-md p-7 sm:p-8 border hover:shadow-lg transition-all duration-300 ${styles.card}`}
              >
                <div className="relative z-10">
                  {/* TOP ICON + TITLE + SUBTITLE */}
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-xs ${styles.iconBg}`}
                    >
                      <Icon size={24} strokeWidth={2} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#241618] leading-snug">
                        {card.prefix}
                        <span className={styles.highlight}>
                          {card.highlight}
                        </span>
                      </h3>
                      <p className="text-gray-600 text-sm mt-1.5 whitespace-pre-line leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  <div className={`border-t my-5 ${styles.divider}`} />

                  <div className="space-y-3">
                    {card.points.map((point, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-white fill-[#2fb344] shrink-0"
                        />
                        <span className="text-gray-700 text-sm font-medium">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className={`mt-6 text-sm italic font-medium ${styles.footer}`}>
                    {card.footer}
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

export default BrandBenefits;
