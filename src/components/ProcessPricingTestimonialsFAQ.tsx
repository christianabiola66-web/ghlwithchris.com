import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Star } from 'lucide-react';
import {
  FAQ_ITEMS,
  HIRE_OPTIONS,
  PRICING_TIERS,
  PROCESS_STEPS,
  TESTIMONIALS,
  WHY_CHOOSE_PILLARS,
} from '../data/agencyData';

interface ProcessPricingTestimonialsFAQProps {
  onSelectPlan: (planName: string) => void;
  onScrollToSchedule: () => void;
  onScrollToContact: () => void;
}

export function ProcessPricingTestimonialsFAQ({
  onSelectPlan,
  onScrollToSchedule,
  onScrollToContact,
}: ProcessPricingTestimonialsFAQProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* How It Works (4 Steps) & Why Choose Me (6 Pillars) */}
      <section className="py-20 lg:py-28 bg-[#FAFAF8] border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-[13px] font-medium text-[#9A6518] mb-3">
              How It Works
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418]"
              style={{ textWrap: 'balance' }}
            >
              From broken backend to fully automated in four steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-7 rounded-lg bg-white border border-stone-200"
              >
                <div className="font-mono-data text-xs font-semibold text-[#9A6518] mb-4">
                  Step {step.number}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#111418] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Why Choose Me (6 Pillars) */}
          <div className="border-t border-stone-200 pt-20">
            <div className="max-w-2xl mb-12">
              <p className="text-[13px] font-medium text-[#9A6518] mb-3">
                Why Choose Me
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418]"
                style={{ textWrap: 'balance' }}
              >
                Built for reliability, speed, and measurable agency ROI
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-200">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-7 border-r border-b border-stone-200 bg-white"
                >
                  <div className="font-mono-data text-xs font-semibold text-stone-400 mb-3">
                    {pillar.number}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#111418] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & How to Hire */}
      <section id="pricing" className="py-20 lg:py-28 bg-white border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-[13px] font-medium text-[#9A6518] mb-3">
              Transparent Pricing
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Simple engagement models with zero surprises
            </h2>
            <p className="text-base text-stone-600">
              Lock in a fixed flat project fee for full builds, or book flexible hourly support when you need quick fixes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`p-8 rounded-lg border flex flex-col justify-between ${
                  tier.featured
                    ? 'bg-[#0C0F14] text-white border-[#0C0F14]'
                    : 'bg-[#FAFAF8] text-[#111418] border-stone-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span
                      className={`text-xs font-medium ${
                        tier.featured ? 'text-[#E5B869]' : 'text-[#9A6518]'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-2">
                    {tier.title}
                  </h3>
                  <div className="font-display font-mono-data text-3xl font-semibold mb-4">
                    {tier.price}
                  </div>
                  <p
                    className={`text-sm leading-relaxed mb-7 ${
                      tier.featured ? 'text-stone-300' : 'text-stone-600'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.featured ? 'text-[#E5B869]' : 'text-[#9A6518]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(`${tier.cta} — ${tier.title} (${tier.price})`)}
                  className={`w-full py-3.5 px-5 rounded-md text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    tier.featured
                      ? 'bg-[#C88A2E] text-[#0C0F14] hover:bg-[#D99B3D]'
                      : 'bg-[#111418] text-white hover:bg-[#232933]'
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <p className="text-sm text-stone-600">
            Not sure what your project needs?{' '}
            <button
              type="button"
              onClick={onScrollToContact}
              className="font-semibold text-[#111418] underline underline-offset-4 hover:text-[#9A6518] cursor-pointer"
            >
              Get a free quote
            </button>
          </p>

          {/* How to Hire (3 Options) */}
          <div id="hire" className="mt-24 pt-20 border-t border-stone-200">
            <div className="max-w-2xl mb-12">
              <p className="text-[13px] font-medium text-[#9A6518] mb-3">
                How to Hire
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418]"
                style={{ textWrap: 'balance' }}
              >
                Choose the hiring path that fits your workflow
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HIRE_OPTIONS.map((option) => (
                <div
                  key={option.id}
                  className="p-7 rounded-lg bg-[#FAFAF8] border border-stone-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-medium text-[#9A6518] mb-2">
                      {option.kicker}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#111418] mb-3">
                      {option.title}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed mb-7">
                      {option.description}
                    </p>
                  </div>

                  {option.actionType === 'external' ? (
                    <a
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-4 py-3 rounded-md bg-white border border-stone-300 text-sm font-semibold text-[#111418] hover:border-[#111418] transition-colors"
                    >
                      <span>{option.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : option.actionType === 'modal' ? (
                    <button
                      type="button"
                      onClick={() => onSelectPlan('Hire Now (Direct GHL Backend)')}
                      className="inline-flex items-center justify-between px-4 py-3 rounded-md bg-[#C88A2E] text-sm font-semibold text-[#0C0F14] hover:bg-[#D99B3D] transition-colors cursor-pointer"
                    >
                      <span>{option.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onScrollToSchedule}
                      className="inline-flex items-center justify-between px-4 py-3 rounded-md bg-[#111418] text-sm font-semibold text-white hover:bg-[#232933] transition-colors cursor-pointer"
                    >
                      <span>{option.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (All 10 Client Reviews) */}
      <section className="py-20 lg:py-28 bg-[#FAFAF8] border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#9A6518] mb-3">
                Client Feedback
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418]"
                style={{ textWrap: 'balance' }}
              >
                Trusted by agency owners and local business operators
              </h2>
            </div>
            <div className="text-sm font-mono-data text-stone-600">
              10 verified client reviews · 4.94 avg rating
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((review) => (
              <blockquote
                key={review.name}
                className="p-7 rounded-lg bg-white border border-stone-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono-data font-semibold text-[#9A6518] mb-4">
                    <Star className="w-3.5 h-3.5 fill-[#C88A2E] text-[#C88A2E]" />
                    <span>{review.rating} / 5.0</span>
                  </div>
                  <p className="text-base text-[#111418] leading-relaxed mb-6">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t border-stone-100 text-sm">
                  <span className="font-semibold text-[#111418]">{review.name}</span>
                  <span aria-hidden="true" className="mx-2 text-stone-300">
                    ·
                  </span>
                  <span className="text-stone-500">{review.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-20 lg:py-28 bg-white border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-[#9A6518] mb-3">
                Frequently Asked Questions
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Common questions before we kick off
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                Have a specific technical question about A2P, snapshots, or custom API webhooks? Reach out directly via WhatsApp or the contact form below.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-stone-200 border-y border-stone-200">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#111418] group-hover:text-[#9A6518] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-stone-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm text-stone-600 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
