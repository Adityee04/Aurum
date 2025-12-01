import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { categoryLabels, categoryDescriptions } from "@/lib/products";
import type { AestheticCategory } from "@shared/schema";

import grungeNecklace from "@assets/generated_images/grunge_chunky_chain_necklace.png";
import y2kClips from "@assets/generated_images/y2k_butterfly_hair_clips.png";
import girlyNecklace from "@assets/generated_images/girly_pop_heart_necklace.png";
import bohoBracelet from "@assets/generated_images/boho_charm_layered_bracelet.png";
import fairyTiara from "@assets/generated_images/fairy_tiara_headpiece.png";

const aesthetics: { category: AestheticCategory; image: string; color: string }[] = [
  { category: "grunge", image: grungeNecklace, color: "from-zinc-900/80 to-zinc-800/60" },
  { category: "y2k", image: y2kClips, color: "from-pink-500/80 to-purple-500/60" },
  { category: "girly-pop", image: girlyNecklace, color: "from-rose-400/80 to-pink-300/60" },
  { category: "boho", image: bohoBracelet, color: "from-amber-600/80 to-orange-500/60" },
  { category: "cottagecore", image: fairyTiara, color: "from-green-600/80 to-emerald-500/60" },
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
            className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4"
          >
            Your Vibe, Your Style
          </motion.span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4">
            Serving Every Aesthetic
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            No matter your vibe, Aurum has something that screams "you." 
            From grunge to cottagecore, we've got you covered.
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
                  <div className={`absolute inset-0 bg-gradient-to-t ${aesthetic.color} z-10 group-hover:opacity-90 transition-opacity`} />
                  <img
                    src={aesthetic.image}
                    alt={categoryLabels[aesthetic.category]}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 text-white">
                    <h3 className="font-serif text-lg md:text-xl font-medium mb-1">
                      {categoryLabels[aesthetic.category]}
                    </h3>
                    <p className="text-xs md:text-sm text-white/80 line-clamp-2">
                      {categoryDescriptions[aesthetic.category]}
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
