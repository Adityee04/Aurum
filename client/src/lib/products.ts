import type { Product, AestheticCategory, ProductType } from "@shared/schema";

import pearlNecklace from "@assets/generated_images/elegant_pearl_necklace.png";
import goldEarrings from "@assets/generated_images/gold_chain_pearlescent_earrings.png";
import serpentRing from "@assets/generated_images/elegant_gold_serpent_ring.png";
import pearlBracelet from "@assets/generated_images/delicate_pearl_and_gold_bracelet.png";
import starPendant from "@assets/generated_images/gold_star_pendant_necklace.png";
import y2kAccessory from "@assets/generated_images/celestial_gold_charm_anklet.png";
import haloRing from "@assets/generated_images/pearl_halo_gold_ring.png";
import infinityPendant from "@assets/generated_images/gold_infinity_pearl_pendant.png";

// Grunge Goth Necklace Images
import corsetChoker from "@assets/download (8)_1764597289702.jpeg";
import wingsCross from "@assets/Depop Women's Jewelry_1764597289703.jpeg";
import batWing from "@assets/M_1764597440393.jpeg";
import stoneNecklace from "@assets/download (9)_1764597440394.jpeg";
import bowChoker from "@assets/@𝐬𝐮𝐠𝐚_𝐧_𝐜𝐫𝐞𝐚𝐦 ♡_1764597440394.jpeg";
import gardenChain from "@assets/Jewellery Department _ Good morning! The sun is shining, the birds are singing, and we're… spending the morning inside with a whole sale's worth of jewellery to… _ Instagram_1764597440395.jpeg";

const defaultImages = [
  pearlNecklace, goldEarrings, serpentRing, pearlBracelet,
  starPendant, y2kAccessory, haloRing, infinityPendant,
];

const getImage = (index: number) => defaultImages[index % defaultImages.length];

// Product image mapping
const productImages: Record<string, string> = {
  "grunge_necklace_0": corsetChoker,
  "grunge_necklace_1": wingsCross,
  "grunge_necklace_2": batWing,
  "grunge_necklace_3": stoneNecklace,
  "grunge_necklace_4": bowChoker,
  "grunge_necklace_5": gardenChain,
};

// Truly unique products with realistic Indian pricing (₹300-₹2500)
const uniqueProducts: any[] = [
  // GRUNGE GOTH - NECKLACES
  { category: "grunge", type: "necklace", name: "Obsidian Corset Choker", price: 1450, desc: "Ornate silver corset-style choker with dramatic black ribbon lacing" },
  { category: "grunge", type: "necklace", name: "Divine Wings Cross", price: 1650, desc: "Intricate winged cross pendant in antique silver on detailed chain" },
  { category: "grunge", type: "necklace", name: "Bat Wing Divinity", price: 1350, desc: "Elegant bat wing V-pendant with black cord and silver accents" },
  { category: "grunge", type: "necklace", name: "Midnight Stone Embrace", price: 1550, desc: "Ornate scrolled silver necklace with dark labradorite stone pendant" },
  { category: "grunge", type: "necklace", name: "Crystal Bow Choker", price: 1400, desc: "Black velvet choker with rhinestone bow and silver ornate details" },
  { category: "grunge", type: "necklace", name: "Shadow Garden Chain", price: 1300, desc: "Multi-strand silver ornate necklace with gothic geometric patterns" },
];

export const products: Product[] = uniqueProducts.map((p, idx) => {
  const imageKey = `${p.category}_${p.type}_${idx}`;
  const customImage = productImages[imageKey];
  return {
    id: `prod_${p.category}_${p.type}_${idx}`,
    name: p.name,
    description: p.desc,
    price: p.price,
    images: [customImage || getImage(idx)],
    category: p.category as AestheticCategory,
    productType: p.type as ProductType,
    inStock: true,
    featured: idx < 5,
    priceId: `price_${idx}`,
  };
});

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

// Smart search with keyword matching
export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.productType.toLowerCase().includes(q)
  );
};

export const formatPrice = (priceInRupees: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(priceInRupees);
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
