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
import corsetChoker from "@assets/grunge_necklace_0.jpeg";
import wingsCross from "@assets/grunge_necklace_1.jpeg";
import batWing from "@assets/grunge_necklace_2.jpeg";
import stoneNecklace from "@assets/grunge_necklace_3.jpeg";
import bowChoker from "@assets/grunge_necklace_4.jpeg";
import gardenChain from "@assets/grunge_necklace_5.jpeg";

// Grunge Goth Earring Images
import skullCameo from "@assets/grunge_earring_0.jpeg";
import spiderEarring from "@assets/grunge_earring_1.jpeg";
import goldCircle from "@assets/grunge_earring_2.jpeg";
import heartSpike from "@assets/grunge_earring_3.jpeg";
import scissorEarring from "@assets/grunge_earring_4.jpeg";
import starHoop from "@assets/grunge_earring_5.jpeg";

// Grunge Goth Ring Images
import ornateRing from "@assets/grunge_ring_0.jpeg";
import wingedRing from "@assets/grunge_ring_1.jpeg";
import heartRing from "@assets/grunge_ring_2.jpeg";
import scrollRing from "@assets/grunge_ring_3.jpeg";
import shieldRing from "@assets/grunge_ring_4.jpeg";
import crystalSpiderRing from "@assets/grunge_ring_5.jpeg";
import redCrystalRing from "@assets/grunge_ring_6.jpeg";
import silverRingSet from "@assets/grunge_ring_7.jpeg";

// Grunge Goth Bracelet Images
import strapsBracelet from "@assets/grunge_bracelet_0.jpeg";
import skullStudBracelet from "@assets/grunge_bracelet_1.jpeg";
import blackBraidedBracelet from "@assets/grunge_bracelet_2.jpeg";
import studSpikedBracelet from "@assets/grunge_bracelet_3.jpeg";
import yinYangCrossBracelet from "@assets/grunge_bracelet_4.jpeg";

// Grunge Goth Headpiece Images
import demonHornsHeadpiece from "@assets/grunge_headpiece_0.jpeg";
import skullStudHat from "@assets/grunge_headpiece_1.jpeg";
import redSpikeCrown from "@assets/grunge_headpiece_2.jpeg";
import beretHeadpiece from "@assets/grunge_headpiece_3.jpeg";
import spikeHeadband from "@assets/grunge_headpiece_4.jpeg";
import spiderHairClaw from "@assets/grunge_headpiece_5.jpeg";
import featherHeadband from "@assets/grunge_headpiece_6.jpeg";
import batWingCirclet from "@assets/grunge_headpiece_7.jpeg";
import spiderHairpin from "@assets/grunge_headpiece_8.jpeg";

// Formal & Chic Necklace Images
import silverCameoChoker from "@assets/formal_necklace_0.jpeg";
import goldTassel from "@assets/formal_necklace_1.jpeg";
import goldDropPearl from "@assets/formal_necklace_2.jpeg";
import doubleLayerSnake from "@assets/formal_necklace_3.jpeg";
import goldWaveChoker from "@assets/formal_necklace_4.jpeg";
import bridalEpaulettes from "@assets/formal_necklace_5.jpeg";
import beachStarfish from "@assets/formal_necklace_6.jpeg";
import pearlNecklaceClassic from "@assets/formal_necklace_7.jpeg";
import pearlTwistedChoker from "@assets/formal_necklace_8.jpeg";

// Formal & Chic Earring Images
import goldLeafPearlDrop from "@assets/formal_earrings_0.jpeg";
import twistedGoldHoops from "@assets/formal_earrings_1.jpeg";
import simplePearlDrop from "@assets/formal_earrings_2.jpeg";
import leafChandelierDrop from "@assets/formal_earrings_3.jpeg";
import flowerStudEarrings from "@assets/formal_earrings_4.jpeg";
import goldFringeTassel from "@assets/formal_earrings_5.jpeg";
import goldThreaderEarrings from "@assets/formal_earrings_6.jpeg";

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
  "grunge_earrings_6": skullCameo,
  "grunge_earrings_7": spiderEarring,
  "grunge_earrings_8": goldCircle,
  "grunge_earrings_9": heartSpike,
  "grunge_earrings_10": scissorEarring,
  "grunge_earrings_11": starHoop,
  "grunge_rings_12": ornateRing,
  "grunge_rings_13": wingedRing,
  "grunge_rings_14": heartRing,
  "grunge_rings_15": scrollRing,
  "grunge_rings_16": shieldRing,
  "grunge_rings_17": crystalSpiderRing,
  "grunge_rings_18": redCrystalRing,
  "grunge_rings_19": silverRingSet,
  "grunge_bracelets_20": strapsBracelet,
  "grunge_bracelets_21": skullStudBracelet,
  "grunge_bracelets_22": blackBraidedBracelet,
  "grunge_bracelets_23": studSpikedBracelet,
  "grunge_bracelets_24": yinYangCrossBracelet,
  "grunge_headpiece_25": demonHornsHeadpiece,
  "grunge_headpiece_26": skullStudHat,
  "grunge_headpiece_27": redSpikeCrown,
  "grunge_headpiece_28": beretHeadpiece,
  "grunge_headpiece_29": spikeHeadband,
  "grunge_headpiece_30": spiderHairClaw,
  "grunge_headpiece_31": featherHeadband,
  "grunge_headpiece_32": batWingCirclet,
  "grunge_headpiece_33": spiderHairpin,
  "formal_necklace_34": silverCameoChoker,
  "formal_necklace_35": goldTassel,
  "formal_necklace_36": goldDropPearl,
  "formal_necklace_37": doubleLayerSnake,
  "formal_necklace_38": goldWaveChoker,
  "formal_necklace_39": bridalEpaulettes,
  "formal_necklace_40": beachStarfish,
  "formal_necklace_41": pearlNecklaceClassic,
  "formal_necklace_42": pearlTwistedChoker,
  "formal_earrings_43": goldLeafPearlDrop,
  "formal_earrings_44": twistedGoldHoops,
  "formal_earrings_45": simplePearlDrop,
  "formal_earrings_46": leafChandelierDrop,
  "formal_earrings_47": flowerStudEarrings,
  "formal_earrings_48": goldFringeTassel,
  "formal_earrings_49": goldThreaderEarrings,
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

  // GRUNGE GOTH - EARRINGS
  { category: "grunge", type: "earrings", name: "Skull Cameo Drop", price: 820, desc: "Ornate vintage skull cameo earrings with antique brass caps" },
  { category: "grunge", type: "earrings", name: "Spider Web Charm", price: 650, desc: "Delicate spider earrings with blue stone accents on chain" },
  { category: "grunge", type: "earrings", name: "Celestial Gold Hoop", price: 750, desc: "Gold circular hoop drop earrings with dark stone centerpiece" },
  { category: "grunge", type: "earrings", name: "Heart Spike Chandelier", price: 920, desc: "Silver heart-shaped earrings with dangling metal spike accents" },
  { category: "grunge", type: "earrings", name: "Gothic Scissor Drop", price: 680, desc: "Antique silver scissor-shaped dangle earrings with ornate handles" },
  { category: "grunge", type: "earrings", name: "Star Chain Hoop", price: 780, desc: "Black metal hoop earrings with star and spike chain dangles" },

  // GRUNGE GOTH - RINGS
  { category: "grunge", type: "rings", name: "Gothic Cross Shield Ring", price: 1200, desc: "Ornate silver ring with intricate cross and gothic patterns" },
  { category: "grunge", type: "rings", name: "Winged Hand Ring", price: 950, desc: "Sculptural ring featuring detailed feathered wings" },
  { category: "grunge", type: "rings", name: "Dark Heart Statement Ring", price: 1100, desc: "Bold sculptural heart-shaped ring with gothic aesthetic" },
  { category: "grunge", type: "rings", name: "Ornate Scroll Band Ring", price: 1350, desc: "Wide silver band ring with elaborate scrollwork details" },
  { category: "grunge", type: "rings", name: "Shield Cross Ring", price: 1250, desc: "Protective shield-inspired ring with ornate cross motifs" },
  { category: "grunge", type: "rings", name: "Red Crystal Spider Ring", price: 1050, desc: "Adjustable ring with dark red crystal accents and spider design" },
  { category: "grunge", type: "rings", name: "Multistone Heart Ring Set", price: 1400, desc: "Stackable ring collection with red crystals and gothic symbols" },
  { category: "grunge", type: "rings", name: "Silver Serpent Ring Set", price: 1500, desc: "Collection featuring snake, moon, dragon and winged rings in silver" },

  // GRUNGE GOTH - BRACELETS
  { category: "grunge", type: "bracelets", name: "Leather Strap Stack Bracelet", price: 850, desc: "Multi-strand black leather bracelets with metal oval studs and ornaments" },
  { category: "grunge", type: "bracelets", name: "Skull Spike Studded Bracelet", price: 920, desc: "Stacked bracelets with silver skulls and metallic spike accents" },
  { category: "grunge", type: "bracelets", name: "Black Braided Charm Bracelet", price: 780, desc: "Braided black leather with skull and spike charm details" },
  { category: "grunge", type: "bracelets", name: "Pyramid Stud Leather Bracelet", price: 1050, desc: "Multiple black leather bands with cross and pyramid studs" },
  { category: "grunge", type: "bracelets", name: "Yin Yang Cross Charm Bracelet", price: 920, desc: "Black cord bracelets with yin-yang circle and gothic cross charms" },

  // GRUNGE GOTH - HEADPIECES
  { category: "grunge", type: "headpiece", name: "Demon Horns Headpiece", price: 2200, desc: "Dramatic white headpiece with black demon horns, skull crown, and winged face charms" },
  { category: "grunge", type: "headpiece", name: "Skull Study Hat", price: 1650, desc: "Black fedora-style hat with skull design and dangling chain accents" },
  { category: "grunge", type: "headpiece", name: "Red Spike Crown Tiara", price: 1950, desc: "Blood-red spike crown with dangling chains and gothic aesthetic" },
  { category: "grunge", type: "headpiece", name: "Black Beret Headpiece", price: 1200, desc: "Elegant black beret with safety pin detail and chain accent" },
  { category: "grunge", type: "headpiece", name: "Spike Crown Headband", price: 1450, desc: "Black spike studded headband with gothic pointed design" },
  { category: "grunge", type: "headpiece", name: "Spider Hair Claw", price: 850, desc: "Black spider-shaped hair claw clip with sculpted legs" },
  { category: "grunge", type: "headpiece", name: "Feather Gothic Headband", price: 1550, desc: "Black velvet headband with ornate gothic bow and dangling beads" },
  { category: "grunge", type: "headpiece", name: "Bat Wing Circlet Crown", price: 1800, desc: "Delicate silver circlet with bat skull pendant and beaded strands" },
  { category: "grunge", type: "headpiece", name: "Spider Hair Pins", price: 750, desc: "Pair of silver spider-shaped hair pins with detailed sculpting" },

  // FORMAL & CHIC - NECKLACES
  { category: "formal", type: "necklace", name: "Silver Cameo Choker", price: 1800, desc: "Elegant silver choker with vintage cameo pendant and delicate chain" },
  { category: "formal", type: "necklace", name: "Gold Tassel Drop", price: 2100, desc: "Luxe two-tone gold tassel necklace with pearl accents and geometric design" },
  { category: "formal", type: "necklace", name: "Gold Pearl Lariat", price: 1950, desc: "Sophisticated gold chain with pearl drop and adjustable lariat style" },
  { category: "formal", type: "necklace", name: "Double Layer Snake Chain", price: 1750, desc: "Statement layered choker with snake chain detailing and gold bar pendant" },
  { category: "formal", type: "necklace", name: "Gold Wave Choker", price: 1600, desc: "Smooth gold wave choker with minimalist elegant aesthetic" },
  { category: "formal", type: "necklace", name: "Bridal Epaulettes", price: 2400, desc: "Dramatic shoulder piece with pearl strands and rhinestone details for special occasions" },
  { category: "formal", type: "necklace", name: "Beach Star Necklace", price: 1850, desc: "Gold chain with natural pearl beads and gold starfish charm pendant" },
  { category: "formal", type: "necklace", name: "Classic Pearl Strand", price: 1700, desc: "Timeless graduated pearl necklace with elegant closure" },
  { category: "formal", type: "necklace", name: "Twisted Pearl Choker", price: 1900, desc: "Sophisticated twisted pearl design choker in lustrous white and grey tones" },

  // FORMAL & CHIC - EARRINGS
  { category: "formal", type: "earrings", name: "Gold Leaf Pearl Drop", price: 1400, desc: "Elegant gold leaf-shaped earrings with lustrous pearl drops" },
  { category: "formal", type: "earrings", name: "Twisted Gold Hoops", price: 1200, desc: "Chunky twisted gold hoop earrings for sophisticated occasions" },
  { category: "formal", type: "earrings", name: "Simple Pearl Drop", price: 1100, desc: "Timeless classic pearl drop earrings with gold accents" },
  { category: "formal", type: "earrings", name: "Leaf Chandelier Drop", price: 1550, desc: "Multi-tier leaf-shaped cascade earrings with luxe detailing" },
  { category: "formal", type: "earrings", name: "Flower Stud Earrings", price: 1250, desc: "Delicate gold flower blossom studs in metallic finish" },
  { category: "formal", type: "earrings", name: "Gold Fringe Tassel", price: 1450, desc: "Dramatic gold chain fringe earrings with flowing tassel effect" },
  { category: "formal", type: "earrings", name: "Gold Threader Earrings", price: 1300, desc: "Modern wavy gold threader earrings with minimalist elegance" },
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
