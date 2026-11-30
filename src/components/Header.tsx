import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  businessName: string;
  onBookVisit: () => void;
}

export function Header({ businessName, onBookVisit }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Kitchens', href: '#kitchen-layouts' },
    { label: 'Studio Card', href: '#studio-card' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#E2E2DC]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean Single-Line Brand Mark with Official Logo */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#141517] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3F35] rounded-sm"
        >
          <ResilientImage
            src={BRAND_ASSETS.logo}
            alt={BRAND_ASSETS.logoAlt}
            fallbackTitle="S"
            className="w-8 h-8 object-contain shrink-0"
          />
          <span>{businessName}</span>
        </a>

        {/* Zone 2: 4 Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52555A]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#141517] transition-colors duration-150 border-b border-transparent hover:border-[#1E3F35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3F35] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookVisit}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1E3F35] hover:bg-[#163028] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E3F35]"
          >
            Book Site Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#141517] hover:bg-[#EBEBE6] rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E2DC] bg-[#F7F7F5] px-6 py-4 space-y-3">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-2 text-sm font-medium text-[#141517] hover:text-[#1E3F35] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookVisit();
            }}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1E3F35] hover:bg-[#163028] rounded-md transition-colors cursor-pointer"
          >
            Book Site Visit
          </button>
        </div>
      )}
    </header>
  );
}
