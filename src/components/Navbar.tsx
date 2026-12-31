import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Globe, MapPin, Menu, Phone, X } from 'lucide-react';
import { PHONE_TEL, WHATSAPP_RAW, type Language, type TranslationContent } from '../data/translations';
import { ORGANIC_EASE } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationContent;
}

const LANG_OPTIONS: { code: Language; label: string; nativeName: string; aria: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English', aria: 'English' },
  { code: 'bn', label: 'বাংলা', nativeName: 'বাংলা', aria: 'Bengali' },
  { code: 'hi', label: 'हिन्दी', nativeName: 'हिन्दी', aria: 'Hindi' },
];

const drawerBackdropVariants = {
  closed: { opacity: 0, transition: { duration: 0.24, ease: ORGANIC_EASE } },
  open: { opacity: 1, transition: { duration: 0.28, ease: ORGANIC_EASE } },
};

const sideDrawerVariants = {
  closed: {
    x: '-100%',
    transition: {
      duration: 0.26,
      ease: ORGANIC_EASE,
      when: 'afterChildren' as const,
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
  open: {
    x: '0%',
    transition: {
      duration: 0.36,
      ease: ORGANIC_EASE,
      when: 'beforeChildren' as const,
      staggerChildren: 0.075,
      delayChildren: 0.06,
    },
  },
};

const drawerMaskItemVariants = {
  closed: {
    opacity: 0,
    x: -24,
    filter: 'blur(8px)',
    clipPath: 'inset(0 100% 0 0)',
    transition: {
      duration: 0.14,
      ease: ORGANIC_EASE,
    },
  },
  open: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.5,
      ease: ORGANIC_EASE,
    },
  },
};

export function Navbar({ lang, onChangeLang, t }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const activeOption = LANG_OPTIONS.find((o) => o.code === lang) ?? LANG_OPTIONS[0];

  const navLinks = [
    { href: '#subjects', label: t.nav.subjects },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#educator', label: t.nav.educator },
    { href: '#contact', label: t.nav.contact },
  ];

  const waHref = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(
    t.contact.whatsappPrefill
  )}`;

  // Close expandable language pill on outside click / Escape
  useEffect(() => {
    if (!langOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [langOpen]);

  // Lock body scroll & handle Escape while left-to-right side drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
    setLangOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    setLangOpen(false);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLang = (code: Language) => {
    onChangeLang(code);
    setLangOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 md:pt-4 lg:px-8">
        <nav
          aria-label={t.nav.menuLabel}
          className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-black/8 bg-[#FAF8F2]/92 px-2.5 py-2 shadow-[0_8px_28px_rgba(22,58,109,0.06)] backdrop-blur-xl sm:px-5 xl:max-w-[1240px]"
        >
          {/* Brand lockup */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="flex min-w-0 shrink items-center gap-2 rounded-full pr-1 transition-opacity hover:opacity-90 sm:shrink-0"
          >
            <img
              src="/assets/grammar-garden-logo.webp"
              alt={t.brandName}
              width={40}
              height={40}
              className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            />
            <span className="font-display truncate text-[16px] font-bold tracking-tight text-[#163A6D] sm:text-lg">
              {t.brandShort}
            </span>
          </a>

          {/* Desktop quick anchor links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-[#525C68] transition-colors hover:bg-[#163A6D]/6 hover:text-[#163A6D]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls: Expandable Pill (mobile) / Inline 3-way Pill (sm+) + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Mobile Expandable Language Pill (< sm) */}
            <div ref={langMenuRef} className="relative sm:hidden">
              <button
                type="button"
                aria-label={`${t.nav.switchLabel}: ${activeOption.aria}`}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                onClick={() => {
                  setLangOpen((prev) => !prev);
                  setMenuOpen(false);
                }}
                className="flex h-10 min-h-10 items-center gap-1.5 rounded-full border border-black/10 bg-[#163A6D] px-3 text-[12.5px] font-bold text-white transition-colors active:bg-[#0F2B52]"
              >
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#FFD426]" strokeWidth={2.5} />
                <span className="leading-none whitespace-nowrap">{activeOption.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2.6}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    role="listbox"
                    aria-label={t.nav.switchLabel}
                    initial={{ opacity: 0, y: -8, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.94 }}
                    transition={{ duration: 0.18, ease: ORGANIC_EASE }}
                    className="absolute top-[calc(100%+10px)] right-0 z-50 min-w-[144px] origin-top-right overflow-hidden rounded-[22px] border border-black/10 bg-[#FAF8F2]/98 p-1.5 shadow-[0_14px_34px_rgba(22,58,109,0.16)] backdrop-blur-xl"
                  >
                    {LANG_OPTIONS.map((opt) => {
                      const active = lang === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => handleSelectLang(opt.code)}
                          className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-2xl px-3.5 text-left text-[13.5px] font-bold transition-colors ${
                            active
                              ? 'bg-[#163A6D] text-white'
                              : 'text-[#163A6D] hover:bg-[#163A6D]/8'
                          }`}
                        >
                          <span className="leading-none">{opt.nativeName}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD426]" strokeWidth={3} />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Tablet / Desktop Inline 3-Way Pill Switcher (sm+) */}
            <div
              role="group"
              aria-label={t.nav.switchLabel}
              className="relative hidden shrink-0 items-center rounded-full border border-black/8 bg-white p-1 sm:flex"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-label={opt.aria}
                    aria-pressed={active}
                    onClick={() => onChangeLang(opt.code)}
                    className={`relative z-10 flex min-h-9 items-center justify-center rounded-full px-3 text-[13px] font-bold whitespace-nowrap transition-colors ${
                      active ? 'text-white' : 'text-[#525C68] hover:text-[#163A6D]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeLangPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#163A6D]"
                      />
                    )}
                    <motion.span
                      animate={{ scale: active ? 1.02 : 1 }}
                      transition={{ duration: 0.2, ease: ORGANIC_EASE }}
                      className="leading-none"
                    >
                      {opt.label}
                    </motion.span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              aria-label={menuOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setLangOpen(false);
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#163A6D] transition-colors hover:bg-[#163A6D]/6 md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={2.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Height Left-to-Right Slide-In Side Drawer (md:hidden) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Soft dimmed backdrop scrim */}
            <motion.div
              aria-hidden="true"
              variants={drawerBackdropVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[#163A6D]/35 backdrop-blur-[3px]"
            />

            {/* Sliding side panel from left edge -> right */}
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menuLabel}
              variants={sideDrawerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed inset-y-0 left-0 flex w-[min(85vw,340px)] flex-col justify-between overflow-y-auto border-r border-black/8 bg-[#FAF8F2] p-5 shadow-[16px_0_48px_rgba(22,58,109,0.2)]"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between gap-3 border-b border-black/8 pb-4">
                  <a
                    href="#top"
                    onClick={handleLogoClick}
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <img
                      src="/assets/grammar-garden-logo.webp"
                      alt={t.brandName}
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 object-contain"
                    />
                    <span className="font-display truncate text-lg font-bold tracking-tight text-[#163A6D]">
                      {t.brandShort}
                    </span>
                  </a>

                  <button
                    type="button"
                    aria-label={t.nav.closeMenuLabel}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#163A6D] transition-colors active:bg-[#163A6D]/8"
                  >
                    <X className="h-5 w-5" strokeWidth={2.5} />
                  </button>
                </div>

                {/* Staggered Left-to-Right Blur-Mask Nav Links */}
                <nav aria-label={t.nav.menuLabel} className="mt-6 flex flex-col">
                  {navLinks.map((link) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      variants={drawerMaskItemVariants}
                      onClick={handleLinkClick}
                      className="flex min-h-14 items-center justify-between border-b border-black/6 px-2 text-[22px] font-bold text-[#163A6D] transition-colors active:text-[#FF5C8D]"
                    >
                      <span className="font-display tracking-tight">{link.label}</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFD426]" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer: Location + One-Tap CTAs */}
              <motion.div variants={drawerMaskItemVariants} className="mt-8 space-y-3 pt-4">
                <div className="flex items-start gap-2 rounded-2xl bg-white/85 px-3.5 py-3 text-xs font-semibold text-[#525C68] border border-black/6">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5C8D]" strokeWidth={2.6} />
                  <span className="leading-snug">
                    {t.contact.addressLine1}, {t.contact.addressLine2}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    onClick={handleLinkClick}
                    className="flex h-12 min-h-12 items-center justify-center gap-2 rounded-full bg-[#163A6D] px-3 text-sm font-bold text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    <span className="truncate">{t.mobileBar.call}</span>
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="flex h-12 min-h-12 items-center justify-center gap-2 rounded-full bg-[#00A884] px-3 text-sm font-bold text-white"
                  >
                    <WhatsAppIcon size={18} className="shrink-0" />
                    <span className="truncate">{t.mobileBar.whatsapp}</span>
                  </a>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
