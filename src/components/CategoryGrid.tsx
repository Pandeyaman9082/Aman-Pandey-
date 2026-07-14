import { motion } from "motion/react";
import { Smartphone, Gamepad2, Camera, Zap, BadgeDollarSign, Sparkles } from "lucide-react";

const categories = [
  { name: "Flagship Phones", icon: Smartphone, color: "from-blue-500 to-cyan-500" },
  { name: "Gaming Phones", icon: Gamepad2, color: "from-purple-500 to-pink-500" },
  { name: "Camera Phones", icon: Camera, color: "from-amber-400 to-orange-500" },
  { name: "Budget Phones", icon: BadgeDollarSign, color: "from-green-400 to-emerald-600" },
  { name: "5G Phones", icon: Zap, color: "from-blue-600 to-indigo-600" },
  { name: "Premium Phones", icon: Sparkles, color: "from-gray-300 to-gray-500" },
];

export function CategoryGrid() {
  return (
    <section className="py-24 relative z-10 container mx-auto px-4 md:px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Shop by <span className="text-gradient">Category</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Find exactly what you're looking for. From ultimate gaming beasts to photography masters.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-3xl flex flex-col items-center justify-center text-center gap-4 cursor-pointer hover:border-white/30 transition-all group"
            >
              <div className={`h-16 w-16 rounded-full bg-gradient-to-tr ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="h-8 w-8 text-white drop-shadow-md" />
              </div>
              <h3 className="font-display font-semibold text-white/90 group-hover:text-white transition-colors text-sm">
                {category.name}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
