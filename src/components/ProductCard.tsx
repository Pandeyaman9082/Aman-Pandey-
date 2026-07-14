import { motion } from "motion/react";
import { Heart, Star, ShoppingCart, Eye } from "lucide-react";
import { Button } from "./ui/Button";

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  isNew: boolean;
  colors: string[];
}

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative rounded-3xl glass-dark p-4 overflow-hidden border border-white/10 hover:border-blue-500/50 transition-colors duration-500"
    >
      {/* Badges */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="glass px-3 py-1 rounded-full text-xs font-bold text-blue-400">
            NEW
          </span>
        )}
        {product.discount > 0 && (
          <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
            -{product.discount}%
          </span>
        )}
      </div>

      <div className="absolute top-6 right-6 z-10">
        <Button variant="glass" size="icon" className="h-10 w-10 rounded-full hover:text-red-500 transition-colors">
          <Heart className="h-4 w-4" />
        </Button>
      </div>

      {/* Image */}
      <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden mb-6 flex items-center justify-center p-8 bg-gradient-to-b from-white/5 to-transparent">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain drop-shadow-2xl mix-blend-screen"
        />
        
        {/* Quick Actions (Hover) */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-sm">
          <Button variant="default" size="icon" className="rounded-full translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
            <ShoppingCart className="h-4 w-4" />
          </Button>
          <Button variant="glass" size="icon" className="rounded-full translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-150">
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="px-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {product.brand}
          </span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-bold text-white">{product.rating}</span>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>
        </div>

        <h3 className="font-display font-bold text-xl text-white mb-2 line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-end gap-2 mb-4">
          <span className="font-bold text-2xl text-white">${product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through mb-1">
              ${product.originalPrice}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="flex -space-x-1">
            {product.colors.map((color, i) => (
              <div
                key={i}
                className="h-5 w-5 rounded-full border-2 border-black"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          
          <span className="text-xs font-medium text-blue-400 hover:text-blue-300 cursor-pointer">
            View Details
          </span>
        </div>
      </div>
    </motion.div>
  );
}
