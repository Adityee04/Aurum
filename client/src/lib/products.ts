import type { Product, AestheticCategory, ProductType } from "@shared/schema";

import leafNecklace from "@assets/generated_images/nature-inspired_gold_leaf_necklace.png";
import branchEarrings from "@assets/generated_images/organic_branch_wire_earrings.png";
import geodeRing from "@assets/generated_images/geode_crystal_statement_ring.png";
import bohoBracelet from "@assets/generated_images/boho_charm_layered_bracelet.png";
import grungeNecklace from "@assets/generated_images/grunge_chunky_chain_necklace.png";
import y2kClips from "@assets/generated_images/y2k_butterfly_hair_clips.png";
import girlyNecklace from "@assets/generated_images/girly_pop_heart_necklace.png";
import fairyTiara from "@assets/generated_images/fairy_tiara_headpiece.png";

export const products: Product[] = [
  {
    id: "prod_leaf_necklace",
    name: "Whispered Leaf Pendant",
    description: "A delicate gold necklace featuring hand-sculpted leaves that capture the gentle curves of nature. Each leaf is uniquely crafted to mirror the organic beauty found in forest canopies. Perfect for those who carry a piece of nature's magic wherever they go.",
    price: 4500,
    images: [leafNecklace],
    category: "cottagecore",
    productType: "necklace",
    inStock: true,
    featured: true,
    priceId: "price_leaf_necklace",
  },
  {
    id: "prod_branch_earrings", 
    name: "Twisted Branch Drops",
    description: "Organic gold wire earrings that dance like branches in the wind. These statement pieces are hand-twisted to create an ethereal look that's both grounded and whimsical. Ideal for free spirits who embrace their wild side.",
    price: 3200,
    images: [branchEarrings],
    category: "boho",
    productType: "earrings",
    inStock: true,
    featured: true,
    priceId: "price_branch_earrings",
  },
  {
    id: "prod_geode_ring",
    name: "Crystal Cavern Ring",
    description: "A bold statement ring featuring a stunning crystal geode nestled in an organic gold setting. Each piece showcases the raw beauty of natural crystals, making every ring a one-of-a-kind treasure from the earth's hidden depths.",
    price: 5800,
    images: [geodeRing],
    category: "edgy",
    productType: "ring",
    inStock: true,
    featured: true,
    priceId: "price_geode_ring",
  },
  {
    id: "prod_boho_bracelet",
    name: "Meadow Charm Bracelet",
    description: "A layered gold chain bracelet adorned with nature-inspired charms - tiny leaves, delicate flowers, and organic shapes. Perfect for stacking or wearing alone, this piece brings the essence of a wildflower meadow to your wrist.",
    price: 2800,
    images: [bohoBracelet],
    category: "boho",
    productType: "bracelet",
    inStock: true,
    priceId: "price_boho_bracelet",
  },
  {
    id: "prod_grunge_chain",
    name: "Shadow Chain Necklace",
    description: "A chunky oxidized gold chain with raw crystal pendant that embodies the dark, mysterious side of nature. This statement piece is for those who find beauty in shadows and aren't afraid to make a bold impression.",
    price: 4200,
    images: [grungeNecklace],
    category: "grunge",
    productType: "necklace",
    inStock: true,
    featured: true,
    priceId: "price_grunge_chain",
  },
  {
    id: "prod_y2k_butterfly",
    name: "Butterfly Dream Clips",
    description: "Iridescent gold butterfly hair clips that catch the light like wings in summer sunlight. A playful throwback to the Y2K era with a modern twist. Set of 3 clips in varying sizes for maximum versatility.",
    price: 1800,
    images: [y2kClips],
    category: "y2k",
    productType: "hair-accessory",
    inStock: true,
    priceId: "price_y2k_butterfly",
  },
  {
    id: "prod_heart_pendant",
    name: "Pearl Heart Pendant",
    description: "A sweet heart-shaped gold pendant delicately adorned with tiny freshwater pearls. This romantic piece captures the essence of young love and the joy of self-expression. Perfect for adding a touch of sweetness to any outfit.",
    price: 3500,
    images: [girlyNecklace],
    category: "girly-pop",
    productType: "necklace",
    inStock: true,
    priceId: "price_heart_pendant",
  },
  {
    id: "prod_fairy_tiara",
    name: "Enchanted Vine Tiara",
    description: "A magical headpiece featuring delicate gold vines, flowers, and crystalline dewdrops. Designed for fantasy lovers and cosplay enthusiasts, this tiara transforms any wearer into a woodland royalty. Perfect for special occasions and magical moments.",
    price: 7200,
    images: [fairyTiara],
    category: "cottagecore",
    productType: "headpiece",
    inStock: true,
    featured: true,
    priceId: "price_fairy_tiara",
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: AestheticCategory): Product[] => {
  return products.filter(p => p.category === category);
};

export const getProductsByType = (type: ProductType): Product[] => {
  return products.filter(p => p.productType === type);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};

export const formatPrice = (cents: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
};

export const categoryLabels: Record<AestheticCategory, string> = {
  grunge: "Grunge Goth",
  y2k: "Y2K Revival",
  "girly-pop": "Girly Pop",
  boho: "Boho Wanderer",
  cottagecore: "Cottagecore Dream",
  formal: "Formal & Chic",
  casual: "Casual Cool",
  edgy: "Edgy Expression",
};

export const categoryDescriptions: Record<AestheticCategory, string> = {
  grunge: "Edgy, dark, and mysteriously chic",
  y2k: "Nostalgic, playful, and totally iconic",
  "girly-pop": "Sweet, vibrant, and unapologetically fun",
  boho: "Earthy, free-spirited, and effortlessly cool",
  cottagecore: "Whimsical, serene, and enchanting",
  formal: "Sophisticated pieces for elegant moments",
  casual: "Effortless additions for everyday style",
  edgy: "Unleash your unique edge and attitude",
};
