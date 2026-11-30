import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  BRAND_ASSETS,
  GALLERY_PHOTOS,
  GalleryPhoto,
  ServiceCategory,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

const GALLERY_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'kitchens', label: 'Modular Kitchens' },
  { id: 'storage', label: 'Wardrobes & Lofts' },
  { id: 'living', label: 'TV Units & Pooja' },
];

export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeFilter);
  }, [activeFilter]);

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev + 1) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleFilterChange = (category: ServiceCategory) => {
    setActiveFilter(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 border-b border-[#E2E2DC] bg-[#F7F7F5]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Gallery Header with Sumithra UPVC Interiors Logo & Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E2DC] mb-10">
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-white border border-[#E2E2DC] p-2 flex items-center justify-center shrink-0">
              <ResilientImage
                src={BRAND_ASSETS.logo}
                alt={BRAND_ASSETS.logoAlt}
                fallbackTitle="Sumithra UPVC Interiors"
                className="w-full h-full object-contain"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-[#1E3F35] mb-1.5">
                Sumithra UPVC Interiors · Completed Project Gallery
              </p>
              <h2
                className="font-display font-semibold text-[#141517] tracking-tight text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
              >
                Inspected in full detail across real homes.
              </h2>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter completed project gallery"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAEAE4] rounded-lg border border-[#DCDCD5] self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#141517] shadow-xs'
                      : 'text-[#52555A] hover:text-[#141517]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, index) => {
            const isHeroTile = activeFilter === 'all' && index === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open full-screen photo of ${photo.title}`}
                className={`group text-left bg-white rounded-lg border border-[#E2E2DC] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3F35] cursor-pointer flex flex-col ${
                  isHeroTile ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#EAEAE4] border-b border-[#E2E2DC] ${
                    isHeroTile ? 'aspect-[16/10] lg:flex-1 lg:min-h-[380px]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />

                  {/* Subtle Brand Stamp + Expand Icon */}
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-md bg-white/92 backdrop-blur-xs border border-[#E2E2DC] p-1 flex items-center justify-center">
                    <ResilientImage
                      src={BRAND_ASSETS.logo}
                      alt={BRAND_ASSETS.logoAlt}
                      fallbackTitle="S"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#141517]/80 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-5 flex flex-col justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#52555A]">
                    <span className="font-medium text-[#1E3F35]">{photo.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{photo.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{photo.dimensions}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#141517] leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-[#52555A] truncate">{photo.finish}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0C0D0E]/95 text-white flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Top Bar: Logo, Index Counter, Close */}
          <div
            className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-md bg-white p-1 flex items-center justify-center shrink-0">
                <ResilientImage
                  src={BRAND_ASSETS.logo}
                  alt={BRAND_ASSETS.logoAlt}
                  fallbackTitle="Sumithra UPVC Interiors"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  Sumithra UPVC Interiors
                </p>
                <p className="text-xs text-white/65 truncate">
                  {activePhoto.categoryLabel} · {activePhoto.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="font-mono text-xs text-white/75 tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox viewer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Center Image Stage with Prev / Next Controls */}
          <div
            className="relative flex-1 max-w-[1280px] w-full mx-auto flex items-center justify-center py-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous project photo"
              className="absolute left-2 sm:left-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/65 hover:bg-black/90 border border-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-[65vh] w-full flex items-center justify-center px-12 sm:px-16">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="max-h-[65vh] w-auto max-w-full object-contain rounded-md border border-white/15 bg-[#141517]"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next project photo"
              className="absolute right-2 sm:right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/65 hover:bg-black/90 border border-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Details & Thumbnail Switcher */}
          <div
            className="max-w-[1280px] w-full mx-auto pt-4 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-2xl space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C9A472]">
                <span>{activePhoto.finish}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activePhoto.dimensions}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                {activePhoto.description}
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
              {visiblePhotos.map((thumb, idx) => {
                const isCurrent = idx === lightboxIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${thumb.title}`}
                    className={`w-16 h-12 rounded-sm overflow-hidden border transition-opacity shrink-0 cursor-pointer ${
                      isCurrent
                        ? 'border-white opacity-100'
                        : 'border-white/20 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <ResilientImage
                      src={thumb.src}
                      alt={thumb.alt}
                      fallbackTitle={thumb.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
