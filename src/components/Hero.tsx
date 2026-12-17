import { useState } from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { BRAND, HERO_KPIS } from '../data/agencyData';

interface HeroProps {
  onGetQuote: () => void;
}

export function Hero({ onGetQuote }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[760px] lg:min-h-[820px] flex flex-col justify-between bg-[#0C0F14] text-white overflow-hidden pt-24"
    >
      {/* Full-bleed background visual with measured scrim */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_ghl_operations_1797349209967.jpg"
            alt="Minimalist executive operations workspace displaying GoHighLevel pipeline and revenue analytics"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-75"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0C0F14] via-[#171C26] to-[#1E1912]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C0F14]/95 via-[#0C0F14]/80 to-[#0C0F14]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C0F14] via-transparent to-[#0C0F14]/60"
        />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-14 pb-16 lg:pt-24 lg:pb-20 my-auto">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-wide text-[#E5B869] mb-5">
            {BRAND.status} · {BRAND.tagline}
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-white leading-[1.06] mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.35rem)',
              textWrap: 'balance',
            }}
          >
            Your GHL Backend, Managed.
          </h1>

          <p className="text-lg sm:text-xl text-stone-300 leading-relaxed max-w-2xl mb-10">
            I build the workflows, snapshots, and funnels that power your agency. You sell. I operate.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onGetQuote}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-md bg-[#C88A2E] text-[#0C0F14] hover:bg-[#D99B3D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-md border border-white/25 bg-white/5 text-white hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
            >
              <MessageSquare className="w-4 h-4 text-[#E5B869]" />
              <span>WhatsApp Chris</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column KPI Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#0C0F14]/80 backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {HERO_KPIS.map((kpi, idx) => (
              <div
                key={kpi.label}
                className={`py-6 ${idx % 2 === 1 ? 'pl-6 lg:pl-8' : ''} ${
                  idx > 0 ? 'lg:px-8' : 'lg:pr-8'
                }`}
              >
                <div className="font-display font-mono-data text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {kpi.value}
                </div>
                <div className="text-[13px] text-stone-400 mt-1">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
