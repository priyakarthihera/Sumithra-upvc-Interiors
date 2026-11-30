import { BRAND_ASSETS, SERVICES, StudioCardInfo } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  studioCard: StudioCardInfo;
}

export function Footer({ studioCard }: FooterProps) {
  return (
    <footer className="bg-[#141517] text-[#E4E4DF] border-t border-[#2C2E33]">
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Studio Identity & Visiting Card Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-md bg-white p-1 flex items-center justify-center shrink-0">
                <ResilientImage
                  src={BRAND_ASSETS.logo}
                  alt={BRAND_ASSETS.logoAlt}
                  fallbackTitle="Sumithra UPVC Interiors"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-white leading-tight">
                  {studioCard.businessName}
                </p>
                <p className="text-xs text-[#C9A472]">{studioCard.proprietor}</p>
              </div>
            </div>

            <p className="text-xs text-[#A3A6AB] max-w-sm leading-relaxed">
              {studioCard.tagline}
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-[#D1D3D6]">
              <p>{studioCard.address}</p>
              <p className="font-mono tabular-nums">
                Mobile:{' '}
                <a
                  href={`tel:${studioCard.contactNumber.replace(/\s+/g, '')}`}
                  className="text-white hover:underline"
                >
                  {studioCard.contactNumber}
                </a>
                {studioCard.secondaryPhone && (
                  <>
                    {' / '}
                    <a
                      href={`tel:${studioCard.secondaryPhone.replace(/\s+/g, '')}`}
                      className="text-white hover:underline"
                    >
                      {studioCard.secondaryPhone}
                    </a>
                  </>
                )}
              </p>
              <p className="text-[#A3A6AB]">{studioCard.serviceAreas}</p>
            </div>
          </div>

          {/* All 10 Core Services Index */}
          <div className="md:col-span-5">
            <p className="text-xs font-semibold text-white mb-4">
              UPVC &amp; Modular Interior Services
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#A3A6AB]">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href="#services"
                  className="hover:text-white transition-colors truncate"
                >
                  {service.number}. {service.title}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2 space-y-2.5 text-xs">
            <p className="font-semibold text-white mb-4">Explore</p>
            <a href="#services" className="block text-[#A3A6AB] hover:text-white">
              Services
            </a>
            <a href="#gallery" className="block text-[#A3A6AB] hover:text-white">
              Project Gallery
            </a>
            <a href="#kitchen-layouts" className="block text-[#A3A6AB] hover:text-white">
              Kitchen Layouts
            </a>
            <a href="#studio-card" className="block text-[#A3A6AB] hover:text-white">
              Studio Card
            </a>
            <a href="#quote-estimator" className="block text-[#A3A6AB] hover:text-white">
              Request Estimate
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E9196]">
          <p>
            © {new Date().getFullYear()} {studioCard.businessName}. {studioCard.warrantyNote}.
          </p>
          <p>{studioCard.hours}</p>
        </div>
      </div>
    </footer>
  );
}
