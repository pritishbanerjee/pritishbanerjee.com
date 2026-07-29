/**
 * Single source of truth for site navigation. Header and Footer both
 * read from here — never hard-code a nav link inside a component.
 *
 * Primary nav is intentionally lean (architecture §12): every item
 * must justify its place from a recruiter-scanning perspective.
 * Certifications, Testimonials, Resources and Now are reachable via
 * footer/contextual links only, not primary nav (architecture §4, §9, §10).
 */
export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Interactive Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Interactive Resume", href: "/resume" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

export const footerUtilityLinks: NavLink[] = [
  { label: "RSS", href: "/rss.xml" },
  { label: "llms.txt", href: "/llms.txt" },
];
