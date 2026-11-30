import { ArrowRight, Phone } from 'lucide-react';
import { HERO_IMAGE, StudioCardInfo } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  studioCard: StudioCardInfo;
  onExploreServices: () => void;
  onBookVisit: () => void;
}

export function Hero({ studioCard, onExploreServices, onBookVisit }: HeroProps) {
  const pillars = [
    {
      label: 'Moisture & Termite Immunity',
      value: '100% Virgin UPVC',
    },
    {
      label: 'Official Protection',
      value: 'Warranty Card Provided',
    },
    {
      label: 'Daily Upkeep',
      value: 'Maintenance Free',
    },
    {
      label: 'Service Coverage',
      value: 'Chennai to Pondicherry',
    },
  ];

  return (
    <section id="top" className="border-b border-[#E2E2DC] bg-[#F7F7F5]">
      <div className="max-w-[1280px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52555A] mb-5">
                <span>UPVC Interiors</span>
                <span aria-hidden="true">·</span>
                <span>Modular Kitchens</span>
                <span aria-hidden="true">·</span>
                <span>Home Interior Solutions</span>
              </div>

              <h1
                className="font-display font-semibold text-[#141517] tracking-tight leading-[1.08] text-balance mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4vw, 3.65rem)' }}
              >
                Waterproof UPVC interiors crafted for lasting homes.
              </h1>

              <p className="text-[15px] md:text-base text-[#52555A] leading-relaxed max-w-[52ch] mb-8">
                From customized modular kitchen cabinets and flush loft coverings to sliding wardrobes,
                fluted TV units, ventilated shoe racks, and serene pooja boxes—engineered in rigid
                high-density UPVC that is maintenance free and backed by an official warranty card.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1E3F35] hover:bg-[#163028] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E3F35]"
                >
                  <span>Explore All 10 Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onBookVisit}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#141517] bg-white border border-[#D8D8D0] hover:border-[#141517] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Free Quote</span>
                </button>
              </div>
            </div>

            {/* Quiet Direct Studio Contact Strip inside Hero */}
            <div className="mt-10 pt-6 border-t border-[#E2E2DC] flex flex-wrap items-center justify-between gap-4 text-xs text-[#52555A]">
              <div className="min-w-0">
                <span className="font-semibold text-[#141517] block">
                  {studioCard.businessName} · {studioCard.proprietor}
                </span>
                <span className="block truncate max-w-[36ch]">{studioCard.address}</span>
              </div>
              <div className="flex flex-col items-end shrink-0">
                <a
                  href={`tel:${studioCard.contactNumber.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#1E3F35] hover:underline whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{studioCard.contactNumber}</span>
                </a>
                {studioCard.secondaryPhone && (
                  <a
                    href={`tel:${studioCard.secondaryPhone.replace(/\s+/g, '')}`}
                    className="font-mono text-xs text-[#52555A] hover:text-[#141517] tabular-nums"
                  >
                    {studioCard.secondaryPhone}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Dominant 16:9 Focal Visual */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full overflow-hidden rounded-lg border border-[#E2E2DC] bg-[#EAEAE4] aspect-[16/10] lg:aspect-auto lg:min-h-[460px]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="UPVC Modular Kitchen & Cabinetry"
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-medium text-white/80 mb-1">
                      Featured System · Sage Matte &amp; Walnut Fluted UPVC
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-medium">
                      Turnkey Modular Kitchen &amp; Overhead Loft Suite
                    </p>
                  </div>
                  <span className="font-mono text-xs text-white/90 tabular-nums whitespace-nowrap">
                    24mm Virgin UPVC · Warranty Card Provided
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Pillars Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#E2E2DC] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.label} className="space-y-1">
              <p className="text-xs text-[#52555A]">{pillar.label}</p>
              <p className="text-base sm:text-lg font-semibold text-[#141517] tabular-nums">
                {pillar.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
