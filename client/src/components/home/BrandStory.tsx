import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Sparkles, Heart, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";

import oceanBackground from "@assets/generated_images/luxury_sunset_beach_landscape.png";

export function BrandStory() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  
  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const features = [
    {
      icon: Waves,
      title: "Ocean Inspired",
      description: "Ethereal designs flowing like dusky sunset waves on water",
    },
    {
      icon: Sparkles,
      title: "Luminous Beauty",
      description: "Gold catching light like ocean reflections at golden hour",
    },
    {
      icon: Heart,
      title: "Handcrafted Care",
      description: "Every piece cherished and crafted with oceanic soul",
    },
  ];

  return (
    <section ref={ref} className="py-20 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4"
            >
              Our Story
            </motion.span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-6">
              Where Ocean Meets
              <br />
              <span className="font-medium">Elegance</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              At Aurum, our inspiration flows from the ethereal beauty of the sea – imagine dusky 
              sunset beaches, the gentle flow of waves, and gold reflecting on ocean water. We 
              capture these luminous moments into dainty, timeless jewelry, giving you that 
              effortless luxury energy every single day.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Each piece is crafted with intention, designed to bring a touch of coastal elegance 
              to your life. Whether you're serving looks, living your best moments, or just wanting 
              to feel like the main character, Aurum is your golden moment made wearable.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button size="lg" asChild>
              <Link href="/about" data-testid="button-learn-more">
                Learn More About Us
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <motion.img
                style={{ y: imageY }}
                src={oceanBackground}
                alt="Ocean sunset inspiration"
                className="absolute inset-0 w-full h-[120%] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 right-12 bg-card border border-card-border rounded-xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center">
                  <span className="font-serif text-2xl font-bold text-gold-900">Au</span>
                </div>
                <div>
                  <p className="font-serif text-lg font-medium">Aurum</p>
                  <p className="text-sm text-muted-foreground">The Latin word for Gold</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground italic">
                "Like gold itself, our jewelry is crafted to be cherished, 
                enduring, and a beacon of beauty."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
