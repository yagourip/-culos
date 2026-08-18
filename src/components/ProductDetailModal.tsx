import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  MessageCircle, 
  Star, 
  ShieldCheck, 
  Truck, 
  Ruler, 
  Check, 
  Sparkles,
  ExternalLink,
  Glasses,
  FileText
} from 'lucide-react';
import { EyewearProduct } from '../types';
import { getWhatsAppUrl, STORE_INFO } from '../data/catalog';

interface ProductDetailModalProps {
  product: EyewearProduct | null;
  onClose: () => void;
  onSelectLensColorStudio?: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onSelectLensColorStudio
}) => {
  const [selectedColor, setSelectedColor] = useState<string>(
    product?.colorsAvailable[0]?.name || ''
  );
  const [selectedLensOption, setSelectedLensOption] = useState<string>(
    product?.lensOptions[0] || ''
  );

  if (!product) return null;

  const currentWhatsappText = `Olá! Gostaria de encomendar o modelo *${product.name}* na cor *${selectedColor || product.colorsAvailable[0]?.name}* com a opção de lente *${selectedLensOption}* (Valor: R$ ${product.price.toFixed(2).replace('.', ',')}).`;

  return (
    <div id="product-detail-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        id="product-detail-modal-content"
        className="relative w-full max-w-3xl bg-[#F9F7F2] border border-[#1A1A1A] shadow-2xl overflow-hidden my-8"
      >
        {/* Close Button */}
        <button
          id="product-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 border border-[#1A1A1A] bg-[#1A1A1A] hover:bg-orange-700 text-white flex items-center justify-center transition-colors"
          aria-label="Fechar modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image & Badges */}
          <div className="bg-[#EFECE6] p-8 flex flex-col justify-between relative border-b md:border-b-0 md:border-r border-[#1A1A1A]/10">
            {product.badge && (
              <span className="absolute top-4 left-4 z-10 bg-[#1A1A1A] text-white text-[9px] uppercase tracking-widest font-bold px-2 py-0.5">
                {product.badge}
              </span>
            )}

            <div className="my-auto py-6 flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full max-h-72 object-contain"
              />
            </div>

            {/* Dimensional Specifications Table */}
            <div className="bg-white border border-[#1A1A1A]/15 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest border-b border-[#1A1A1A]/10 pb-1.5">
                <Ruler className="w-3.5 h-3.5 text-orange-700" />
                <span>Dimensões Exatas da Armação:</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-[#F9F7F2] p-1.5 border border-[#1A1A1A]/10">
                  <span className="text-[9px] text-[#1A1A1A]/50 uppercase block font-bold">Lente</span>
                  <span className="font-bold text-[#1A1A1A]">{product.dimensions.lensWidth}mm</span>
                </div>
                <div className="bg-[#F9F7F2] p-1.5 border border-[#1A1A1A]/10">
                  <span className="text-[9px] text-[#1A1A1A]/50 uppercase block font-bold">Ponte</span>
                  <span className="font-bold text-[#1A1A1A]">{product.dimensions.bridge}mm</span>
                </div>
                <div className="bg-[#F9F7F2] p-1.5 border border-[#1A1A1A]/10">
                  <span className="text-[9px] text-[#1A1A1A]/50 uppercase block font-bold">Haste</span>
                  <span className="font-bold text-[#1A1A1A]">{product.dimensions.templeLength}mm</span>
                </div>
                <div className="bg-[#F9F7F2] p-1.5 border border-[#1A1A1A]/10">
                  <span className="text-[9px] text-[#1A1A1A]/50 uppercase block font-bold">Total</span>
                  <span className="font-bold text-[#1A1A1A]">{product.dimensions.totalWidth}mm</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Ordering */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
            
            <div className="space-y-4">
              {/* Category and Rating */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-orange-700">
                  {product.categoryLabel} • {product.gender}
                </span>
                <div className="flex items-center gap-1 text-[#1A1A1A] font-bold text-xs">
                  <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                  <span>{product.rating}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] leading-tight">
                {product.name}
              </h3>

              {/* Material & Shape */}
              <p className="text-xs text-[#1A1A1A]/60 italic font-serif">
                Material: <strong className="text-[#1A1A1A] font-sans">{product.material}</strong> • Formato: <strong className="text-[#1A1A1A] font-sans">{product.shape}</strong>
              </p>

              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
                {product.description}
              </p>

              {/* Color Selection */}
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 block mb-2">
                  1. Selecione a Cor da Armação: <strong className="text-[#1A1A1A]">{selectedColor}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colorsAvailable.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 border text-xs transition-all ${
                        selectedColor === c.name 
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white font-bold' 
                          : 'border-[#1A1A1A]/20 bg-[#F9F7F2] text-[#1A1A1A] hover:border-[#1A1A1A]'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 border border-white/50" style={{ backgroundColor: c.hex }} />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Lens Option Selection */}
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 block mb-2">
                  2. Opção de Lente Inicial:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {product.lensOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedLensOption(opt)}
                      className={`p-2 text-left text-xs border transition-all ${
                        selectedLensOption === opt 
                          ? 'border-orange-700 bg-orange-50 text-orange-950 font-bold' 
                          : 'border-[#1A1A1A]/15 bg-[#F9F7F2] text-[#1A1A1A]/80 hover:border-[#1A1A1A]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing & Purchase Buttons */}
            <div className="pt-4 border-t border-[#1A1A1A]/10 space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-serif font-bold text-[#1A1A1A]">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-[#1A1A1A]/40 line-through ml-2 font-serif">
                      R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                    </span>
                  )}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-orange-700">
                  Pronta Entrega
                </span>
              </div>

              {/* WhatsApp Direct Buy */}
              <a
                id="modal-btn-whatsapp-buy"
                href={getWhatsAppUrl(currentWhatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3.5 bg-[#1A1A1A] hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest transition-colors"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Pedir Modelo via WhatsApp</span>
                </div>
                <span className="text-base">→</span>
              </a>

              {/* Marketplaces 2 columns */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  id="modal-btn-shopee"
                  href={product.shopeeUrl || STORE_INFO.shopeeStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 border border-[#1A1A1A] hover:bg-[#EE4D2D] hover:border-[#EE4D2D] hover:text-white text-[#1A1A1A] font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Shopee</span>
                </a>

                <a
                  id="modal-btn-ml"
                  href={product.mlUrl || STORE_INFO.mercadoLivreStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 border border-[#1A1A1A] hover:bg-[#FFE600] hover:text-[#1A1A1A] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Mercado Livre</span>
                </a>
              </div>

              {/* Alternative Google Forms link */}
              <div className="pt-2 border-t border-[#1A1A1A]/10 text-center">
                <a
                  id="modal-product-form-link"
                  href={STORE_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-orange-800 hover:text-orange-950 font-bold underline underline-offset-2"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Ou preencha o formulário online com sua receita médica</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
