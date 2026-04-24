// ============================================================
// SJ CONSTRUCTION — SITE CONFIG
// Edit this file to update content across the whole site.
// Everything the customer sees (business name, phone, email,
// projects, services, etc.) lives here.
// ============================================================

export const site = {
  name: "SJ Construction",
  tagline: "Built with care. Finished right.",
  description:
    "Residential and commercial construction serving West Michigan. Custom builds, remodels, and additions handled start to finish.",

  // CONTACT — update these with your real info
  phone: "(616) 555-0123",
  phoneHref: "tel:+16165550123",
  email: "hello@sjconstruction.com",
  emailHref: "mailto:hello@sjconstruction.com",
  address: "Grand Haven, Michigan",

  // SOCIAL (optional — leave blank to hide)
  social: {
    instagram: "",
    facebook: "",
  },
};

// ============================================================
// NAVIGATION
// ============================================================
export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Book a Call", href: "/book" },
];

// ============================================================
// SERVICES
// ============================================================
export const services = [
  {
    title: "Custom Homes",
    description:
      "Ground-up residential builds tailored to your lot, lifestyle, and long-term plans.",
  },
  {
    title: "Remodels & Additions",
    description:
      "Kitchens, bathrooms, whole-home renovations, and thoughtful additions that feel original to the house.",
  },
  {
    title: "Commercial Builds",
    description:
      "Retail, office, and light industrial build-outs delivered on schedule and on budget.",
  },
  {
    title: "Design-Build",
    description:
      "Work with our team from concept through keys — one point of contact, one accountable partner.",
  },
];

// ============================================================
// PORTFOLIO PROJECTS
// To add a project: copy a block, change the fields, drop an
// image into /public/images/ and reference it here.
// ============================================================
export const projects = [
  {
    slug: "lakeshore-residence",
    title: "Lakeshore Residence",
    category: "Custom Home",
    location: "Spring Lake, MI",
    year: "2024",
    description:
      "A 4,200 sq ft custom home with cedar siding, cathedral ceilings, and lake-facing glass.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
  },
  {
    slug: "downtown-loft",
    title: "Downtown Loft Renovation",
    category: "Remodel",
    location: "Grand Rapids, MI",
    year: "2024",
    description:
      "Full gut renovation of a historic brick loft — exposed beams, custom millwork, chef's kitchen.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80",
  },
  {
    slug: "coastal-cottage",
    title: "Coastal Cottage Addition",
    category: "Addition",
    location: "Grand Haven, MI",
    year: "2023",
    description:
      "Added a 900 sq ft primary suite and screened porch to a 1940s cottage.",
    image:
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1600&q=80",
  },
  {
    slug: "modern-farmhouse",
    title: "Modern Farmhouse",
    category: "Custom Home",
    location: "Holland, MI",
    year: "2023",
    description:
      "Board-and-batten exterior, open-plan interior, shop and barn outbuildings on 6 acres.",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80",
  },
  {
    slug: "retail-buildout",
    title: "Retail Build-Out",
    category: "Commercial",
    location: "Muskegon, MI",
    year: "2023",
    description:
      "3,500 sq ft ground-up retail shell with exposed steel and polished concrete floors.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80",
  },
  {
    slug: "kitchen-remodel",
    title: "Chef's Kitchen Remodel",
    category: "Remodel",
    location: "Grand Haven, MI",
    year: "2022",
    description:
      "Walls down, footprint reworked, white oak cabinets, honed marble counters, new windows throughout.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80",
  },
];

// ============================================================
// STATS (shown on homepage)
// ============================================================
export const stats = [
  { value: "25+", label: "Years in business" },
  { value: "180+", label: "Projects completed" },
  { value: "100%", label: "Licensed & insured" },
  { value: "A+", label: "BBB rating" },
];

// ============================================================
// TESTIMONIALS
// ============================================================
export const testimonials = [
  {
    quote:
      "SJ handled our whole-home remodel with zero drama. On time, on budget, and the finishes are immaculate.",
    name: "Rebecca M.",
    project: "Whole-home remodel, Spring Lake",
  },
  {
    quote:
      "They treated our project like it was their own house. Communication every step of the way.",
    name: "Daniel K.",
    project: "Custom home, Holland",
  },
  {
    quote:
      "The crew was respectful, clean, and did exactly what they said they'd do. We'd hire them again tomorrow.",
    name: "Angela R.",
    project: "Kitchen remodel, Grand Haven",
  },
];
