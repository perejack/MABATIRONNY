export type ProductVariant = {
  name: string;
  price: string;
};

export const productData = [
  {
    title: "BOX PROFILE",
    slug: "box-profile",
    description: "A versatile wide‑span profile suitable for both roofing and cladding. BOX PROFILE delivers clean modern lines, efficient coverage and dependable strength for homes, warehouses and light industrial buildings.",
    features: [
      "Multiple colour options",
      "Excellent corrosion resistance",
      "KEBS Diamond Mark quality assurance",
      "Reliable for residential and commercial projects",
    ],
    priceVariants: [
      { name: "Box profile gauge 28", price: "KSh 530 / meter" },
      { name: "Box profile gauge 30", price: "KSh 470 / meter" }
    ],
    availableColors: "GREEN, TILE RED, SKY BLUE, GRAPHITE, BRIGHT RED, BRICK RED, MAROON, SAFARICOM GREEN, REGAL RED",
    imageSrc: "/images/box-profile.jpg",
    sale: true
  },
  {
    title: "VERSATILE",
    slug: "versatile",
    description: "A classic tile‑look profile that blends elegance with performance. VERSATILE offers a premium finish with UV‑resistant coatings for long‑lasting colour and curb appeal.",
    features: [
      "Elegant tile appearance",
      "Long‑term durability",
      "Reflects heat for cooler interiors",
      "Simple, fast installation",
    ],
    priceVariants: [
      { name: "Versatile gauge 28", price: "KSh 650 / meter" },
      { name: "Versatile gauge 30", price: "KSh 555 / meter" }
    ],
    availableColors: "GREEN, TILE RED, GRAPHITE, BRIGHT RED, BRICK RED",
    imageSrc: "/images/versatile.png",
    sale: true
  },
  {
    title: "ROMANTILE",
    slug: "romantile",
    description: "A premium, rigid tile profile inspired by classic Roman clay tiles. ROMANTILE delivers the timeless look of tiles without the added weight, offering excellent weather performance and long‑lasting colour.",
    features: [
      "Timeless roof aesthetics",
      "High structural rigidity",
      "Outstanding weather protection",
      "Colour that lasts",
    ],
    priceVariants: [
      { name: "Romantile gauge 28", price: "KSh 640 / meter" },
      { name: "Romantile gauge 30", price: "KSh 550 / meter" }
    ],
    availableColors: "GREEN, TILE RED, GRAPHITE, BRIGHT RED, BRICK RED",
    imageSrc: "/images/romantile.jpg",
    sale: true
  },
  {
    title: "CORRUGATED IRON SHEET",
    slug: "corrugated-iron-sheet",
    description: "The trusted, economical option for roofing and cladding. Easy to handle and install, CORRUGATED provides dependable strength and broad usability across many building types.",
    features: [
      "Cost‑effective coverage",
      "Wide application range",
      "Quick installation",
      "Multiple colour choices",
    ],
    priceVariants: [
      { name: "Corrugated iron sheet gauge 28", price: "KSh 440 / meter" },
      { name: "Corrugated iron sheet gauge 30", price: "KSh 390 / meter" }
    ],
    availableColors: "GREEN, TILE RED, GRAPHITE, BRIGHT RED, BRICK RED, SKY BLUE, MAROON, SAFARICOM GREEN, REGAL RED",
    imageSrc: "/images/corrugated.jpg",
    sale: false
  },
  {
    title: "MRM ALU-ZINC",
    slug: "mrm-alu-zinc",
    description: "Flat steel sheet coated with an aluminium‑zinc alloy for superior corrosion protection. The natural spangled finish offers a clean metallic look with excellent longevity—even in demanding environments.",
    features: [
      "Long service life",
      "Heat‑reflective surface",
      "High rust resistance",
      "Attractive metallic sheen",
    ],
    priceVariants: [
      { name: "Corrugated iron sheet gauge 28", price: "KSh 440 / meter" },
      { name: "Corrugated iron sheet gauge 30", price: "KSh 390 / meter" }
    ],
    availableColors: "",
    imageSrc: "/images/aluzinc.jpg",
    sale: false
  },
  {
    title: "MRM ROMAN TILE",
    slug: "mrm-roman-tile",
    description: "A lightweight tile profile that delivers a refined look without the weight of concrete tiles. Ideal for diverse architectural styles with strong wind resistance.",
    features: [
      "Contemporary appearance",
      "High wind resistance",
      "Great for a wide range of applications",
      "Available in multiple gauges",
    ],
    priceVariants: [
      { name: "Versatile gauge 28", price: "KSh 650 / meter" },
      { name: "Versatile gauge 30", price: "KSh 555 / meter" }
    ],
    availableColors: "GREEN, TILE RED, GRAPHITE, BRIGHT RED, BRICK RED",
    imageSrc: "/images/romantile.jpg",
    sale: true
  },
];
