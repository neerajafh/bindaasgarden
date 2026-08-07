import type {
  NavItem,
  ProcessStep,
  SiteSettings,
  StatItem,
  WhyChooseItem,
} from "@/types";

export const SITE: SiteSettings = {
  site_name: "Bindaas Garden",
  tagline: "Bring Nature Into Your Life",
  contact_email: "hello@bindaasgarden.com",
  contact_phone: "+91 98765 43210",
  contact_address: "Green Valley Road, Pune, Maharashtra, India",
  whatsapp_number: "+919876543210",
  seo_default_title: "Bindaas Garden | Luxury Landscaping & Plant Care",
  seo_default_description:
    "Bindaas Garden designs and maintains luxury landscapes, terrace gardens, indoor plants, and corporate green spaces across India.",
  homepage_hero_title: "Bring Nature Into Your Life",
  homepage_hero_subtitle:
    "Luxury landscaping, living gardens, and curated plant experiences crafted for villas, estates, and inspired spaces.",
  homepage_cta_label: "Book Site Visit",
  social_instagram: "https://instagram.com/bindaasgarden",
  social_facebook: "https://facebook.com/bindaasgarden",
  social_youtube: "https://youtube.com/@bindaasgarden",
};

export const NAV_LINKS: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Landscape Design",
        href: "/services/landscape-design",
        description: "Bespoke outdoor living spaces",
      },
      {
        label: "Garden Maintenance",
        href: "/services/garden-maintenance",
        description: "Year-round premium care",
      },
      {
        label: "Terrace Garden",
        href: "/services/terrace-garden",
        description: "Rooftop sanctuaries",
      },
      {
        label: "Vertical Garden",
        href: "/services/vertical-garden",
        description: "Living walls of green",
      },
      {
        label: "Kitchen Garden",
        href: "/kitchen-garden",
        description: "Fresh herbs & vegetables",
      },
      {
        label: "Plant Rental",
        href: "/plant-rental",
        description: "Corporate & event greenery",
      },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "All Projects", href: "/projects", description: "Full portfolio" },
      {
        label: "Residential",
        href: "/projects?category=residential-gardens",
        description: "Villas & homes",
      },
      {
        label: "Corporate",
        href: "/projects?category=corporate-landscapes",
        description: "Offices & campuses",
      },
      {
        label: "Luxury Estates",
        href: "/projects?category=luxury-estates",
        description: "Farmhouses & estates",
      },
    ],
  },
  {
    label: "Shop",
    href: "/products",
    children: [
      { label: "Plants", href: "/products?category=plants", description: "Indoor & outdoor" },
      { label: "Planters & Pots", href: "/products?category=planters-pots", description: "Premium vessels" },
      { label: "Garden Tools", href: "/products?category=garden-tools", description: "Pro-grade tools" },
      { label: "Decor", href: "/products?category=outdoor-decor", description: "Finishing touches" },
    ],
  },
  { label: "Plant Rental", href: "/plant-rental" },
  { label: "Kitchen Garden", href: "/kitchen-garden" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const STATS: StatItem[] = [
  { label: "Projects Completed", value: 480, suffix: "+" },
  { label: "Plants Installed", value: 85000, suffix: "+" },
  { label: "Happy Clients", value: 320, suffix: "+" },
  { label: "Years Experience", value: 7, suffix: "+" },
  { label: "Garden Area", value: 2.4, suffix: "M sqft" },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We listen to your vision, lifestyle, and the unique character of your space.",
  },
  {
    number: "02",
    title: "Site Visit",
    description:
      "Our specialists assess sunlight, soil, drainage, and architecture on-site.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "You receive a refined concept with planting plans, materials, and mood.",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "Crafted installation by our expert team with premium plants and finishes.",
  },
  {
    number: "05",
    title: "Maintenance",
    description:
      "Ongoing care plans keep every leaf thriving long after handover.",
  },
];

export const WHY_CHOOSE: WhyChooseItem[] = [
  {
    title: "7+ Years Experience",
    description:
      "Hundreds of luxury gardens designed and nurtured across India.",
    icon: "award",
  },
  {
    title: "Expert Team",
    description:
      "Horticulturists, designers, and craftsmen working as one studio.",
    icon: "users",
  },
  {
    title: "Premium Quality",
    description:
      "Only the finest plants, soils, and materials make the cut.",
    icon: "gem",
  },
  {
    title: "On-Time Delivery",
    description:
      "Clear timelines, transparent updates, and polished handovers.",
    icon: "clock",
  },
  {
    title: "Maintenance Support",
    description:
      "Dedicated aftercare so your garden stays as beautiful as day one.",
    icon: "heart",
  },
];

export const IMAGES = {
  hero:
    "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=2400&q=80",
  heroAlt:
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2400&q=80",
  landscape:
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=80",
  terrace:
    "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1600&q=80",
  indoor:
    "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=1600&q=80",
  vertical:
    "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=1600&q=80",
  kitchen:
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80",
  plants:
    "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1600&q=80",
  lawn:
    "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1600&q=80",
  estate:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  about:
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80",
  contact:
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80",
} as const;
