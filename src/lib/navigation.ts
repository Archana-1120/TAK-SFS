import type { NavigateFunction } from "react-router-dom";

export function navigateToTarget(
  navigate: NavigateFunction,
  currentPath: string,
  href: string,
): void {
  if (href.startsWith("/#")) {
    const sectionId = href.slice(2);
    if (currentPath !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  navigate(href);
}
