import Footer from "@/components/Footer";
import Header from "@/components/Header";
import axios from "axios";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";

const STATIC_FEATURES: UIFeature[] = [
  {
    name: "Document Storage (TAK Safe)",
    values: [
      "1 document",
      "Up to 12 documents",
      "Up to 20 documents",
      "Up to 30 documents",
    ],
  },
  {
    name: "Document Coverage",
    values: [
      "Critical only",
      "Critical + Mandatory",
      "Critical + Mandatory + Conditional",
      "Full Coverage (All Levels)",
    ],
  },
  {
    name: "Document Verification",
    values: [
      "Critical only",
      "Up to Mandatory",
      "Up to Conditional",
      "Full Verification",
    ],
  },
  {
    name: "Compliance Dashboard",
    values: [
      "Basic view",
      "Standard insights",
      "Advanced insights",
      "Smart dashboard + risk alerts",
    ],
  },
  {
    name: "Expiry Alerts",
    values: [
      "Email + App notifications",
      "Email + App notifications",
      "Email + App notifications",
      "Email + App notifications",
    ],
  },
  {
    name: "Alerts Frequency",
    values: [
      "3 alerts per document",
      "3 alerts per document",
      "3 alerts per document",
      "3 alerts per document",
    ],
  },
  {
    name: "Expert Review",
    values: [
      "1 document",
      "Up to 12 documents",
      "Up to 20 documents",
      "Up to 30 documents",
    ],
  },
  {
    name: "Free Consultations",
    values: ["Not included", "1 per Plan", "3 per Plan", "5 per Plan"],
  },
  {
    name: "Daily QC Monitoring",
    values: [
      "Not available",
      "5 checkpoints",
      "10 checkpoints",
      "15 checkpoints",
    ],
  },
  {
    name: "TAK Score Capability",
    values: ["Setup only (0%)", "Up to 60%", "Up to 80%", "Up to 100%"],
  },
  {
    name: "Add-on Services",
    values: ["Available", "Available", "Available", "Available"],
  },
  {
    name: "Support Response Time",
    values: ["72 hours", "48 hours", "24 hours", "8 hours"],
  },
];

const STATIC_PLANS: UIPlan[] = [
  { name: "Entry", subtitle: "Starter compliance coverage" },
  { name: "Starter", subtitle: "For growing businesses" },
  {
    name: "Pro",
    subtitle: "Professional audit readiness",
    highlight: true,
  },
  { name: "Premium", subtitle: "Premium control & inspection confidence" },
];
interface Plan {
  planTier_SK: number;
  planTierName: string;
}

interface PlanValue {
  planTier_SK: number;
  value: string;
}

interface Feature {
  feature_SK: number;
  featureName: string;
  planValues: PlanValue[];
}

/* UI mapped types */
interface UIPlan {
  name: string;
  highlight?: boolean;
  subtitle?: string;
}

interface UIFeature {
  name: string;
  values: (boolean | string)[];
}
const PricingPacks = () => {
  const [plans, setPlans] = useState<UIPlan[]>([]);
  const [features, setFeatures] = useState<UIFeature[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    fetchPlanDetails();
  }, []);

  const fetchPlanDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${window.APP_CONFIG.API_URL}/Pricing/PlanTierMaster/GetPlanDetails`,
      );

      const data = res.data;
      if (res.status === 200 && data?.plans?.length && data?.features?.length) {
        const mappedPlans: UIPlan[] = data.plans.map((plan: Plan) => ({
          name: plan.planTierName,
          highlight: plan.planTierName.toLowerCase() === "premium",
        }));

        const mappedFeatures: UIFeature[] = data.features.map(
          (feature: Feature) => ({
            name: feature.featureName,
            values: data.plans.map((plan: Plan) => {
              const match = feature.planValues.find(
                (v) => v.planTier_SK === plan.planTier_SK,
              );

              if (!match) return "-";
              if (match.value === "true" || match.value === "1") return true;
              if (match.value === "false") return false;

              return match.value;
            }),
          }),
        );

        setPlans(mappedPlans);
        setFeatures(mappedFeatures);

        setPlans(mappedPlans);
        setFeatures(mappedFeatures);
      } else {
        // ❌ fallback
        setPlans(STATIC_PLANS);
        setFeatures(STATIC_FEATURES);
      }
    } catch (err) {
      console.log(err);
      setPlans(STATIC_PLANS);
      setFeatures(STATIC_FEATURES);
    } finally {
      setLoading(false);
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
      </div>
    );
  }
  return (
    <>
      <Header />

      <section className="py-20 bg-white mt-5">
        <div className="max-w-7xl mx-auto px-4">
          {/* TITLE */}
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900">
              Find Your Perfect Compliance Plan
            </h2>
            <p className="mt-3 text-gray-500">
              Compare our plans side-by-side and choose the compliance solution
              that best fits your food business.
            </p>
          </div>

          {/* COMPARISON TABLE */}
          {/* COMPARISON TABLE */}
          <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
            {/* SCROLL WRAPPER → ENTIRE TABLE */}
            <div className="overflow-x-auto">
              {/* FULL TABLE CONTAINER */}
              <div className="min-w-[750px]">
                {/* HEADER */}
                <div
                  className="grid  border-b bg-gray-50"
                  style={{
                    gridTemplateColumns: `250px repeat(${plans.length}, 1fr)`,
                  }}
                >
                  <div className="p-3 md:p-5 font-semibold sticky left-0 bg-gray-50 z-30">
                    Features
                  </div>

                  {plans.map((plan, i) => (
                    <div
                      key={i}
                      className={`p-3 md:p-5 text-center ${
                        plan.highlight ? "bg-[#d7aaaf2e]" : ""
                      }`}
                    >
                      <p className="font-bold">{plan.name}</p>
                    </div>
                  ))}
                </div>

                {/* FEATURE ROWS */}
                {features.map((feature, row) => (
                  <div
                    key={row}
                    className="grid  border-b text-sm"
                    style={{
                      gridTemplateColumns: `250px repeat(${plans.length}, 1fr)`,
                    }}
                  >
                    <div className="p-2 md:p-4 font-medium text-gray-700 sticky left-0 bg-white z-20">
                      {feature.name}
                    </div>

                    {feature.values.map((value, i) => (
                      <div
                        key={i}
                        className={`p-2 md:p-4 text-center ${
                          plans[i].highlight ? "bg-[#d7aaaf2e]" : ""
                        }`}
                      >
                        {typeof value === "boolean" ? (
                          value ? (
                            <Check className="mx-auto text-green-500 w-4 h-4" />
                          ) : (
                            "-"
                          )
                        ) : (
                          value
                        )}
                      </div>
                    ))}
                  </div>
                ))}

                {/* BUTTONS */}
                <div
                  className="grid "
                  style={{
                    gridTemplateColumns: `250px repeat(${plans.length}, 1fr)`,
                  }}
                >
                  <div className="sticky left-0 bg-white z-20 " />

                  {plans.map((plan, i) => (
                    <div
                      key={i}
                      className={`p-3 md:p-6 text-center ${
                        plan.highlight ? "bg-[#d7aaaf2e]" : ""
                      }`}
                    >
                      <a
                        href="https://play.google.com/store/apps/details?id=com.taksfs.tak_safe_food"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <button
                          className={`w-full py-2 md:py-3 rounded-lg text-xs md:text-sm font-semibold ${
                            plan.highlight
                              ? "bg-indigo-600 text-white"
                              : "bg-gray-100"
                          }`}
                        >
                          Select {plan.name}
                        </button>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PricingPacks;
