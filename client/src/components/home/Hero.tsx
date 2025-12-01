import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";

import leafNecklace from "@assets/generated_images/nature-inspired_gold_leaf_necklace.png";
import branchEarrings from "@assets/generated_images/organic_branch_wire_earrings.png";
import geodeRing from "@assets/generated_images/geode_crystal_statement_ring.png";
import heroBackground from "@assets/stock_images/nature_background_mo_e122ce46.jpg";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const backgroundY = useTransform(scrollY, [0, 500], [0, 150]);
  const contentY = useTransform(scrollY, [0, 500], [0, -50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-title",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" }
      );
      gsap.fromTo(
        ".hero-subtitle",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: "power3.out" }
      );
      gsap.fromTo(
        ".hero-slogan",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.7, ease: "power3.out" }
      );
      gsap.fromTo(
        ".hero-cta",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.9, ease: "power3.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-background z-10" />
        <img
          src={heroBackground}
          alt="Nature background"
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      <motion.div
        className="absolute top-20 left-[10%] w-24 h-24 md:w-32 md:h-32 z-20"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <img
          src={leafNecklace}
          alt="Floating jewelry"
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-[8%] w-20 h-20 md:w-28 md:h-28 z-20"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -3, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <img
          src={branchEarrings}
          alt="Floating earrings"
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-[15%] w-16 h-16 md:w-24 md:h-24 z-20"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <img
          src={geodeRing}
          alt="Floating ring"
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-30 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.div
          className="mb-8 inline-flex items-center justify-center"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <div className="relative w-24 h-24 md:w-32 md:h-32">
            <motion.div
              className="absolute inset-0 rounded-full bg-gold-gradient"
              animate={{
                boxShadow: [
                  "0 0 30px rgba(212, 168, 74, 0.4)",
                  "0 0 60px rgba(212, 168, 74, 0.6)",
                  "0 0 30px rgba(212, 168, 74, 0.4)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-4xl md:text-5xl font-bold text-gold-900">
                Au
              </span>
            </div>
          </div>
        </motion.div>

        <h1 className="hero-title font-serif text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight">
          Crafting Your Vibe,
          <br />
          <span className="font-medium">One Piece at a Time</span>
        </h1>

        <p className="hero-subtitle text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-4">
          Handmade jewelry inspired by nature's magic, designed for your 
          self-expression and style
        </p>

        <p className="hero-slogan font-display text-xl md:text-2xl italic text-gold-300 mb-8">
          "For Whatever You Wanna Serve"
        </p>

        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-gold-500 hover:bg-gold-600 text-gold-900 font-medium px-8"
            asChild
          >
            <Link href="/shop" data-testid="button-shop-now">
              <Sparkles className="w-4 h-4 mr-2" />
              Shop Collection
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
            asChild
          >
            <Link href="/about" data-testid="button-our-story">
              Our Story
            </Link>
          </Button>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-white/60"
        >
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
