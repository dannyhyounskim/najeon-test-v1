export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  description: string;
  details: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  bg: string;       // gradient used as placeholder image
  bgAlt?: string;   // alternate angle gradient
  tag?: string;
};

export type Collection = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  bg: string;
  products: number[]; // product ids
};

export const products: Product[] = [
  {
    id: 1,
    slug: "essential-rib-tee",
    name: "Essential Rib Tee",
    category: "T-Shirts",
    categorySlug: "t-shirts",
    price: 48,
    description:
      "A wardrobe foundation. Cut from a dense ribbed cotton jersey, this tee skims the body with a clean silhouette that works for every occasion.",
    details: [
      "95% cotton, 5% elastane rib jersey",
      "Relaxed through the shoulder, fitted through the body",
      "Crew neck",
      "Machine wash cold",
      "Model is 5'9\" wearing size S",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#F5F0EB" },
      { name: "Black", hex: "#1a1a1a" },
      { name: "Stone", hex: "#C4B5A5" },
    ],
    bg: "linear-gradient(160deg, #d8d0c8 0%, #c8beb5 100%)",
    bgAlt: "linear-gradient(200deg, #c8beb5 0%, #b8aea5 100%)",
    tag: "New",
  },
  {
    id: 2,
    slug: "core-crew-sweatshirt",
    name: "Core Crew Sweatshirt",
    category: "Sweatshirts",
    categorySlug: "sweatshirts",
    price: 98,
    description:
      "Our signature heavyweight French terry crew. Generously cut with a dropped shoulder and minimal branding — built to be worn forever.",
    details: [
      "100% brushed cotton French terry",
      "Heavyweight 400gsm fabric",
      "Dropped shoulder, relaxed fit",
      "Ribbed cuffs and hem",
      "Machine wash cold, tumble dry low",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Cream", hex: "#F5F0EB" },
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Sage", hex: "#9aA89a" },
    ],
    bg: "linear-gradient(160deg, #c4bdb6 0%, #b8b0a8 100%)",
    bgAlt: "linear-gradient(200deg, #b8b0a8 0%, #a8a09a 100%)",
    tag: undefined,
  },
  {
    id: 3,
    slug: "cashmere-blend-sweater",
    name: "Cashmere Blend Sweater",
    category: "Sweaters",
    categorySlug: "sweaters",
    price: 148,
    description:
      "Lightweight yet incredibly warm. A refined ribbed silhouette in a cashmere-merino blend that gets softer with every wear.",
    details: [
      "60% merino wool, 40% cashmere",
      "Relaxed fit with slightly cropped length",
      "Ribbed turtleneck collar",
      "Hand wash cold or dry clean",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Oat", hex: "#EDE0D0" },
      { name: "Camel", hex: "#C8A882" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    bg: "linear-gradient(160deg, #d0c8c0 0%, #c0b8af 100%)",
    bgAlt: "linear-gradient(200deg, #c0b8af 0%, #b0a89f 100%)",
    tag: "New",
  },
  {
    id: 4,
    slug: "relaxed-fleece-sweatpant",
    name: "Relaxed Fleece Sweatpant",
    category: "Sweatpants",
    categorySlug: "sweatpants",
    price: 88,
    description:
      "The sweatpant, perfected. A mid-rise silhouette in our softest fleece with a tapered leg that transitions seamlessly from home to street.",
    details: [
      "80% cotton, 20% polyester fleece",
      "Mid-rise with elasticated drawstring waist",
      "Tapered leg with ribbed ankles",
      "Side pockets and one back pocket",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#F5F0EB" },
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Mauve", hex: "#C0A0A0" },
    ],
    bg: "linear-gradient(160deg, #bab4ae 0%, #a8a29c 100%)",
    bgAlt: "linear-gradient(200deg, #a8a29c 0%, #989290 100%)",
    tag: undefined,
  },
  {
    id: 5,
    slug: "lounge-short",
    name: "Lounge Short",
    category: "Shorts",
    categorySlug: "shorts",
    price: 62,
    description:
      "An elevated take on the everyday short. Cut from a smooth ponte fabric with a clean finish — equally at home in the gym or on the go.",
    details: [
      "92% polyester, 8% spandex ponte",
      "High-rise with wide elasticated waistband",
      "4-inch inseam",
      "Side seam pockets",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Stone", hex: "#C4B5A5" },
      { name: "Cream", hex: "#F5F0EB" },
    ],
    bg: "linear-gradient(160deg, #cec6be 0%, #beb6ae 100%)",
    bgAlt: "linear-gradient(200deg, #beb6ae 0%, #aea6a0 100%)",
    tag: undefined,
  },
  {
    id: 6,
    slug: "oversized-wool-coat",
    name: "Oversized Wool Coat",
    category: "Outerwear",
    categorySlug: "outerwear",
    price: 298,
    description:
      "A statement piece built to last decades. Crafted in Italy from a premium wool blend with a clean, oversized silhouette.",
    details: [
      "70% wool, 20% polyester, 10% cashmere",
      "Fully lined in satin",
      "Double-breasted button closure",
      "Two front welt pockets",
      "Dry clean only",
      "Made in Italy",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Camel", hex: "#C8A882" },
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Cream", hex: "#F5F0EB" },
    ],
    bg: "linear-gradient(160deg, #b4b0aa 0%, #a09b95 100%)",
    bgAlt: "linear-gradient(200deg, #a09b95 0%, #908b85 100%)",
    tag: "Best Seller",
  },
  {
    id: 7,
    slug: "muscle-tee",
    name: "Muscle Tee",
    category: "T-Shirts",
    categorySlug: "t-shirts",
    price: 42,
    description:
      "A slim, sleeveless silhouette in our softest single jersey. The kind of piece you reach for every single day.",
    details: [
      "100% supima cotton single jersey",
      "Slim fit, sleeveless",
      "Wide scoop neck",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#F5F0EB" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    bg: "linear-gradient(160deg, #d4cdc5 0%, #c4bdb5 100%)",
    bgAlt: "linear-gradient(200deg, #c4bdb5 0%, #b4ada5 100%)",
    tag: undefined,
  },
  {
    id: 8,
    slug: "half-zip-pullover",
    name: "Half-Zip Pullover",
    category: "Sweatshirts",
    categorySlug: "sweatshirts",
    price: 112,
    description:
      "A refined take on the athletic pullover. Heavyweight fleece with a mock neck and exposed metal zip for a clean utilitarian edge.",
    details: [
      "100% brushed cotton French terry",
      "Mock neck with exposed metal zip",
      "Dropped shoulder, boxy fit",
      "Kangaroo pocket",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Oat", hex: "#EDE0D0" },
      { name: "Navy", hex: "#2a3048" },
      { name: "Stone", hex: "#C4B5A5" },
    ],
    bg: "linear-gradient(160deg, #c8c0b8 0%, #b8b0a8 100%)",
    bgAlt: "linear-gradient(200deg, #b8b0a8 0%, #a8a09a 100%)",
    tag: "New",
  },
  {
    id: 9,
    slug: "vintage-wash-tee",
    name: "Vintage Wash Tee",
    category: "T-Shirts",
    categorySlug: "t-shirts",
    price: 52,
    description:
      "A garment-dyed tee with a worn-in look from day one. Boxy fit with a slightly cropped length.",
    details: [
      "100% cotton, garment-dyed",
      "Boxy, slightly cropped fit",
      "Crew neck",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Faded Black", hex: "#2a2a2a" },
      { name: "Washed Stone", hex: "#B8AA9E" },
    ],
    bg: "linear-gradient(160deg, #cac4bc 0%, #bab4aa 100%)",
    bgAlt: "linear-gradient(200deg, #bab4aa 0%, #aaa49a 100%)",
    tag: undefined,
  },
  {
    id: 10,
    slug: "cable-knit-sweater",
    name: "Cable Knit Sweater",
    category: "Sweaters",
    categorySlug: "sweaters",
    price: 128,
    description:
      "A classic cable-knit in a generous, cosy fit. Knitted in Portugal from a soft wool blend.",
    details: [
      "80% wool, 20% nylon",
      "Oversized, relaxed fit",
      "Crew neck",
      "Hand wash cold",
      "Made in Portugal",
    ],
    sizes: ["XS/S", "M/L"],
    colors: [
      { name: "Cream", hex: "#F5F0EB" },
      { name: "Camel", hex: "#C8A882" },
    ],
    bg: "linear-gradient(160deg, #d4ccbe 0%, #c4bcae 100%)",
    bgAlt: "linear-gradient(200deg, #c4bcae 0%, #b4ac9e 100%)",
    tag: undefined,
  },
  {
    id: 11,
    slug: "slim-track-short",
    name: "Slim Track Short",
    category: "Shorts",
    categorySlug: "shorts",
    price: 68,
    description:
      "Inspired by vintage sportswear. A slim-cut short with a satin side stripe and elasticated waist.",
    details: [
      "100% nylon shell",
      "Slim fit, high rise",
      "Contrast satin side stripe",
      "2-inch inseam",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Black/Cream", hex: "#1a1a1a" },
      { name: "Stone/Black", hex: "#C4B5A5" },
    ],
    bg: "linear-gradient(160deg, #c0bcb6 0%, #b0aca6 100%)",
    bgAlt: "linear-gradient(200deg, #b0aca6 0%, #a09c96 100%)",
    tag: undefined,
  },
  {
    id: 12,
    slug: "puffer-jacket",
    name: "Puffer Jacket",
    category: "Outerwear",
    categorySlug: "outerwear",
    price: 248,
    description:
      "A cropped puffer with a clean, minimal profile. Down-fill insulation in a water-resistant ripstop shell.",
    details: [
      "Shell: 100% recycled nylon ripstop",
      "Fill: 90/10 white duck down",
      "Cropped length, regular fit",
      "Zip pockets",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Ivory", hex: "#F0EBE3" },
    ],
    bg: "linear-gradient(160deg, #b0aca8 0%, #a09c98 100%)",
    bgAlt: "linear-gradient(200deg, #a09c98 0%, #908c88 100%)",
    tag: undefined,
  },
];

export const collections: Collection[] = [
  {
    slug: "ss25",
    title: "SS25 Core",
    subtitle: "Spring / Summer 2025",
    description:
      "Effortless pieces for the warmer months. Pared back palettes, breathable fabrics, and silhouettes that move with you.",
    bg: "linear-gradient(135deg, #d4ccc4 0%, #c0b8b0 100%)",
    products: [1, 7, 9, 5, 11, 2],
  },
  {
    slug: "classics",
    title: "The Classics",
    subtitle: "Permanent Collection",
    description:
      "The pieces we keep coming back to. Built from the best materials, cut to last a lifetime.",
    bg: "linear-gradient(135deg, #c8c2bc 0%, #b4aea8 100%)",
    products: [2, 4, 6, 3, 10, 8],
  },
  {
    slug: "outerwear",
    title: "Outerwear Drop",
    subtitle: "Limited Edition",
    description:
      "Two coats and a jacket, crafted without compromise. Limited quantities — once they're gone, they're gone.",
    bg: "linear-gradient(135deg, #b8b4b0 0%, #a4a09c 100%)",
    products: [6, 12],
  },
  {
    slug: "knitwear",
    title: "Knitwear Edit",
    subtitle: "AW Essentials",
    description:
      "Sweaters and knits to carry you through the cold months. Cashmere blends, cable knits, and everything in between.",
    bg: "linear-gradient(135deg, #ccc4bc 0%, #b8b0a8 100%)",
    products: [3, 10],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getCollectionProducts(collection: Collection): Product[] {
  return collection.products
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];
}

export const categories = [
  { label: "All", slug: "all" },
  { label: "T-Shirts", slug: "t-shirts" },
  { label: "Sweatshirts", slug: "sweatshirts" },
  { label: "Sweaters", slug: "sweaters" },
  { label: "Sweatpants", slug: "sweatpants" },
  { label: "Shorts", slug: "shorts" },
  { label: "Outerwear", slug: "outerwear" },
] as const;
