import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getWebAppUrl } from "@/config/site";

const CTA = () => {
  const webAppUrl = getWebAppUrl();

  return (
    <section
      id="contact"
      className="bg-[#FBF7F2] py-14 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-cta-maroon px-6 sm:px-12 py-14 text-center text-white shadow-sm">
          {/* Decorative Circle Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -bottom-16 w-72 h-72 rounded-full bg-[#C98A2B]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-28 -top-24 w-52 h-52 rounded-full border border-white/10"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
              Ready to Take Control of Your Food Safety Operations?
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Bring your documents, daily QC, log sheets, branches and audits
              together with one connected food-safety management platform.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#F8EEEE] text-[#5E0C0C] font-bold text-xs sm:text-sm shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                Explore Platform
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <Link
                to="/enquiry"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/40 bg-transparent hover:bg-white/10 hover:border-white text-white font-semibold text-xs sm:text-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
