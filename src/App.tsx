import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarketplaceBanner } from './components/MarketplaceBanner';
import { EyewearCatalog } from './components/EyewearCatalog';
import { LensColorStudio } from './components/LensColorStudio';
import { FormBanner } from './components/FormBanner';
import { RepairServices } from './components/RepairServices';
import { RepairQuoteModal } from './components/RepairQuoteModal';
import { SocialHub } from './components/SocialHub';
import { ReviewsSection } from './components/ReviewsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProductDetailModal } from './components/ProductDetailModal';
import { EyewearProduct } from './types';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<EyewearProduct | null>(null);
  const [isRepairQuoteOpen, setIsRepairQuoteOpen] = useState(false);

  const handleNavigateToLensStudio = () => {
    const el = document.getElementById('simulador');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1A1A1A] flex flex-col selection:bg-orange-700 selection:text-white font-sans">
      {/* Header & Navigation */}
      <Header onOpenRepairQuote={() => setIsRepairQuoteOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenRepairQuote={() => setIsRepairQuoteOpen(true)} />

        {/* Marketplace Highlight Banner (Shopee & Mercado Livre) */}
        <MarketplaceBanner />

        {/* Full Filterable Eyewear Catalog */}
        <EyewearCatalog 
          onSelectProduct={(product) => setSelectedProduct(product)}
          onNavigateToLensStudio={handleNavigateToLensStudio}
        />

        {/* Colored Lenses & Live Interactive Simulator */}
        <LensColorStudio />

        {/* Dedicated Google Forms Banner */}
        <FormBanner />

        {/* Repair & Adjustment Services Lab */}
        <RepairServices onOpenQuoteModal={() => setIsRepairQuoteOpen(true)} />

        {/* Social Media Hub (Instagram & Facebook) */}
        <SocialHub />

        {/* Customer Reviews */}
        <ReviewsSection />

        {/* FAQ Section */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button for Direct Orders */}
      <FloatingWhatsApp />

      {/* Product Detail Modal */}
      <ProductDetailModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />

      {/* Repair Quick Quote Modal */}
      <RepairQuoteModal 
        isOpen={isRepairQuoteOpen} 
        onClose={() => setIsRepairQuoteOpen(false)} 
      />
    </div>
  );
}
