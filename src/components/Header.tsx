import React, { useState } from 'react';
import { 
  Glasses, 
  ShoppingBag, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Wrench, 
  Menu, 
  X, 
  Sparkles,
  Phone,
  Clock,
  ArrowRight,
  FileText
} from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface HeaderProps {
  onOpenRepairQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenRepairQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="header-main" className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 transition-all">
      {/* Top Announcement Micro-Bar */}
      <div id="top-announcement-bar" className="bg-[#1A1A1A] text-[#F9F7F2] text-[11px] py-2 px-6 border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-orange-400 font-bold uppercase tracking-[0.2em] text-[10px]">
              Lojas Oficiais
            </span>
            <span className="text-white/30">•</span>
            <span className="text-[#F9F7F2]/80 tracking-wide">Shopee & Mercado Livre • Frete com Cobertura Nacional</span>
            <span className="hidden md:inline text-white/30">•</span>
            <a 
              href={STORE_INFO.googleFormsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 text-orange-300 hover:text-white underline underline-offset-2 transition-colors font-bold"
            >
              <span>📋 Formulário de Pedido & Receita</span>
            </a>
          </div>

          <div className="flex items-center gap-4 text-[#F9F7F2]/80 tracking-wide text-[10px] uppercase font-semibold">
            <a 
              id="top-bar-whatsapp"
              href={STORE_INFO.whatsappDirectUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-orange-400 transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>WhatsApp: {STORE_INFO.phoneFormatted}</span>
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <div className="hidden sm:flex items-center gap-1 text-[#F9F7F2]/60">
              <Clock className="w-3 h-3" />
              <span>Seg-Sex 09h às 19h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-22">
          
          {/* Brand Logo - Editorial Serif */}
          <a id="brand-logo-link" href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F9F7F2] flex items-center justify-center group-hover:bg-orange-700 group-hover:border-orange-700 transition-colors">
              <Glasses className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-serif font-bold tracking-tighter uppercase text-[#1A1A1A]">
                  Ótica Vision
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] font-extrabold px-1.5 py-0.5 border border-[#1A1A1A]/20 bg-[#EFECE6] text-orange-800">
                  Lab
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#1A1A1A]/60">
                Óculos, Lentes & Restauração
              </p>
            </div>
          </a>

          {/* Desktop Nav Links - Uppercase Editorial Spacing */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold text-[#1A1A1A]/80">
            <a href="#catalogo" className="hover:text-orange-700 transition-colors py-1">Coleções</a>
            <a href="#lentes" className="hover:text-orange-700 transition-colors py-1">Lentes Coloridas</a>
            <a href="#simulador" className="hover:text-orange-700 text-orange-800 font-bold transition-colors py-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse" />
              Simulador
            </a>
            <a href="#reparo" className="hover:text-orange-700 transition-colors py-1 text-orange-700 font-bold">
              Serviço de Reparo
            </a>
            <a href="#redes-sociais" className="hover:text-orange-700 transition-colors py-1">Redes</a>
            <a href="#avaliacoes" className="hover:text-orange-700 transition-colors py-1">Depoimentos</a>
            <a href="#faq" className="hover:text-orange-700 transition-colors py-1">FAQ</a>
          </nav>

          {/* Action CTAs: Boxed Editorial Buttons */}
          <div className="hidden xl:flex items-center gap-3">
            {/* Google Form Button */}
            <a 
              id="header-btn-google-form"
              href={STORE_INFO.googleFormsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-orange-700 bg-orange-50 text-orange-950 hover:bg-orange-700 hover:text-white font-bold text-[11px] uppercase tracking-wider transition-colors"
              title="Preencher Formulário de Pedido & Receita"
            >
              <FileText className="w-3.5 h-3.5 text-orange-700 hover:text-white" />
              <span>Formulário</span>
            </a>

            {/* Shopee Button */}
            <a 
              id="header-btn-shopee"
              href={STORE_INFO.shopeeStoreUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#1A1A1A] hover:bg-[#EE4D2D] hover:border-[#EE4D2D] hover:text-white text-[#1A1A1A] font-bold text-[11px] uppercase tracking-wider transition-colors"
              title="Loja na Shopee"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Shopee</span>
            </a>

            {/* Mercado Livre Button */}
            <a 
              id="header-btn-ml"
              href={STORE_INFO.mercadoLivreStoreUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#1A1A1A] hover:bg-[#FFE600] hover:text-[#1A1A1A] text-[#1A1A1A] font-bold text-[11px] uppercase tracking-wider transition-colors"
              title="Loja no Mercado Livre"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Mercado Livre</span>
            </a>

            {/* Social Icons Boxed */}
            <div className="flex items-center gap-1.5 border-l border-[#1A1A1A]/15 pl-3">
              <a 
                id="header-btn-instagram"
                href={STORE_INFO.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] hover:bg-orange-700 hover:border-orange-700 hover:text-white transition-colors"
                title="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a 
                id="header-btn-facebook"
                href={STORE_INFO.facebookUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] hover:bg-blue-800 hover:border-blue-800 hover:text-white transition-colors"
                title="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* WhatsApp CTA */}
            <a 
              id="header-btn-whatsapp-cta"
              href={STORE_INFO.whatsappDirectUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-[#F9F7F2] hover:bg-emerald-600 font-bold text-[11px] uppercase tracking-widest transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a 
              href={STORE_INFO.whatsappDirectUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F9F7F2] text-[11px] uppercase tracking-widest font-bold flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button 
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden border-t border-[#1A1A1A] bg-[#F9F7F2] px-6 py-6 space-y-5 shadow-2xl">
          {/* Top Form Link */}
          <a
            id="mobile-btn-google-form"
            href={STORE_INFO.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between p-3 border border-orange-700 bg-orange-50 text-orange-950 hover:bg-orange-700 hover:text-white font-bold text-xs uppercase tracking-widest transition-colors"
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-orange-700" />
              <span>Preencher Formulário de Pedido & Receita</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </a>

          <div className="grid grid-cols-2 gap-2 pb-2">
            <a 
              id="mobile-btn-shopee"
              href={STORE_INFO.shopeeStoreUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 border border-[#1A1A1A] bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#EE4D2D]"
            >
              <ShoppingBag className="w-4 h-4" />
              Shopee
            </a>
            <a 
              id="mobile-btn-ml"
              href={STORE_INFO.mercadoLivreStoreUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 border border-[#1A1A1A] bg-[#EFECE6] text-[#1A1A1A] font-bold text-xs uppercase tracking-widest hover:bg-[#FFE600]"
            >
              <ShoppingBag className="w-4 h-4" />
              Mercado Livre
            </a>
          </div>

          <div className="flex flex-col space-y-3 text-xs uppercase tracking-widest font-semibold text-[#1A1A1A] border-y border-[#1A1A1A]/10 py-4">
            <a href="#catalogo" onClick={() => setMobileMenuOpen(false)} className="hover:text-orange-700 py-1">
              Coleções de Óculos
            </a>
            <a href="#lentes" onClick={() => setMobileMenuOpen(false)} className="hover:text-orange-700 py-1">
              Lentes de Cores & Filtros
            </a>
            <a href="#simulador" onClick={() => setMobileMenuOpen(false)} className="text-orange-700 font-bold py-1">
              Simulador Interativo
            </a>
            <a href="#reparo" onClick={() => setMobileMenuOpen(false)} className="hover:text-orange-700 py-1">
              Serviços de Reparo & Ajuste
            </a>
            <a href="#redes-sociais" onClick={() => setMobileMenuOpen(false)} className="hover:text-orange-700 py-1">
              Redes Sociais (IG & FB)
            </a>
            <a href="#avaliacoes" onClick={() => setMobileMenuOpen(false)} className="hover:text-orange-700 py-1">
              Depoimentos de Clientes
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-orange-700 py-1">
              Perguntas Frequentes
            </a>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-2">
              <a 
                href={STORE_INFO.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#1A1A1A] flex items-center justify-center text-xs font-bold hover:bg-orange-700 hover:border-orange-700 hover:text-white"
              >
                IG
              </a>
              <a 
                href={STORE_INFO.facebookUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#1A1A1A] flex items-center justify-center text-xs font-bold hover:bg-blue-800 hover:border-blue-800 hover:text-white"
              >
                FB
              </a>
            </div>

            <a 
              id="mobile-btn-whatsapp-direct"
              href={STORE_INFO.whatsappDirectUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 ml-3 flex items-center justify-center gap-2 py-2.5 bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Direto
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
