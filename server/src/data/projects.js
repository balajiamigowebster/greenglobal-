const projects = [
  {
    id: 201,
    title: 'Twilight Stone-Block Garden Promenade & Bollard Lights',
    category: 'Pathways & Lighting',
    location: 'Sarjapur Road, Bangalore',
    area: '5,200 sq.ft',
    year: '2026',
    image: '/images/gallery/11_twilight_promenade.jpg',
    summary:
      'Evening-lit slate-block walkway framed by variegated flowering hedges, spider plants, mature shade canopy, and architectural bollard lamps.',
  },
  {
    id: 202,
    title: 'Tropical Courtyard Lawn with Circular Pebble Mosaic',
    category: 'Lawn & Landscaping',
    location: 'Karmelaram, Bangalore',
    area: '2,800 sq.ft',
    year: '2026',
    image: '/images/gallery/08_pebble_courtyard.jpg',
    summary:
      'Resort-style manicured lawn featuring a central river-pebble medallion, circular pebble lounge, silver Aglaonema, pink Caladium, and colorful Crotons.',
  },
  {
    id: 203,
    title: 'Flagstone Winding Garden Trail with Bollard Lighting',
    category: 'Pathways & Lighting',
    location: 'Sarjapur Road, Bangalore',
    area: '4,600 sq.ft',
    year: '2026',
    image: '/images/gallery/13_flagstone_trail.jpg',
    summary:
      'Organic crazy-paving natural stone path meandering through purple Rhoeo, Mondo grass borders, flowering shrubs, and warm pathway bollards.',
  },
  {
    id: 204,
    title: 'Stepping-Stone Lawn & Marigold Border Lounge',
    category: 'Lawn & Landscaping',
    location: 'Karmelaram, Bangalore',
    area: '3,900 sq.ft',
    year: '2026',
    image: '/images/gallery/06_stepping_stone_lounge.jpg',
    summary:
      'Curved stepping-stone pathway across velvety turf flanked by modern stone benches, seasonal marigold blooms, red hibiscus, and snake plants.',
  },
  {
    id: 205,
    title: 'Natural Stone Slab Trail with Groundcover & Bromeliads',
    category: 'Pathways & Lighting',
    location: 'Kasavanahalli, Bangalore',
    area: '4,100 sq.ft',
    year: '2026',
    image: '/images/gallery/14_bromeliad_walkway.jpg',
    summary:
      'Wide natural stone stepping slabs nestled in lush trailing groundcover, tropical bromeliads, calatheas, and warm evening bollard lighting.',
  },
  {
    id: 206,
    title: 'White Pebble & Stepping-Stone Tropical Privacy Border',
    category: 'Outdoor Plants',
    location: 'Bellandur, Bangalore',
    area: '2,400 sq.ft',
    year: '2026',
    image: '/images/gallery/10_white_pebble_walk.jpg',
    summary:
      'Tall bamboo-palm privacy screen edged with bright white river pebbles, vibrant crotons, coleus, pink caladium, and stepping-stone lawn.',
  },
  {
    id: 207,
    title: 'Bougainvillea Canopy & Community Seating Lawn',
    category: 'Villa Community',
    location: 'Sarjapur Road, Bangalore',
    area: '4,000 sq.ft',
    year: '2026',
    image: '/images/gallery/04_bougainvillea_lounge.jpg',
    summary:
      'Vibrant magenta bougainvillea wall overlooking cushioned stone benches, lush green lawn, red hibiscus, and layered Sansevieria borders.',
  },
  {
    id: 208,
    title: 'Aglaonema & Bamboo Palm Privacy Hedge',
    category: 'Outdoor Plants',
    location: 'HSR Layout, Bangalore',
    area: '1,900 sq.ft',
    year: '2026',
    image: '/images/gallery/07_aglaonema_border.jpg',
    summary:
      'Clean linear border of silver-variegated Aglaonema backed by a dense green bamboo privacy screen alongside manicured lawn turf.',
  },
  {
    id: 209,
    title: 'Marigold & Tropical Flowering Courtyard Seating',
    category: 'Villa Community',
    location: 'Karmelaram, Bangalore',
    area: '3,600 sq.ft',
    year: '2026',
    image: '/images/gallery/05_marigold_seating.jpg',
    summary:
      'Festive community lounge framed with bright orange & yellow marigolds, flowering white & pink shrubs, stone benches, and lush lawn.',
  },
  {
    id: 210,
    title: 'Shaded Courtyard Patio with Aloe & Sansevieria Beds',
    category: 'Complete Garden Solution',
    location: 'Doddakannelli, Bangalore',
    area: '2,200 sq.ft',
    year: '2026',
    image: '/images/gallery/02_shaded_courtyard.jpg',
    summary:
      'Intimate tiled patio opening onto a shaded lawn with medicinal aloe vera, tall snake-plant clusters, crotons, hibiscus, and garden benches.',
  },
  {
    id: 101,
    title: 'Illuminated Winding Garden Pathway & Bollard Lighting',
    category: 'Pathways & Lighting',
    location: 'Sarjapur Road, Bangalore',
    area: '4,500 sq.ft',
    year: '2026',
    image: '/images/gallery/pathway-lights.jpg',
    summary:
      'Curved natural stone promenade lined with spider plant borders, fresh green turf, warm architectural bollard lights, and mature shade canopy trees.',
  },
  {
    id: 102,
    title: 'Community Lawn Lounge with Tropical Flowering Borders',
    category: 'Lawn & Landscaping',
    location: 'Karmelaram, Bangalore',
    area: '3,800 sq.ft',
    year: '2026',
    image: '/images/gallery/01_lounge_clean.jpg',
    summary:
      'Manicured community lawn featuring modern stone benches, vibrant hibiscus, variegated crotons, sansevieria accents, and ornamental palms.',
  },
  {
    id: 103,
    title: 'Ashoka Tree Avenue Walkway & Tropical Foliage Bed',
    category: 'Complete Garden Solution',
    location: 'Sarjapur Road, Bangalore',
    area: '6,200 sq.ft',
    year: '2026',
    image: '/images/gallery/avenue-walkway.jpg',
    summary:
      'Symmetrical shaded walking avenue bordered by tall Ashoka trees on velvety turf and brick-edged croton, areca palm, and tropical foliage beds.',
  },
  {
    id: 104,
    title: 'Gated Villa Community Park & Play Lawn',
    category: 'Villa Community',
    location: 'Karmelaram, Bangalore',
    area: '5,000 sq.ft',
    year: '2026',
    image: '/images/gallery/villa-park.jpg',
    summary:
      'Lush villa community green park beneath pink flowering canopy trees with central walkway, seating benches, children’s play zone, and palm planters.',
  },
  {
    id: 1,
    title: 'Contemporary Villa Terrace Sanctuary',
    category: 'Terrace Garden',
    location: 'Sarjapur Road, Bangalore',
    area: '1,800 sq.ft',
    year: '2025',
    image: '/images/hero-terrace.jpg',
    summary:
      'Full rooftop transformation featuring waterproofed raised planters, timber pergola seating, mood lighting, and automated micro-drip irrigation.',
  },
  {
    id: 3,
    title: 'Architectural Living Vertical Wall',
    category: 'Vertical Garden',
    location: 'Bellandur, Bangalore',
    area: '420 sq.ft',
    year: '2025',
    image: '/images/project-1.webp',
    summary:
      'Multi-species living facade installed along a double-height residential courtyard wall with automated drip fertigation.',
  },
  {
    id: 5,
    title: 'Urban Rooftop Hydroponic & Herb Lounge',
    category: 'Hydroponics',
    location: 'Karmelaram, Bangalore',
    area: '950 sq.ft',
    year: '2025',
    image: '/images/project-2.webp',
    summary:
      'Combined edible hydroponic vertical towers and relaxation deck delivering daily fresh greens for a family residence.',
  },
];

module.exports = projects;
