import { motion } from "motion/react";
import { ShieldCheck, Truck, HeadphonesIcon, CreditCard } from "lucide-react";

const features = [
  {
    title: "Free Shipping",
    description: "On all orders over $500. Securely delivered to your doorstep.",
    icon: Truck,
  },
  {
    title: "1 Year Warranty",
    description: "Official brand warranty on all smartphones with original bill.",
    icon: ShieldCheck,
  },
  {
    title: "24/7 Support",
    description: "Our mobile experts are always ready to help you.",
    icon: HeadphonesIcon,
  },
  {
    title: "Secure Payment",
    description: "100% secure payment gateways including Stripe and Razorpay.",
    icon: CreditCard,
  },
];

export function FeatureSection() {
  return (
    <section className="py-24 relative z-10 bg-gradient-to-b from-black to-blue-950/20 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6"
              >
                <div className="h-16 w-16 rounded-full glass flex items-center justify-center mb-6">
                  <Icon className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[250px]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
