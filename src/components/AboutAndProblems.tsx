import { useState } from 'react';
import { Award, Briefcase, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES, NICHES, PAIN_POINTS } from '../data/agencyData';

export function AboutAndProblems() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <>
      {/* About Me, Experience & Certifications */}
      <section id="about" className="py-20 lg:py-28 bg-[#FAFAF8] border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Editorial Portrait Column */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="relative rounded-lg overflow-hidden border border-stone-200 bg-stone-100 aspect-[3/4] lg:aspect-auto lg:h-full min-h-[420px]">
                {!portraitError ? (
                  <img
                    src="/src/assets/images/regenerated_image_1797506507084.png"
                    alt="Chris — GoHighLevel Backend Expert and Systems Architect"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-stone-200 text-stone-700">
                    <span className="font-display text-4xl font-semibold">Chris</span>
                    <span className="text-sm mt-2">GoHighLevel Backend Expert</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bio, Certification & Experience Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-[13px] font-medium text-[#9A6518] mb-3">
                  About Me · GHL Expert
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418] mb-6"
                  style={{ textWrap: 'balance' }}
                >
                  Chris — GoHighLevel Backend Expert
                </h2>

                {/* HighLevel Certified Admin Callout */}
                <div className="flex items-start gap-4 p-5 rounded-lg bg-white border border-stone-200 mb-8">
                  <div className="w-10 h-10 rounded-md bg-[#111418] text-[#E5B869] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#111418]">
                      Certified · HighLevel Certified Admin
                    </div>
                    <p className="text-sm text-stone-600 mt-0.5">
                      Officially certified GoHighLevel expert. Verified across system architecture, funnels, workflows, and compliance.
                    </p>
                  </div>
                </div>

                <p className="text-base text-stone-700 leading-[1.7] mb-10">
                  With 4+ years of hands-on experience in GoHighLevel, I&apos;ve helped agency owners and local businesses across multiple niches build the backend systems that actually drive results. I specialize in workflow automation, funnel building, snapshot deployment, campaign setup, pipeline management, and full virtual assistant support — everything you need to run your GHL account like a well-oiled machine.
                </p>

                {/* Experience */}
                <div className="border-t border-stone-200 pt-8 mb-10">
                  <h3 className="font-display text-base font-semibold text-[#111418] mb-6 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#9A6518]" />
                    <span>Experience</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {EXPERIENCES.map((exp) => (
                      <div
                        key={exp.role}
                        className="p-5 rounded-lg bg-white border border-stone-200"
                      >
                        <div className="text-xs font-mono-data text-stone-500 mb-1.5">
                          {exp.period} · {exp.context}
                        </div>
                        <div className="font-display text-base font-semibold text-[#111418] mb-2">
                          {exp.role}
                        </div>
                        <p className="text-sm text-stone-600 leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official Skills Badges */}
              <div className="border-t border-stone-200 pt-8">
                <h3 className="font-display text-sm font-semibold text-[#111418] mb-4">
                  HighLevel Verified Skills & Credentials
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex items-start gap-3 p-3.5 rounded-md bg-white border border-stone-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#9A6518] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-[#111418] leading-snug">
                          {cert.title}
                        </div>
                        <div className="text-xs text-stone-500 mt-0.5 leading-snug">
                          {cert.subtitle}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Niche Marquee / Ticker */}
        <div className="mt-20 border-y border-stone-200 bg-white overflow-hidden py-4">
          <div className="animate-marquee items-center">
            {[...NICHES, ...NICHES].map((niche, index) => (
              <span
                key={`${niche}-${index}`}
                className="inline-flex items-center text-sm font-medium text-stone-700 whitespace-nowrap px-5"
              >
                <span>{niche}</span>
                <span aria-hidden="true" className="ml-10 text-stone-300">
                  •
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problems You Solve (6 Pain Points) */}
      <section className="py-20 lg:py-28 bg-white border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-[13px] font-medium text-[#9A6518] mb-3">
              The Backend Bottleneck
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418] mb-4"
              style={{ textWrap: 'balance' }}
            >
              If this sounds familiar, you&apos;re leaving money on the table.
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              Most agency owners aren&apos;t short on leads — they&apos;re short on a backend that actually works. These are the six things I fix every week.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-200">
            {PAIN_POINTS.map((item) => (
              <div
                key={item.number}
                className="p-7 sm:p-8 border-r border-b border-stone-200 bg-[#FAFAF8]/60 hover:bg-[#FAFAF8] transition-colors duration-150"
              >
                <div className="font-mono-data text-xs font-semibold text-[#9A6518] mb-4">
                  {item.number}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#111418] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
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
