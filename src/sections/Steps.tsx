import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Sparkles, TrendingUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: Heart,
    title: "1. Certificate & Service Request",
    subtitle: "Breathe that sigh of relief",
    description:
      "TAK SFS enables food business owners to raise certificate-related complaints and service requests through a structured digital workflow. Users can request new certificates or upload existing documents, with all details such as issue and expiry dates captured for accurate and efficient processing.",
    color: "text-coral",
    bgColor: "bg-coral-50",
  },
  {
    icon: Sparkles,
    title: "2. File Uploaded for Review",
    subtitle: "",
    description:
      "Uploaded certificates and supporting documents are securely submitted for expert review within the TAK SFS platform. Compliance professionals verify document authenticity, validate issue and expiry dates, and assess regulatory requirements to ensure completeness and accuracy.",
    color: "text-teal",
    bgColor: "bg-teal-50",
  },
  {
    icon: TrendingUp,
    title: "3. Review",
    subtitle: "",
    description:
      "Each certificate request is carefully reviewed by the TAK SFS compliance team to identify gaps, errors, or missing information. Clear recommendations and corrective suggestions are provided to help businesses complete their requests without delays.",
    color: "text-orange",
    bgColor: "bg-orange-50",
  },
  {
    icon: TrendingUp,
    title: "4. Status Updates",
    subtitle: "",
    description:
      "TAK SFS provides real-time status updates for every certificate request, keeping business owners informed throughout the process. Automated notifications, reviewer comments, and progress indicators ensure transparency and timely action before certificate expiry.",
    color: "text-orange",
    bgColor: "bg-orange-50",
  },
];

const Benefits = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      benefits.forEach((_, index) => {
        const trigger = ScrollTrigger.create({
          trigger: `.benefit-item-${index}`,
          start: "top 75%",
          onEnter: () => {
            gsap.fromTo(
              `.benefit-item-${index}`,
              { opacity: 0, y: 50 },
              { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
            );
          },
          once: true,
        });
        triggersRef.current.push(trigger);
      });
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-20 gradient-teal-coral relative z-10"
      id="services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12 lg:space-y-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`benefit-item-${index} grid lg:grid-cols-2 gap-10 lg:gap-16 items-center opacity-0 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div
                  className={`w-14 h-14 ${benefit.bgColor} rounded-xl flex items-center justify-center mb-6`}
                >
                  <benefit.icon className={`w-7 h-7 ${benefit.color}`} />
                </div>
                {benefit.subtitle && (
                  <span className="text-sm font-semibold text-teal uppercase tracking-wider mb-3 block">
                    {benefit.subtitle}
                  </span>
                )}
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed text-justify">
                  {benefit.description}
                </p>
              </div>

              {/* Visual */}
              <div
                className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <div className="bg-white rounded-3xl shadow-card flex items-center justify-center h-[320px] lg:h-[360px] overflow-hidden">
                  <img
                    src={
                      index === 0
                        ? "/loguser.png"
                        : index === 1
                          ? "/userupload.png"
                          : index === 2
                            ? "/reviewscreen.png"
                            : "/approvescreen.png"
                    }
                    alt={benefit.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Decorative */}
                <div
                  className={`absolute -z-10 w-full h-full rounded-3xl ${benefit.bgColor} top-4 ${
                    index % 2 === 0 ? "left-4" : "right-4"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
