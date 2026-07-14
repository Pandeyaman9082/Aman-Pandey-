import { motion, AnimatePresence } from "motion/react";
import { Search, ShoppingBag, User, Heart, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/Button";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Mobiles", href: "#" },
  { name: "Brands", href: "#" },
  { name: "Accessories", href: "#" },
  { name: "Offers", href: "#" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <nav
            className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${
              scrolled ? "glass-dark shadow-2xl" : "bg-transparent"
            }`}
          >
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-white animate-pulse" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                AMAN SHOP
              </span>
            </div>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center gap-2 md:gap-4">
              <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="glass" size="icon" className="rounded-full relative">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center">
                  2
                </span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden rounded-full ml-1"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[60] bg-black/60"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm glass-dark border-l border-white/10 p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-display font-bold text-xl tracking-tight text-white">
                  Menu
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="flex flex-col gap-6 flex-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    key={link.name}
                    href={link.href}
                    className="text-2xl font-display font-medium text-gray-300 hover:text-white"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
              
              <div className="flex gap-4 mt-auto">
                <Button className="w-full">Sign In</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
