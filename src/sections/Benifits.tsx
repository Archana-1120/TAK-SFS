import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, ClipboardList, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: MapPin,
    title: "Basic Business Details",
    description:
      "Add your business name, state, and city/district. That’s all we need to get started.",
    cardClass:
      "bg-gradient-to-br from-white via-[#fdf5f5] to-[#fae9eb] border-[#f2d6d8]",
    iconBg: "bg-[#fce6e8]",
    iconColor: "text-[#91000f]",
    stepColor: "text-[#91000f]/10",
    step: "01",
  },
  {
    icon: ClipboardList,
    title: "Nature of Business",
    description:
      "Choose what you do and we automatically assign the right compliance checklist.",
    note: "Covers Food Service, Manufacturing, and Retail & Trade",
    cardClass:
      "bg-gradient-to-br from-[#fffefb] via-[#fdf7e8] to-[#fcedcc] border-[#f2deb4]",
    iconBg: "bg-[#fdeec9]",
    iconColor: "text-[#91000f]",
    stepColor: "text-[#c08421]/15",
    step: "02",
  },
  {
    icon: ShieldCheck,
    title: "License Status",
    description:
      "Licensed, Applied, or No License? Track your status or apply instantly.",
    cardClass:
      "bg-gradient-to-br from-white via-[#fdf5f5] to-[#fae9eb] border-[#f2d6d8]",
    iconBg: "bg-[#fce6e8]",
    iconColor: "text-[#91000f]",
    stepColor: "text-[#91000f]/10",
    step: "03",
  },
];

const Benefits = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".step-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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
    <section ref={sectionRef} className="py-16 lg:py-20 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-[#fbeaea] text-[#91000f] text-sm font-semibold mb-4">
            Simple Setup
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Onboarding That Takes Minutes, Not Meetings
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get your business compliance-ready in three easy steps. No complex
            forms or long wait times.
          </p>
        </div>

        {/* Steps (Burgundy - Gold - Burgundy) */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`step-card rounded-2xl border shadow-md hover:shadow-lg transition p-8 relative ${step.cardClass}`}
            >
              {/* Step Number */}
              <span
                className={`absolute top-6 right-6 text-5xl font-bold ${step.stepColor}`}
              >
                {step.step}
              </span>

              {/* Circular Icon */}
              <div
                className={`w-12 h-12 ${step.iconBg} rounded-full flex items-center justify-center mb-6 shadow-xs`}
              >
                <step.icon className={`w-6 h-6 ${step.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#91000f] mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-3">
                {step.description}
              </p>

              {step.note && (
                <div className="text-sm text-[#8a5812] font-medium flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#c08421] rounded-full shrink-0" />
                  {step.note}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
