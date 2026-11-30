import { useState } from 'react';
import { Check, Copy, Download, Edit3, MapPin, Phone, RotateCcw } from 'lucide-react';
import { DEFAULT_STUDIO_CARD, StudioCardInfo } from '../data/studioData';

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
  const [draft, setDraft] = useState<StudioCardInfo>(studioCard);

  const handleCopyDetails = async () => {
    const text = `${studioCard.businessName}\n${studioCard.tagline}\nAddress: ${studioCard.address}\nContact: ${studioCard.contactNumber}\nEmail: ${studioCard.email}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${studioCard.businessName}`,
      `ORG:${studioCard.businessName}`,
      `TITLE:${studioCard.tagline}`,
      `TEL;TYPE=WORK,VOICE:${studioCard.contactNumber}`,
      `EMAIL:${studioCard.email}`,
      `ADR;TYPE=WORK:;;${studioCard.address};;;;`,
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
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
    if (!draft.businessName.trim() || !draft.address.trim() || !draft.contactNumber.trim()) {
      return;
    }
    onUpdateCard({
      ...draft,
      businessName: draft.businessName.trim(),
      address: draft.address.trim(),
      contactNumber: draft.contactNumber.trim(),
    });
    setIsEditing(false);
  };

  const isDefault =
    studioCard.businessName === DEFAULT_STUDIO_CARD.businessName &&
    studioCard.address === DEFAULT_STUDIO_CARD.address &&
    studioCard.contactNumber === DEFAULT_STUDIO_CARD.contactNumber;

  return (
    <section id="studio-card" className="py-16 lg:py-24 border-b border-[#E2E2DC] bg-[#F7F7F5]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Explanation & Actions */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-[#1E3F35]">
              Studio Contact &amp; Visiting Card
            </p>
            <h2
              className="font-display font-semibold text-[#141517] tracking-tight text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
            >
              Visit our showroom or call directly for site measurements.
            </h2>
            <p className="text-[15px] text-[#52555A] leading-relaxed">
              Every project begins with an on-site laser measurement and physical UPVC sample
              walkthrough—comparing 24mm profiles, soft-close hinges, and woodgrain finishes in
              your home’s natural light.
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
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#52555A] hover:text-[#141517] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditing ? 'Close Editor' : 'Customize Card Info'}</span>
              </button>
            </div>
          </div>

          {/* Right: Tactile Architectural Visiting Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#141517] text-[#F7F7F5] rounded-xl border border-[#2C2E33] p-7 sm:p-10 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-7 border-b border-white/15">
                <div>
                  <p className="text-xs font-medium text-[#C9A472] mb-2">
                    UPVC Interiors · Modular Kitchens · Home Solutions
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                    {studioCard.businessName}
                  </h3>
                </div>
                <span className="font-mono text-xs text-white/70 whitespace-nowrap pt-1">
                  {studioCard.hours}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-7">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#C9A472]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-medium">Showroom &amp; Studio Address</span>
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {studioCard.address}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#C9A472]">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-medium">Direct Contact Number</span>
                    </div>
                    <a
                      href={`tel:${studioCard.contactNumber.replace(/\s+/g, '')}`}
                      className="block font-mono text-lg font-semibold text-white hover:text-[#C9A472] transition-colors tabular-nums"
                    >
                      {studioCard.contactNumber}
                    </a>
                    {studioCard.secondaryPhone && (
                      <p className="font-mono text-xs text-white/70 tabular-nums">
                        Alt: {studioCard.secondaryPhone}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <p className="text-xs text-white/60">Email</p>
                    <p className="text-sm text-white/90">{studioCard.email}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
                <span>
                  Kitchens · Wardrobes · Lofts · TV Units · Cupboards · Shoe Racks · Pooja Boxes
                </span>
              </div>
            </div>

            {/* Inline Business Card Editor */}
            {isEditing && (
              <form
                onSubmit={handleSaveDraft}
                className="mt-4 bg-white rounded-lg border border-[#D8D8D0] p-6 space-y-4"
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
                      onChange={(e) => setDraft({ ...draft, businessName: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#D8D8D0] rounded-md text-[#141517] focus:outline-none focus:border-[#1E3F35]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-phone"
                      className="block text-xs font-medium text-[#52555A] mb-1"
                    >
                      Contact Number
                    </label>
                    <input
                      id="card-phone"
                      type="tel"
                      required
                      value={draft.contactNumber}
                      onChange={(e) => setDraft({ ...draft, contactNumber: e.target.value })}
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
                    onChange={(e) => setDraft({ ...draft, address: e.target.value })}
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
