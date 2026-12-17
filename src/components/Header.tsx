import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/agencyData';

interface HeaderProps {
  onBookCall: () => void;
}

export function Header({ onBookCall }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAFAF8]/95 backdrop-blur-md border-b border-stone-200 text-[#111418]'
          : 'bg-[#0C0F14]/65 backdrop-blur-sm border-b border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E] rounded-sm"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4 ${
                scrolled
                  ? 'text-stone-600 hover:text-[#111418]'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={BRAND.fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4 ${
              scrolled
                ? 'text-stone-600 hover:text-[#111418]'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Fiverr
          </a>
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookCall}
            className={`px-4 py-2 text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E] ${
              scrolled
                ? 'bg-[#111418] text-white hover:bg-[#232933]'
                : 'bg-[#C88A2E] text-[#0C0F14] hover:bg-[#D99B3D]'
            }`}
          >
            Book a Call
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`xl:hidden p-2 rounded-md border transition-colors cursor-pointer ${
              scrolled
                ? 'border-stone-300 text-[#111418] hover:bg-stone-100'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`xl:hidden border-t px-5 py-5 ${
            scrolled
              ? 'bg-[#FAFAF8] border-stone-200 text-[#111418]'
              : 'bg-[#0C0F14] border-white/10 text-white'
          }`}
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-3 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={BRAND.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-md hover:bg-black/5 transition-colors"
            >
              Fiverr
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
