import React from 'react';
import { 
  ShoppingBag, 
  MessageCircle, 
  Wrench, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Glasses,
  FileText
} from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface HeroProps {
  onOpenRepairQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRepairQuote }) => {
  return (
    <section id="hero-section" className="border-b border-[#1A1A1A]/10 bg-[#F9F7F2]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Left Column: Headlines & Editorial Action Cards */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/10">
            
            {/* Eyebrow */}
            <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-orange-700 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-700 rounded-full" />
              Especialistas em Visão & Ótica
            </h2>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#1A1A1A] leading-[0.92] tracking-tight mb-6">
              Estilo & Precisão em cada Olhar.
            </h1>

            {/* Subtitle */}
            <p className="text-sm leading-relaxed text-[#1A1A1A]/70 max-w-md mb-8">
              De armações de acetato italiano a lentes de cores vibrantes. Oferecemos ajuste técnico, solda de precisão e restauração completa para seus óculos favoritos.
            </p>

            {/* Action Buttons Boxed with Arrows */}
            <div className="flex flex-col gap-3 max-w-sm">
              
              {/* Google Form Direct Link */}
              <a 
                id="hero-btn-google-form"
                href={STORE_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 bg-orange-700 text-white hover:bg-orange-800 transition-colors border border-orange-800"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-orange-200 group-hover:text-white" />
                  <span className="uppercase text-xs tracking-widest font-bold">Formulário de Pedido & Receita</span>
                </div>
                <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
              </a>

              {/* WhatsApp Direct */}
              <a 
                id="hero-btn-whatsapp"
                href={STORE_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 bg-[#1A1A1A] text-white hover:bg-emerald-600 transition-colors border border-[#1A1A1A]"
              >
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                  <span className="uppercase text-xs tracking-widest font-bold">Pedir pelo WhatsApp</span>
                </div>
                <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
              </a>

              {/* Shopee */}
              <a 
                id="hero-btn-shopee"
                href={STORE_INFO.shopeeStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 border border-[#1A1A1A] hover:bg-[#EE4D2D] hover:border-[#EE4D2D] hover:text-white transition-colors bg-[#F9F7F2]"
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-[#EE4D2D] group-hover:text-white" />
                  <span className="uppercase text-xs tracking-widest font-bold">Loja Oficial Shopee</span>
                </div>
                <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
              </a>

              {/* Mercado Livre */}
              <a 
                id="hero-btn-mercadolivre"
                href={STORE_INFO.mercadoLivreStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FFE600] transition-colors bg-[#F9F7F2]"
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-amber-600 group-hover:text-[#FFE600]" />
                  <span className="uppercase text-xs tracking-widest font-bold">Mercado Livre Platinum</span>
                </div>
                <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
              </a>

              {/* Repair Modal CTA */}
              <button
                id="hero-btn-repair-quote"
                onClick={onOpenRepairQuote}
                className="group flex items-center justify-between p-4 border border-[#1A1A1A]/30 hover:border-[#1A1A1A] hover:bg-[#EFECE6] transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Wrench className="w-4 h-4 text-orange-700" />
                  <span className="uppercase text-xs tracking-widest font-bold text-orange-900">Orçamento de Conserto</span>
                </div>
                <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/60 font-semibold">Online</span>
              </button>
            </div>

          </div>

          {/* Center Column: Optical Aesthetic Stage & Italic Serif Stats */}
          <div className="lg:col-span-4 relative bg-[#EFECE6] flex flex-col justify-between p-8 sm:p-12 overflow-hidden border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/10 min-h-[380px]">
            
            {/* Background Dot Texture */}
            <div className="absolute inset-0 opacity-15 editorial-dots pointer-events-none" />

            {/* Top Label */}
            <div className="relative z-10 flex justify-between items-center text-[10px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/70">
              <span>Vision Lab • 2026</span>
              <span className="text-orange-700">Edição Limitada</span>
            </div>

            {/* Center Visual: Optical Frame Graphic with Tint Gradient */}
            <div className="relative z-10 my-auto py-8 flex items-center justify-center">
              <div className="relative w-72 h-36 border-[6px] border-[#1A1A1A] rounded-[48px] flex items-center justify-center shadow-xl bg-white/40 backdrop-blur-xs">
                {/* Frame Temple Bars */}
                <div className="absolute -left-8 w-8 h-2 bg-[#1A1A1A]" />
                <div className="absolute -right-8 w-8 h-2 bg-[#1A1A1A]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-2 bg-[#1A1A1A]" />

                {/* Left Lens Tint */}
                <div className="w-[45%] h-[80%] rounded-[36px] bg-gradient-to-br from-amber-400/40 via-rose-500/30 to-blue-600/30 mr-1 flex items-center justify-center">
                  <span className="text-[9px] uppercase tracking-widest font-bold opacity-60 text-[#1A1A1A]">UV 400</span>
                </div>
                {/* Right Lens Tint */}
                <div className="w-[45%] h-[80%] rounded-[36px] bg-gradient-to-br from-amber-400/40 via-rose-500/30 to-blue-600/30 ml-1 flex items-center justify-center">
                  <span className="text-[9px] uppercase tracking-widest font-bold opacity-60 text-[#1A1A1A]">Anti-Reflexo</span>
                </div>
              </div>
            </div>

            {/* Bottom Italic Serif Metric Highlights */}
            <div className="relative z-10 flex justify-between items-end pt-4 border-t border-[#1A1A1A]/10">
              <div>
                <div className="text-4xl sm:text-5xl font-serif leading-none italic text-[#1A1A1A]">
                  24h
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-semibold mt-1">
                  Ajuste Expresso
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-serif leading-none italic text-[#1A1A1A]">
                  100%
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-semibold mt-1">
                  Garantia Óptica
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl sm:text-5xl font-serif leading-none italic text-orange-700">
                  4.9★
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-semibold mt-1">
                  Shopee & ML
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Services Index & Social Badges */}
          <div className="lg:col-span-3 p-8 sm:p-12 flex flex-col justify-between space-y-8 bg-[#F9F7F2]">
            
            <div>
              <h3 className="text-xs uppercase tracking-widest font-bold mb-6 border-b border-[#1A1A1A] pb-2 text-[#1A1A1A]">
                Nossos Serviços
              </h3>
              
              <ul className="space-y-5">
                <li className="flex flex-col border-b border-[#1A1A1A]/10 pb-3">
                  <span className="text-sm font-bold text-[#1A1A1A]">Reparo de Hastes & Solda</span>
                  <span className="text-xs text-[#1A1A1A]/60 italic font-serif">Alinhamento e micro-solda a laser</span>
                </li>
                <li className="flex flex-col border-b border-[#1A1A1A]/10 pb-3">
                  <span className="text-sm font-bold text-[#1A1A1A]">Coloração & Lentes Especiais</span>
                  <span className="text-xs text-[#1A1A1A]/60 italic font-serif">Verde G-15, Âmbar, Rose e Night Drive</span>
                </li>
                <li className="flex flex-col border-b border-[#1A1A1A]/10 pb-3">
                  <span className="text-sm font-bold text-[#1A1A1A]">Polimento de Acetato</span>
                  <span className="text-xs text-[#1A1A1A]/60 italic font-serif">Restauração de brilho e higienização</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-sm font-bold text-[#1A1A1A]">Ajuste Anatômico</span>
                  <span className="text-xs text-[#1A1A1A]/60 italic font-serif">Conforto milimétrico sem marcar o nariz</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-5 pt-4 border-t border-[#1A1A1A]/10">
              <div className="flex gap-3">
                <a 
                  href={STORE_INFO.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center text-xs font-bold hover:bg-orange-700 hover:border-orange-700 hover:text-white transition-colors"
                  title="Instagram @oticavision.lab"
                >
                  IG
                </a>
                <a 
                  href={STORE_INFO.facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center text-xs font-bold hover:bg-blue-800 hover:border-blue-800 hover:text-white transition-colors"
                  title="Facebook"
                >
                  FB
                </a>
                <a 
                  href={STORE_INFO.shopeeStoreUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center text-xs font-bold hover:bg-[#EE4D2D] hover:border-[#EE4D2D] hover:text-white transition-colors"
                  title="Shopee"
                >
                  SP
                </a>
                <a 
                  href={STORE_INFO.mercadoLivreStoreUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center text-xs font-bold hover:bg-[#FFE600] hover:text-[#1A1A1A] transition-colors"
                  title="Mercado Livre"
                >
                  ML
                </a>
              </div>

              <p className="text-[11px] leading-tight text-[#1A1A1A]/60 uppercase tracking-tighter">
                {STORE_INFO.address}<br />
                São Paulo, SP • Envio Nacional
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
