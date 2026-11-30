export type ServiceCategory = 'all' | 'kitchens' | 'storage' | 'living';

export interface InteriorService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  profileSpec: string;
  hardwareSpec: string;
  turnaround: string;
  startingRateSqFt: number;
  highlights: string[];
}

export interface StudioCardInfo {
  businessName: string;
  proprietor: string;
  tagline: string;
  address: string;
  contactNumber: string;
  secondaryPhone: string;
  serviceAreas: string;
  warrantyNote: string;
  hours: string;
}

export interface KitchenLayout {
  id: 'l-shape' | 'u-shape' | 'parallel' | 'island';
  name: string;
  subtitle: string;
  idealRoomSize: string;
  triangleFlow: string;
  description: string;
  cabinetDepth: string;
  loftHeight: string;
  recommendedFor: string;
}

export interface MaterialFinish {
  id: string;
  name: string;
  tone: string;
  swatchHex: string;
  textureLabel: string;
  bestFor: string;
}

export interface CompletedProject {
  id: string;
  title: string;
  location: string;
  scope: string;
  metricOneLabel: string;
  metricOneValue: string;
  metricTwoLabel: string;
  metricTwoValue: string;
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  location: string;
  dimensions: string;
  finish: string;
  description: string;
  src: string;
  alt: string;
  featured?: boolean;
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Glossy_Sumithra_UPVC_Interiors_Logo-removebg-preview_0682259b.png',
  logoAlt: 'Sumithra UPVC Interiors official logo',
  visitingCard: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_5.48.52_PM_c69eda96.jpeg',
  visitingCardAlt: 'Sumithra UPVC Interiors official business card with services and contact details',
};

export const DEFAULT_STUDIO_CARD: StudioCardInfo = {
  businessName: 'Sumithra UPVC Interiors',
  proprietor: 'D. Elumalai (Proprietor)',
  tagline: 'UPVC Interiors, Modular Kitchen Design & Home Interior Solutions',
  address: 'No. 382, 1st Pilliyar Kovil Street, Mambakkam, Chengalpattu – 600127',
  contactNumber: '8098410908',
  secondaryPhone: '7540022864',
  serviceAreas:
    'Tambaram · Medavakkam · Mambakkam · Kelambakkam · Chennai · Tindivanam · Pondicherry (+60 km radius)',
  warrantyNote: 'Warranty Card Provided · Maintenance Free',
  hours: 'Mon – Sun · 9:00 AM to 8:00 PM',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_upvc_modular_kitchen_1796042757217.jpg',
  alt: 'Bespoke UPVC modular kitchen in matte sage-taupe and walnut woodgrain with quartz countertops',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-modular-kitchen',
    title: 'Modular UPVC Kitchen & Overhead Loft Suite',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    location: 'Medavakkam, Chennai',
    dimensions: '11 ft × 10 ft · 165 sq. ft.',
    finish: 'Matte Sage & Walnut Woodgrain UPVC',
    description:
      'Complete moisture-proof UPVC base and wall cabinetry with flush ceiling loft covering, under-cabinet warm task lighting, and soft-close SS 304 hardware.',
    src: '/src/assets/images/hero_upvc_modular_kitchen_1796042757217.jpg',
    alt: 'Completed UPVC modular kitchen in Medavakkam with sage and walnut cabinets',
    featured: true,
  },
  {
    id: 'gal-wardrobe-loft',
    title: 'Floor-to-Ceiling Sliding Wardrobe & Loft Covering',
    category: 'storage',
    categoryLabel: 'Wardrobes & Lofts',
    location: 'Tambaram, Chennai',
    dimensions: '9.5 ft × 9 ft · 85 sq. ft.',
    finish: 'Champagne Matte & Fluted Ash UPVC',
    description:
      'Full-height sliding bedroom wardrobe paired with dust-sealed overhead UPVC loft shutters and recessed matte-black profile handles.',
    src: '/src/assets/images/service_upvc_wardrobe_1796042757470.jpg',
    alt: 'Completed UPVC sliding wardrobe and loft covering in Tambaram',
  },
  {
    id: 'gal-tv-unit',
    title: 'Floating UPVC TV Unit with Fluted Panelling',
    category: 'living',
    categoryLabel: 'Living & Pooja',
    location: 'Kelambakkam, OMR',
    dimensions: '10 ft × 8.5 ft · 72 sq. ft.',
    finish: 'Vertical Fluted Oak & Matte Sand UPVC',
    description:
      'Minimalist living room entertainment console with concealed cable conduits, ventilated media drawers, and warm perimeter cove illumination.',
    src: '/src/assets/images/service_tv_unit_living_1796042759156.jpg',
    alt: 'Completed floating UPVC TV unit with fluted panelling in Kelambakkam',
  },
  {
    id: 'gal-pooja-box',
    title: 'Jaali-Door UPVC Pooja Box & Mandap Cabinet',
    category: 'living',
    categoryLabel: 'Living & Pooja',
    location: 'Mambakkam, Chengalpattu',
    dimensions: '4.5 ft × 7 ft · 32 sq. ft.',
    finish: 'Flame-Retardant Ivory & Teak Woodgrain UPVC',
    description:
      'Custom CNC-cut geometric jaali doors over an oil-lamp-safe interior recess, lower storage drawers, and antique brass hardware accents.',
    src: '/src/assets/images/service_pooja_mandap_1796042759426.jpg',
    alt: 'Completed UPVC pooja box mandap with jaali doors in Mambakkam',
  },
  {
    id: 'gal-u-shape-kitchen',
    title: 'Customized U-Shape Kitchen & Tall Pantry Unit',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    location: 'Chengalpattu Residence',
    dimensions: '12 ft × 10 ft · 190 sq. ft.',
    finish: 'Glossy Slate & Alabaster Ivory UPVC',
    description:
      'Ergonomic three-wall UPVC kitchen featuring corner tandem drawers, integrated tall oven tower, and maintenance-free sink base cabinets.',
    src: '/src/assets/images/service_customized_kitchen_1796042759585.jpg',
    alt: 'Completed U-shape customized UPVC kitchen in Chengalpattu',
  },
  {
    id: 'gal-cupboard-shoerack',
    title: 'Ventilated Shoe Rack Bench & Utility Cupboards',
    category: 'storage',
    categoryLabel: 'Wardrobes & Lofts',
    location: 'Pondicherry Villa',
    dimensions: '11 ft corridor · 78 sq. ft.',
    finish: 'Matte Greige & Natural Oak UPVC',
    description:
      'Salt-air-proof foyer shoe rack seating unit paired with full-height utility storage cupboards engineered for zero swelling.',
    src: '/src/assets/images/service_cupboard_shoerack_1796042759657.jpg',
    alt: 'Completed UPVC shoe rack bench and full-height storage cupboards in Pondicherry',
  },
];

export const SERVICES: InteriorService[] = [
  {
    id: 'upvc-kitchen-cabinets',
    number: '01',
    title: 'UPVC Kitchen Cabinets',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    summary:
      'Moisture-proof rigid UPVC base and wall cabinetry built to resist steam, spice stains, and sink dampness without warping or swelling.',
    image: '/src/assets/images/hero_upvc_modular_kitchen_1796042757217.jpg',
    imageAlt: 'Waterproof UPVC kitchen cabinets with brushed brass pulls',
    profileSpec: '24mm Heavy-Duty Virgin UPVC',
    hardwareSpec: 'SS 304 Soft-Close Hinges',
    turnaround: '10–12 Days',
    startingRateSqFt: 480,
    highlights: [
      '100% waterproof around wet sink zones',
      'Zero termite, borer, or fungal decay',
      'Maintenance-free wipe-clean matte & woodgrain shutters',
    ],
  },
  {
    id: 'upvc-modular-kitchen-cabinets',
    number: '02',
    title: 'UPVC Modular Kitchen Cabinets',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    summary:
      'Precision factory-cut modular cabinet boxes fitted with cutlery organizers, tall bottle pull-outs, and tandem soft-close drawers.',
    image: '/src/assets/images/service_customized_kitchen_1796042759585.jpg',
    imageAlt: 'UPVC modular kitchen cabinets with deep tandem corner drawers',
    profileSpec: '24mm Multi-Chamber UPVC Box',
    hardwareSpec: 'Hettich / SS 304 Tandem Channels',
    turnaround: '14 Days',
    startingRateSqFt: 540,
    highlights: [
      'Precision CNC-cut modular carcass alignment',
      'Integrated grease-resistant chimney & hob bays',
      'Warranty card provided with effortless panel servicing',
    ],
  },
  {
    id: 'upvc-wardrobe-design',
    number: '03',
    title: 'UPVC Wardrobe Design',
    category: 'storage',
    categoryLabel: 'Wardrobes & Lofts',
    summary:
      'Floor-to-ceiling hinged and sliding UPVC wardrobes engineered with hanging rails, accessory drawers, and mirror shutters.',
    image: '/src/assets/images/service_upvc_wardrobe_1796042757470.jpg',
    imageAlt: 'Floor-to-ceiling UPVC sliding wardrobe in champagne and fluted wood finish',
    profileSpec: '20mm–24mm Reinforced UPVC',
    hardwareSpec: 'Anti-Jump Aluminum Sliding Track',
    turnaround: '12–15 Days',
    startingRateSqFt: 460,
    highlights: [
      'Odour-free and damp-resistant for coastal climates',
      'Fluted, frosted glass, and matte shutter combinations',
      'Internal locker safe and pull-out saree trays',
    ],
  },
  {
    id: 'upvc-loft-covering',
    number: '04',
    title: 'UPVC Loft Covering',
    category: 'storage',
    categoryLabel: 'Wardrobes & Lofts',
    summary:
      'Flush-fit overhead UPVC loft frames and shutters that conceal ceiling concrete storage bays cleanly in kitchens and bedrooms.',
    image: '/src/assets/images/service_upvc_wardrobe_1796042757470.jpg',
    imageAlt: 'Seamless UPVC loft covering aligned above bedroom wardrobe',
    profileSpec: '18mm Structural UPVC Frame',
    hardwareSpec: 'Hydraulic Soft-Open / Concealed Hinges',
    turnaround: '4–6 Days',
    startingRateSqFt: 340,
    highlights: [
      'Dust-sealed perimeter gasket alignment',
      'Color-matched seamlessly to wardrobe or kitchen below',
      'Lightweight rigid shutters safe for frequent overhead access',
    ],
  },
  {
    id: 'tv-unit-design',
    number: '05',
    title: 'TV Unit Design',
    category: 'living',
    categoryLabel: 'Living & Pooja',
    summary:
      'Architectural floating UPVC entertainment consoles with vertical fluted wall panels, concealed cable conduits, and ambient backlighting.',
    image: '/src/assets/images/service_tv_unit_living_1796042759156.jpg',
    imageAlt: 'Floating UPVC TV unit with vertical fluted wall paneling and ambient lighting',
    profileSpec: '20mm Rigid Acoustic-Backed UPVC',
    hardwareSpec: 'Push-to-Open Magnetic Latches',
    turnaround: '7–10 Days',
    startingRateSqFt: 450,
    highlights: [
      'Zero visible wiring with hidden router & set-top bays',
      'Fluted oak, teak, and charcoal stone surface textures',
      'Ventilated amplifier and media drawer compartments',
    ],
  },
  {
    id: 'upvc-cupboards',
    number: '06',
    title: 'UPVC Cupboards',
    category: 'storage',
    categoryLabel: 'Wardrobes & Lofts',
    summary:
      'Full-height multipurpose UPVC utility cupboards, linen cabinets, and balcony storage units impervious to coastal humidity.',
    image: '/src/assets/images/service_cupboard_shoerack_1796042759657.jpg',
    imageAlt: 'Full-height matte greige UPVC storage cupboards in hallway',
    profileSpec: '20mm Weather-Shield UPVC',
    hardwareSpec: 'SS 304 Rust-Proof Hinges & Locks',
    turnaround: '7–9 Days',
    startingRateSqFt: 420,
    highlights: [
      'Ideal for utility areas, bathrooms, and sunlit balconies',
      'Adjustable heavy-duty shelving for 35 kg load per tier',
      'Fire-retardant self-extinguishing UPVC core',
    ],
  },
  {
    id: 'shoe-racks',
    number: '07',
    title: 'Shoe Racks',
    category: 'living',
    categoryLabel: 'Living & Pooja',
    summary:
      'Ventilated foyer UPVC shoe cabinets with slatted airflow panels, cushioned seating tops, and umbrella or key drawers.',
    image: '/src/assets/images/service_cupboard_shoerack_1796042759657.jpg',
    imageAlt: 'Ventilated UPVC shoe rack bench with timber-tone seating top',
    profileSpec: '18mm Louvered UPVC Profile',
    hardwareSpec: 'Tilt-Out & Soft-Close Hinges',
    turnaround: '5–7 Days',
    startingRateSqFt: 410,
    highlights: [
      'Washable interior shelves for muddy or wet footwear',
      'Hidden louver vents prevent odour buildup',
      'Compact 13-inch slim footprint for narrow entryways',
    ],
  },
  {
    id: 'pooja-boxes',
    number: '08',
    title: 'Pooja Boxes',
    category: 'living',
    categoryLabel: 'Living & Pooja',
    summary:
      'Serene wall-mounted and floor-standing UPVC pooja mandaps featuring precision jaali doors, brass bells, and oil-lamp-safe shelving.',
    image: '/src/assets/images/service_pooja_mandap_1796042759426.jpg',
    imageAlt: 'Ivory and teak UPVC pooja box with delicate jaali doors and warm backlighting',
    profileSpec: '20mm Flame-Retardant UPVC',
    hardwareSpec: 'Antique Brass Knobs & Soft Hinges',
    turnaround: '6–8 Days',
    startingRateSqFt: 520,
    highlights: [
      'Flame-retardant surface resists camphor and oil lamp heat',
      'Custom CNC jaali latticework in ivory or teak finishes',
      'Pull-out diya tray and lower drawers for pooja essentials',
    ],
  },
  {
    id: 'customized-kitchen-interior-design',
    number: '09',
    title: 'Customized Kitchen Interior Design',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    summary:
      'Tailored kitchen spatial planning sculpted around Indian cooking workflows, heavy wet-grinder counters, and corner magic pull-outs.',
    image: '/src/assets/images/service_customized_kitchen_1796042759585.jpg',
    imageAlt: 'Customized U-shape UPVC kitchen interior with tall pantry and corner pull-outs',
    profileSpec: '24mm Dual-Reinforced UPVC',
    hardwareSpec: 'Corner Carousel & Heavy-Load Channels',
    turnaround: '15–18 Days',
    startingRateSqFt: 580,
    highlights: [
      'Ergonomic work-triangle tailored to right- or left-handed flow',
      'Dedicated appliance garage for mixer, OTG, and water purifier',
      'Full dimension blueprint prior to fabrication',
    ],
  },
  {
    id: 'modular-kitchen-interior-solutions',
    number: '10',
    title: 'Modular Kitchen Interior Solutions',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    summary:
      'Turnkey end-to-end kitchen execution covering UPVC cabinetry, overhead lofts, quartz/granite integration, under-cabinet LEDs, and plumbing cutouts.',
    image: '/src/assets/images/hero_upvc_modular_kitchen_1796042757217.jpg',
    imageAlt: 'Complete turnkey modular kitchen interior solution with island and lighting',
    profileSpec: '24mm Turnkey UPVC System',
    hardwareSpec: 'Soft-Close Hinges + Profile Gola Handles',
    turnaround: '16–20 Days',
    startingRateSqFt: 620,
    highlights: [
      'Single-point accountability from site laser scan to handover',
      'Integrated under-cabinet warm 3000K task lighting',
      'Official Warranty Card provided with zero maintenance',
    ],
  },
];

export const KITCHEN_LAYOUTS: KitchenLayout[] = [
  {
    id: 'l-shape',
    name: 'L-Shape Modular',
    subtitle: 'Open corner ergonomics for 2BHK & 3BHK apartments',
    idealRoomSize: '8 ft × 10 ft minimum',
    triangleFlow: '14–18 ft perimeter',
    description:
      'Anchors the sink and hob along two perpendicular walls, keeping central floor space unobstructed for dining or breakfast prep.',
    cabinetDepth: '24 in base / 13 in wall',
    loftHeight: '24–30 in overhead',
    recommendedFor: 'Compact urban apartments & open living-kitchens',
  },
  {
    id: 'u-shape',
    name: 'U-Shape Modular',
    subtitle: 'Maximum storage density across three continuous walls',
    idealRoomSize: '10 ft × 11 ft minimum',
    triangleFlow: '12–16 ft tight work zone',
    description:
      'Surrounds the cook with dedicated prep, cooking, and dishwashing zones, paired with blind-corner magic pull-outs and tall pantry units.',
    cabinetDepth: '24 in base / 24 in tall pantry',
    loftHeight: '24–32 in continuous loft',
    recommendedFor: 'Joint families & intensive daily cooking homes',
  },
  {
    id: 'parallel',
    name: 'Parallel Galley',
    subtitle: 'Dual-counter efficiency with zero wasted corner space',
    idealRoomSize: '7.5 ft × 11 ft minimum',
    triangleFlow: '4 ft central aisle',
    description:
      'Separates the wet sink zone from the dry stove & appliance counter, creating the fastest step-and-turn workflow for narrow kitchens.',
    cabinetDepth: '24 in wet / 22 in dry side',
    loftHeight: '24 in flush loft on both walls',
    recommendedFor: 'Narrow utility-connected city kitchens',
  },
  {
    id: 'island',
    name: 'Island Modular',
    subtitle: 'Social central counter for spacious villas & penthouses',
    idealRoomSize: '13 ft × 15 ft minimum',
    triangleFlow: '42 in clearance around island',
    description:
      'Combines a full-wall UPVC tall unit bank with a freestanding central island housing under-counter drawers and casual seating.',
    cabinetDepth: '36 in island / 24 in perimeter',
    loftHeight: 'Full-height ceiling flush units',
    recommendedFor: 'Independent villas & open-plan entertaining homes',
  },
];

export const MATERIAL_FINISHES: MaterialFinish[] = [
  {
    id: 'sage-taupe',
    name: 'Matte Sage Stone',
    tone: 'Soft Architectural Neutral',
    swatchHex: '#A7A89A',
    textureLabel: 'Anti-fingerprint silk matte UPVC',
    bestFor: 'Kitchens & Living Consoles',
  },
  {
    id: 'walnut-grain',
    name: 'Warm Walnut Fluted',
    tone: 'Natural Timber Grain',
    swatchHex: '#7A5438',
    textureLabel: 'Embossed timber-grain rigid UPVC',
    bestFor: 'TV Units, Wardrobes & Pooja Bases',
  },
  {
    id: 'champagne-ash',
    name: 'Champagne Ash',
    tone: 'Warm Sand Metallic',
    swatchHex: '#C9BFA9',
    textureLabel: 'Brushed satin laminated UPVC',
    bestFor: 'Bedrooms & Loft Coverings',
  },
  {
    id: 'alabaster-gloss',
    name: 'Alabaster Ivory',
    tone: 'Bright Daylight Reflector',
    swatchHex: '#ECEAE3',
    textureLabel: 'High-gloss wipe-clean UPVC',
    bestFor: 'Compact Kitchens & Pooja Mandaps',
  },
  {
    id: 'slate-graphite',
    name: 'Graphite Slate',
    tone: 'Deep Architectural Charcoal',
    swatchHex: '#4E5459',
    textureLabel: 'Satin metallic-sheen UPVC',
    bestFor: 'Lower Base Cabinets & Utility Cupboards',
  },
];

export const COMPLETED_PROJECTS: CompletedProject[] = [
  {
    id: 'mambakkam-villa',
    title: 'Mambakkam 3BHK Full UPVC Interior',
    location: 'Mambakkam, Chengalpattu',
    scope: 'Modular Kitchen · 3 Wardrobes · Loft Covering · Pooja Unit',
    metricOneLabel: 'Installation Time',
    metricOneValue: '16 Days',
    metricTwoLabel: 'Total Area Covered',
    metricTwoValue: '410 sq. ft.',
    outcome:
      'Replaced termite-damaged plywood cabinetry with 24mm waterproof UPVC modular units and flush overhead loft coverings.',
    image: '/src/assets/images/hero_upvc_modular_kitchen_1796042757217.jpg',
    imageAlt: 'Completed UPVC modular kitchen installation in Mambakkam residence',
  },
  {
    id: 'medavakkam-residence',
    title: 'Medavakkam Living & Wardrobe Suite',
    location: 'Medavakkam, Chennai',
    scope: 'Sliding Wardrobes · Fluted TV Unit · Ventilated Shoe Rack',
    metricOneLabel: 'Humidity Resistance',
    metricOneValue: '100% Zero-Swell',
    metricTwoLabel: 'Storage Gain',
    metricTwoValue: '+38% Capacity',
    outcome:
      'Engineered moisture-proof UPVC sliding wardrobes and a concealed-wire fluted living room TV console.',
    image: '/src/assets/images/service_tv_unit_living_1796042759156.jpg',
    imageAlt: 'Completed fluted UPVC TV unit in Medavakkam residence',
  },
  {
    id: 'tambaram-kitchen',
    title: 'Tambaram U-Shape Kitchen & Pooja Mandap',
    location: 'Tambaram, Chennai',
    scope: 'Customized U-Shape Kitchen · Jaali Pooja Box · Utility Cupboards',
    metricOneLabel: 'Handover Speed',
    metricOneValue: '14 Days',
    metricTwoLabel: 'Warranty Coverage',
    metricTwoValue: 'Warranty Card',
    outcome:
      'Designed an ergonomic U-shape cooking triangle with corner tandem pull-outs and a flame-retardant carved UPVC pooja mandap.',
    image: '/src/assets/images/service_pooja_mandap_1796042759426.jpg',
    imageAlt: 'Completed UPVC pooja mandap in Tambaram residence',
  },
];
