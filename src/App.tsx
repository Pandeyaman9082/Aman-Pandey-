/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BrandStrip } from "./components/BrandStrip";
import { CategoryGrid } from "./components/CategoryGrid";
import { ProductGrid } from "./components/ProductGrid";
import { FlashSale } from "./components/FlashSale";
import { FeatureSection } from "./components/FeatureSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black overflow-hidden selection:bg-blue-500/30">
      <Navbar />
      <main>
        <Hero />
        <BrandStrip />
        <CategoryGrid />
        <ProductGrid />
        <FlashSale />
        <FeatureSection />
      </main>
      <Footer />
    </div>
  );
}
