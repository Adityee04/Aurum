import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { aestheticCategories, productTypes, type AestheticCategory, type ProductType } from "@shared/schema";
import { categoryLabels } from "@/lib/products";

const productTypeLabels: Record<ProductType, string> = {
  necklace: "Necklaces",
  earrings: "Earrings",
  ring: "Rings",
  bracelet: "Bracelets",
  "hair-accessory": "Hair Accessories",
  headpiece: "Headpieces",
  brooch: "Brooches",
  anklet: "Anklets",
};

interface ProductFiltersProps {
  selectedCategory: AestheticCategory | null;
  selectedType: ProductType | null;
  onCategoryChange: (category: AestheticCategory | null) => void;
  onTypeChange: (type: ProductType | null) => void;
}

export function ProductFilters({
  selectedCategory,
  selectedType,
  onCategoryChange,
  onTypeChange,
}: ProductFiltersProps) {
  const hasFilters = selectedCategory || selectedType;

  const clearFilters = () => {
    onCategoryChange(null);
    onTypeChange(null);
  };

  return (
    <div className="space-y-6">
      {hasFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedCategory && (
              <Badge variant="secondary" className="gap-1">
                {categoryLabels[selectedCategory]}
                <button onClick={() => onCategoryChange(null)}>
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {selectedType && (
              <Badge variant="secondary" className="gap-1">
                {productTypeLabels[selectedType]}
                <button onClick={() => onTypeChange(null)}>
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={clearFilters} data-testid="button-clear-filters">
            Clear all
          </Button>
        </motion.div>
      )}

      <div>
        <h3 className="text-sm font-medium mb-3">Aesthetic</h3>
        <div className="flex flex-wrap gap-2">
          {aestheticCategories.map((category) => (
            <motion.button
              key={category}
              onClick={() => onCategoryChange(selectedCategory === category ? null : category)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid={`filter-category-${category}`}
            >
              <Badge
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer transition-colors"
              >
                {categoryLabels[category]}
              </Badge>
            </motion.button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium mb-3">Product Type</h3>
        <div className="flex flex-wrap gap-2">
          {productTypes.map((type) => (
            <motion.button
              key={type}
              onClick={() => onTypeChange(selectedType === type ? null : type)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid={`filter-type-${type}`}
            >
              <Badge
                variant={selectedType === type ? "default" : "outline"}
                className="cursor-pointer transition-colors"
              >
                {productTypeLabels[type]}
              </Badge>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
