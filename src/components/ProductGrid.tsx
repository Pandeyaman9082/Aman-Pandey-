import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-24 relative z-10 container mx-auto px-4 md:px-6">
      <div className="mb-12 flex flex-col md:flex-row items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="text-gradient">Smartphones</span>
          </h2>
          <p className="text-gray-400 max-w-xl">
            Discover the latest flagship devices from top brands. Handpicked for ultimate performance and design.
          </p>
        </div>
        <div className="flex gap-2">
          {["All", "Apple", "Samsung", "Google"].map((filter) => (
            <button
              key={filter}
              className="px-4 py-2 rounded-full text-sm font-medium transition-colors glass hover:bg-white/10"
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-[500px] rounded-3xl glass animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product: any, index: number) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
      
      <div className="mt-16 flex justify-center">
        <button className="glass px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-white flex items-center gap-2">
          View All Models
        </button>
      </div>
    </section>
  );
}
