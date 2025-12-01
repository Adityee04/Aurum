import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Sparkles, Heart, Leaf, Globe, Users, Star } from "lucide-react";

import oceanImage from "@assets/generated_images/dusky_sunset_beach_ocean_aesthetic.png";
import heroBackground from "@assets/generated_images/elegant_ocean_luxury_background.png";

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const storyRef = useRef<HTMLElement>(null);
  const storyInView = useInView(storyRef, { once: true, margin: "-100px" });

  const valuesRef = useRef<HTMLElement>(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" });

  const values = [
    {
      icon: Sparkles,
      title: "Oceanic Elegance",
      description: "Inspired by dusky sunsets and ethereal waves, each design captures timeless coastal beauty.",
    },
    {
      icon: Heart,
      title: "Luminous Luxury",
      description: "Dainty gold jewelry that gleams like light on ocean water, elevating every moment.",
    },
    {
      icon: Sparkles,
      title: "Handcrafted Grace",
      description: "Every piece is crafted with soul and precision, ensuring heirloom quality and uniqueness.",
    },
    {
      icon: Globe,
      title: "Conscious Beauty",
      description: "We're committed to ethical creation and sustainable practices in every piece we craft.",
    },
  ];

  const stats = [
    { number: "2000+", label: "Happy Customers" },
    { number: "500+", label: "Unique Designs" },
    { number: "5", label: "Aesthetic Vibes" },
    { number: "100%", label: "Handcrafted" },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <div ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-background z-10" />
          <img
            src={heroBackground}
            alt="Nature background"
            className="w-full h-full object-cover scale-110"
          />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-20 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-6 inline-flex"
          >
            <div className="w-20 h-20 rounded-full bg-gold-gradient flex items-center justify-center">
              <span className="font-serif text-3xl font-bold text-gold-900">Au</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-display text-xl md:text-2xl italic text-gold-300"
          >
            "For Whatever You Wanna Serve"
          </motion.p>
        </motion.div>
      </div>

      <section ref={storyRef} className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-6">
                Where Ocean Meets
                <br />
                <span className="font-medium">Elegance</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  At Aurum, our inspiration flows from the ethereal beauty of dusky sunset beaches and ocean 
                  vibes. We imagine the gentle flow of waves, the luminous glow of gold catching light on water, 
                  and that peaceful feeling of standing at the ocean's edge. We transform these coastal moments 
                  into dainty, timeless jewelry that gives you main character energy every single day.
                </p>
                <p>
                  Each piece is a little bit of magic, designed to capture that oceanic elegance and bring it 
                  into your everyday moments. Whether you're creating a mood, expressing your vibe, or just wanting 
                  to feel like the main character – you're not just buying jewelry; you're investing in a feeling, 
                  a persona, an entire aesthetic.
                </p>
                <p>
                  Our name "Aurum" comes from the Latin word for gold, and our logo "Au" is its chemical symbol. 
                  It represents the intrinsic value, timelessness, and precious elegance we infuse into every piece we create.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src={oceanImage}
                  alt="Ocean sunset inspiration"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={storyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -bottom-6 -right-6 left-12 bg-card border border-card-border rounded-xl p-6 shadow-lg"
              >
                <p className="font-display text-lg italic text-foreground">
                  "Like gold gleaming on ocean waves, our jewelry is timeless, luminous, 
                  and eternally beautiful."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={valuesRef} className="py-20 lg:py-32 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">
              Our Promise
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light">
              The Aurum Way
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">
              Our Impact
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light">
              Growing Together
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-serif text-4xl md:text-5xl font-medium text-primary mb-2">
                  {stat.number}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">
              Who We Serve
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4">
              Your Tribe, Our Jewelry
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Aurum is crafted for the bold, the creative, and the authentically individual.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: Users, title: "Gen Z & Millennials", desc: "Seeking authenticity and self-expression" },
              { icon: Star, title: "Cosplayers", desc: "Elevating characters with fantasy accessories" },
              { icon: Sparkles, title: "Fashion Enthusiasts", desc: "Trendsetters who covet distinctive designs" },
              { icon: Globe, title: "Content Creators", desc: "Influencers requiring striking, shareable pieces" },
              { icon: Heart, title: "Unique Accessory Lovers", desc: "Those who appreciate bespoke artistry" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background rounded-xl p-6 border border-border text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.main>
  );
}
