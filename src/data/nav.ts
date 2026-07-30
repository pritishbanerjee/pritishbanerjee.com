/**
 * Single source of truth for site navigation. Header and Footer both
 * read from here — never hard-code a nav link inside a component.
 *
 * Primary nav is intentionally lean (architecture §12): every item
 * must justify its place from a recruiter-scanning perspective.
 * Certifications, Testimonials, Resources and Now are reachable via
 * footer/contextual links only, not primary nav (architecture §4, §9, §10).
 *
 * Launch-status note: Case Studies and Insights both have real,
 * working pages (a professional "in preparation" state, not a 404),
 * but neither has published content yet — so both are deliberately
 * kept out of primary nav for now (reachable via footer, and directly
 * from Home) rather than presenting an empty section as a top-level
 * destination. Move them back into primaryNav once each has real
 * content. Testimonials and Certifications have neither pages nor
 * content yet, so they're left out of navigation entirely rather than
 * linking to a 404 — add them back once those pages exist.
 */
export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Interactive Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Interactive Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const footerUtilityLinks: NavLink[] = [
  { label: "RSS", href: "/rss.xml" },
  { label: "llms.txt", href: "/llms.txt" },
];
