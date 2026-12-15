export const MOBILE_APP_URL =
  "https://play.google.com/store/apps/details?id=com.taksfs.tak_safe_food";

export function getWebAppUrl(): string {
  if (typeof window !== "undefined" && window.APP_CONFIG?.LOGIN_URL) {
    return window.APP_CONFIG.LOGIN_URL;
  }
  return "https://takapp.taksfs.com/";
}

export const CONTACT_INFO = {
  email: "connect@taksfs.com",
  phone: "+91 9385811239",
  phoneHref: "tel:+919385811239",
  location: "Coimbatore, Tamil Nadu, India",
  instagram: "https://www.instagram.com/tak_sfs",
  linkedin: "https://www.linkedin.com/company/tak-sfs-private-limited/",
};

export interface NavItem {
  label: string;
  href: string;
}

export const HEADER_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Platform", href: "/#modules" },
  { label: "Why", href: "/#why-choose" },
  { label: "Industries", href: "/#industry" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#footer" },
];
