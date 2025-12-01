import type { Product, AestheticCategory, ProductType } from "@shared/schema";

import pearlNecklace from "@assets/generated_images/elegant_pearl_necklace.png";
import goldEarrings from "@assets/generated_images/gold_chain_pearlescent_earrings.png";
import serpentRing from "@assets/generated_images/elegant_gold_serpent_ring.png";
import pearlBracelet from "@assets/generated_images/delicate_pearl_and_gold_bracelet.png";
import starPendant from "@assets/generated_images/gold_star_pendant_necklace.png";
import y2kAccessory from "@assets/generated_images/celestial_gold_charm_anklet.png";
import haloRing from "@assets/generated_images/pearl_halo_gold_ring.png";
import infinityPendant from "@assets/generated_images/gold_infinity_pearl_pendant.png";

// Sample images for all products
const defaultImages = [
  pearlNecklace,
  goldEarrings,
  serpentRing,
  pearlBracelet,
  starPendant,
  y2kAccessory,
  haloRing,
  infinityPendant,
];

const getRandomImage = () => defaultImages[Math.floor(Math.random() * defaultImages.length)];

// Product name generators for each category and type
const productNames = {
  grunge: {
    necklace: [
      "Shadow Serpent Chain", "Obsidian Gaze Pendant", "Midnight Chord Necklace", "Dark Mystique Strand",
      "Gothic Pearl String", "Raven Wing Pendant", "Noir Elegance Chain", "Moody Depths Necklace",
      "Shadowy Luxe Strand", "Mystic Dark Chain", "Black Pearl Cascade", "Edgy Silk Drape",
      "Shadowed Grace Necklace", "Gothic Whisper Chain", "Midnight Luxe Strand", "Dark Star Pendant",
      "Obsidian Flow Necklace", "Raven Grace Chain", "Noir Soul Pendant", "Moody Luxe String",
    ],
    ring: [
      "Serpent Twist Ring", "Dark Crown", "Noir Statement Ring", "Mystique Band",
      "Shadow Embrace Ring", "Edgy Gothic Ring", "Dark Pearl Ring", "Mystic Stone Band",
      "Black Moon Ring", "Gothic Whisper Ring", "Shadowed Crown", "Noir Dream Ring",
      "Dark Luxe Band", "Serpent Goddess Ring", "Midnight Statement", "Moody Crown Ring",
      "Obsidian Peak Ring", "Raven's Nest Band", "Edgy Pearl Ring", "Shadow Queen",
    ],
    earrings: [
      "Raven Drop Earrings", "Dark Cascade", "Gothic Pearl Drops", "Noir Statement Earrings",
      "Shadowed Luxe Drops", "Midnight Chain Earrings", "Dark Angel Wings", "Mystic Stone Drops",
      "Black Silk Earrings", "Gothic Dangle", "Edgy Pearl Drops", "Shadow Crown Earrings",
      "Noir Luxe Chandelier", "Dark Star Drops", "Mystic Whisper", "Midnight Pearl Earrings",
      "Shadowed Grace", "Raven's Song Drops", "Dark Elegance", "Gothic Shimmer",
    ],
    bracelet: [
      "Shadow Chain Wrap", "Dark Luxe Cuff", "Noir Pearl Bracelet", "Gothic Link Band",
      "Midnight Chain Bracelet", "Edgy Stone Wrap", "Mystic Pearl Cuff", "Raven Wing Band",
      "Shadowed Grace Wrap", "Dark Elegance Chain", "Black Pearl Link", "Gothic Soul Band",
      "Noir Dream Bracelet", "Shadow King Cuff", "Mystique Chain Wrap", "Dark Crown Jewel",
    ],
    anklet: [
      "Midnight Foot Chain", "Dark Luxe Anklet", "Shadow Pearl String", "Gothic Ankle Chain",
      "Noir Dainty Link", "Edgy Dark Strand", "Mystic Pearl Anklet", "Raven Charm Chain",
      "Shadowed Soul Anklet", "Dark Grace Strand", "Black Pearl Link", "Gothic Whisper Chain",
    ],
  },
  y2k: {
    necklace: [
      "Celestial Dream Pendant", "Star Burst Necklace", "Cosmic Soul Chain", "Y2K Glitter Strand",
      "Moon & Star Pendant", "Retro Charm Necklace", "Butterfly Luxe Chain", "Glam Star Pendant",
      "Cyber Glam Necklace", "Zodiac Whisper Chain", "Digital Star Pendant", "Nostalgic Glam String",
      "Retro Pearl Pendant", "Star Galaxy Necklace", "Y2K Soul Chain", "Cosmic Glitter Strand",
      "Butterfly Dream Pendant", "Cyber Star Necklace", "Glam Zodiac Chain", "Nostalgic Pearl Pendant",
    ],
    ring: [
      "Celestial Star Ring", "Y2K Glam Band", "Moon Phase Ring", "Butterfly Statement Ring",
      "Cyber Glitter Ring", "Retro Pearl Ring", "Star Burst Band", "Cosmic Dream Ring",
      "Zodiac Power Ring", "Glam Crown Ring", "Nostalgic Pearl Band", "Y2K Soul Ring",
      "Digital Luxe Band", "Star Goddess Ring", "Butterfly Glam Ring", "Retro Cosmic Band",
    ],
    earrings: [
      "Star Drop Earrings", "Celestial Glam", "Y2K Pearl Drops", "Moon Phase Earrings",
      "Butterfly Statement", "Cyber Chain Earrings", "Retro Pearl Dangles", "Nostalgic Star Drops",
      "Zodiac Glitter Earrings", "Cosmic Shimmer", "Glam Pearl Drops", "Y2K Dream Earrings",
      "Digital Luxe Chandelier", "Star Burst Drops", "Butterfly Luxe Earrings", "Retro Cosmic Drops",
    ],
    bracelet: [
      "Y2K Charm Bracelet", "Celestial Link Band", "Star Burst Wrap", "Cosmic Pearl Cuff",
      "Moon Phase Bracelet", "Butterfly Glam Cuff", "Retro Star Chain", "Cyber Glitter Band",
      "Nostalgic Pearl Wrap", "Zodiac Power Cuff", "Glam Dream Bracelet", "Y2K Soul Chain",
      "Digital Luxe Wrap", "Star Galaxy Cuff", "Butterfly Cosmic Bracelet", "Retro Glam Link",
    ],
    anklet: [
      "Y2K Star Anklet", "Celestial Charm String", "Moon Phase Chain", "Cosmic Pearl Link",
      "Butterfly Luxe Anklet", "Retro Star Strand", "Cyber Glam Chain", "Zodiac Dream Anklet",
      "Nostalgic Pearl String", "Glam Shimmer Anklet", "Digital Luxe Link", "Y2K Soul Chain",
    ],
  },
  "girly-pop": {
    necklace: [
      "Pearl Dreams Pendant", "Glam Girl Necklace", "Dainty Luxe Strand", "Pink Pearl Chain",
      "Soft Glamour Pendant", "Sweetie Pie Necklace", "It Girl Strand", "Romantic Pearl Pendant",
      "Darling Luxe Chain", "Princess Pearl Necklace", "Girly Glamour Strand", "Cute Pearl Pendant",
      "Dainty Darling Chain", "Luxe Romance Necklace", "Girl Boss Pearl", "Sweet Elegance Pendant",
      "Glam Pearl String", "Girly Soul Necklace", "Romantic Luxe Chain", "Precious Pearls Pendant",
    ],
    ring: [
      "Pearl Halo Ring", "Glam Girl Crown", "Pink Pearl Band", "Dainty Diamond Ring",
      "Romantic Pearl Ring", "It Girl Crown", "Cute Pearl Band", "Sweet Elegance Ring",
      "Darling Pearl Ring", "Luxe Pink Band", "Girly Glamour Ring", "Princess Pearl Crown",
      "Soft Glam Band", "Romantic Luxe Ring", "Girl Boss Pearl", "Precious Gem Ring",
    ],
    earrings: [
      "Pearl Drop Earrings", "Glam Girl Dangles", "Pink Pearl Drops", "Romantic Pearl Earrings",
      "Dainty Luxe Chandelier", "It Girl Drops", "Cute Pearl Earrings", "Sweet Darling Drops",
      "Girly Glamour Earrings", "Princess Pearl Dangles", "Soft Glam Drops", "Romantic Luxe Earrings",
      "Girl Boss Pearls", "Precious Gem Drops", "Darling Pearl Earrings", "Luxe Pink Drops",
    ],
    bracelet: [
      "Pearl Love Bracelet", "Glam Girl Cuff", "Pink Pearl Wrap", "Dainty Luxe Cuff",
      "Romantic Pearl Bracelet", "It Girl Chain", "Cute Pearl Bracelet", "Sweet Elegance Wrap",
      "Girly Glamour Cuff", "Princess Pearl Bracelet", "Soft Glam Wrap", "Girl Boss Pearls",
      "Romantic Luxe Bracelet", "Precious Gem Cuff", "Darling Pearl Wrap", "Luxe Pink Bracelet",
    ],
    anklet: [
      "Pearl Luxe Anklet", "Glam Girl Strand", "Pink Pearl Chain", "Dainty Darling Anklet",
      "Romantic Pearl String", "It Girl Ankle Chain", "Cute Pearl Anklet", "Sweet Elegance Chain",
      "Girly Glamour Strand", "Princess Pearl Anklet", "Soft Glam Chain", "Girl Boss Strand",
    ],
  },
  boho: {
    necklace: [
      "Infinity Love Pendant", "Bohemian Soul Necklace", "Celestial Wanderer Chain", "Free Spirit Strand",
      "Ocean Wave Pendant", "Dreamy Boho Necklace", "Wanderlust Chain", "Earth Angel Pendant",
      "Mystical Pearl String", "Cosmic Nomad Necklace", "Ethereal Flow Chain", "Spiritual Soul Pendant",
      "Bohemian Heart Necklace", "Desert Bloom Chain", "Free Wanderer Pendant", "Ocean Soul String",
      "Dreamy Cosmic Necklace", "Spiritual Pearl Chain", "Wanderer's Grace Pendant", "Earth Magic Necklace",
    ],
    ring: [
      "Infinity Boho Ring", "Wanderlust Crown", "Free Spirit Band", "Celestial Nomad Ring",
      "Ocean Pearl Ring", "Dreamy Spiritual Ring", "Bohemian Soul Band", "Earth Angel Ring",
      "Cosmic Wanderer Ring", "Mystical Flow Band", "Ethereal Grace Ring", "Soul Seeker",
      "Nomadic Pearl Ring", "Desert Bloom Ring", "Free Traveler Band", "Ocean Nomad Ring",
    ],
    earrings: [
      "Boho Pearl Drops", "Wanderlust Dangles", "Free Spirit Earrings", "Celestial Nomad Drops",
      "Ocean Wave Earrings", "Dreamy Spiritual Drops", "Bohemian Soul Dangles", "Earth Angel Drops",
      "Cosmic Wanderer Earrings", "Mystical Pearl Drops", "Ethereal Grace Earrings", "Soul Journey Drops",
      "Spiritual Pearl Dangles", "Desert Bloom Drops", "Free Traveler Earrings", "Ocean Soul Dangles",
    ],
    bracelet: [
      "Boho Infinity Cuff", "Wanderlust Pearl Wrap", "Free Spirit Bracelet", "Celestial Nomad Band",
      "Ocean Love Bracelet", "Dreamy Spiritual Cuff", "Bohemian Soul Wrap", "Earth Angel Bracelet",
      "Cosmic Flow Cuff", "Mystical Pearl Bracelet", "Ethereal Wanderer Wrap", "Soul Seeker Bracelet",
      "Spiritual Travel Band", "Desert Bloom Cuff", "Free Nomad Wrap", "Ocean Pearl Bracelet",
    ],
    anklet: [
      "Boho Infinity Anklet", "Wanderlust Pearl String", "Free Spirit Strand", "Celestial Nomad Chain",
      "Ocean Love Anklet", "Dreamy Spiritual Anklet", "Bohemian Soul Chain", "Earth Angel Strand",
      "Cosmic Wanderer Anklet", "Mystical Pearl Chain", "Ethereal Grace Anklet", "Soul Journey Strand",
    ],
  },
  cottagecore: {
    necklace: [
      "Enchanted Garden Pendant", "Cottage Dream Necklace", "Whimsical Pearl Chain", "Timeless Elegance Strand",
      "Vintage Rose Pendant", "Fairytale Luxe Necklace", "Garden Magic Chain", "Old Money Pendant",
      "Romantic Cottage String", "Enchanted Luxe Necklace", "Whimsy & Grace Chain", "Heritage Pearl Pendant",
      "Storybook Pearl Necklace", "Garden Whisper Chain", "Elegant Dreamer Pendant", "Vintage Charm Necklace",
      "Fairytale Romance Chain", "Cottagecore Soul Pendant", "Timeless Magic Necklace", "Enchanted Pearl String",
    ],
    ring: [
      "Cottagecore Crown", "Garden Magic Ring", "Enchanted Pearl Band", "Timeless Elegance Ring",
      "Vintage Rose Ring", "Fairytale Luxe Band", "Whimsical Dream Ring", "Old Money Crown",
      "Romantic Pearl Ring", "Heritage Elegance Band", "Storybook Pearl Ring", "Enchanted Soul",
      "Garden Whisper Ring", "Elegant Heritage Band", "Vintage Magic Ring", "Fairytale Romance",
    ],
    earrings: [
      "Garden Pearl Drops", "Cottagecore Luxe Earrings", "Enchanted Dangles", "Timeless Pearl Drops",
      "Vintage Rose Earrings", "Fairytale Dream Drops", "Whimsical Pearl Earrings", "Old Money Drops",
      "Romantic Luxe Dangles", "Heritage Pearl Earrings", "Storybook Magic Drops", "Enchanted Soul Earrings",
      "Garden Whisper Drops", "Elegant Dreamer Earrings", "Vintage Charm Drops", "Fairytale Pearl Dangles",
    ],
    bracelet: [
      "Cottagecore Pearl Cuff", "Garden Magic Wrap", "Enchanted Luxe Bracelet", "Timeless Pearl Cuff",
      "Vintage Rose Bracelet", "Fairytale Dream Wrap", "Whimsical Pearl Bracelet", "Old Money Cuff",
      "Romantic Elegance Wrap", "Heritage Pearl Bracelet", "Storybook Magic Cuff", "Enchanted Garden Wrap",
      "Garden Whisper Bracelet", "Elegant Heritage Cuff", "Vintage Charm Wrap", "Fairytale Luxe Bracelet",
    ],
    anklet: [
      "Cottagecore Garden Anklet", "Enchanted Pearl String", "Timeless Luxe Ankle Chain", "Vintage Rose Anklet",
      "Fairytale Dream Chain", "Whimsical Pearl Anklet", "Old Money Strand", "Romantic Pearl Chain",
      "Heritage Pearl Anklet", "Storybook Magic String", "Enchanted Soul Anklet", "Garden Whisper Chain",
    ],
  },
};

// Product descriptions for each type
const productDescriptions = {
  necklace: [
    "Elegant pendant necklace featuring delicate gold chain. Perfect for layering or wearing standalone. Catches light beautifully with every movement.",
    "Luxurious necklace with carefully selected materials. Designed to elevate any moment with understated sophistication.",
    "Timeless pendant necklace that brings coastal elegance to your everyday. A piece that makes you feel like the main character.",
    "Dainty gold necklace with intricate details. Crafted to sparkle like ocean reflections at golden hour.",
  ],
  ring: [
    "Statement ring that speaks to your unique aesthetic. Comfortable to wear and absolutely stunning on.",
    "Artistic ring design merging luxury with expression. Perfect for those who appreciate refined jewelry.",
    "Elegant band ring that complements any look. A signature piece for everyday luxury.",
    "Sculptural ring with minimalist design. An heirloom-worthy piece that never goes out of style.",
  ],
  earrings: [
    "Delicate drop earrings that dance with every turn of your head. Ethereal and timeless.",
    "Statement earrings that frame your face beautifully. Perfect for those who love dainty elegance.",
    "Chandelier earrings catching light like ocean diamonds. An instant vibe upgrade.",
    "Minimal studs that work for any occasion. Small but mighty confidence boosters.",
  ],
  bracelet: [
    "Stackable bracelet that works perfectly alone or with others. Brings timeless beauty to your wrist.",
    "Delicate cuff bracelet with luxurious details. Designed for those who appreciate refined accessories.",
    "Pearl-adorned bracelet with gold accents. The perfect dainty piece to complete your look.",
    "Wrap bracelet that adjusts to your wrist. Elegant simplicity at its finest.",
  ],
  anklet: [
    "Delicate ankle chain for those who love dainty details. Perfect for beach vibes or everyday elegance.",
    "Minimal anklet that adds just the right amount of sparkle. A subtle luxury touch.",
    "Pearl-adorned foot chain catching light beautifully. For the girl who serves looks everywhere.",
    "Charm anklet with celestial or nature-inspired details. A unique piece that's all you.",
  ],
};

// Generate products for each category
function generateProducts(): Product[] {
  const products: Product[] = [];
  const categories: AestheticCategory[] = ["grunge", "y2k", "girly-pop", "boho", "cottagecore"];
  const productTypes: ProductType[] = ["necklace", "ring", "earrings", "bracelet", "anklet"];

  let productId = 1;

  categories.forEach((category) => {
    productTypes.forEach((type) => {
      // Generate 50 products per category/type combination
      for (let i = 0; i < 50; i++) {
        const names = productNames[category][type];
        const descriptions = productDescriptions[type];

        const basePrice = {
          necklace: 3500,
          ring: 4000,
          earrings: 2800,
          bracelet: 2500,
          anklet: 1800,
        }[type];

        // Add variation to prices (+/- 30%)
        const priceVariation = basePrice + (Math.random() * 0.6 - 0.3) * basePrice;
        const price = Math.round(priceVariation / 100) * 100; // Round to nearest 100

        products.push({
          id: `prod_${category}_${type}_${i + 1}`,
          name: names[i % names.length],
          description: descriptions[i % descriptions.length],
          price: price,
          images: [getRandomImage()],
          category: category,
          productType: type,
          inStock: true,
          featured: i < 3,
          priceId: `price_${category}_${type}_${i + 1}`,
        });

        productId++;
      }
    });
  });

  return products;
}

export const products: Product[] = generateProducts();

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
