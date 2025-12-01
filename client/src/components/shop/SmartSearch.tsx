import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { products, searchProducts } from "@/lib/products";
import { Link } from "wouter";

export function SmartSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<typeof products>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const allCategories = ["Grunge Goth", "Y2K Revival", "Girly Pop", "Boho Wanderer", "Cottagecore"];
  const allTypes = ["Necklace", "Ring", "Earrings", "Bracelet", "Anklet"];

  useEffect(() => {
    if (query.trim()) {
      const searchResults = searchProducts(query);
      setResults(searchResults);

      // Generate smart suggestions
      const smartSuggestions = [
        ...allCategories.filter(cat => cat.toLowerCase().includes(query.toLowerCase())),
        ...allTypes.filter(type => type.toLowerCase().includes(query.toLowerCase())),
        ...new Set(products.map(p => p.name).filter(name => 
          name.toLowerCase().includes(query.toLowerCase())
        ))
      ].slice(0, 5);

      setSuggestions(smartSuggestions);
      setIsOpen(true);
    } else {
      setResults([]);
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [query]);

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search by vibe, product, or style..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setIsOpen(true)}
          className="pl-10 pr-10"
          data-testid="input-smart-search"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
            className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
            data-testid="button-clear-search"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (query || suggestions.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card border border-card-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
          >
            {/* Smart Suggestions */}
            {suggestions.length > 0 && (
              <div className="p-3 border-b border-card-border">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  Smart Suggestions
                </p>
                <div className="space-y-1">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setQuery(suggestion);
                        inputRef.current?.focus();
                      }}
                      className="w-full text-left px-3 py-2 text-sm rounded hover:bg-muted/50 transition-colors"
                      data-testid={`button-suggestion-${idx}`}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Results */}
            {results.length > 0 && (
              <div className="p-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Found {results.length} results
                </p>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {results.slice(0, 8).map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <div
                        className="flex items-center gap-3 p-2 rounded hover:bg-muted/50 transition-colors cursor-pointer"
                        data-testid={`link-search-result-${product.id}`}
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-10 h-10 rounded object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {product.category} • {product.productType}
                          </p>
                        </div>
                        <p className="text-sm font-semibold whitespace-nowrap">
                          ₹{product.price}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                {results.length > 8 && (
                  <Link href={`/shop?search=${encodeURIComponent(query)}`}>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-full mt-3 py-2 text-sm text-primary hover:underline"
                      data-testid="button-view-all-results"
                    >
                      View all {results.length} results →
                    </button>
                  </Link>
                )}
              </div>
            )}

            {/* No Results */}
            {query && results.length === 0 && suggestions.length === 0 && (
              <div className="p-6 text-center">
                <p className="text-muted-foreground text-sm">
                  No products found for "{query}"
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  Try searching by vibe, style, or product type
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
