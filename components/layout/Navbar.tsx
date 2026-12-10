"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, ShieldCheck, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config/site";
import ThemeToggle from "@/components/common/ThemeToggle";
import AdminLoginModal from "@/components/layout/AdminLoginModal";
import { createWhatsAppUrl, toInternationalPhone } from "@/lib/utils";

// Desktop bar keeps to the pages that help someone choose and book;
// the drawer and footer carry the full list (FAQ, Blog, Home)
const PRIMARY_HREFS = ["/packages", "/activities", "/gallery", "/reviews", "/about", "/contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const closeAdminLogin = useCallback(() => setAdminLoginOpen(false), []);
  const pathname = usePathname();

  const whatsappUrl = createWhatsAppUrl(SITE_CONFIG.contact.whatsapp, SITE_CONFIG.whatsappTemplates.general);
  const phoneHref = `tel:${toInternationalPhone(SITE_CONFIG.contact.phone)}`;
  const primaryLinks = SITE_CONFIG.navLinks.filter((l) => PRIMARY_HREFS.includes(l.href));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI on navigation
    setIsOpen(false);
  }, [pathname]);

  // While the menu is open: Escape closes it and the page behind it does not scroll
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  // Transparent over the homepage hero; a frosted white bar everywhere else and after scrolling
  const onHero = pathname === "/" && !scrolled && !isOpen;

  const pillLink = `flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 ${
    onHero ? "text-white hover:bg-white/15 hover:text-amber-300" : "text-ink/70 hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-white/10"
  }`;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        onHero
          ? "bg-gradient-to-b from-dune-950/50 to-transparent"
          : `bg-white/[0.97] backdrop-blur-xl dark:bg-dune-950/95 ${
              scrolled ? "shadow-[0_10px_30px_-20px_rgba(23,21,46,0.45)]" : ""
            }`
      }`}
    >
      <div className="container-page">
        <div className="flex min-h-[4.25rem] items-center justify-between gap-4 py-3 sm:min-h-[4.75rem]">
          {/* Brand */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5" id="nav-brand-logo" aria-label="Safari Dune Tours Homepage">
            <img
              src="/images/logo.png"
              alt=""
              width={48}
              height={48}
              className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
            />
            <div className="flex flex-col">
              <span
                className={`font-brand text-[19px] font-semibold leading-none tracking-tight transition-colors sm:text-xl ${
                  onHero ? "text-white" : "text-ink"
                }`}
              >
                Safari Dune <span className={onHero ? "text-amber-300" : "text-brand-500 dark:text-amber-300"}>Tours</span>
              </span>
              <span
                className={`mt-1.5 text-[9px] font-semibold uppercase tracking-[0.28em] transition-colors sm:text-[10px] ${
                  onHero ? "text-white/70" : "text-muted"
                }`}
              >
                Dubai Desert Safaris
              </span>
            </div>
          </Link>

          {/* Desktop links, centred */}
          <nav className="hidden items-center gap-0.5 lg:flex xl:gap-2" aria-label="Main">
            {primaryLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap px-2 py-2 text-[0.875rem] xl:px-2.5 font-medium tracking-[0.01em] transition-colors duration-200 after:absolute after:inset-x-2 after:-bottom-px xl:after:inset-x-2.5 after:h-[2px] after:origin-center after:rounded-full after:bg-amber-500 after:transition-transform after:duration-300 ${
                    onHero
                      ? `${isActive ? "text-white after:scale-x-100" : "text-white/80 after:scale-x-0 hover:text-white hover:after:scale-x-100"}`
                      : isActive
                        ? "text-ink after:scale-x-100"
                        : "text-ink/65 after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right side: contact pill, theme, booking */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div
              className={`hidden items-center gap-0.5 rounded-full border p-0.5 transition-colors sm:flex ${
                onHero ? "border-white/25 bg-white/10 backdrop-blur-md" : "border-line bg-white dark:bg-dune-900"
              }`}
            >
              <a href={phoneHref} className={`${pillLink.replace(/^flex /, "")} hidden xl:flex`} title={`Call ${toInternationalPhone(SITE_CONFIG.contact.phone)}`} aria-label="Call us">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={pillLink} title="Chat on WhatsApp" aria-label="Chat on WhatsApp">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <ThemeToggle variant={onHero ? "onDark" : "default"} bare />
              <button type="button" onClick={() => setAdminLoginOpen(true)} className={pillLink} title="Admin Login" aria-label="Admin Login">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <Link href="/booking" className="btn-gold btn-sm hidden rounded-full px-5 md:inline-flex" id="nav-book-now-cta">
              Book Now
            </Link>
            {/* Menu button (phones and tablets) */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                onHero ? "border-white/25 bg-white/10 text-white backdrop-blur-md" : "border-line bg-white text-ink hover:border-brand-300 hover:text-brand-500 dark:bg-dune-900"
              }`}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu: always in the DOM so it can slide; inert (unfocusable, hidden from screen readers) while closed */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-line bg-surface px-5 pb-8 pt-2 shadow-[0_30px_50px_-30px_rgba(23,21,46,0.5)] transition-[opacity,transform] duration-300 ease-out-soft lg:hidden ${
          isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center justify-between border-b border-line py-3.5 text-lg font-medium transition-colors ${
                  isActive ? "text-brand-500 dark:text-brand-300" : "text-ink hover:text-brand-500"
                }`}
              >
                {link.label}
                <ArrowRight className="h-4 w-4 opacity-40" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 flex flex-col gap-3">
          <Link href="/booking" className="btn-gold btn-lg w-full">
            Book Your Safari
          </Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-lg w-full">
            <MessageCircle className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </a>
          <a href={phoneHref} className="mt-1 flex min-h-11 items-center justify-center gap-2 text-sm text-muted hover:text-brand-500">
            <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
            <span>{toInternationalPhone(SITE_CONFIG.contact.phone)}</span>
          </a>
          <div className="flex min-h-11 items-center justify-center gap-3 text-sm text-muted">
            <span>Theme</span>
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setAdminLoginOpen(true);
            }}
            className="flex min-h-11 items-center justify-center gap-2 text-sm text-muted hover:text-brand-500"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Admin Login</span>
          </button>
        </div>
      </div>

      <AdminLoginModal open={adminLoginOpen} onClose={closeAdminLogin} />
    </header>
  );
}
