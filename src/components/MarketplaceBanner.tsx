import React from 'react';
import { ShoppingBag, ExternalLink, ShieldCheck, Zap, CreditCard, Tag, Truck } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export const MarketplaceBanner: React.FC = () => {
  return (
    <section id="marketplaces" className="py-16 bg-[#EFECE6] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-700 block mb-2">
              Lojas Oficiais & Marketplaces
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] tracking-tight">
              Canais Oficiais com Proteção ao Comprador
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 max-w-md">
            Parcele em até 12x sem juros, aproveite cupons de frete grátis e receba em sua casa com a segurança das maiores plataformas do país.
          </p>
        </div>

        {/* 2 Editorial Marketplace Box Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Shopee Editorial Box */}
          <div className="bg-[#F9F7F2] border border-[#1A1A1A] p-8 sm:p-10 flex flex-col justify-between group hover:border-[#EE4D2D] transition-colors relative">
            <div className="absolute top-0 right-0 bg-[#1A1A1A] text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
              Vendedor Indicado ★ 4.9
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-[#1A1A1A] bg-[#EE4D2D] text-white flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#1A1A1A]">Shopee Oficial</h3>
                  <p className="text-[11px] uppercase tracking-widest text-[#1A1A1A]/60">Garantia Shopee & Cupons</p>
                </div>
              </div>

              <p className="text-sm text-[#1A1A1A]/80 leading-relaxed mb-8">
                Adquira armações, óculos de sol e kits clip-on diretamente em nossa loja oficial na Shopee. Utilize suas moedas, aproveite cupons de frete e parcele no cartão ou Pix.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8 text-xs font-semibold text-[#1A1A1A]">
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Benefício</span>
                  <span>Cupons de Desconto</span>
                </div>
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Logística</span>
                  <span>Shopee Xpress Rápido</span>
                </div>
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Pagamento</span>
                  <span>Até 6x Sem Juros</span>
                </div>
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Segurança</span>
                  <span>Garantia de Entrega</span>
                </div>
              </div>
            </div>

            <a 
              id="marketplace-card-btn-shopee"
              href={STORE_INFO.shopeeStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between p-4 border border-[#1A1A1A] bg-[#1A1A1A] text-white hover:bg-[#EE4D2D] hover:border-[#EE4D2D] transition-colors uppercase text-xs tracking-widest font-bold"
            >
              <span>Acessar Catálogo na Shopee</span>
              <span className="text-lg">→</span>
            </a>
          </div>

          {/* Mercado Livre Editorial Box */}
          <div className="bg-[#F9F7F2] border border-[#1A1A1A] p-8 sm:p-10 flex flex-col justify-between group hover:border-amber-600 transition-colors relative">
            <div className="absolute top-0 right-0 bg-[#1A1A1A] text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
              MercadoLíder Platinum
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-[#1A1A1A] bg-[#FFE600] text-slate-950 flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#1A1A1A]">Mercado Livre</h3>
                  <p className="text-[11px] uppercase tracking-widest text-[#1A1A1A]/60">Envio FULL & Compra Garantida</p>
                </div>
              </div>

              <p className="text-sm text-[#1A1A1A]/80 leading-relaxed mb-8">
                Entrega ultra expressa com Mercado Envios FULL, devolução grátis em até 30 dias sem burocracia e parcelamento flexível em até 12x no cartão de crédito.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8 text-xs font-semibold text-[#1A1A1A]">
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Velocidade</span>
                  <span>Envio FULL Expresso</span>
                </div>
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Condições</span>
                  <span>Até 12x Sem Juros</span>
                </div>
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Garantia</span>
                  <span>Compra 100% Protegida</span>
                </div>
                <div className="border border-[#1A1A1A]/15 p-3 bg-[#EFECE6]/50">
                  <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 block">Troca</span>
                  <span>Devolução Sem Custo</span>
                </div>
              </div>
            </div>

            <a 
              id="marketplace-card-btn-mercadolivre"
              href={STORE_INFO.mercadoLivreStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between p-4 border border-[#1A1A1A] bg-[#1A1A1A] text-white hover:bg-amber-600 hover:border-amber-600 transition-colors uppercase text-xs tracking-widest font-bold"
            >
              <span>Acessar no Mercado Livre</span>
              <span className="text-lg">→</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
