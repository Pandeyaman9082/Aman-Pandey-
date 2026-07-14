import { motion } from "motion/react";

const brands = [
  "Apple", "Samsung", "OnePlus", "Google Pixel", "Nothing", 
  "Motorola", "Vivo", "Oppo", "Xiaomi", "Realme"
];

export function BrandStrip() {
  return (
    <section className="py-12 border-y border-white/5 bg-black/50 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
      
      <div className="flex w-fit">
        <motion.div
          animate={{ x: [0, -1920] }} // Adjust based on content width
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex items-center gap-16 px-8 whitespace-nowrap"
        >
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="text-2xl md:text-3xl font-display font-bold text-gray-500/50 uppercase tracking-widest hover:text-white transition-colors duration-500 cursor-default"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
