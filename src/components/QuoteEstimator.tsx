import { useMemo, useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { SERVICES, StudioCardInfo } from '../data/studioData';

interface QuoteEstimatorProps {
  studioCard: StudioCardInfo;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

type FinishTier = 'standard-matte' | 'woodgrain-fluted' | 'acrylic-premium';

const FINISH_TIERS: {
  id: FinishTier;
  label: string;
  multiplier: number;
  note: string;
}[] = [
  {
    id: 'standard-matte',
    label: 'Silk Matte UPVC',
    multiplier: 1,
    note: '20–24mm rigid waterproof core',
  },
  {
    id: 'woodgrain-fluted',
    label: 'Fluted Woodgrain',
    multiplier: 1.18,
    note: 'Textured timber-grain UPVC finish',
  },
  {
    id: 'acrylic-premium',
    label: 'High-Gloss Acrylic',
    multiplier: 1.32,
    note: 'Mirror-sheen UV-resistant shutters',
  },
];

export function QuoteEstimator({
  studioCard,
  selectedServiceIds,
  onToggleService,
}: QuoteEstimatorProps) {
  const [areaSqFt, setAreaSqFt] = useState<number>(120);
  const [finishTier, setFinishTier] = useState<FinishTier>('woodgrain-fluted');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeTier =
    FINISH_TIERS.find((t) => t.id === finishTier) ?? FINISH_TIERS[0];

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const estimateRange = useMemo(() => {
    const activeList =
      selectedServices.length > 0 ? selectedServices : [SERVICES[1]];
    const avgBaseRate =
      activeList.reduce((acc, s) => acc + s.startingRateSqFt, 0) /
      activeList.length;

    const minTotal = Math.round(
      areaSqFt * avgBaseRate * activeTier.multiplier
    );
    const maxTotal = Math.round(minTotal * 1.18);
    return { minTotal, maxTotal };
  }, [selectedServices, areaSqFt, activeTier]);

  const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = customerName.trim();
    const cleanedDigits = phone.replace(/\D/g, '');
    const trimmedLocality = locality.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedDigits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (trimmedLocality.length < 2) {
      setFormError('Please enter your area or city for the site visit.');
      return;
    }

    const refCode = `SUM-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refCode);
  };

  return (
    <section id="quote-estimator" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#1E3F35] mb-2">
            Transparent Scope Planner &amp; Site Consultation
          </p>
          <h2
            className="font-display font-semibold text-[#141517] tracking-tight text-balance mb-3"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
          >
            Calculate your UPVC estimate and book a free site visit.
          </h2>
          <p className="text-[15px] text-[#52555A] leading-relaxed">
            Select the services you need, adjust approximate cabinet area, and schedule an on-site
            measurement with {studioCard.businessName} across Tambaram, Medavakkam, Mambakkam,
            Kelambakkam, Chennai, Tindivanam, and Pondicherry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Interactive 10-Service Scope Configurator */}
          <div className="lg:col-span-7 bg-[#F7F7F5] rounded-lg border border-[#E2E2DC] p-6 sm:p-8 space-y-7">
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs font-semibold text-[#141517]">
                  1. Select Required Interior Services
                </span>
                <span className="font-mono text-xs text-[#52555A] tabular-nums">
                  {selectedServiceIds.length} of 10 selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES.map((service) => {
                  const checked = selectedServiceIds.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-md border text-left text-xs font-medium transition-colors cursor-pointer ${
                        checked
                          ? 'bg-white border-[#1E3F35] text-[#141517]'
                          : 'bg-white/60 border-[#E2E2DC] text-[#52555A] hover:border-[#B6B6AE]'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-mono text-[#1E3F35] mr-1.5">
                          {service.number}.
                        </span>
                        {service.title}
                      </span>
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center shrink-0 border ${
                          checked
                            ? 'bg-[#1E3F35] border-[#1E3F35] text-white'
                            : 'border-[#C8C8C0] bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Finish Tier Selector */}
            <div>
              <span className="block text-xs font-semibold text-[#141517] mb-3">
                2. Choose UPVC Shutter Finish
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {FINISH_TIERS.map((tier) => {
                  const active = tier.id === finishTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setFinishTier(tier.id)}
                      className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-white border-[#141517] text-[#141517]'
                          : 'bg-white/60 border-[#E2E2DC] text-[#52555A] hover:border-[#B6B6AE]'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#141517]">
                        {tier.label}
                      </span>
                      <span className="block text-xs text-[#52555A] mt-1">
                        {tier.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area Slider */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-2">
                <label
                  htmlFor="area-range"
                  className="text-xs font-semibold text-[#141517]"
                >
                  3. Approximate Cabinetry Area
                </label>
                <span className="font-mono text-sm font-semibold text-[#1E3F35] tabular-nums">
                  {areaSqFt} sq. ft.
                </span>
              </div>
              <input
                id="area-range"
                type="range"
                min={30}
                max={450}
                step={10}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="w-full accent-[#1E3F35] cursor-pointer"
              />
              <div className="flex justify-between text-xs font-mono text-[#52555A] mt-1 tabular-nums">
                <span>30 sq. ft. (Single Unit)</span>
                <span>240 sq. ft. (2BHK)</span>
                <span>450 sq. ft. (Full Villa)</span>
              </div>
            </div>

            {/* Live Estimate Readout */}
            <div className="pt-5 border-t border-[#E2E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#52555A]">
                  Indicative UPVC Fabrication &amp; Fitment Range
                </p>
                <p className="font-mono text-2xl font-semibold text-[#141517] tabular-nums mt-1">
                  {formatINR(estimateRange.minTotal)} – {formatINR(estimateRange.maxTotal)}
                </p>
              </div>
              <p className="text-xs text-[#52555A] max-w-[26ch]">
                Includes rigid UPVC frames, SS 304 hardware, installation, and warranty card.
              </p>
            </div>
          </div>

          {/* Right: Validated Lead Capture / Site Visit Form */}
          <div className="lg:col-span-5 bg-[#F7F7F5] rounded-lg border border-[#E2E2DC] p-6 sm:p-8">
            {submittedRef ? (
              <div className="space-y-5 py-4">
                <div className="flex items-center gap-3 text-[#1E3F35]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-display text-2xl font-semibold text-[#141517]">
                    Site Visit Scheduled
                  </h3>
                </div>
                <p className="text-sm text-[#52555A] leading-relaxed">
                  Thank you, <strong className="text-[#141517]">{customerName}</strong>. Our
                  team at <strong className="text-[#141517]">{studioCard.businessName}</strong>{' '}
                  ({studioCard.proprietor}) will call{' '}
                  <span className="font-mono tabular-nums">{phone}</span> to confirm your
                  measurement visit in {locality}.
                </p>

                <div className="bg-white rounded-md border border-[#E2E2DC] p-4 space-y-2 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#52555A]">Reference ID</span>
                    <span className="font-mono font-semibold text-[#141517] tabular-nums">
                      {submittedRef}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#52555A]">Estimated Scope</span>
                    <span className="font-mono font-semibold text-[#141517] tabular-nums">
                      {areaSqFt} sq. ft. · {activeTier.label}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#52555A]">Indicative Budget</span>
                    <span className="font-mono font-semibold text-[#1E3F35] tabular-nums">
                      {formatINR(estimateRange.minTotal)} – {formatINR(estimateRange.maxTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setCustomerName('');
                    setPhone('');
                    setLocality('');
                    setNotes('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#141517] bg-white border border-[#D8D8D0] hover:border-[#141517] rounded-md cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#141517]">
                    Request Free Measurement
                  </h3>
                  <p className="text-xs text-[#52555A] mt-1">
                    Call directly:{' '}
                    <a
                      href={`tel:${studioCard.contactNumber.replace(/\s+/g, '')}`}
                      className="font-mono font-medium text-[#1E3F35] hover:underline tabular-nums"
                    >
                      {studioCard.contactNumber}
                    </a>
                    {studioCard.secondaryPhone && (
                      <>
                        {' / '}
                        <a
                          href={`tel:${studioCard.secondaryPhone.replace(/\s+/g, '')}`}
                          className="font-mono font-medium text-[#1E3F35] hover:underline tabular-nums"
                        >
                          {studioCard.secondaryPhone}
                        </a>
                      </>
                    )}
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="px-3.5 py-2.5 text-xs font-medium text-[#8B2626] bg-[#FDF2F2] border border-[#EFCFCF] rounded-md"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="visit-name"
                    className="block text-xs font-medium text-[#141517] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    required
                    placeholder="e.g. Karthikeyan S."
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D8D0] rounded-md text-[#141517] placeholder:text-[#8E9196] focus:outline-none focus:border-[#1E3F35]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visit-phone"
                    className="block text-xs font-medium text-[#141517] mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    required
                    placeholder="e.g. 8098410908"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D8D0] rounded-md text-[#141517] placeholder:text-[#8E9196] focus:outline-none focus:border-[#1E3F35] font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visit-locality"
                    className="block text-xs font-medium text-[#141517] mb-1.5"
                  >
                    Property Area / City
                  </label>
                  <input
                    id="visit-locality"
                    type="text"
                    required
                    placeholder="e.g. Mambakkam / Tambaram / Medavakkam"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D8D0] rounded-md text-[#141517] placeholder:text-[#8E9196] focus:outline-none focus:border-[#1E3F35]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visit-notes"
                    className="block text-xs font-medium text-[#141517] mb-1.5"
                  >
                    Rooms or Requirements (Optional)
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={3}
                    placeholder="e.g. U-shape modular kitchen with loft covering, 2 bedroom wardrobes, and a pooja box."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D8D0] rounded-md text-[#141517] placeholder:text-[#8E9196] focus:outline-none focus:border-[#1E3F35]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#1E3F35] hover:bg-[#163028] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E3F35]"
                >
                  Confirm Free Site Visit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
