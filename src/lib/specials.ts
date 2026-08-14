export type Special = {
  slug: string;
  title: string;
  headline: string;
  price: string;
  regularPrice?: string;
  description: string;
  includes: string[];
  expires?: string;
  badge?: string;
  note?: string;
  ctaLabel: string;
};

export const specials: Special[] = [
  {
    slug: "skin-rejuvenation-package",
    title: "Exclusive Skin Rejuvenation Package",
    headline: "A complete transformation package",
    price: "$1,800",
    description:
      "Three sessions of PRP microneedling for face & neck — harness the power of your own plasma to stimulate collagen, improve texture, reduce fine lines, and achieve firmer, radiant skin.",
    includes: [
      "3 sessions of PRP microneedling (face & neck)",
      "2 free HydraFacial treatments",
      "20% off any ERA laser hair removal",
      "10% off Botox (up to 40 units)",
    ],
    badge: "Limited spots",
    ctaLabel: "Book Your Consultation",
  },
  {
    slug: "retatrutide-weight-loss",
    title: "Meet Retatrutide",
    headline: "Advanced weight loss. Elevated results.",
    price: "From $249/month",
    regularPrice: "$329/month",
    description:
      "The next generation of GLP-1 weight loss medication, prescribed and monitored by our medical team as part of a complete physician-guided program.",
    includes: [
      "Medical consultation & metabolic evaluation",
      "Personalized dosing plan",
      "Ongoing provider check-ins",
      "Nutrition and lifestyle coaching",
    ],
    note: "Medical consultation required. Rx only.",
    badge: "New",
    ctaLabel: "Start With a Consultation",
  },
  {
    slug: "microneedling-prp-799",
    title: "Microneedling + PRP Series",
    headline: "3 microneedling with PRP sessions",
    price: "$799",
    regularPrice: "$1,200+",
    description:
      "Reduce wrinkles and scars, boost collagen, shrink pores, and smooth and brighten your skin with a full series of PRP microneedling.",
    includes: [
      "3 full microneedling with PRP sessions",
      "Reduces wrinkles & acne scarring",
      "Boosts natural collagen production",
      "Smooths & brightens all skin types",
    ],
    badge: "Best value",
    ctaLabel: "Claim This Offer",
  },
  {
    slug: "weight-loss-first-month",
    title: "Medical Weight Loss",
    headline: "50% off your first month",
    price: "50% OFF",
    description:
      "Start your physician-guided weight loss journey — comprehensive evaluation, prescription support when appropriate, and coaching that never judges.",
    includes: [
      "Comprehensive medical evaluation",
      "Metabolism & hormone review",
      "Prescription options when clinically appropriate",
      "Ongoing progress tracking",
    ],
    badge: "New patients",
    ctaLabel: "Book Your Evaluation",
  },
];
