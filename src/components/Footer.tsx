import { BRAND, NAV_LINKS } from '../data/agencyData';

export function Footer() {
  return (
    <footer className="bg-[#0C0F14] text-stone-400 py-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <div className="font-display text-lg font-semibold text-white">
              {BRAND.name}
            </div>
            <p className="text-xs text-stone-400 mt-1">
              {BRAND.tagline} · {BRAND.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BRAND.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Fiverr
            </a>
            <a
              href={BRAND.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Book a Call
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div>{BRAND.copyright}</div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${BRAND.email}`}
              className="hover:text-white transition-colors"
            >
              {BRAND.email}
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors font-mono-data"
            >
              {BRAND.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
