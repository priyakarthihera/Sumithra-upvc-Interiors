import { useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  Download,
  Edit3,
  Image as ImageIcon,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  DEFAULT_STUDIO_CARD,
  StudioCardInfo,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface StudioVisitingCardProps {
  studioCard: StudioCardInfo;
  onUpdateCard: (updated: StudioCardInfo) => void;
  onResetCard: () => void;
}

export function StudioVisitingCard({
  studioCard,
  onUpdateCard,
  onResetCard,
}: StudioVisitingCardProps) {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showOriginalCard, setShowOriginalCard] = useState(false);
  const [draft, setDraft] = useState<StudioCardInfo>(studioCard);

  const handleCopyDetails = async () => {
    const text = [
      studioCard.businessName,
      studioCard.proprietor,
      studioCard.tagline,
      `Mobile: ${studioCard.contactNumber}${studioCard.secondaryPhone ? `, ${studioCard.secondaryPhone}` : ''}`,
      `Address: ${studioCard.address}`,
      `Service Areas: ${studioCard.serviceAreas}`,
      studioCard.warrantyNote,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadVCard = () => {
    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${studioCard.businessName}`,
      `ORG:${studioCard.businessName}`,
      `NOTE:${studioCard.proprietor} | ${studioCard.warrantyNote} | Areas: ${studioCard.serviceAreas}`,
      `TEL;TYPE=WORK,CELL:${studioCard.contactNumber}`,
    ];

    if (studioCard.secondaryPhone) {
      vcardLines.push(`TEL;TYPE=WORK,VOICE:${studioCard.secondaryPhone}`);
    }

    vcardLines.push(`ADR;TYPE=WORK:;;${studioCard.address};;;;`);
    vcardLines.push('END:VCARD');

    const blob = new Blob([vcardLines.join('\n')], {
      type: 'text/vcard;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${studioCard.businessName.toLowerCase().replace(/\s+/g, '_')}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleOpenEdit = () => {
    setDraft(studioCard);
    setIsEditing((prev) => !prev);
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !draft.businessName.trim() ||
      !draft.address.trim() ||
      !draft.contactNumber.trim()
    ) {
      return;
    }
    onUpdateCard({
      ...draft,
      businessName: draft.businessName.trim(),
      proprietor: draft.proprietor.trim(),
      address: draft.address.trim(),
      contactNumber: draft.contactNumber.trim(),
      secondaryPhone: draft.secondaryPhone.trim(),
      serviceAreas: draft.serviceAreas.trim(),
    });
    setIsEditing(false);
  };

  const isDefault =
    studioCard.businessName === DEFAULT_STUDIO_CARD.businessName &&
    studioCard.address === DEFAULT_STUDIO_CARD.address &&
    studioCard.contactNumber === DEFAULT_STUDIO_CARD.contactNumber &&
    studioCard.secondaryPhone === DEFAULT_STUDIO_CARD.secondaryPhone;

  return (
    <section id="studio-card" className="py-16 lg:py-24 border-b border-[#E2E2DC] bg-[#F7F7F5]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Explanation & Actions */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-[#1E3F35]">
              Official Studio Contact &amp; Visiting Card
            </p>
            <h2
              className="font-display font-semibold text-[#141517] tracking-tight text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
            >
              Direct contact across Chengalpattu, Chennai &amp; Pondicherry.
            </h2>
            <p className="text-[15px] text-[#52555A] leading-relaxed">
              Every project begins with an on-site measurement visit and physical UPVC profile
              walkthrough—backed by an official warranty card and maintenance-free finish.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyDetails}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1E3F35] hover:bg-[#163028] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Card Details Copied' : 'Copy Card Details'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadVCard}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#141517] bg-white border border-[#D8D8D0] hover:border-[#141517] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Contact (.vcf)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowOriginalCard((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#52555A] hover:text-[#141517] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{showOriginalCard ? 'Hide Card Scan' : 'View Card Scan'}</span>
              </button>

              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#52555A] hover:text-[#141517] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditing ? 'Close Editor' : 'Customize Card Info'}</span>
              </button>
            </div>
          </div>

          {/* Right: Tactile Architectural Visiting Card with Official Logo & Card Info */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#141517] text-[#F7F7F5] rounded-xl border border-[#2C2E33] p-7 sm:p-10 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-7 border-b border-white/15">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
                    <ResilientImage
                      src={BRAND_ASSETS.logo}
                      alt={BRAND_ASSETS.logoAlt}
                      fallbackTitle="Sumithra UPVC Interiors"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#C9A472] mb-1">
                      UPVC Interiors · Modular Kitchens · Home Solutions
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {studioCard.businessName}
                    </h3>
                  </div>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <div className="inline-flex items-center gap-1.5 text-xs text-white/85">
                    <User className="w-3.5 h-3.5 text-[#C9A472]" />
                    <span>{studioCard.proprietor}</span>
                  </div>
                  <p className="font-mono text-xs text-white/60 mt-1">
                    {studioCard.hours}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-7">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#C9A472]">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-medium">Office &amp; Workshop Address</span>
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed">
                      {studioCard.address}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#C9A472]">
                      <Compass className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-medium">Service Locations</span>
                    </div>
                    <p className="text-xs text-white/80 leading-relaxed">
                      {studioCard.serviceAreas}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#C9A472]">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-medium">Mobile Contact Numbers</span>
                    </div>
                    <div className="space-y-1">
                      <a
                        href={`tel:${studioCard.contactNumber.replace(/\s+/g, '')}`}
                        className="block font-mono text-lg font-semibold text-white hover:text-[#C9A472] transition-colors tabular-nums"
                      >
                        {studioCard.contactNumber}
                      </a>
                      {studioCard.secondaryPhone && (
                        <a
                          href={`tel:${studioCard.secondaryPhone.replace(/\s+/g, '')}`}
                          className="block font-mono text-lg font-semibold text-white/90 hover:text-[#C9A472] transition-colors tabular-nums"
                        >
                          {studioCard.secondaryPhone}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#C9A472]">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-medium">Quality Assurance</span>
                    </div>
                    <p className="text-xs text-white/85">{studioCard.warrantyNote}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 text-xs text-white/65">
                UPVC Kitchen Cabinets · Modular Kitchens · Wardrobes · Loft Covering · TV Units ·
                Cupboards · Shoe Racks · Pooja Boxes
              </div>
            </div>

            {/* Optional Expandable Original Visiting Card Scan */}
            {showOriginalCard && (
              <div className="bg-white rounded-lg border border-[#E2E2DC] p-4 space-y-2">
                <p className="text-xs font-medium text-[#52555A]">
                  Official Visiting Card Reference · {studioCard.businessName}
                </p>
                <div className="overflow-hidden rounded-md border border-[#E2E2DC]">
                  <ResilientImage
                    src={BRAND_ASSETS.visitingCard}
                    alt={BRAND_ASSETS.visitingCardAlt}
                    fallbackTitle="Sumithra UPVC Interiors Visiting Card"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            )}

            {/* Inline Business Card Editor */}
            {isEditing && (
              <form
                onSubmit={handleSaveDraft}
                className="bg-white rounded-lg border border-[#D8D8D0] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-sm font-semibold text-[#141517]">
                    Update Business Card Information
                  </h4>
                  {!isDefault && (
                    <button
                      type="button"
                      onClick={() => {
                        onResetCard();
                        setDraft(DEFAULT_STUDIO_CARD);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-[#52555A] hover:text-[#141517] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset Default</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="card-name"
                      className="block text-xs font-medium text-[#52555A] mb-1"
                    >
                      Business Name
                    </label>
                    <input
                      id="card-name"
                      type="text"
                      required
                      value={draft.businessName}
                      onChange={(e) =>
                        setDraft({ ...draft, businessName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#D8D8D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E3F35]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-proprietor"
                      className="block text-xs font-medium text-[#52555A] mb-1"
                    >
                      Proprietor Name
                    </label>
                    <input
                      id="card-proprietor"
                      type="text"
                      required
                      value={draft.proprietor}
                      onChange={(e) =>
                        setDraft({ ...draft, proprietor: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#D8D8D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E3F35]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="card-phone"
                      className="block text-xs font-medium text-[#52555A] mb-1"
                    >
                      Primary Mobile Number
                    </label>
                    <input
                      id="card-phone"
                      type="tel"
                      required
                      value={draft.contactNumber}
                      onChange={(e) =>
                        setDraft({ ...draft, contactNumber: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#D8D8D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E3F35]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-phone-alt"
                      className="block text-xs font-medium text-[#52555A] mb-1"
                    >
                      Secondary Mobile Number
                    </label>
                    <input
                      id="card-phone-alt"
                      type="tel"
                      value={draft.secondaryPhone}
                      onChange={(e) =>
                        setDraft({ ...draft, secondaryPhone: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#D8D8D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E3F35]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="card-address"
                    className="block text-xs font-medium text-[#52555A] mb-1"
                  >
                    Full Address
                  </label>
                  <input
                    id="card-address"
                    type="text"
                    required
                    value={draft.address}
                    onChange={(e) =>
                      setDraft({ ...draft, address: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#D8D8D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E3F35]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="card-areas"
                    className="block text-xs font-medium text-[#52555A] mb-1"
                  >
                    Service Locations
                  </label>
                  <input
                    id="card-areas"
                    type="text"
                    value={draft.serviceAreas}
                    onChange={(e) =>
                      setDraft({ ...draft, serviceAreas: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#D8D8D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E3F35]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3.5 py-2 text-xs font-medium text-[#52555A] hover:text-[#141517] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3F35] hover:bg-[#163028] rounded-md cursor-pointer"
                  >
                    Apply to Website &amp; Card
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
