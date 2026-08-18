import React from 'react';
import { 
  Glasses, 
  ShoppingBag, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CreditCard,
  ArrowUp,
  FileText
} from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-main" className="bg-[#151515] text-[#F9F7F2]/70 pt-16 pb-12 border-t border-[#F9F7F2]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Top 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F9F7F2]/10">
          
          {/* Column 1: Brand (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#F9F7F2]/30 bg-[#222222] flex items-center justify-center text-[#F9F7F2]">
                <Glasses className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-serif font-bold text-[#F9F7F2] tracking-tighter uppercase">
                    Ótica Vision
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold px-1.5 py-0.5 border border-[#F9F7F2]/30 text-orange-400">
                    Lab
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#F9F7F2]/50">Óculos, Lentes & Consertos</p>
              </div>
            </div>

            <p className="text-xs text-[#F9F7F2]/70 leading-relaxed font-sans">
              Especialistas em armações confortáveis, lentes solares polarizadas, lentes coloridas personalizadas e laboratório próprio para ajuste, solda e manutenção de óculos.
            </p>

            {/* Social & WhatsApp Buttons Boxed */}
            <div className="flex items-center gap-2 pt-2">
              <a
                id="footer-btn-instagram"
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#F9F7F2]/20 hover:border-orange-500 hover:bg-orange-600 hover:text-white text-[#F9F7F2] flex items-center justify-center transition-colors text-xs font-bold"
                title="Instagram"
              >
                IG
              </a>
              <a
                id="footer-btn-facebook"
                href={STORE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#F9F7F2]/20 hover:border-blue-600 hover:bg-blue-700 hover:text-white text-[#F9F7F2] flex items-center justify-center transition-colors text-xs font-bold"
                title="Facebook"
              >
                FB
              </a>
              <a
                id="footer-btn-whatsapp"
                href={STORE_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#F9F7F2]/20 hover:border-emerald-500 hover:bg-emerald-600 hover:text-white text-[#F9F7F2] flex items-center justify-center transition-colors text-xs font-bold"
                title="WhatsApp Direto"
              >
                WA
              </a>
            </div>
          </div>

          {/* Column 2: Marketplaces (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#F9F7F2] border-b border-[#F9F7F2]/10 pb-2">
              Lojas Oficiais
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a 
                  id="footer-link-shopee"
                  href={STORE_INFO.shopeeStoreUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#F9F7F2]/80 hover:text-white transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#EE4D2D]" />
                  <span>Loja Oficial na Shopee</span>
                </a>
              </li>
              <li>
                <a 
                  id="footer-link-mercadolivre"
                  href={STORE_INFO.mercadoLivreStoreUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#F9F7F2]/80 hover:text-white transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#FFE600]" />
                  <span>Loja no Mercado Livre</span>
                </a>
              </li>
              <li>
                <a 
                  id="footer-link-google-form"
                  href={STORE_INFO.googleFormsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-orange-300 hover:text-white transition-colors font-bold"
                >
                  <FileText className="w-3.5 h-3.5 text-orange-400" />
                  <span>Formulário de Pedido & Receita</span>
                </a>
              </li>
              <li>
                <a 
                  id="footer-link-whatsapp-orders"
                  href={STORE_INFO.whatsappDirectUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#F9F7F2]/80 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Pedidos Diretos via WhatsApp</span>
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-white transition-colors block text-[#F9F7F2]/50">
                  • Armações de Acetato & Titânio
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-white transition-colors block text-[#F9F7F2]/50">
                  • Óculos de Sol Polarizados UV400
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Serviços e Lentes (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#F9F7F2] border-b border-[#F9F7F2]/10 pb-2">
              Lentes & Reparos
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#lentes" className="hover:text-white transition-colors">Lentes Coloridas</a></li>
              <li><a href="#simulador" className="hover:text-orange-400 text-orange-300 font-bold transition-colors">Simulador de Cores</a></li>
              <li><a href="#reparo" className="hover:text-white transition-colors">Ajuste de Armações</a></li>
              <li><a href="#reparo" className="hover:text-white transition-colors">Troca de Plaquetas</a></li>
              <li><a href="#reparo" className="hover:text-white transition-colors">Solda em Metal/Titânio</a></li>
              <li><a href="#reparo" className="hover:text-white transition-colors">Polimento de Acetato</a></li>
            </ul>
          </div>

          {/* Column 4: Contato & Atendimento (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#F9F7F2] border-b border-[#F9F7F2]/10 pb-2">
              Atendimento & Oficina
            </h4>
            <div className="space-y-2.5 text-xs text-[#F9F7F2]/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={STORE_INFO.whatsappDirectUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 font-bold">
                  {STORE_INFO.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F9F7F2]/40 shrink-0" />
                <span>{STORE_INFO.email}</span>
              </div>
              <div className="flex items-start gap-2 text-[#F9F7F2]/50">
                <Clock className="w-3.5 h-3.5 text-[#F9F7F2]/40 shrink-0 mt-0.5" />
                <span>{STORE_INFO.hours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Payment badges & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F9F7F2]/50">
          <div>
            <p>© {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos reservados.</p>
            <p className="text-[11px] text-[#F9F7F2]/40 mt-0.5">CNPJ: 45.892.120/0001-90 • Vendas oficiais Shopee, Mercado Livre e WhatsApp</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-[11px] text-[#F9F7F2]/60">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Pix • Cartão até 12x • Boleto • ShopeePay • Mercado Pago</span>
            </div>

            <button
              onClick={scrollToTop}
              className="w-8 h-8 border border-[#F9F7F2]/20 hover:bg-[#222222] hover:text-white text-[#F9F7F2]/60 flex items-center justify-center transition-colors"
              aria-label="Voltar ao topo"
              title="Voltar ao topo"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
