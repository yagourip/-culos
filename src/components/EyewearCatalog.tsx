import React, { useState, useMemo } from 'react';
import { 
  Glasses, 
  Search, 
  ShoppingBag, 
  MessageCircle, 
  Star, 
  Eye, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { EYEWEAR_PRODUCTS, STORE_INFO, getWhatsAppUrl } from '../data/catalog';
import { EyewearProduct, EyewearCategory } from '../types';

interface EyewearCatalogProps {
  onSelectProduct: (product: EyewearProduct) => void;
  onNavigateToLensStudio: () => void;
}

export const EyewearCatalog: React.FC<EyewearCatalogProps> = ({ 
  onSelectProduct,
  onNavigateToLensStudio
}) => {
  const [selectedCategory, setSelectedCategory] = useState<EyewearCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGender, setSelectedGender] = useState<string>('todos');

  const categories: { id: EyewearCategory; label: string }[] = [
    { id: 'todos', label: 'Todos os Modelos' },
    { id: 'grau', label: 'Óculos de Grau' },
    { id: 'solar', label: 'Óculos de Sol' },
    { id: 'clipon', label: 'Clip-On 2 em 1' },
    { id: 'esportivo', label: 'Esportivos' },
    { id: 'retro', label: 'Vintage & Retrô' },
    { id: 'infantil', label: 'Infantil & Kids' },
  ];

  const filteredProducts = useMemo(() => {
    return EYEWEAR_PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.shape.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesGender = 
        selectedGender === 'todos' || 
        product.gender.toLowerCase() === selectedGender.toLowerCase() ||
        product.gender === 'Unissex';

      return matchesCategory && matchesSearch && matchesGender;
    });
  }, [selectedCategory, searchQuery, selectedGender]);

  return (
    <section id="catalogo" className="py-16 bg-[#F9F7F2] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-700 block mb-2">
              Catálogo de Armações & Solares
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight">
              Coleções Selecionadas
            </h2>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/70 max-w-xl mt-2">
              Design contemporâneo, acetato italiano polido e encaixes anatômicos para máxima durabilidade e elegância.
            </p>
          </div>

          <div>
            <button
              onClick={onNavigateToLensStudio}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#1A1A1A] bg-[#1A1A1A] text-white hover:bg-orange-700 hover:border-orange-700 transition-colors uppercase text-xs tracking-widest font-bold"
            >
              <span>Experimentar Cores de Lente</span>
              <span className="text-base">→</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="border border-[#1A1A1A]/20 bg-white p-5 mb-10 space-y-4">
          
          {/* Category Tabs - Boxed Editorial */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors border ${
                  selectedCategory === cat.id
                    ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                    : 'border-[#1A1A1A]/20 bg-[#F9F7F2] text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search & Gender filter */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3 border-t border-[#1A1A1A]/10">
            
            {/* Search Input */}
            <div className="sm:col-span-8 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
              <input
                id="catalog-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar por formato (aviador, quadrado, gatinho), material (acetato, titânio)..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#F9F7F2] border border-[#1A1A1A]/30 text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-wider text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
                >
                  Limpar
                </button>
              )}
            </div>

            {/* Gender Filter Boxed */}
            <div className="sm:col-span-4 flex items-center gap-1 border border-[#1A1A1A]/20 bg-[#F9F7F2] p-1">
              {['todos', 'masculino', 'feminino', 'infantil'].map((gender) => (
                <button
                  key={gender}
                  onClick={() => setSelectedGender(gender)}
                  className={`flex-1 py-1.5 text-[10px] uppercase tracking-wider font-bold transition-colors ${
                    selectedGender === gender
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A]'
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>

          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 border border-[#1A1A1A]/20 bg-white p-8">
            <Glasses className="w-12 h-12 text-[#1A1A1A]/30 mx-auto mb-3" />
            <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">Nenhum modelo encontrado</h3>
            <p className="text-xs text-[#1A1A1A]/60 mt-1 max-w-sm mx-auto">
              Tente buscar por outro termo ou selecione outra categoria de óculos.
            </p>
            <button
              onClick={() => { setSelectedCategory('todos'); setSearchQuery(''); setSelectedGender('todos'); }}
              className="mt-4 px-4 py-2 border border-[#1A1A1A] bg-[#1A1A1A] text-white text-xs uppercase tracking-widest font-bold"
            >
              Resetar Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                id={`product-card-${product.id}`}
                className="group bg-white border border-[#1A1A1A]/20 overflow-hidden flex flex-col justify-between hover:border-[#1A1A1A] transition-colors"
              >
                {/* Image Section with Editorial Badges */}
                <div className="relative bg-[#EFECE6] aspect-4/3 overflow-hidden p-6 flex items-center justify-center border-b border-[#1A1A1A]/10">
                  {product.badge && (
                    <span className="absolute top-3 left-3 z-10 bg-[#1A1A1A] text-white text-[9px] uppercase tracking-widest font-bold px-2 py-0.5">
                      {product.badge}
                    </span>
                  )}

                  <span className="absolute top-3 right-3 z-10 text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 text-[#1A1A1A]/60 border border-[#1A1A1A]/20 bg-[#F9F7F2]">
                    {product.gender}
                  </span>

                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                  {/* Quick preview hover button */}
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="absolute inset-x-4 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold py-2.5 flex items-center justify-center gap-2"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Detalhes & Medidas</span>
                  </button>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4 bg-white">
                  
                  <div>
                    {/* Category and Rating */}
                    <div className="flex items-center justify-between text-xs text-[#1A1A1A]/60 mb-1.5">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-orange-700">
                        {product.categoryLabel}
                      </span>
                      <div className="flex items-center gap-1 text-[#1A1A1A] font-bold text-[11px]">
                        <Star className="w-3 h-3 fill-orange-500 text-orange-500" />
                        <span>{product.rating}</span>
                      </div>
                    </div>

                    {/* Product Name */}
                    <h3 
                      onClick={() => onSelectProduct(product)}
                      className="font-serif font-bold text-[#1A1A1A] text-lg leading-snug group-hover:text-orange-700 transition-colors cursor-pointer line-clamp-1"
                    >
                      {product.name}
                    </h3>

                    {/* Specs snippet */}
                    <p className="text-xs text-[#1A1A1A]/60 mt-1 line-clamp-1 italic font-serif">
                      {product.material} • {product.shape}
                    </p>

                    {/* Color swatches */}
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 font-bold">Cores:</span>
                      {product.colorsAvailable.map((c) => (
                        <div 
                          key={c.name}
                          className="w-3.5 h-3.5 border border-[#1A1A1A]/40"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Price and Action Buttons */}
                  <div className="pt-4 border-t border-[#1A1A1A]/10 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-2xl font-serif font-bold text-[#1A1A1A]">
                          R$ {product.price.toFixed(2).replace('.', ',')}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-[#1A1A1A]/40 line-through ml-2 font-serif">
                            R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                          </span>
                        )}
                      </div>
                      <span className="text-[9px] uppercase tracking-widest font-bold px-1.5 py-0.5 border border-[#1A1A1A]/20 text-[#1A1A1A]/70">
                        Até 6x
                      </span>
                    </div>

                    {/* 2 Marketplace Box Buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        id={`btn-card-shopee-${product.id}`}
                        href={product.shopeeUrl || STORE_INFO.shopeeStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 border border-[#1A1A1A] hover:bg-[#EE4D2D] hover:border-[#EE4D2D] hover:text-white text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider transition-colors"
                        title="Comprar na Shopee"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Shopee</span>
                      </a>

                      <a
                        id={`btn-card-ml-${product.id}`}
                        href={product.mlUrl || STORE_INFO.mercadoLivreStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 border border-[#1A1A1A] hover:bg-[#FFE600] hover:text-[#1A1A1A] text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider transition-colors"
                        title="Comprar no Mercado Livre"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Mercado L.</span>
                      </a>
                    </div>

                    {/* WhatsApp Quick Order button */}
                    <a
                      id={`btn-card-whatsapp-${product.id}`}
                      href={getWhatsAppUrl(product.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#1A1A1A] hover:bg-emerald-600 text-white font-bold text-[11px] uppercase tracking-widest transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Pedir no WhatsApp</span>
                    </a>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
