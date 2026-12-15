import { useEffect, useRef, useState } from "react";
import { HelpCircle, LogIn, Menu, Smartphone, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getWebAppUrl, HEADER_NAV, MOBILE_APP_URL } from "@/config/site";
import { navigateToTarget } from "@/lib/navigation";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    location.pathname === "/" ? "/" : location.pathname,
  );
  const ignoreScrollUntilRef = useRef<number>(0);
  const loginUrl = getWebAppUrl();

  const onNavSelect = (href: string) => {
    setActiveHref(href);
    ignoreScrollUntilRef.current = Date.now() + 750;
    if (href === "/" && location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsMobileMenuOpen(false);
      return;
    }
    navigateToTarget(navigate, location.pathname, href);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (location.pathname !== "/") return;
      if (Date.now() < ignoreScrollUntilRef.current) return;

      if (window.scrollY < 140) {
        setActiveHref("/");
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveHref("/#footer");
        return;
      }

      let matched = "/";
      for (const item of HEADER_NAV) {
        if (!item.href.startsWith("/#")) continue;
        const targetEl = document.getElementById(item.href.slice(2));
        if (!targetEl) continue;
        if (targetEl.getBoundingClientRect().top <= 140) {
          matched = item.href;
        }
      }
      setActiveHref(matched);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const scrollTarget = (location.state as { scrollTo?: string } | null)
      ?.scrollTo;
    if (!scrollTarget) {
      setActiveHref(location.pathname === "/" ? "/" : location.pathname);
      return;
    }

    const targetHref = `/#${scrollTarget}`;
    setActiveHref(targetHref);
    ignoreScrollUntilRef.current = Date.now() + 750;

    const timer = window.setTimeout(() => {
      document
        .getElementById(scrollTarget)
        ?.scrollIntoView({ behavior: "smooth" });
    }, 200);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/92 backdrop-blur-md border-b border-[#EEE3E0] shadow-xs"
          : "bg-[#FBF7F2]/95 backdrop-blur-xs border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px]">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/logo.png"
              alt="TAK SFS — TAK Assure"
              className="w-24 h-12 object-contain"
            />
            <div className="hidden sm:block border-l border-[#EEE3E0] pl-3">
              <div className="font-heading font-bold text-[16px] text-[#1E1616] leading-tight">
                TAK <span className="text-[#8A1414]">Assure</span>
              </div>
              <div className="text-[11px] text-[#5B5050] tracking-wide">
                Food Safety &amp; Compliance
              </div>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {HEADER_NAV.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavSelect(item.href)}
                  className={`relative px-3.5 py-2 text-[14px] font-medium transition-colors ${
                    isActive
                      ? "text-[#8A1414] font-semibold"
                      : "text-[#1E1616] hover:text-[#8A1414]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 bg-[#C98A2B] rounded-full transition-all" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="relative group hidden sm:flex">
              <button
                type="button"
                onClick={() => onNavSelect("/helpform")}
                aria-label="Help & FAQ"
                className="w-9 h-9 flex items-center justify-center rounded-full text-slate-600 bg-stone-50 hover:bg-[#FDF2F3] hover:text-[#8D0D19] transition-all border border-stone-200"
              >
                <HelpCircle className="w-4 h-4" strokeWidth={2} />
              </button>
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-1 text-xs font-medium text-white bg-[#8D0D19] rounded-md whitespace-nowrap opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none">
                Need help?
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <a href={loginUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  className="rounded-full px-4 h-9 text-[13px] font-semibold border-stone-200 text-stone-800 hover:border-[#8D0D19] hover:text-[#8D0D19] hover:bg-[#FDF6F6] transition-all gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#8D0D19]" />
                  Web Login
                </Button>
              </a>
              <a
                href={MOBILE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-[#8D0D19] hover:bg-[#6E0812] text-white rounded-full px-5 h-9 text-[13px] font-semibold shadow-sm transition-all gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-amber-200" />
                  App Login
                </Button>
              </a>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 shadow-lg">
          <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {HEADER_NAV.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`block w-full text-left px-4 py-2.5 text-sm rounded-lg transition-colors ${
                    isActive
                      ? "text-[#8A1414] bg-[#FDF2F3] font-semibold"
                      : "font-medium text-slate-700 hover:text-[#8D0D19] hover:bg-[#FDF2F3]"
                  }`}
                  onClick={() => onNavSelect(item.href)}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onNavSelect("/helpform")}
              className="flex items-center gap-2 w-full px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#8D0D19] hover:bg-[#FDF2F3] rounded-lg"
            >
              <HelpCircle className="w-4 h-4" />
              Need help?
            </button>

            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5 px-1">
              <a
                href={loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button
                  variant="outline"
                  className="w-full rounded-full text-sm font-semibold border-[#8D0D19]/30 text-[#8D0D19]"
                >
                  Web Platform Login
                </Button>
              </a>
              <a
                href={MOBILE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1"
              >
                <Button className="w-full bg-[#8D0D19] hover:bg-[#6E0812] text-white rounded-full text-sm font-semibold">
                  App Login
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
