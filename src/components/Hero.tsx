import { motion } from "motion/react";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { Button } from "./ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-indigo-500/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="container relative z-10 px-4 md:px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left mt-12 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-sm font-medium text-blue-200 mb-6 border-blue-500/30"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            iPhone 15 Pro Max Available Now
            <ChevronRight className="h-4 w-4" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-bold tracking-tight mb-6 leading-[1.1]"
          >
            Buy Your <br className="hidden lg:block" />
            <span className="text-gradient">Dream Phone</span>
            <br />
            Today.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
          >
            Best deals on Apple, Samsung, OnePlus, Google Pixel, and more.
            Experience the future of mobile technology with Aman Shop.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto group">
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="glass" className="w-full sm:w-auto group">
              <Play className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform text-white fill-white" />
              Watch Video
            </Button>
          </motion.div>
        </div>

        {/* Hero Image / 3D Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 100 }}
          className="flex-1 relative w-full max-w-lg lg:max-w-none perspective-1000"
        >
          {/* Main Phone */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-20"
          >
            <img
              src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format&fit=crop"
              alt="Premium Smartphone"
              className="w-full h-auto object-contain rounded-3xl drop-shadow-[0_0_40px_rgba(0,113,227,0.3)] mask-image-gradient"
              style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            />
          </motion.div>

          {/* Floating Elements (Glass Cards) */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-4 top-1/4 z-30 glass-dark p-4 rounded-2xl w-48 shadow-2xl"
          >
            <div className="text-xs text-gray-400 mb-1">Titanium Design</div>
            <div className="font-semibold text-white">Aerospace-grade</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -left-8 bottom-1/3 z-30 glass-dark p-4 rounded-2xl flex items-center gap-4 shadow-2xl"
          >
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-green-400 to-emerald-600 flex items-center justify-center">
              <span className="text-white font-bold">%</span>
            </div>
            <div>
              <div className="text-sm font-bold text-white">Save $100</div>
              <div className="text-xs text-gray-400">On checkout</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
