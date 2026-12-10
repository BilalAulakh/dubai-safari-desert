import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config/site";
import { createWhatsAppUrl, toInternationalPhone } from "@/lib/utils";

const PACKAGE_LINKS = [
  { label: "Evening Desert Safari & BBQ", href: "/packages/evening-desert-safari" },
  { label: "Morning Desert Safari & Sunrise", href: "/packages/morning-desert-safari" },
  { label: "Overnight Starlight Desert Camp", href: "/packages/overnight-desert-safari" },
  { label: "VIP Private Safari Experience", href: "/packages/vip-private-desert-safari-dubai" },
  { label: "Quad Bike & Dune Buggy Tours", href: "/packages?category=adrenaline" },
];

const COMPANY_LINKS = [
  { label: "Desert Activities", href: "/activities" },
  { label: "Photo & Video Gallery", href: "/gallery" },
  { label: "About Our Company", href: "/about" },
  { label: "Customer Reviews", href: "/reviews" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Safari Travel Guides", href: "/blog" },
  { label: "Contact & Location", href: "/contact" },
];

const heading = "mb-5 text-xs font-bold uppercase tracking-[0.18em] text-amber-300";
const link = "text-sand-400 transition-colors hover:text-white";
const iconClass = "h-4 w-4 shrink-0 text-amber-300";

// Brand marks (the icon set has none), drawn at 24x24 like the other icons
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21h2.8Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "Instagram", href: SITE_CONFIG.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: SITE_CONFIG.social.facebook, Icon: FacebookIcon },
].filter((s) => Boolean(s.href));

// Midnight-navy footer in both themes, with champagne headings and soft links
export default function Footer() {
  const whatsappUrl = createWhatsAppUrl(SITE_CONFIG.contact.whatsapp, SITE_CONFIG.whatsappTemplates.general);

  return (
    <footer className="on-dark border-t border-amber-500/25 bg-dune-900 pb-10 pt-16 text-sand-400 sm:pt-20">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="group flex items-center gap-3">
              <img
                src="/images/logo-emblem.png"
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-brand text-2xl font-semibold leading-none text-sand-50">
                  Safari Dune <span className="text-amber-300">Tours</span>
                </span>
                <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-amber-300/80">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed">
              Dubai desert safaris with experienced drivers: dune bashing, camel rides, sandboarding, BBQ dinners and
              nights under the stars.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-sm">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-sand-50 transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Safari packages">
            <h4 className={heading}>Safari Packages</h4>
            <ul className="space-y-3 text-sm">
              {PACKAGE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h4 className={heading}>Explore</h4>
            <ul className="space-y-3 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className={heading}>Dubai Office &amp; Bookings</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className={`mt-0.5 ${iconClass}`} aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className={iconClass} aria-hidden="true" />
                <a href={`tel:${toInternationalPhone(SITE_CONFIG.contact.phone)}`} className={link}>
                  {toInternationalPhone(SITE_CONFIG.contact.phone)}
                </a>
              </li>
              {SITE_CONFIG.contact.email ? (
                <li className="flex items-center gap-3">
                  <Mail className={iconClass} aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className={`${link} break-all`}>
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-3">
                <Clock className={`mt-0.5 ${iconClass}`} aria-hidden="true" />
                <span>{SITE_CONFIG.contact.supportHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-sand-400/70 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span>All prices in AED</span>
            <Link href="/admin/login" className="transition-colors hover:text-white" rel="nofollow">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
