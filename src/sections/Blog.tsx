import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    step: "01",
    title: "Upload to TAK Safe",
    description:
      "Snap a photo or upload PDF of your licenses and Documents to the secure Digital Safe.",
  },
  {
    step: "02",
    title: " Expert Review",
    description:
      "Send for review to identify gaps and suggest immediate fixes for zero errors.",
  },
  {
    step: "03",
    title: "Status Updated",
    description:
      "We extract expiry dates and show real-time compliance status automatically.",
  },
  {
    step: "04",
    title: "Expiry Tracked",
    description:
      "Validity dates are monitored continuously as per FSSAI regulations.",
  },
  {
    step: "05",
    title: "Alerts Sent on Time",
    description: "Get notified before expiry. Always stay audit-ready.",
  },
];

const HowItWorks = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hiw-header",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      );

      gsap.fromTo(
        ".hiw-step",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".hiw-steps",
            start: "top 80%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="howitworks"
      className=" py-16 lg:py-20 bg-white relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="hiw-header text-center mb-16 opacity-0">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900">
            How It Works
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We've distilled complex food regulations into a simple, automated
            workflow for your business.
          </p>
        </div>

        {/* Steps */}
        <div className="hiw-steps grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
          {steps.map((item, index) => (
            <div
              key={index}
              className="hiw-step relative text-center opacity-0"
            >
              <div className="text-5xl font-bold text-teal/15 mb-4">
                {item.step}
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.description}</p>

              {index !== steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute top-8 -right-6 text-teal/30" />
              )}
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal" />
            100% Secure Storage
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal" />
            Audit-Ready 24/7
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal" />
            Reduced Penalty Risk
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
