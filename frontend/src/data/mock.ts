import { IMAGES } from "@/lib/constants";
import type {
  BlogPost,
  Plant,
  Product,
  Project,
  Service,
  Testimonial,
} from "@/types";

const serviceImages: Record<string, string> = {
  "landscape-design": IMAGES.landscape,
  "garden-maintenance": IMAGES.lawn,
  "plant-rental": IMAGES.plants,
  "indoor-plants": IMAGES.indoor,
  "outdoor-plants": IMAGES.heroAlt,
  "kitchen-garden":
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80",
  "vertical-garden": IMAGES.vertical,
  irrigation:
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80",
  "garden-lighting":
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80",
  "lawn-development": IMAGES.lawn,
  "terrace-garden": IMAGES.terrace,
  "corporate-plantation":
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
  "plant-doctor": IMAGES.plants,
  "garden-consultancy": IMAGES.about,
};

const serviceDefs = [
  ["Landscape Design", "Bespoke outdoor spaces designed for beauty and living.", 75000, true],
  ["Garden Maintenance", "Seasonal care plans that keep gardens thriving year-round.", 4999, true],
  ["Plant Rental", "Styled plant rentals for events, offices, and residences.", 2999, false],
  ["Indoor Plants", "Curated indoor plant styling for healthier interiors.", 1999, true],
  ["Outdoor Plants", "Hardy outdoor collections tailored to climate and soil.", 2499, false],
  ["Kitchen Garden", "Edible gardens designed for fresh herbs and vegetables.", 8999, true],
  ["Vertical Garden", "Living walls that transform compact spaces into green sanctuaries.", 24999, true],
  ["Irrigation", "Smart irrigation systems for efficient, consistent watering.", 14999, false],
  ["Garden Lighting", "Ambient lighting that elevates evening garden ambience.", 18999, false],
  ["Lawn Development", "Lush lawns built with premium turf and soil preparation.", 19999, false],
  ["Terrace Garden", "Rooftop gardens engineered for weight, drainage, and beauty.", 34999, true],
  ["Corporate Plantation", "Workplace greenery programs for offices and campuses.", 29999, false],
  ["Plant Doctor", "Expert diagnosis and recovery plans for struggling plants.", 1499, false],
  ["Garden Consultancy", "Professional guidance for design, care, and long-term planning.", 3999, true],
] as const;

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const services: Service[] = serviceDefs.map(([title, short, price, featured], index) => {
  const slug = slugify(title);
  return {
    id: index + 1,
    title,
    slug,
    short_description: short,
    description: `${short} At Bindaas Garden, every project is crafted with horticultural expertise, elegant design, and lasting craftsmanship. We blend native planting with refined materials to create spaces that feel timeless.`,
    icon: "leaf",
    image: serviceImages[slug] || IMAGES.landscape,
    features: ["Site assessment", "Custom design", "Premium materials", "Aftercare support"],
    price_from: price,
    is_featured: featured,
    sort_order: index + 1,
    seo: {
      meta_title: `${title} | Bindaas Garden`,
      meta_description: short,
    },
  };
});

export const projects: Project[] = [
  {
    id: 1,
    title: "Serene Courtyard Residence",
    slug: "serene-courtyard-residence",
    short_description: "A quiet courtyard garden layered with stone, water, and native planting.",
    description:
      "Bindaas Garden transformed this Koregaon Park residence into a contemplative courtyard. Soft pathways, filtered light, and evergreen structure create an outdoor room for everyday living.",
    location: "Koregaon Park, Pune",
    client_name: "Mehta Family",
    completed_at: "2025-06-12",
    cover_image: IMAGES.landscape,
    before_image: IMAGES.contact,
    after_image: IMAGES.landscape,
    is_featured: true,
    category: { id: 1, name: "Residential Gardens", slug: "residential-gardens" },
    images: [
      { id: 1, image: IMAGES.landscape, caption: "Courtyard overview", sort_order: 1 },
      { id: 2, image: IMAGES.plants, caption: "Planting detail", sort_order: 2 },
      { id: 3, image: IMAGES.lawn, caption: "Evening ambience", sort_order: 3 },
    ],
  },
  {
    id: 2,
    title: "Skyline Terrace Oasis",
    slug: "skyline-terrace-oasis",
    short_description: "A Mumbai terrace reimagined as a sky-high garden lounge.",
    description:
      "Lightweight planters, wind-tolerant species, and warm lighting turn this Bandra terrace into a private retreat above the city.",
    location: "Bandra West, Mumbai",
    client_name: "Kapoor Residence",
    completed_at: "2025-03-20",
    cover_image: IMAGES.terrace,
    is_featured: true,
    category: { id: 2, name: "Terrace Gardens", slug: "terrace-gardens" },
  },
  {
    id: 3,
    title: "Tech Park Green Campus",
    slug: "tech-park-green-campus",
    short_description: "Biophilic campus landscape for a growing tech headquarters.",
    description:
      "Shade trees, lawn corridors, and sensory planting improve wellbeing across outdoor breakout zones.",
    location: "Hinjewadi, Pune",
    client_name: "Nimbus Technologies",
    completed_at: "2024-11-08",
    cover_image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    is_featured: true,
    category: { id: 3, name: "Corporate Landscapes", slug: "corporate-landscapes" },
  },
  {
    id: 4,
    title: "Living Wall Atrium",
    slug: "living-wall-atrium",
    short_description: "A dramatic vertical garden for a boutique hotel atrium.",
    description:
      "A modular living wall softens acoustics and brings a lush focal point to the hotel lobby experience.",
    location: "Indiranagar, Bengaluru",
    client_name: "Orchid Boutique Hotel",
    completed_at: "2025-01-15",
    cover_image: IMAGES.vertical,
    is_featured: true,
    category: { id: 4, name: "Vertical Gardens", slug: "vertical-gardens" },
  },
  {
    id: 5,
    title: "Estate Lawn & Water Garden",
    slug: "estate-lawn-water-garden",
    short_description: "Expansive lawns and a reflective water garden for a Lonavala estate.",
    description:
      "Formal lawn geometry meets naturalistic planting around a quiet water feature.",
    location: "Lonavala",
    client_name: "Singh Estate",
    completed_at: "2024-08-30",
    cover_image: IMAGES.estate,
    is_featured: false,
    category: { id: 5, name: "Luxury Estates", slug: "luxury-estates" },
  },
  {
    id: 6,
    title: "Minimalist Indoor Jungle",
    slug: "minimalist-indoor-jungle",
    short_description: "Curated indoor planting for a refined Hyderabad apartment.",
    description:
      "Statement specimens and soft underplanting create calm green rooms throughout the home.",
    location: "Jubilee Hills, Hyderabad",
    client_name: "Reddy Apartment",
    completed_at: "2025-05-02",
    cover_image: IMAGES.indoor,
    is_featured: false,
    category: { id: 1, name: "Residential Gardens", slug: "residential-gardens" },
  },
];

export const products: Product[] = [
  {
    id: 1,
    title: "Handcrafted Ceramic Planter",
    slug: "handcrafted-ceramic-planter",
    short_description: "Matte glaze planter with drainage for statement indoor plants.",
    price: 3499,
    compare_at_price: 4299,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=1200&q=80",
    ],
    specifications: { Material: "Ceramic", Size: "30cm", Finish: "Matte ivory" },
    is_featured: true,
    category: { id: 1, name: "Planters & Pots", slug: "planters-pots" },
  },
  {
    id: 2,
    title: "Premium Potting Mix",
    slug: "premium-potting-mix",
    short_description: "Aerated soil blend enriched for tropical indoor plants.",
    price: 699,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
    is_featured: true,
    category: { id: 3, name: "Soil & Nutrients", slug: "soil-nutrients" },
  },
  {
    id: 3,
    title: "Forged Garden Pruner",
    slug: "forged-garden-pruner",
    short_description: "Precision steel pruner with walnut handle.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
    is_featured: false,
    category: { id: 2, name: "Garden Tools", slug: "garden-tools" },
  },
  {
    id: 4,
    title: "River Pebble Collection",
    slug: "river-pebble-collection",
    short_description: "Soft grey pebbles for pathways and planter accents.",
    price: 999,
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
    is_featured: true,
    category: { id: 4, name: "Outdoor Decor", slug: "outdoor-decor" },
  },
  {
    id: 5,
    title: "Drip Irrigation Starter Kit",
    slug: "drip-irrigation-starter-kit",
    short_description: "Compact drip system for terraces and kitchen gardens.",
    price: 4499,
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
    is_featured: false,
    category: { id: 5, name: "Irrigation Kits", slug: "irrigation-kits" },
  },
  {
    id: 6,
    title: "Olive Stone Planter",
    slug: "olive-stone-planter",
    short_description: "Tall tapered planter for statement outdoor specimens.",
    price: 5999,
    image: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=1200&q=80",
    is_featured: true,
    category: { id: 1, name: "Planters & Pots", slug: "planters-pots" },
  },
];

export const plants: Plant[] = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    slug: "monstera-deliciosa",
    scientific_name: "Monstera deliciosa",
    short_description: "Iconic split-leaf beauty for bright interiors.",
    care_level: "Easy",
    light: "Bright indirect",
    water: "Weekly",
    price: 2499,
    image: IMAGES.indoor,
    is_featured: true,
    is_rentable: true,
  },
  {
    id: 2,
    name: "Fiddle Leaf Fig",
    slug: "fiddle-leaf-fig",
    scientific_name: "Ficus lyrata",
    short_description: "Architectural foliage for living rooms and lobbies.",
    care_level: "Moderate",
    light: "Bright filtered",
    water: "Every 7–10 days",
    price: 3999,
    image: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=1200&q=80",
    is_featured: true,
    is_rentable: true,
  },
  {
    id: 3,
    name: "Bird of Paradise",
    slug: "bird-of-paradise",
    scientific_name: "Strelitzia reginae",
    short_description: "Tropical drama with sculptural leaves.",
    care_level: "Moderate",
    light: "Full to bright",
    water: "Weekly",
    price: 4599,
    image: IMAGES.plants,
    is_featured: true,
    is_rentable: true,
  },
  {
    id: 4,
    name: "Snake Plant",
    slug: "snake-plant",
    scientific_name: "Sansevieria trifasciata",
    short_description: "Low-maintenance vertical form for offices.",
    care_level: "Easy",
    light: "Low to bright",
    water: "Every 2 weeks",
    price: 1299,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80",
    is_featured: false,
    is_rentable: true,
  },
  {
    id: 5,
    name: "Olive Tree",
    slug: "olive-tree",
    scientific_name: "Olea europaea",
    short_description: "Mediterranean elegance for terraces and courtyards.",
    care_level: "Moderate",
    light: "Full sun",
    water: "Deep, infrequent",
    price: 8999,
    image: IMAGES.landscape,
    is_featured: true,
    is_rentable: false,
  },
  {
    id: 6,
    name: "Peace Lily",
    slug: "peace-lily",
    scientific_name: "Spathiphyllum",
    short_description: "Graceful blooms that purify indoor air.",
    care_level: "Easy",
    light: "Medium indirect",
    water: "Keep lightly moist",
    price: 1499,
    image: "https://images.unsplash.com/photo-1491147334573-44cbb4602074?auto=format&fit=crop&w=1200&q=80",
    is_featured: false,
    is_rentable: true,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Designing a Terrace Garden That Feels Like a Resort",
    slug: "designing-terrace-garden-resort",
    excerpt:
      "How to layer seating, planting, and lighting so your rooftop feels like a private retreat.",
    content:
      "A successful terrace garden begins with structure. Consider wind, weight, drainage, and the views you want to frame. At Bindaas Garden, we start with a quiet palette of evergreens, then introduce seasonal colour and soft lighting for evenings.\n\nChoose planters with intention. Larger vessels create calm; mixed sizes create energy. Keep walkways clear and leave room for conversation. Maintenance should feel effortless — drip irrigation and the right plant palette make all the difference.",
    cover_image: IMAGES.terrace,
    reading_time: 6,
    published_at: "2025-12-10",
    category: { id: 1, name: "Design Ideas", slug: "design-ideas" },
    author: { id: 1, name: "Neha Sharma" },
  },
  {
    id: 2,
    title: "The Quiet Luxury of Native Planting",
    slug: "quiet-luxury-native-planting",
    excerpt:
      "Why climate-wise planting creates gardens that age beautifully with less effort.",
    content:
      "Native and climate-adapted plants are the foundation of lasting luxury. They thrive with less water, attract beneficial wildlife, and feel rooted in place. Pair them with refined hardscape for a garden that is both elegant and resilient.",
    cover_image: IMAGES.landscape,
    reading_time: 5,
    published_at: "2025-11-22",
    category: { id: 2, name: "Sustainability", slug: "sustainability" },
    author: { id: 1, name: "Neha Sharma" },
  },
  {
    id: 3,
    title: "Indoor Plants for Modern Indian Homes",
    slug: "indoor-plants-modern-indian-homes",
    excerpt:
      "A curated shortlist of resilient indoor plants that elevate everyday interiors.",
    content:
      "From fiddle leaf figs to snake plants, the right indoor greenery softens architecture and improves air quality. Match light levels carefully and choose vessels that complement your interior materials.",
    cover_image: IMAGES.indoor,
    reading_time: 4,
    published_at: "2025-10-05",
    category: { id: 3, name: "Plant Care", slug: "plant-care" },
    author: { id: 2, name: "Arjun Mehta" },
  },
  {
    id: 4,
    title: "How Corporate Greenery Improves Workplace Energy",
    slug: "corporate-greenery-workplace-energy",
    excerpt:
      "Biophilic design is no longer optional — it is a quiet competitive advantage.",
    content:
      "Offices with living plants see stronger wellbeing signals and warmer first impressions. We design rental and permanent programs that stay camera-ready all year.",
    cover_image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    reading_time: 5,
    published_at: "2025-09-18",
    category: { id: 1, name: "Design Ideas", slug: "design-ideas" },
    author: { id: 2, name: "Arjun Mehta" },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ananya Mehta",
    role: "Homeowner",
    company: "Koregaon Park",
    content:
      "Bindaas Garden turned our courtyard into the calmest room in the house. Every detail feels considered — from the stone paths to the evening light.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    is_featured: true,
  },
  {
    id: 2,
    name: "Rohan Kapoor",
    role: "Director",
    company: "Kapoor Residences",
    content:
      "Our terrace now feels like a private resort. The team was precise, punctual, and deeply creative.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    is_featured: true,
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Facilities Head",
    company: "Nimbus Technologies",
    content:
      "They transformed our campus outdoors into spaces people actually use. Maintenance has been seamless.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    is_featured: true,
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Estate Owner",
    company: "Lonavala",
    content:
      "A rare mix of horticultural knowledge and luxury sensibility. Our estate has never looked better.",
    rating: 5,
    is_featured: true,
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getPlantBySlug(slug: string) {
  return plants.find((p) => p.slug === slug);
}

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
