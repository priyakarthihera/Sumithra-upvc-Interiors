import { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { InteriorService, ServiceCategory, SERVICES } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ServicesShowcaseProps {
  selectedQuoteServiceIds: string[];
  onToggleQuoteService: (serviceId: string) => void;
  onProceedToEstimate: () => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All 10 Services' },
  { id: 'kitchens', label: 'Kitchens' },
  { id: 'storage', label: 'Wardrobes & Lofts' },
  { id: 'living', label: 'Living & Pooja' },
];

export function ServicesShowcase({
  selectedQuoteServiceIds,
  onToggleQuoteService,
  onProceedToEstimate,
}: ServicesShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return SERVICES;
    return SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  const activeService: InteriorService = useMemo(() => {
    const found = filteredServices.find((s) => s.id === activeServiceId);
    return found ?? filteredServices[0];
  }, [filteredServices, activeServiceId]);

  const handleCategoryChange = (category: ServiceCategory) => {
    setActiveCategory(category);
    const nextList =
      category === 'all'
        ? SERVICES
        : SERVICES.filter((service) => service.category === category);
    if (nextList.length > 0 && !nextList.some((s) => s.id === activeServiceId)) {
      setActiveServiceId(nextList[0].id);
    }
  };

  const isIncluded = selectedQuoteServiceIds.includes(activeService.id);

  return (
    <section id="services" className="py-16 lg:py-24 border-b border-[#E2E2DC] bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Heading & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E2DC]">
          <div>
            <p className="text-xs font-medium text-[#1E3F35] mb-2">
              Complete Interior Catalogue · 10 Core UPVC Solutions
            </p>
            <h2
              className="font-display font-semibold text-[#141517] tracking-tight text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              Every room, unified in waterproof UPVC.
            </h2>
          </div>

          {/* Interactive Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter interior services by room category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F3EE] rounded-lg border border-[#E2E2DC] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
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

        {/* Asymmetric 10-Service Index + Live Specification Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-start">
          {/* Left Column: Clean Editorial Numbered Service List (01–10) */}
          <div className="lg:col-span-5 divide-y divide-[#E2E2DC] border-t border-b border-[#E2E2DC]">
            {filteredServices.map((service) => {
              const selected = service.id === activeService.id;
              const added = selectedQuoteServiceIds.includes(service.id);

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left py-4 px-3 transition-colors duration-150 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E3F35] ${
                    selected ? 'bg-[#F7F7F5]' : 'hover:bg-[#FAFAF8]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#52555A] mb-1">
                      <span className="font-mono tabular-nums text-[#1E3F35] font-medium">
                        {service.number}.
                      </span>
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{service.turnaround}</span>
                    </div>
                    <h3
                      className={`text-base font-semibold leading-snug ${
                        selected ? 'text-[#141517]' : 'text-[#2B2D31]'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pt-1">
                    {added && (
                      <span className="text-xs font-medium text-[#1E3F35] whitespace-nowrap">
                        In Quote
                      </span>
                    )}
                    <span className="font-mono text-xs text-[#52555A] tabular-nums whitespace-nowrap">
                      ₹{service.startingRateSqFt}/sq.ft
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Service Specification & Material Inspector */}
          <div className="lg:col-span-7 bg-[#F7F7F5] rounded-lg border border-[#E2E2DC] overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEAE4] border-b border-[#E2E2DC]">
              <ResilientImage
                src={activeService.image}
                alt={activeService.imageAlt}
                fallbackTitle={activeService.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#52555A] mb-2">
                    <span className="font-mono font-medium text-[#1E3F35]">
                      Service {activeService.number} of 10
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeService.categoryLabel}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141517]">
                    {activeService.title}
                  </h3>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <p className="text-xs text-[#52555A]">Starting Rate</p>
                  <p className="font-mono text-lg font-semibold text-[#141517] tabular-nums">
                    ₹{activeService.startingRateSqFt}{' '}
                    <span className="text-xs font-normal text-[#52555A]">/ sq. ft.</span>
                  </p>
                </div>
              </div>

              <p className="text-[15px] text-[#52555A] leading-relaxed">
                {activeService.summary}
              </p>

              {/* Clean Technical Specifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#E2E2DC]">
                <div>
                  <p className="text-xs text-[#52555A] mb-1">UPVC Profile</p>
                  <p className="text-sm font-medium text-[#141517]">{activeService.profileSpec}</p>
                </div>
                <div>
                  <p className="text-xs text-[#52555A] mb-1">Hardware System</p>
                  <p className="text-sm font-medium text-[#141517]">{activeService.hardwareSpec}</p>
                </div>
                <div>
                  <p className="text-xs text-[#52555A] mb-1">Installation Window</p>
                  <p className="text-sm font-medium text-[#141517] tabular-nums">
                    {activeService.turnaround}
                  </p>
                </div>
              </div>

              {/* Key Functional Benefits */}
              <ul className="space-y-2">
                {activeService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2B2D31]">
                    <Check className="w-4 h-4 text-[#1E3F35] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Single-Line Actions */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onToggleQuoteService(activeService.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isIncluded
                      ? 'bg-[#141517] text-white hover:bg-[#2B2D31]'
                      : 'bg-[#1E3F35] text-white hover:bg-[#163028]'
                  }`}
                >
                  {isIncluded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Quote ({selectedQuoteServiceIds.length})</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Include in Quote Estimate</span>
                    </>
                  )}
                </button>

                {selectedQuoteServiceIds.length > 0 && (
                  <button
                    type="button"
                    onClick={onProceedToEstimate}
                    className="text-sm font-semibold text-[#1E3F35] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Configure Estimate ({selectedQuoteServiceIds.length} selected) →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
