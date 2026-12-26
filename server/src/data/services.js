const services = [
  {
    slug: 'drip-irrigation',
    title: 'Drip Irrigation',
    shortTitle: 'Drip Irrigation',
    category: 'Irrigation',
    image: '/images/garden-service-1.jpg',
    summary:
      'Precision micro-irrigation systems engineered to conserve water and nourish every root zone automatically.',
    description:
      'Our custom-designed drip and sprinkler irrigation networks deliver the exact moisture each plant needs while reducing water wastage by up to 70%. Ideal for residential lawns, terrace gardens, farms, and commercial landscapes.',
    highlights: [
      'Automated timer & smart moisture-sensor controllers',
      'Pressure-compensating drippers for uniform watering',
      'Concealed piping for clean landscape aesthetics',
      'Annual inspection and seasonal flush maintenance',
    ],
  },
  {
    slug: 'indoor-plants',
    title: 'Indoor Plants',
    shortTitle: 'Indoor Plants',
    category: 'Planting',
    image: '/images/product-glaze.jpg',
    summary:
      'Air-purifying, low-maintenance indoor foliage curated for homes, corporate offices, and hospitality lobbies.',
    description:
      'We source acclimated indoor plants paired with designer ceramic and FRP planters that thrive in air-conditioned and low-light interiors, improving air quality and workplace well-being.',
    highlights: [
      'Curated selection of air-purifying tropical foliage',
      'Custom designer planters matching your interior palette',
      'Scheduled weekly plant rotation and leaf-care visits',
      'Organic slow-release nutrition & pest-free substrates',
    ],
  },
  {
    slug: 'outdoor-plants',
    title: 'Outdoor Plants',
    shortTitle: 'Outdoor Plants',
    category: 'Planting',
    image: '/images/garden-service-2.jpg',
    summary:
      'Climate-adapted ornamental trees, flowering shrubs, palms, and groundcovers built for lush year-round color.',
    description:
      'From avenue palms and flowering bougainvillea to layered tropical borders, we supply and plant hardy outdoor species tailored to Chennai and South Indian coastal & urban microclimates.',
    highlights: [
      'Nursery-direct healthy specimen trees & shrubs',
      'Layered seasonal bloom & foliage texture planning',
      'Enriched organic soil preparation & mulching',
      'Post-plantation establishment care',
    ],
  },
  {
    slug: 'vertical-garden',
    title: 'Vertical Garden',
    shortTitle: 'Vertical Garden',
    category: 'Specialty Gardens',
    image: '/images/project-1.webp',
    summary:
      'Architectural living green walls that turn compound walls, facades, and balconies into vibrant vertical ecosystems.',
    description:
      'Our modular vertical gardens feature waterproof backing membranes, structural framing, automated drip-fertigation lines, and lush layered foliage that cools buildings and elevates curb appeal.',
    highlights: [
      'Waterproof membrane protection for building walls',
      'Integrated automated drip irrigation & drainage',
      'Custom geometric or organic foliage patterns',
      'Indoor & outdoor UV-resistant modular systems',
    ],
  },
  {
    slug: 'hydroponics',
    title: 'Hydroponics',
    shortTitle: 'Hydroponics',
    category: 'Modern Farming',
    image: '/images/project-2.webp',
    summary:
      'Soil-free urban farming setups for fresh, pesticide-free leafy greens, herbs, and vegetables at home or commercially.',
    description:
      'We design and install turnkey NFT, Dutch bucket, and vertical tower hydroponic farms for rooftops, villas, and commercial polyhouses — complete with nutrient dosing and grower training.',
    highlights: [
      'Uses up to 90% less water than traditional soil farming',
      'Food-grade UV-stabilized grow channels & reservoirs',
      'Automated pH/EC monitoring & nutrient schedules',
      'End-to-end training & ongoing crop support',
    ],
  },
  {
    slug: 'swimming-pool-works',
    title: 'Swimming Pool Works',
    shortTitle: 'Swimming Pool Works',
    category: 'Hardscape & Water',
    image: '/images/landscape-feature.jpg',
    summary:
      'Resort-style swimming pools, deck landscaping, water curtains, and filtration systems seamlessly integrated with your garden.',
    description:
      'Whether a serene plunge pool in a courtyard or a full-sized villa swimming pool, our civil and landscape teams craft waterproof, crystal-clear pools surrounded by anti-skid decking and tropical greenery.',
    highlights: [
      'Turnkey civil construction, tiling & waterproofing',
      'High-efficiency sand/cartridge filtration & LED lighting',
      'Poolside wooden/stone decking & privacy planting',
      'Waterfalls, bubblers, and natural koi pond features',
    ],
  },
  {
    slug: 'complete-garden-solution',
    title: 'Complete Garden Solution',
    shortTitle: 'Complete Garden Solution',
    category: 'Turnkey Landscaping',
    image: '/images/hero-banner.jpg',
    summary:
      'End-to-end landscape architecture, softscaping, hardscaping, lighting, irrigation, and year-round AMC maintenance.',
    description:
      'From initial 3D concept design to final handover and monthly garden maintenance, Green Global Landscape is your single-point partner for residential villas, gated communities, IT parks, and resorts.',
    highlights: [
      'Site survey, master layout & 3D landscape visualization',
      'Pathways, gazebos, pergolas & outdoor ambient lighting',
      'Complete softscape, turf, trees & automated irrigation',
      'Dedicated Annual Maintenance Contracts (AMC)',
    ],
  },
  {
    slug: 'lawn-work',
    title: 'Lawn Work',
    shortTitle: 'Lawn Work',
    category: 'Turf & Grounds',
    image: '/images/garden-service-1.jpg',
    summary:
      'Velvety natural grass carpets (Mexican, Korean, Bermuda) and premium artificial turf installation & rejuvenation.',
    description:
      'We prepare laser-leveled, well-draining root beds and lay fresh nursery-grown grass rolls for instant lush green lawns, backed by mowing, aeration, top-dressing, and organic fertilization.',
    highlights: [
      'Mexican, Korean, Pearl & Selection-1 natural grass turf',
      'Sub-base grading, sand-soil blending & drainage',
      'Weed, pest & fungal management programs',
      'Periodic mowing, edging & lawn rejuvenation',
    ],
  },
  {
    slug: 'terrace-garden',
    title: 'Terrace Garden',
    shortTitle: 'Terrace Garden',
    category: 'Specialty Gardens',
    image: '/images/landscape-feature.jpg',
    summary:
      'Bespoke rooftop gardens engineered with lightweight soil mixes, waterproofing, pergolas, and cozy outdoor seating.',
    description:
      'Established in 2021 with a passion for rooftop environments, we transform unused sun-baked terraces into cool, serene green retreats complete with raised planters, artificial or natural lawn, and shaded lounges.',
    highlights: [
      'Multi-layer waterproofing & root-barrier protection',
      'Ultra-lightweight cocopeat-perlite growing media',
      'Custom pergolas, deck flooring & mood lighting',
      'Edible kitchen garden + ornamental lounge zones',
    ],
  },
];

const managementPillars = [
  {
    id: 'residential',
    title: 'Residential Services',
    description:
      'Personalized home gardens, villa landscapes, balcony makeovers, and private terrace sanctuaries designed around your lifestyle.',
  },
  {
    id: 'commercial',
    title: 'Commercial Services',
    description:
      'High-impact green campuses for corporate offices, resorts, hospitals, apartments, and retail spaces with reliable AMC teams.',
  },
  {
    id: 'arbor',
    title: 'Arbor Management',
    description:
      'Professional tree care, scientific pruning, canopy shaping, root health treatments, and safe tree transplantation.',
  },
  {
    id: 'irrigation',
    title: 'Irrigation Management',
    description:
      'Smart drip, pop-up sprinkler, and rainwater-efficient irrigation design, retrofitting, and seasonal calibration.',
  },
  {
    id: 'landscape',
    title: 'Landscape Management',
    description:
      'Comprehensive year-round turf care, seasonal color rotation, organic fertilization, and eco-friendly pest management.',
  },
];

module.exports = { services, managementPillars };
