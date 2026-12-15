import {
  ChevronUp,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CONTACT_INFO } from "@/config/site";
import { navigateToTarget } from "@/lib/navigation";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const jumpTo = (sectionId: string) => {
    navigateToTarget(navigate, location.pathname, `/#${sectionId}`);
  };

  return (
    <footer
      className="bg-[#28060B] text-stone-300 border-t border-[#4B1019] relative"
      id="footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-lg px-2 py-1">
                <img
                  src="/logo.png"
                  alt="TAK Assure"
                  className="w-12 h-8 object-contain"
                />
              </div>
              <div>
                <span className="font-heading text-lg font-bold text-white block leading-tight">
                  TAK <span className="text-[#EAB85E]">Assure</span>
                </span>
                <span className="text-xs text-stone-400">
                  by TAK SFS Private Limited
                </span>
              </div>
            </div>

            <p className="text-sm text-stone-300/90 leading-relaxed max-w-sm">
              One Platform for Complete Food Safety Management. Built by food
              safety professionals for Indian food businesses, corporate chains
              and auditors.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-[#3C0B12] hover:bg-[#8D0D19] text-amber-200 hover:text-white flex items-center justify-center transition-colors border border-[#5B1722]"
              >
                <Instagram size={16} />
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-[#3C0B12] hover:bg-[#8D0D19] text-amber-200 hover:text-white flex items-center justify-center transition-colors border border-[#5B1722]"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-widest mb-4">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("taksafe")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  Document Management
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("modules")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  Daily QC &amp; Log Sheets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("corporate")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  Corporate Management
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("audit")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  Internal Audit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("score")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  TAK Score
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-widest mb-4">
              Solutions
            </h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <Link
                  to="/fbo"
                  className="hover:text-[#EAB85E] transition-colors"
                >
                  Food Business Operators
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("services")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  TAK Services
                </button>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="hover:text-[#EAB85E] transition-colors"
                >
                  Plans &amp; Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/enquiry"
                  className="hover:text-[#EAB85E] transition-colors"
                >
                  Contact Us / Request Demo
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("industry")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  Industries We Serve
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-widest mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("faq")}
                  className="hover:text-[#EAB85E] transition-colors text-left"
                >
                  FAQs
                </button>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-[#EAB85E] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/termscondition"
                  className="hover:text-[#EAB85E] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/compliancedesclimer"
                  className="hover:text-[#EAB85E] transition-colors"
                >
                  Compliance Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  to="/takscoremethod"
                  className="hover:text-[#EAB85E] transition-colors"
                >
                  TAK Score Methodology
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-widest mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#EAB85E] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#EAB85E] shrink-0 mt-0.5" />
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#EAB85E] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#4B1019] mt-10 pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-stone-400">
          <div>
            © {new Date().getFullYear()} TAK SFS Private Limited. All rights
            reserved.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/termscondition"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link to="/refund" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-11 h-11 bg-[#8D0D19] hover:bg-[#6E0812] text-white rounded-full shadow-lg border border-amber-300/40 flex items-center justify-center transition-all hover:scale-110 z-40"
        aria-label="Back to top"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </footer>
  );
};

export default Footer;
