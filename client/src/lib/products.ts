import type { Product, AestheticCategory, ProductType } from "@shared/schema";

import pearlNecklace from "@assets/generated_images/elegant_pearl_necklace.png";
import goldEarrings from "@assets/generated_images/gold_chain_pearlescent_earrings.png";
import serpentRing from "@assets/generated_images/elegant_gold_serpent_ring.png";
import pearlBracelet from "@assets/generated_images/delicate_pearl_and_gold_bracelet.png";
import starPendant from "@assets/generated_images/gold_star_pendant_necklace.png";
import y2kAccessory from "@assets/generated_images/celestial_gold_charm_anklet.png";
import haloRing from "@assets/generated_images/pearl_halo_gold_ring.png";
import infinityPendant from "@assets/generated_images/gold_infinity_pearl_pendant.png";

const defaultImages = [
  pearlNecklace, goldEarrings, serpentRing, pearlBracelet,
  starPendant, y2kAccessory, haloRing, infinityPendant,
];

const getImage = (index: number) => defaultImages[index % defaultImages.length];

// Truly unique products with realistic Indian pricing (₹300-₹2500)
const uniqueProducts = [
  // GRUNGE - 25 unique pieces
  { category: "grunge", type: "necklace", name: "Midnight Serpent Chain", price: 1200, desc: "Elegant snake motif pendant on delicate black chain" },
  { category: "grunge", type: "necklace", name: "Dark Pearl Cascade", price: 980, desc: "Black pearl drops on layered gunmetal chain" },
  { category: "grunge", type: "ring", name: "Gothic Rose Band", price: 850, desc: "Intricate rose carving with oxidized silver finish" },
  { category: "grunge", type: "ring", name: "Obsidian Eye", price: 1100, desc: "Statement ring with black onyx stone" },
  { category: "grunge", type: "earrings", name: "Raven Spike Drops", price: 720, desc: "Minimalist spike earrings in matte black" },
  { category: "grunge", type: "earrings", name: "Dark Angel Wings", price: 890, desc: "Asymmetrical wing design with pearl details" },
  { category: "grunge", type: "bracelet", name: "Shadow Chain Link", price: 650, desc: "Chunky oxidized chain bracelet with clasp" },
  { category: "grunge", type: "bracelet", name: "Midnight Pearl Wrap", price: 780, desc: "Black pearls wrapped in gunmetal wire" },
  { category: "grunge", type: "anklet", name: "Dark Mystique Chain", price: 450, desc: "Delicate goth-inspired ankle chain" },
  { category: "grunge", type: "necklace", name: "Black Widow Pendant", price: 1050, desc: "Spider web motif with black diamonds" },
  { category: "grunge", type: "ring", name: "Skull Crown", price: 980, desc: "Minimalist skull ring with oxidized bands" },
  { category: "grunge", type: "earrings", name: "Gothic Chandelier", price: 1150, desc: "Ornate chandelier-style earrings" },
  { category: "grunge", type: "bracelet", name: "Thorns of Night", price: 1020, desc: "Spike bangle with leather accent" },
  { category: "grunge", type: "anklet", name: "Black Moon Charm", price: 520, desc: "Moon charm ankle bracelet" },
  { category: "grunge", type: "necklace", name: "Void Abyss", price: 1300, desc: "Abstract void pendant on long chain" },
  { category: "grunge", type: "ring", name: "Onyx Embrace", price: 750, desc: "Black onyx wrapped in silver bands" },
  { category: "grunge", type: "earrings", name: "Midnight Dagger", price: 640, desc: "Dagger-shaped earrings with dark finish" },
  { category: "grunge", type: "bracelet", name: "Raven's Nest", price: 1080, desc: "Intricate twisted band design" },
  { category: "grunge", type: "anklet", name: "Obsidian Links", price: 380, desc: "Small black gemstone links" },
  { category: "grunge", type: "necklace", name: "Shadows Within", price: 1450, desc: "Layered black and silver pendant" },
  { category: "grunge", type: "ring", name: "Dark Crystal", price: 920, desc: "Black crystal statement ring" },
  { category: "grunge", type: "earrings", name: "Phantom Drops", price: 580, desc: "Minimalist drop earrings" },
  { category: "grunge", type: "bracelet", name: "Gothic Elegance", price: 950, desc: "Pearl and onyx mixed bracelet" },
  { category: "grunge", type: "anklet", name: "Shadow Charm", price: 410, desc: "Single charm ankle chain" },
  { category: "grunge", type: "necklace", name: "Eternal Night", price: 1550, desc: "Long pendant with mystical symbols" },

  // Y2K - 25 unique pieces
  { category: "y2k", type: "necklace", name: "Star Burst Gem", price: 890, desc: "Sparkling star pendant with celestial vibes" },
  { category: "y2k", type: "necklace", name: "Moon Phase Magic", price: 1050, desc: "Three moon phases on delicate chain" },
  { category: "y2k", type: "ring", name: "Butterfly Crown", price: 780, desc: "Adorable butterfly statement ring" },
  { category: "y2k", type: "ring", name: "Y2K Glam Band", price: 650, desc: "Sparkly band with star details" },
  { category: "y2k", type: "earrings", name: "Star Drop Shimmer", price: 520, desc: "Star-shaped drop earrings that sparkle" },
  { category: "y2k", type: "earrings", name: "Butterfly Float", price: 640, desc: "Cute butterfly drop earrings" },
  { category: "y2k", type: "bracelet", name: "Cosmic Pearl Link", price: 820, desc: "Pearl and star charm bracelet" },
  { category: "y2k", type: "bracelet", name: "Butterfly Love Cuff", price: 710, desc: "Butterfly-themed adjustable cuff" },
  { category: "y2k", type: "anklet", name: "Star Foot Chain", price: 380, desc: "Dainty star charms on ankle chain" },
  { category: "y2k", type: "necklace", name: "Retro Gem Pendant", price: 1150, desc: "90s-inspired crystal pendant" },
  { category: "y2k", type: "ring", name: "Zodiac Mystic", price: 920, desc: "Zodiac symbol ring" },
  { category: "y2k", type: "earrings", name: "Cyber Pearl", price: 580, desc: "Modern pearl studs with crystal accents" },
  { category: "y2k", type: "bracelet", name: "Nostalgic Charm Mix", price: 1080, desc: "Multiple retro charm bracelet" },
  { category: "y2k", type: "anklet", name: "Butterfly Ankle", price: 450, desc: "Cute butterfly charm ankle chain" },
  { category: "y2k", type: "necklace", name: "Celestial Dream", price: 1300, desc: "Multi-star layered necklace" },
  { category: "y2k", type: "ring", name: "Pearl Crown", price: 850, desc: "Pearl center with decorative band" },
  { category: "y2k", type: "earrings", name: "Moon Glow", price: 620, desc: "Crescent moon earrings that glow" },
  { category: "y2k", type: "bracelet", name: "Star Galaxy", price: 950, desc: "Multiple star charms bracelet" },
  { category: "y2k", type: "anklet", name: "Moon Phase Chain", price: 410, desc: "Moon phase ankle decoration" },
  { category: "y2k", type: "necklace", name: "Gem Glitter", price: 1200, desc: "Colorful crystal pendant" },
  { category: "y2k", type: "ring", name: "Butterfly Gem", price: 780, desc: "Butterfly with crystal center" },
  { category: "y2k", type: "earrings", name: "Glam Dangle", price: 700, desc: "Sparkly chandelier drop earrings" },
  { category: "y2k", type: "bracelet", name: "Retro Pearl", price: 820, desc: "Pearl bead bracelet 90s style" },
  { category: "y2k", type: "anklet", name: "Sparkle Strand", price: 480, desc: "Crystal-studded ankle chain" },
  { category: "y2k", type: "necklace", name: "Butterfly Garden", price: 1400, desc: "Multiple butterfly pendant" },

  // GIRLY-POP - 25 unique pieces
  { category: "girly-pop", type: "necklace", name: "Pearl Luxe Pendant", price: 1150, desc: "Lustrous pearl on delicate gold chain" },
  { category: "girly-pop", type: "necklace", name: "Pink Glam Chain", price: 980, desc: "Rose gold chain with pink pearl accents" },
  { category: "girly-pop", type: "ring", name: "Princess Pearl", price: 890, desc: "Halo pearl ring with delicate band" },
  { category: "girly-pop", type: "ring", name: "Darling Diamond", price: 750, desc: "Solitaire-inspired ring design" },
  { category: "girly-pop", type: "earrings", name: "Pearl Drop Luxe", price: 680, desc: "Classic pearl drop earrings" },
  { category: "girly-pop", type: "earrings", name: "Pink Shimmer Studs", price: 520, desc: "Delicate rose pearl studs" },
  { category: "girly-pop", type: "bracelet", name: "Pearl Romance", price: 920, desc: "String of lustrous pearls on gold" },
  { category: "girly-pop", type: "bracelet", name: "Delicate Gold Wrap", price: 850, desc: "Thin gold chain wrap bracelet" },
  { category: "girly-pop", type: "anklet", name: "Pearl Foot Luxe", price: 520, desc: "Pearls on thin ankle chain" },
  { category: "girly-pop", type: "necklace", name: "Sweetheart Chain", price: 1050, desc: "Layered necklace with heart pendant" },
  { category: "girly-pop", type: "ring", name: "Love Band", price: 720, desc: "Delicate love-themed ring" },
  { category: "girly-pop", type: "earrings", name: "Chandelier Pearl", price: 750, desc: "Multi-pearl chandelier earrings" },
  { category: "girly-pop", type: "bracelet", name: "Gold Darling", price: 1100, desc: "Twisted gold bangle" },
  { category: "girly-pop", type: "anklet", name: "Dainty Gold", price: 380, desc: "Simple gold link ankle bracelet" },
  { category: "girly-pop", type: "necklace", name: "Timeless Grace", price: 1250, desc: "Elegant pendant on long chain" },
  { category: "girly-pop", type: "ring", name: "Pink Pearl Crown", price: 980, desc: "Pearl with decorative sides" },
  { category: "girly-pop", type: "earrings", name: "Gold Cascade", price: 620, desc: "Gold chain drop earrings" },
  { category: "girly-pop", type: "bracelet", name: "Luxury Link", price: 1050, desc: "Chain link bracelet with pearl accents" },
  { category: "girly-pop", type: "anklet", name: "Delicate Pearl", price: 450, desc: "Single pearl charm ankle bracelet" },
  { category: "girly-pop", type: "necklace", name: "It Girl Pendant", price: 1300, desc: "Statement pendant for main character vibes" },
  { category: "girly-pop", type: "ring", name: "Elegant Sparkle", price: 850, desc: "Diamond-inspired sparkle ring" },
  { category: "girly-pop", type: "earrings", name: "Glam Ball Drop", price: 700, desc: "Ball-drop earrings that shine" },
  { category: "girly-pop", type: "bracelet", name: "Pearl Elegance", price: 920, desc: "Pearl and gold mixed bracelet" },
  { category: "girly-pop", type: "anklet", name: "Gold Love Charm", price: 410, desc: "Heart charm ankle chain" },
  { category: "girly-pop", type: "necklace", name: "Feminine Grace", price: 1400, desc: "Multi-pendant feminine necklace" },

  // BOHO - 25 unique pieces
  { category: "boho", type: "necklace", name: "Ocean Wave Pendant", price: 1000, desc: "Wave-inspired pendant for beach lovers" },
  { category: "boho", type: "necklace", name: "Infinity Wanderer", price: 1180, desc: "Infinity symbol pendant with bohemian feel" },
  { category: "boho", type: "ring", name: "Free Spirit Band", price: 820, desc: "Open-style bohemian ring" },
  { category: "boho", type: "ring", name: "Earth Element", price: 750, desc: "Natural stone boho ring" },
  { category: "boho", type: "earrings", name: "Ocean Drop", price: 580, desc: "Wave-inspired drop earrings" },
  { category: "boho", type: "earrings", name: "Wanderer Tassel", price: 640, desc: "Tassel earrings with bohemian charm" },
  { category: "boho", type: "bracelet", name: "Infinity Wrap", price: 920, desc: "Wrapped infinity bracelet" },
  { category: "boho", type: "bracelet", name: "Beach Soul Cuff", price: 850, desc: "Wide bohemian cuff bracelet" },
  { category: "boho", type: "anklet", name: "Ocean Breeze", price: 480, desc: "Light ankle chain for wanderers" },
  { category: "boho", type: "necklace", name: "Nomad Dream", price: 1250, desc: "Multi-charm bohemian necklace" },
  { category: "boho", type: "ring", name: "Nature's Circle", price: 920, desc: "Round boho-inspired ring" },
  { category: "boho", type: "earrings", name: "Free Wind", price: 720, desc: "Feather-inspired boho earrings" },
  { category: "boho", type: "bracelet", name: "Tribal Charm", price: 1050, desc: "Traditional tribal design bracelet" },
  { category: "boho", type: "anklet", name: "Wanderer Chain", price: 520, desc: "Travel-inspired ankle bracelet" },
  { category: "boho", type: "necklace", name: "Desert Bloom", price: 1350, desc: "Flower-inspired boho pendant" },
  { category: "boho", type: "ring", name: "Cosmic Wanderer", price: 880, desc: "Celestial meets boho ring" },
  { category: "boho", type: "earrings", name: "Soul Journey", price: 680, desc: "Spiritual journey earrings" },
  { category: "boho", type: "bracelet", name: "Beachcomber", price: 980, desc: "Mixed stone beach bracelet" },
  { category: "boho", type: "anklet", name: "Earth Love", price: 450, desc: "Earthy tone ankle chain" },
  { category: "boho", type: "necklace", name: "Ethereal Essence", price: 1420, desc: "Delicate ethereal boho necklace" },
  { category: "boho", type: "ring", name: "Sunset Circle", price: 950, desc: "Warm-toned boho ring" },
  { category: "boho", type: "earrings", name: "Gypsy Spirit", price: 620, desc: "Gypsy-inspired chandelier" },
  { category: "boho", type: "bracelet", name: "Ocean Love", price: 1100, desc: "Water-inspired bracelet" },
  { category: "boho", type: "anklet", name: "Freedom Chain", price: 380, desc: "Minimal freedom ankle chain" },
  { category: "boho", type: "necklace", name: "Cosmic Dream", price: 1500, desc: "Universe-inspired boho piece" },

  // COTTAGECORE - 25 unique pieces
  { category: "cottagecore", type: "necklace", name: "Garden Rose Pendant", price: 1150, desc: "Romantic rose pendant in antique gold" },
  { category: "cottagecore", type: "necklace", name: "Enchanted Forest", price: 1050, desc: "Forest-inspired cottagecore necklace" },
  { category: "cottagecore", type: "ring", name: "Victorian Rose", price: 920, desc: "Ornate Victorian-style rose ring" },
  { category: "cottagecore", type: "ring", name: "Cottage Dream", price: 820, desc: "Whimsical cottagecore band" },
  { category: "cottagecore", type: "earrings", name: "Garden Bloom", price: 680, desc: "Flower-inspired drop earrings" },
  { category: "cottagecore", type: "earrings", name: "Vintage Charm", price: 750, desc: "Antique-style cottagecore earrings" },
  { category: "cottagecore", type: "bracelet", name: "Rose Garden", price: 950, desc: "Rose-themed bracelet" },
  { category: "cottagecore", type: "bracelet", name: "Antique Luxe", price: 1080, desc: "Antique gold twisted bracelet" },
  { category: "cottagecore", type: "anklet", name: "Garden Trail", price: 520, desc: "Delicate garden-inspired ankle chain" },
  { category: "cottagecore", type: "necklace", name: "Timeless Elegance", price: 1300, desc: "Classic cottagecore elegance" },
  { category: "cottagecore", type: "ring", name: "Fairytale Crown", price: 1050, desc: "Fairytale-inspired ring" },
  { category: "cottagecore", type: "earrings", name: "Ethereal Garden", price: 850, desc: "Ethereal flower earrings" },
  { category: "cottagecore", type: "bracelet", name: "Whimsical Cuff", price: 1150, desc: "Whimsical ornate cuff" },
  { category: "cottagecore", type: "anklet", name: "Enchanted Charm", price: 450, desc: "Enchanted garden ankle bracelet" },
  { category: "cottagecore", type: "necklace", name: "Storybook Magic", price: 1420, desc: "Magic-inspired pendant" },
  { category: "cottagecore", type: "ring", name: "Old Money Pearl", price: 980, desc: "Old money aesthetic pearl ring" },
  { category: "cottagecore", type: "earrings", name: "Romantic Lace", price: 720, desc: "Lace-inspired romantic earrings" },
  { category: "cottagecore", type: "bracelet", name: "Heritage Gem", price: 1250, desc: "Heritage-style gem bracelet" },
  { category: "cottagecore", type: "anklet", name: "Vintage Whisper", price: 380, desc: "Vintage-style ankle chain" },
  { category: "cottagecore", type: "necklace", name: "Enchanted Whisper", price: 1550, desc: "Whisper of enchantment necklace" },
  { category: "cottagecore", type: "ring", name: "Precious Heirloom", price: 1100, desc: "Heirloom-quality ring" },
  { category: "cottagecore", type: "earrings", name: "Twilight Garden", price: 880, desc: "Garden at twilight earrings" },
  { category: "cottagecore", type: "bracelet", name: "Eternal Romance", price: 1320, desc: "Eternal romantic bracelet" },
  { category: "cottagecore", type: "anklet", name: "Cottagecore Soul", price: 410, desc: "Cottagecore soul ankle chain" },
  { category: "cottagecore", type: "necklace", name: "Magic Within", price: 1650, desc: "Magic and wonder necklace" },
];

export const products: Product[] = uniqueProducts.map((p, idx) => ({
  id: `prod_${p.category}_${p.type}_${idx}`,
  name: p.name,
  description: p.desc,
  price: p.price,
  images: [getImage(idx)],
  category: p.category as AestheticCategory,
  productType: p.type as ProductType,
  inStock: true,
  featured: idx < 5,
  priceId: `price_${idx}`,
}));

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
