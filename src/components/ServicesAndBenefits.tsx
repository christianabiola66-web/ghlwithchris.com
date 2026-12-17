import { ArrowUpRight } from 'lucide-react';
import { BENEFITS, SERVICES } from '../data/agencyData';

interface ServicesAndBenefitsProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesAndBenefits({ onSelectService }: ServicesAndBenefitsProps) {
  return (
    <>
      {/* Services (6 Core Offerings) */}
      <section id="services" className="py-20 lg:py-28 bg-[#FAFAF8] border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#9A6518] mb-3">
                Core Capabilities
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418]"
                style={{ textWrap: 'balance' }}
              >
                Comprehensive solutions to automate and grow your business
              </h2>
            </div>
            <p className="text-sm text-stone-600 max-w-sm leading-relaxed">
              Every build is tailored around your agency&apos;s offers, follow-up cadence, and client onboarding pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="flex flex-col justify-between p-7 rounded-lg bg-white border border-stone-200 hover:border-stone-400 transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono-data text-xs font-semibold text-[#9A6518]">
                      {service.number}
                    </span>
                    <span className="text-xs text-stone-500">
                      {service.capabilities.join(' · ')}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#111418] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111418] hover:text-[#9A6518] transition-colors cursor-pointer"
                  >
                    <span>Scope this service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Results (4 Key Metrics) */}
      <section className="py-20 lg:py-24 bg-[#0C0F14] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-[13px] font-medium text-[#E5B869] mb-3">
              Measurable Outcomes
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4"
              style={{ textWrap: 'balance' }}
            >
              Real outcomes that move the needle
            </h2>
            <p className="text-base text-stone-300 leading-relaxed">
              Not just a prettier dashboard — measurable results you can feel in your calendar and your revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
            {BENEFITS.map((item) => (
              <div
                key={item.title}
                className="p-7 sm:p-8 border-r border-b border-white/15 bg-[#12161F]"
              >
                <div className="font-display font-mono-data text-3xl sm:text-4xl font-semibold text-[#E5B869] mb-3">
                  {item.metric}
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
