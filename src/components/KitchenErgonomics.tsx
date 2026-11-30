import { useState } from 'react';
import {
  KITCHEN_LAYOUTS,
  KitchenLayout,
  MATERIAL_FINISHES,
  MaterialFinish,
} from '../data/studioData';

function KitchenBlueprintSvg({
  layoutId,
  accentHex,
}: {
  layoutId: KitchenLayout['id'];
  accentHex: string;
}) {
  return (
    <svg
      viewBox="0 0 420 280"
      className="w-full h-auto rounded-md bg-[#F7F7F5] border border-[#E2E2DC]"
      role="img"
      aria-label={`Architectural floor plan blueprint for ${layoutId} modular kitchen`}
    >
      {/* Subtle architectural grid */}
      <defs>
        <pattern
          id="kitchenGrid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="#E5E5DF"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="420" height="280" fill="url(#kitchenGrid)" />

      {/* Outer Room Walls */}
      <rect
        x="36"
        y="30"
        width="348"
        height="220"
        fill="none"
        stroke="#141517"
        strokeWidth="2.5"
      />

      {layoutId === 'l-shape' && (
        <g>
          {/* Countertops */}
          <path
            d="M 40 34 H 310 V 88 H 96 V 210 H 40 Z"
            fill={accentHex}
            fillOpacity="0.28"
            stroke="#141517"
            strokeWidth="1.5"
          />
          {/* Hob Zone */}
          <rect x="175" y="44" width="64" height="34" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="192" cy="54" r="5" fill="none" stroke="#141517" strokeWidth="1.2" />
          <circle cx="222" cy="54" r="5" fill="none" stroke="#141517" strokeWidth="1.2" />
          <circle cx="192" cy="68" r="5" fill="none" stroke="#141517" strokeWidth="1.2" />
          <circle cx="222" cy="68" r="5" fill="none" stroke="#141517" strokeWidth="1.2" />
          {/* Sink Zone */}
          <rect x="48" y="122" width="38" height="52" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="67" cy="148" r="4" fill="#1E3F35" />
          {/* Tall Fridge / Pantry */}
          <rect x="316" y="34" width="60" height="54" fill="#FFFFFF" stroke="#141517" strokeWidth="1.5" />
          <text x="346" y="65" textAnchor="middle" fontSize="10" fill="#141517" fontFamily="monospace">
            PANTRY
          </text>
          {/* Work Triangle */}
          <path
            d="M 207 78 L 86 148 L 316 61 Z"
            fill="none"
            stroke="#1E3F35"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        </g>
      )}

      {layoutId === 'u-shape' && (
        <g>
          {/* U-Shape Counter */}
          <path
            d="M 40 34 H 380 V 206 H 324 V 88 H 96 V 206 H 40 Z"
            fill={accentHex}
            fillOpacity="0.28"
            stroke="#141517"
            strokeWidth="1.5"
          />
          {/* Hob Center */}
          <rect x="178" y="44" width="64" height="34" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="196" cy="61" r="6" fill="none" stroke="#141517" strokeWidth="1.2" />
          <circle cx="224" cy="61" r="6" fill="none" stroke="#141517" strokeWidth="1.2" />
          {/* Sink Left Wing */}
          <rect x="48" y="124" width="38" height="54" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="67" cy="151" r="4" fill="#1E3F35" />
          {/* Tall Appliance Bank Right Wing */}
          <rect x="332" y="124" width="40" height="72" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <text x="352" y="164" textAnchor="middle" fontSize="9" fill="#141517" fontFamily="monospace">
            OVEN
          </text>
          {/* Work Triangle */}
          <path
            d="M 210 78 L 86 151 L 332 151 Z"
            fill="none"
            stroke="#1E3F35"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        </g>
      )}

      {layoutId === 'parallel' && (
        <g>
          {/* Top Dry Counter */}
          <rect
            x="40"
            y="34"
            width="340"
            height="56"
            fill={accentHex}
            fillOpacity="0.28"
            stroke="#141517"
            strokeWidth="1.5"
          />
          {/* Bottom Wet Counter */}
          <rect
            x="40"
            y="190"
            width="340"
            height="56"
            fill={accentHex}
            fillOpacity="0.28"
            stroke="#141517"
            strokeWidth="1.5"
          />
          {/* Hob */}
          <rect x="168" y="45" width="70" height="34" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="188" cy="62" r="6" fill="none" stroke="#141517" strokeWidth="1.2" />
          <circle cx="218" cy="62" r="6" fill="none" stroke="#141517" strokeWidth="1.2" />
          {/* Sink */}
          <rect x="174" y="200" width="60" height="36" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="204" cy="218" r="4" fill="#1E3F35" />
          {/* Pantry */}
          <rect x="314" y="34" width="66" height="56" fill="#FFFFFF" stroke="#141517" strokeWidth="1.5" />
          <text x="347" y="66" textAnchor="middle" fontSize="9" fill="#141517" fontFamily="monospace">
            FRIDGE
          </text>
          {/* Triangle */}
          <path
            d="M 203 90 L 204 190 L 347 90 Z"
            fill="none"
            stroke="#1E3F35"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        </g>
      )}

      {layoutId === 'island' && (
        <g>
          {/* Back Tall Bank */}
          <rect
            x="40"
            y="34"
            width="340"
            height="56"
            fill={accentHex}
            fillOpacity="0.28"
            stroke="#141517"
            strokeWidth="1.5"
          />
          {/* Central Island */}
          <rect
            x="102"
            y="144"
            width="216"
            height="66"
            fill={accentHex}
            fillOpacity="0.38"
            stroke="#141517"
            strokeWidth="1.5"
          />
          {/* Hob on Back Wall */}
          <rect x="175" y="45" width="70" height="34" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="195" cy="62" r="5" fill="none" stroke="#141517" strokeWidth="1.2" />
          <circle cx="225" cy="62" r="5" fill="none" stroke="#141517" strokeWidth="1.2" />
          {/* Prep Sink on Island */}
          <rect x="130" y="158" width="52" height="36" fill="#FFFFFF" stroke="#141517" strokeWidth="1.2" />
          <circle cx="156" cy="176" r="4" fill="#1E3F35" />
          {/* Fridge Bank */}
          <rect x="316" y="34" width="64" height="56" fill="#FFFFFF" stroke="#141517" strokeWidth="1.5" />
          <text x="348" y="66" textAnchor="middle" fontSize="9" fill="#141517" fontFamily="monospace">
            TALL UNIT
          </text>
          {/* Work Triangle */}
          <path
            d="M 210 79 L 156 158 L 348 90 Z"
            fill="none"
            stroke="#1E3F35"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        </g>
      )}

      {/* Legend */}
      <text x="40" y="268" fontSize="9.5" fill="#52555A" fontFamily="monospace">
        --- ERGONOMIC WORK TRIANGLE (HOB · SINK · COLD STORAGE)
      </text>
    </svg>
  );
}

export function KitchenErgonomics() {
  const [selectedLayout, setSelectedLayout] = useState<KitchenLayout>(KITCHEN_LAYOUTS[0]);
  const [selectedFinish, setSelectedFinish] = useState<MaterialFinish>(MATERIAL_FINISHES[0]);

  return (
    <section id="kitchen-layouts" className="py-16 lg:py-24 border-b border-[#E2E2DC] bg-[#F7F7F5]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#1E3F35] mb-2">
            Customized &amp; Modular Kitchen Interior Solutions
          </p>
          <h2
            className="font-display font-semibold text-[#141517] tracking-tight text-balance mb-4"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
          >
            Planned around how Indian kitchens actually cook.
          </h2>
          <p className="text-[15px] text-[#52555A] leading-relaxed">
            Select a kitchen footprint and UPVC shutter finish below to inspect work-triangle
            clearances, base cabinet depths, and seamless overhead loft proportions.
          </p>
        </div>

        {/* Layout Selector Tabs */}
        <div
          role="tablist"
          aria-label="Modular kitchen layout options"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAEAE4] rounded-lg border border-[#DCDCD5] mb-8"
        >
          {KITCHEN_LAYOUTS.map((layout) => {
            const active = layout.id === selectedLayout.id;
            return (
              <button
                key={layout.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedLayout(layout)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#141517] shadow-xs'
                    : 'text-[#52555A] hover:text-[#141517]'
                }`}
              >
                {layout.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Blueprint Schematic */}
          <div className="lg:col-span-6 bg-white rounded-lg border border-[#E2E2DC] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-medium text-[#52555A]">
                  Plan Schematic · {selectedLayout.name}
                </span>
                <span className="font-mono text-xs text-[#1E3F35] tabular-nums">
                  {selectedFinish.name}
                </span>
              </div>
              <KitchenBlueprintSvg
                layoutId={selectedLayout.id}
                accentHex={selectedFinish.swatchHex}
              />
            </div>

            {/* Interactive UPVC Finish Swatches */}
            <div className="mt-6 pt-5 border-t border-[#E2E2DC]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#141517]">
                  Preview UPVC Shutter Finish
                </span>
                <span className="text-xs text-[#52555A]">
                  {selectedFinish.textureLabel} · {selectedFinish.bestFor}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {MATERIAL_FINISHES.map((finish) => {
                  const active = finish.id === selectedFinish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#141517] bg-[#F7F7F5] text-[#141517]'
                          : 'border-[#E2E2DC] bg-white text-[#52555A] hover:border-[#B6B6AE]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-sm border border-black/15 shrink-0"
                        style={{ backgroundColor: finish.swatchHex }}
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Layout Specifications & Dimensions */}
          <div className="lg:col-span-6 bg-white rounded-lg border border-[#E2E2DC] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#1E3F35] mb-2">
                {selectedLayout.subtitle}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141517] mb-4">
                {selectedLayout.name} Specifications
              </h3>
              <p className="text-[15px] text-[#52555A] leading-relaxed mb-8">
                {selectedLayout.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#E2E2DC]">
                <div>
                  <p className="text-xs text-[#52555A] mb-1">Recommended Room Footprint</p>
                  <p className="font-mono text-sm font-semibold text-[#141517] tabular-nums">
                    {selectedLayout.idealRoomSize}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#52555A] mb-1">Work-Triangle Clearance</p>
                  <p className="font-mono text-sm font-semibold text-[#141517] tabular-nums">
                    {selectedLayout.triangleFlow}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#52555A] mb-1">UPVC Cabinet Depth</p>
                  <p className="font-mono text-sm font-semibold text-[#141517] tabular-nums">
                    {selectedLayout.cabinetDepth}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#52555A] mb-1">Overhead Loft Covering</p>
                  <p className="font-mono text-sm font-semibold text-[#141517] tabular-nums">
                    {selectedLayout.loftHeight}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-2 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#52555A]">Best Suited For</p>
                <p className="text-sm font-medium text-[#141517]">
                  {selectedLayout.recommendedFor}
                </p>
              </div>
              <a
                href="#quote-estimator"
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-[#1E3F35] hover:bg-[#163028] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Estimate This Layout
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
