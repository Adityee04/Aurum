import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRoute, Link } from "wouter";
import { ArrowLeft, ShoppingBag, Heart, Share2, Truck, Shield, RefreshCw, Minus, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/lib/cart";
import { getProductById, formatPrice, categoryLabels, products } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const product = getProductById(params?.id || "");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageRef, { once: true });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.id]);

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-2xl font-medium mb-4">Product not found</h1>
          <Button asChild>
            <Link href="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-20 pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" size="sm" asChild>
            <Link href="/shop" data-testid="link-back-shop">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shop
            </Link>
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isImageInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted sticky top-24">
              <motion.img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              {product.featured && (
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  Featured
                </Badge>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-4">
              {categoryLabels[product.category]}
            </Badge>

            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="font-serif text-3xl text-primary font-medium">
                {formatPrice(product.price)}
              </span>
              {product.inStock ? (
                <Badge variant="secondary" className="bg-green-500/10 text-green-600">
                  In Stock
                </Badge>
              ) : (
                <Badge variant="secondary" className="bg-red-500/10 text-red-600">
                  Out of Stock
                </Badge>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-border rounded-full">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="button-decrease-qty"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-12 text-center font-medium" data-testid="text-quantity">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-increase-qty"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={() => setIsWishlisted(!isWishlisted)}
                data-testid="button-wishlist"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted ? "fill-red-500 text-red-500" : ""
                  }`}
                />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                data-testid="button-share"
              >
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                data-testid="button-add-to-cart"
              >
                <AnimatePresence mode="wait">
                  {addedToCart ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Added to Cart!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center"
                    >
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Add to Cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/checkout" data-testid="button-buy-now">
                  Buy Now
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 p-4 bg-card rounded-xl border border-card-border mb-8">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Secure Payment</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RefreshCw className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Easy Returns</span>
              </div>
            </div>

            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full grid grid-cols-3">
                <TabsTrigger value="description" data-testid="tab-description">Description</TabsTrigger>
                <TabsTrigger value="materials" data-testid="tab-materials">Materials</TabsTrigger>
                <TabsTrigger value="care" data-testid="tab-care">Care</TabsTrigger>
              </TabsList>
              <motion.div
                initial={false}
                className="mt-4 p-4 bg-card rounded-xl border border-card-border"
              >
                <TabsContent value="description" className="m-0">
                  <p className="text-muted-foreground">
                    {product.description} Each piece is lovingly handcrafted in our studio, 
                    ensuring that no two items are exactly alike. This uniqueness is what 
                    makes Aurum jewelry special – your piece is truly one of a kind.
                  </p>
                </TabsContent>
                <TabsContent value="materials" className="m-0">
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• High-quality brass with gold plating</li>
                    <li>• Hypoallergenic and nickel-free</li>
                    <li>• Natural gemstones and crystals (where applicable)</li>
                    <li>• Sustainably sourced materials</li>
                  </ul>
                </TabsContent>
                <TabsContent value="care" className="m-0">
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Store in a cool, dry place</li>
                    <li>• Avoid contact with water and chemicals</li>
                    <li>• Clean gently with a soft cloth</li>
                    <li>• Remove before swimming or showering</li>
                  </ul>
                </TabsContent>
              </motion.div>
            </Tabs>
          </motion.div>
        </div>

        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-light mb-8 text-center">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={relatedProduct} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </motion.main>
  );
}
