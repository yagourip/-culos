import React, { useState } from 'react';
import { 
  Eye, 
  Sparkles, 
  ShieldCheck, 
  MessageCircle, 
  Check
} from 'lucide-react';
import { LENS_COLORS, getWhatsAppUrl } from '../data/catalog';
import { LensColor } from '../types';

export const LensColorStudio: React.FC = () => {
  const [selectedLens, setSelectedLens] = useState<LensColor>(LENS_COLORS[0]);
  const [frameShape, setFrameShape] = useState<'aviator' | 'square' | 'round' | 'hexagonal'>('aviator');
  const [viewMode, setViewMode] = useState<'glasses' | 'world'>('glasses');

  const handleOrderLens = (lens: LensColor) => {
    const text = `Olá! Gostaria de encomendar um óculos com a *${lens.name}* (${lens.tintName}) no formato *${frameShape.toUpperCase()}*. Podem me passar os valores e opções?`;
    window.open(getWhatsAppUrl(text), '_blank');
  };

  return (
    <section id="lentes" className="py-20 bg-[#1A1A1A] text-[#F9F7F2] relative overflow-hidden border-b border-[#F9F7F2]/10">
      {/* Subtle Dot texture */}
      <div className="absolute inset-0 opacity-10 editorial-dots pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#F9F7F2]/15 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-400 block mb-2">
              Colorimetria & Filtros Ópticos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F9F7F2] tracking-tight">
              Lentes de Cores & Tratamentos
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#F9F7F2]/70 max-w-md">
            Lentes solares personalizadas com proteção UV400 completa, filtros para direção noturna (Night Drive) e cores degradê com repouso ocular.
          </p>
        </div>

        {/* Interactive Studio / Simulator (Section Anchor #simulador) */}
        <div id="simulador" className="scroll-mt-24 mb-16">
          <div className="border border-[#F9F7F2]/20 bg-[#222222] p-6 sm:p-10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Visual Simulator Display */}
              <div className="lg:col-span-7 space-y-5">
                
                <div className="flex items-center justify-between border-b border-[#F9F7F2]/10 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase tracking-widest text-[#F9F7F2]/50 font-bold">Simulador:</span>
                    <span className="text-xs font-serif italic text-orange-400 font-bold">
                      {selectedLens.tintName}
                    </span>
                  </div>

                  {/* View Mode Toggle Boxed */}
                  <div className="flex border border-[#F9F7F2]/20 bg-[#1A1A1A] p-0.5 text-[10px] uppercase tracking-wider font-bold">
                    <button
                      onClick={() => setViewMode('glasses')}
                      className={`px-3 py-1.5 transition-colors ${
                        viewMode === 'glasses' 
                          ? 'bg-[#F9F7F2] text-[#1A1A1A]' 
                          : 'text-[#F9F7F2]/60 hover:text-white'
                      }`}
                    >
                      Armação
                    </button>
                    <button
                      onClick={() => setViewMode('world')}
                      className={`px-3 py-1.5 transition-colors ${
                        viewMode === 'world' 
                          ? 'bg-[#F9F7F2] text-[#1A1A1A]' 
                          : 'text-[#F9F7F2]/60 hover:text-white'
                      }`}
                    >
                      Visão dos Olhos
                    </button>
                  </div>
                </div>

                {/* Simulator Canvas Stage */}
                <div className="relative h-72 sm:h-84 bg-[#151515] border border-[#F9F7F2]/15 flex items-center justify-center p-6 overflow-hidden">
                  
                  {viewMode === 'glasses' ? (
                    <div className="relative w-full max-w-md flex items-center justify-center">
                      
                      {/* SVG Eyewear Silhouette */}
                      <svg 
                        viewBox="0 0 500 220" 
                        className="w-full h-auto drop-shadow-2xl"
                      >
                        <defs>
                          <linearGradient id="lensGradEditorial" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={selectedLens.colorHex} stopOpacity="0.88" />
                            <stop offset="100%" stopColor={selectedLens.colorHex} stopOpacity="0.5" />
                          </linearGradient>

                          <linearGradient id="glareGrad" x1="0%" y1="0%" x2="100%" y2="50%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
                            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.05" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                          </linearGradient>
                        </defs>

                        {/* Temples */}
                        <path d="M 40 90 Q 20 60 10 50" stroke="#d4af37" strokeWidth="5" strokeLinecap="round" fill="none" />
                        <path d="M 460 90 Q 480 60 490 50" stroke="#d4af37" strokeWidth="5" strokeLinecap="round" fill="none" />

                        {/* Bridge */}
                        <path d="M 215 90 Q 250 78 285 90" stroke="#eab308" strokeWidth="7" strokeLinecap="round" fill="none" />
                        <path d="M 225 78 Q 250 72 275 78" stroke="#ca8a04" strokeWidth="3" strokeLinecap="round" fill="none" />

                        {/* Pads */}
                        <circle cx="218" cy="115" r="6" fill="#cbd5e1" opacity="0.8" />
                        <circle cx="282" cy="115" r="6" fill="#cbd5e1" opacity="0.8" />

                        {/* Left Lens */}
                        {frameShape === 'round' ? (
                          <ellipse cx="140" cy="110" rx="75" ry="65" fill="url(#lensGradEditorial)" />
                        ) : frameShape === 'hexagonal' ? (
                          <polygon points="80,80 140,55 200,80 200,140 140,165 80,140" fill="url(#lensGradEditorial)" />
                        ) : frameShape === 'square' ? (
                          <rect x="70" y="55" width="145" height="110" rx="16" fill="url(#lensGradEditorial)" />
                        ) : (
                          <path d="M 80 75 C 130 65, 190 70, 205 90 C 215 130, 185 165, 140 165 C 85 165, 65 125, 80 75 Z" fill="url(#lensGradEditorial)" />
                        )}
                        <ellipse cx="120" cy="90" rx="50" ry="30" fill="url(#glareGrad)" transform="rotate(-20 120 90)" />

                        {/* Left Rim */}
                        {frameShape === 'round' ? (
                          <ellipse cx="140" cy="110" rx="77" ry="67" stroke="#eab308" strokeWidth="6" fill="none" />
                        ) : frameShape === 'hexagonal' ? (
                          <polygon points="80,80 140,55 200,80 200,140 140,165 80,140" stroke="#eab308" strokeWidth="6" fill="none" />
                        ) : frameShape === 'square' ? (
                          <rect x="70" y="55" width="145" height="110" rx="16" stroke="#eab308" strokeWidth="6" fill="none" />
                        ) : (
                          <path d="M 80 75 C 130 65, 190 70, 205 90 C 215 130, 185 165, 140 165 C 85 165, 65 125, 80 75 Z" stroke="#eab308" strokeWidth="7" fill="none" />
                        )}

                        {/* Right Lens */}
                        {frameShape === 'round' ? (
                          <ellipse cx="360" cy="110" rx="75" ry="65" fill="url(#lensGradEditorial)" />
                        ) : frameShape === 'hexagonal' ? (
                          <polygon points="300,80 360,55 420,80 420,140 360,165 300,140" fill="url(#lensGradEditorial)" />
                        ) : frameShape === 'square' ? (
                          <rect x="285" y="55" width="145" height="110" rx="16" fill="url(#lensGradEditorial)" />
                        ) : (
                          <path d="M 420 75 C 370 65, 310 70, 295 90 C 285 130, 315 165, 360 165 C 415 165, 435 125, 420 75 Z" fill="url(#lensGradEditorial)" />
                        )}
                        <ellipse cx="380" cy="90" rx="50" ry="30" fill="url(#glareGrad)" transform="rotate(-20 380 90)" />

                        {/* Right Rim */}
                        {frameShape === 'round' ? (
                          <ellipse cx="360" cy="110" rx="77" ry="67" stroke="#eab308" strokeWidth="6" fill="none" />
                        ) : frameShape === 'hexagonal' ? (
                          <polygon points="300,80 360,55 420,80 420,140 360,165 300,140" stroke="#eab308" strokeWidth="6" fill="none" />
                        ) : frameShape === 'square' ? (
                          <rect x="285" y="55" width="145" height="110" rx="16" stroke="#eab308" strokeWidth="6" fill="none" />
                        ) : (
                          <path d="M 420 75 C 370 65, 310 70, 295 90 C 285 130, 315 165, 360 165 C 415 165, 435 125, 420 75 Z" stroke="#eab308" strokeWidth="7" fill="none" />
                        )}
                      </svg>

                    </div>
                  ) : (
                    /* World View Simulation */
                    <div className="relative w-full h-full">
                      <img 
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" 
                        alt="Visão de Paisagem"
                        className="w-full h-full object-cover"
                      />
                      <div 
                        className="absolute inset-0 transition-all duration-500"
                        style={{ 
                          backgroundColor: selectedLens.colorHex,
                          opacity: selectedLens.id === 'lens-yellow' ? 0.35 : selectedLens.id === 'lens-rose' ? 0.4 : 0.6
                        }}
                      />
                      <div className="absolute bottom-3 left-3 bg-[#1A1A1A]/90 px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-white border border-[#F9F7F2]/20">
                        Visão através da {selectedLens.name}
                      </div>
                    </div>
                  )}

                </div>

                {/* Shape Selector Bar */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#F9F7F2]/60 font-bold">Silhueta:</span>
                  <div className="flex gap-2">
                    {[
                      { id: 'aviator', label: 'Aviador' },
                      { id: 'square', label: 'Quadrado' },
                      { id: 'round', label: 'Redondo' },
                      { id: 'hexagonal', label: 'Hexagonal' },
                    ].map((shape) => (
                      <button
                        key={shape.id}
                        onClick={() => setFrameShape(shape.id as any)}
                        className={`px-3 py-1 text-[10px] uppercase tracking-wider font-bold border transition-colors ${
                          frameShape === shape.id
                            ? 'bg-[#F9F7F2] text-[#1A1A1A] border-[#F9F7F2]'
                            : 'bg-transparent text-[#F9F7F2]/60 border-[#F9F7F2]/20 hover:border-[#F9F7F2]'
                        }`}
                      >
                        {shape.label}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Selected Lens Information */}
              <div className="lg:col-span-5 space-y-6 bg-[#1A1A1A] p-6 sm:p-8 border border-[#F9F7F2]/15">
                
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="w-4 h-4 border border-[#F9F7F2]/40"
                      style={{ backgroundColor: selectedLens.colorHex }}
                    />
                    <h3 className="text-2xl font-serif font-bold text-[#F9F7F2]">{selectedLens.name}</h3>
                  </div>
                  <p className="text-xs uppercase tracking-widest text-orange-400 font-bold">
                    {selectedLens.tintName} • {selectedLens.transmission}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#F9F7F2]/70 leading-relaxed font-sans">
                  {selectedLens.description}
                </p>

                {/* Specs Boxed */}
                <div className="space-y-3 text-xs">
                  <div className="p-3 border border-[#F9F7F2]/15 bg-[#222222]">
                    <span className="text-[10px] uppercase tracking-widest text-[#F9F7F2]/50 block">Recomendação</span>
                    <span className="text-[#F9F7F2] font-semibold">{selectedLens.bestFor}</span>
                  </div>

                  <div className="p-3 border border-[#F9F7F2]/15 bg-[#222222] flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-[#F9F7F2]/50">Certificação</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1 text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {selectedLens.uvProtection}
                    </span>
                  </div>
                </div>

                {/* Direct Order Button */}
                <button
                  id="btn-order-selected-lens"
                  onClick={() => handleOrderLens(selectedLens)}
                  className="w-full flex items-center justify-between p-4 border border-[#F9F7F2] bg-[#F9F7F2] text-[#1A1A1A] hover:bg-orange-700 hover:border-orange-700 hover:text-white transition-colors uppercase text-xs tracking-widest font-bold"
                >
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>Encomendar Lente no WhatsApp</span>
                  </div>
                  <span className="text-lg">→</span>
                </button>

              </div>

            </div>

          </div>
        </div>

        {/* Lens Color Swatch Grid Selector */}
        <div>
          <h3 className="text-xs uppercase tracking-widest font-bold text-[#F9F7F2]/70 mb-4">
            Paleta de Cores Disponíveis:
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {LENS_COLORS.map((lens) => {
              const isSelected = selectedLens.id === lens.id;
              return (
                <button
                  key={lens.id}
                  id={`lens-swatch-${lens.id}`}
                  onClick={() => setSelectedLens(lens)}
                  className={`p-3 border text-center transition-colors flex flex-col items-center justify-between gap-2 group ${
                    isSelected
                      ? 'bg-[#222222] border-orange-400 ring-1 ring-orange-400'
                      : 'bg-[#151515] border-[#F9F7F2]/15 hover:border-[#F9F7F2]/40'
                  }`}
                >
                  <div 
                    className="w-8 h-8 border border-[#F9F7F2]/30 flex items-center justify-center"
                    style={{ backgroundColor: lens.colorHex }}
                  >
                    {isSelected && (
                      <Check className="w-4 h-4 text-white font-bold" />
                    )}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#F9F7F2] block leading-tight">
                      {lens.tintName}
                    </span>
                    <span className="text-[9px] text-[#F9F7F2]/40 block mt-0.5">
                      {lens.transmission.split('-')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
