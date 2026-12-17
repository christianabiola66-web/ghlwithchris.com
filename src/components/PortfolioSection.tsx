import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Images,
  Layers,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  type PortfolioItem,
} from '../data/agencyData';

interface PortfolioSectionProps {
  onRequestSimilar: (projectTitle: string) => void;
}

function ThumbnailPreview({ item }: { item: PortfolioItem }) {
  const [imgError, setImgError] = useState(false);

  if (item.isTextHeaderOnly) {
    return (
      <div className="relative aspect-[16/10] w-full bg-[#0d0d0f] border-b border-[#222226] flex flex-col items-center justify-center p-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,138,46,0.16)_0%,transparent_72%)]"
        />
        <span className="relative z-10 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#E5B869] text-center">
          {item.title}
        </span>
      </div>
    );
  }

  if (item.thumbnailImage && !imgError) {
    return (
      <div className="relative aspect-[16/10] w-full bg-[#0d0d0f] border-b border-[#222226] overflow-hidden">
        <img
          src={item.thumbnailImage}
          alt={`${item.title} live website preview`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111113]/65 via-transparent to-transparent opacity-50 group-hover:opacity-25 transition-opacity duration-200"
        />
      </div>
    );
  }

  // Bespoke miniature website / funnel UI preview for items without static screenshot files
  const accent = item.previewAccent || '#C88A2E';
  return (
    <div className="relative aspect-[16/10] w-full bg-[#0d0e12] border-b border-[#222226] p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 rounded-t-md bg-[#18191f] border border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
        </div>
        <div className="text-[10px] font-mono-data text-stone-400 truncate max-w-[180px]">
          {item.previewUrl ? item.previewUrl.replace(/^https?:\/\//, '').split('/')[0] : `${item.id}.com`}
        </div>
        <div className="w-6" />
      </div>

      <div className="flex-1 rounded-b-md bg-gradient-to-br from-[#15171e] to-[#0b0c10] border-x border-b border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-wider text-white/90 uppercase truncate">
            {item.title}
          </span>
          <span
            className="text-[9px] font-semibold px-2 py-0.5 rounded-sm text-[#0b0b0c] shrink-0"
            style={{ backgroundColor: accent }}
          >
            {item.niche}
          </span>
        </div>

        <div className="my-auto py-1">
          <div className="font-display text-sm font-semibold text-white leading-snug line-clamp-2 max-w-[92%]">
            {item.previewHeadline || item.title}
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span
              className="inline-block px-2.5 py-1 rounded-sm text-[10px] font-semibold text-[#0b0b0c]"
              style={{ backgroundColor: accent }}
            >
              {item.previewCta || 'Book Consultation'}
            </span>
            <span className="h-2 w-12 rounded-sm bg-white/10" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
          <div className="h-1.5 rounded-sm bg-white/15" />
          <div className="h-1.5 rounded-sm bg-white/10" />
          <div className="h-1.5 rounded-sm bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection({ onRequestSimilar }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [previewProject, setPreviewProject] = useState<PortfolioItem | null>(null);
  const [galleryProject, setGalleryProject] = useState<PortfolioItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryImgErrors, setGalleryImgErrors] = useState<Record<number, boolean>>({});

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.filterGroup === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewProject(null);
        setGalleryProject(null);
      }
      if (galleryProject?.galleryImages) {
        if (e.key === 'ArrowRight') {
          setGalleryIndex((prev) => (prev + 1) % galleryProject.galleryImages!.length);
        } else if (e.key === 'ArrowLeft') {
          setGalleryIndex(
            (prev) =>
              (prev - 1 + galleryProject.galleryImages!.length) %
              galleryProject.galleryImages!.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [galleryProject]);

  const openGallery = (item: PortfolioItem) => {
    setGalleryProject(item);
    setGalleryIndex(0);
    setGalleryImgErrors({});
  };

  return (
    <section
      id="portfolio"
      className="py-20 lg:py-28 bg-[#0b0b0c] text-white border-b border-[#222226]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C88A2E] mb-3">
            PORTFOLIO
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4"
            style={{ textWrap: 'balance' }}
          >
            Built. Deployed. Converting.
          </h2>
          <p className="text-base text-stone-400 leading-relaxed">
            Real projects, real results. Here&apos;s a look at some of the GHL backends I&apos;ve built for clients.
          </p>
        </div>

        {/* Industry Filter Bar */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Filter portfolio builds by industry"
            className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-[#111113] border border-[#222226] rounded-lg"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const count =
                filter === 'All'
                  ? PORTFOLIO_ITEMS.length
                  : PORTFOLIO_ITEMS.filter((item) => item.filterGroup === filter).length;
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#C88A2E] text-[#0b0b0c] font-semibold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Dark Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const hasLiveUrl = Boolean(item.previewUrl && item.previewUrl.trim().length > 0);
            const actionLabel = item.hasGallery ? 'VIEW GALLERY (4)' : 'VIEW LIVE DEMO';

            const innerBody = (
              <>
                <div className="relative">
                  <ThumbnailPreview item={item} />

                  {/* Subtle Quick Architecture Inspector trigger on top-right */}
                  <button
                    type="button"
                    aria-label={`Inspect ${item.title} deliverables`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setPreviewProject(item);
                    }}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0b0b0c]/85 border border-white/15 text-[10px] font-semibold tracking-wider uppercase text-stone-200 hover:border-[#C88A2E] hover:text-[#E5B869] cursor-pointer backdrop-blur-xs"
                  >
                    <Layers className="w-3 h-3" />
                    <span>Specs</span>
                  </button>
                </div>

                {/* Dark Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-[#111113]">
                  <div>
                    {/* Category + Platform Badges Side by Side */}
                    <div className="flex flex-wrap items-center gap-2 mb-3.5">
                      <span className="px-2.5 py-0.5 rounded bg-[#C88A2E]/15 border border-[#C88A2E]/30 text-[10px] font-semibold tracking-wider uppercase text-[#E5B869] whitespace-nowrap">
                        {item.niche}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#1a1a1e] border border-[#2a2a30] text-[10px] font-semibold tracking-wider uppercase text-stone-300 whitespace-nowrap">
                        {item.platform}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="font-display text-xl font-bold text-white mb-2.5 group-hover:text-[#E5B869] transition-colors duration-150">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-stone-400 leading-relaxed line-clamp-3 mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Action Footer */}
                  <div className="pt-4 border-t border-[#222226] flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-[#E5B869] group-hover:text-[#f3cc82] transition-colors duration-150">
                    <span className="inline-flex items-center gap-1.5">
                      <span>{actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-stone-500 group-hover:text-[#E5B869] transition-colors" />
                  </div>
                </div>
              </>
            );

            if (hasLiveUrl && !item.hasGallery) {
              return (
                <a
                  key={item.id}
                  href={item.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-xl bg-[#111113] border border-[#222226] overflow-hidden hover:border-[#C88A2E]/70 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
                >
                  {innerBody}
                </a>
              );
            }

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (item.hasGallery) {
                    openGallery(item);
                  } else {
                    setPreviewProject(item);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (item.hasGallery) {
                      openGallery(item);
                    } else {
                      setPreviewProject(item);
                    }
                  }
                }}
                className="group text-left flex flex-col rounded-xl bg-[#111113] border border-[#222226] overflow-hidden hover:border-[#C88A2E]/70 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
              >
                {innerBody}
              </div>
            );
          })}
        </div>
      </div>

      {/* Build Specs / Quick Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-xl bg-[#111113] text-white border border-[#222226] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#0b0b0c] border-b border-[#222226] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <Globe className="w-4 h-4 text-[#C88A2E] shrink-0" />
                <div className="flex items-center gap-2 truncate">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#E5B869]">
                    {previewProject.niche}
                  </span>
                  <span aria-hidden="true" className="text-stone-600">
                    ·
                  </span>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-stone-400">
                    {previewProject.platform}
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close site preview"
                onClick={() => setPreviewProject(null)}
                className="p-1.5 rounded-md text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-b border-[#222226]">
              <ThumbnailPreview item={previewProject} />
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3 id="preview-modal-title" className="font-display text-2xl font-bold text-white mb-2">
                  {previewProject.title}
                </h3>
                <p className="text-sm text-stone-300 leading-relaxed">
                  {previewProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-stone-400 mb-3">
                  Backend Architecture Included
                </h4>
                <ul className="space-y-2">
                  {previewProject.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-sm text-stone-200">
                      <Check className="w-4 h-4 text-[#C88A2E] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[#0b0b0c] border border-[#222226]">
                <div className="text-xs font-semibold text-[#C88A2E] mb-1">
                  Operational Outcome
                </div>
                <div className="text-sm text-stone-200">{previewProject.outcome}</div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#222226]">
                {previewProject.previewUrl ? (
                  <a
                    href={previewProject.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md border border-white/20 text-white hover:bg-white/10 transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    const title = previewProject.title;
                    setPreviewProject(null);
                    onRequestSimilar(title);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-md bg-[#C88A2E] text-[#0b0b0c] hover:bg-[#D99B3D] transition-colors cursor-pointer"
                >
                  <span>Request Similar Build</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credit Repair Campaigns 4-Image Interactive Gallery Modal */}
      {galleryProject && galleryProject.galleryImages && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setGalleryProject(null)}
        >
          <div
            className="w-full max-w-4xl rounded-xl bg-[#111113] text-white border border-[#222226] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#222226] flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C88A2E]">
                  {galleryProject.niche} · {galleryProject.platform}
                </div>
                <h3 id="gallery-modal-title" className="font-display text-lg font-semibold">
                  {galleryProject.title} — Campaign Showcase ({galleryIndex + 1}/
                  {galleryProject.galleryImages.length})
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setGalleryProject(null)}
                className="p-2 rounded-md text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black aspect-[16/10] flex items-center justify-center overflow-hidden">
              {!galleryImgErrors[galleryIndex] ? (
                <img
                  src={galleryProject.galleryImages[galleryIndex].src}
                  alt={galleryProject.galleryImages[galleryIndex].label}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setGalleryImgErrors((prev) => ({ ...prev, [galleryIndex]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-8 text-center text-stone-400">
                  <Images className="w-10 h-10 mx-auto mb-3 text-[#E5B869]" />
                  <div className="font-display text-lg text-white">
                    {galleryProject.galleryImages[galleryIndex].label}
                  </div>
                </div>
              )}

              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setGalleryIndex(
                    (prev) =>
                      (prev - 1 + galleryProject.galleryImages!.length) %
                      galleryProject.galleryImages!.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white border border-white/20 hover:bg-black transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() =>
                  setGalleryIndex(
                    (prev) => (prev + 1) % galleryProject.galleryImages!.length
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white border border-white/20 hover:bg-black transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 bg-[#0b0b0c] border-t border-[#222226]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {galleryProject.galleryImages[galleryIndex].label}
                  </div>
                  <p className="text-xs text-stone-400 mt-1">
                    {galleryProject.galleryImages[galleryIndex].caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = galleryProject.title;
                    setGalleryProject(null);
                    onRequestSimilar(title);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-md bg-[#C88A2E] text-[#0b0b0c] hover:bg-[#D99B3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Campaign Build
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {galleryProject.galleryImages.map((img, i) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setGalleryIndex(i)}
                    className={`relative rounded-md overflow-hidden border text-left transition-all cursor-pointer ${
                      i === galleryIndex
                        ? 'border-[#C88A2E] ring-1 ring-[#C88A2E]'
                        : 'border-white/15 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-14 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
