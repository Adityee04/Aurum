import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import type { AestheticCategory } from "@shared/schema";

import serpentRing from "@assets/generated_images/elegant_gold_serpent_ring.png";
import starPendant from "@assets/generated_images/gold_star_pendant_necklace.png";
import haloRing from "@assets/generated_images/pearl_halo_gold_ring.png";
import infinityPendant from "@assets/generated_images/gold_infinity_pearl_pendant.png";
import pearlNecklace from "@assets/generated_images/elegant_pearl_necklace.png";

const aesthetics: { category: AestheticCategory; image: string; color: string; title: string; desc: string }[] = [
  { category: "grunge", image: serpentRing, color: "from-slate-900/70 to-slate-800/50", title: "Grunge Goth", desc: "Dark & moody. Edgy curves. Not like other girls energy." },
  { category: "y2k", image: starPendant, color: "from-slate-700/70 to-slate-600/50", title: "Y2K Revival", desc: "Nostalgic. Celestial coded. It girl era vibes." },
  { category: "girly-pop", image: haloRing, color: "from-slate-600/70 to-slate-500/50", title: "Girly Pop", desc: "Soft luxury. Pearl girl. Main character moment." },
  { category: "boho", image: infinityPendant, color: "from-slate-700/70 to-slate-600/50", title: "Boho Wanderer", desc: "Free spirit. Ethereal & timeless. Travel mood." },
  { category: "cottagecore", image: pearlNecklace, color: "from-slate-800/70 to-slate-700/50", title: "Cottagecore Dream", desc: "Enchanted. Old money aesthetic. Whimsically elegant." },
];

export function AestheticCategories() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm uppercase tracking-widest text-gold-500 font-medium mb-4"
          >
            For Every Vibe
          </motion.span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4">
            Find Your Gold
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you're grunge-coded or cottagecore-dreaming, our collections celebrate 
            every side of you. Elegant jewelry that matches your energy.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {aesthetics.map((aesthetic, index) => (
            <motion.div
              key={aesthetic.category}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <Link href={`/shop?category=${aesthetic.category}`}>
                <motion.div
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid={`category-${aesthetic.category}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-t ${aesthetic.color} z-10 group-hover:opacity-80 transition-opacity`} />
                  <img
                    src={aesthetic.image}
                    alt={aesthetic.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 text-white">
                    <h3 className="font-serif text-lg md:text-xl font-medium mb-1">
                      {aesthetic.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white/85 line-clamp-2">
                      {aesthetic.desc}
                    </p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
