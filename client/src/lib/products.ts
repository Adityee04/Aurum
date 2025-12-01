import type { Product, AestheticCategory, ProductType } from "@shared/schema";

import pearlNecklace from "@assets/generated_images/elegant_pearl_necklace.png";
import goldEarrings from "@assets/generated_images/gold_chain_pearlescent_earrings.png";
import serpentRing from "@assets/generated_images/elegant_gold_serpent_ring.png";
import pearlBracelet from "@assets/generated_images/delicate_pearl_and_gold_bracelet.png";
import starPendant from "@assets/generated_images/gold_star_pendant_necklace.png";
import y2kAccessory from "@assets/generated_images/celestial_gold_charm_anklet.png";
import haloRing from "@assets/generated_images/pearl_halo_gold_ring.png";
import infinityPendant from "@assets/generated_images/gold_infinity_pearl_pendant.png";

export const products: Product[] = [
  {
    id: "prod_pearl_necklace",
    name: "Ethereal Pearl Strand",
    description: "Luxurious pearl necklace featuring lustrous white pearls on a delicate gold chain. Each pearl is carefully selected for its luminous beauty and elegance. A timeless piece that elevates any moment with understated sophistication.",
    price: 4500,
    images: [pearlNecklace],
    category: "girly-pop",
    productType: "necklace",
    inStock: true,
    featured: true,
    priceId: "price_pearl_necklace",
  },
  {
    id: "prod_gold_earrings", 
    name: "Gold Cascade Earrings",
    description: "Delicate gold chain earrings with pearlescent beads cascading down. Ethereal and minimal, these statement pieces are perfect for those who love dainty elegance. The soft glow of pearls catches light beautifully with every movement.",
    price: 3200,
    images: [goldEarrings],
    category: "girly-pop",
    productType: "earrings",
    inStock: true,
    featured: true,
    priceId: "price_gold_earrings",
  },
  {
    id: "prod_serpent_ring",
    name: "Serpent of Gold Ring",
    description: "Sculptural gold serpent ring with elegant curves and minimalist design. This ethereal piece merges luxury with artistic expression. Perfect for those who appreciate refined, celestial-inspired jewelry.",
    price: 5800,
    images: [serpentRing],
    category: "edgy",
    productType: "ring",
    inStock: true,
    featured: true,
    priceId: "price_serpent_ring",
  },
  {
    id: "prod_pearl_bracelet",
    name: "Delicate Pearl Wrap",
    description: "Delicate gold bracelet adorned with small white pearls and gold accents. Minimal yet elegant design that works as a standalone piece or stacked with others. This bracelet brings timeless beauty to any wrist.",
    price: 2800,
    images: [pearlBracelet],
    category: "girly-pop",
    productType: "bracelet",
    inStock: true,
    priceId: "price_pearl_bracelet",
  },
  {
    id: "prod_star_pendant",
    name: "Celestial Star Pendant",
    description: "Elegant star pendant necklace in gold with minimalist design. Inspired by celestial beauty, this dainty piece captures the magic of starlight. Perfect for dreamers and those who believe in cosmic wonder.",
    price: 4200,
    images: [starPendant],
    category: "y2k",
    productType: "necklace",
    inStock: true,
    featured: true,
    priceId: "price_star_pendant",
  },
  {
    id: "prod_celestial_anklet",
    name: "Celestial Charm Anklet",
    description: "Delicate celestial gold anklet with moon and star charms. Ethereal and minimal design perfect for layering or wearing alone. The celestial symbols shine delicately against skin, creating an enchanting look.",
    price: 1800,
    images: [y2kAccessory],
    category: "y2k",
    productType: "anklet",
    inStock: true,
    priceId: "price_celestial_anklet",
  },
  {
    id: "prod_halo_ring",
    name: "Pearl Halo Ring",
    description: "Minimalist halo ring with lustrous pearl center and gold band. The ethereal design showcases luxury and elegance in a refined package. A stunning statement piece that speaks to timeless beauty.",
    price: 3500,
    images: [haloRing],
    category: "girly-pop",
    productType: "ring",
    inStock: true,
    priceId: "price_halo_ring",
  },
  {
    id: "prod_infinity_pendant",
    name: "Infinity Pearl Pendant",
    description: "Infinity pendant necklace in gold with luxurious pearl accents. Minimal ethereal design representing endless grace and beauty. This piece serves as a meaningful reminder of infinite possibilities and timeless elegance.",
    price: 7200,
    images: [infinityPendant],
    category: "boho",
    productType: "necklace",
    inStock: true,
    featured: true,
    priceId: "price_infinity_pendant",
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
