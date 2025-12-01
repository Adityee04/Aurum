import { Link } from "wouter";
import { motion } from "framer-motion";
import { Instagram, Twitter, Mail, MapPin, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { label: "All Jewelry", href: "/shop" },
      { label: "Necklaces", href: "/shop?type=necklace" },
      { label: "Earrings", href: "/shop?type=earrings" },
      { label: "Rings", href: "/shop?type=ring" },
      { label: "Bracelets", href: "/shop?type=bracelet" },
    ],
    aesthetics: [
      { label: "Cottagecore", href: "/shop?category=cottagecore" },
      { label: "Y2K", href: "/shop?category=y2k" },
      { label: "Grunge", href: "/shop?category=grunge" },
      { label: "Boho", href: "/shop?category=boho" },
      { label: "Girly Pop", href: "/shop?category=girly-pop" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
    ],
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/">
              <motion.div
                className="flex items-center gap-3 cursor-pointer mb-4"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center">
                  <span className="font-serif text-xl font-bold text-gold-900">
                    Au
                  </span>
                </div>
                <span className="font-serif text-2xl font-medium">Aurum</span>
              </motion.div>
            </Link>
            <p className="font-display text-lg italic text-muted-foreground mb-4">
              "For Whatever You Wanna Serve"
            </p>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Handmade jewelry inspired by nature's curves and crevices. 
              Crafting your vibe, one piece at a time.
            </p>
            <div className="flex items-center gap-4">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                whileHover={{ y: -3 }}
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                whileHover={{ y: -3 }}
                data-testid="link-twitter"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="mailto:hello@aurum.jewelry"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                whileHover={{ y: -3 }}
                data-testid="link-email"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium mb-4">Shop</h3>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium mb-4">Aesthetics</h3>
            <ul className="space-y-2">
              {footerLinks.aesthetics.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Handcrafted with love in our studio</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Aurum Jewelry. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> for dreamers everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
