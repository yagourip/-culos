import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, STORE_INFO } from '../data/catalog';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 bg-[#EFECE6] border-b border-[#1A1A1A]/10">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-700 block mb-2">
            Perguntas & Respostas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight">
            Dúvidas Frequentes
          </h2>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-2">
            Tudo o que você precisa saber sobre compras na Shopee, Mercado Livre, lentes e consertos.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div 
                key={item.id}
                className="bg-white border border-[#1A1A1A]/20 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-[#1A1A1A] hover:text-orange-700 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base">{item.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#1A1A1A]/40 transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-orange-700' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed border-t border-[#1A1A1A]/10 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Support Box */}
        <div className="mt-10 p-6 sm:p-8 bg-[#F9F7F2] border border-[#1A1A1A] text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-serif font-bold text-lg text-[#1A1A1A]">Ainda tem alguma dúvida específica?</h4>
            <p className="text-xs text-[#1A1A1A]/60 mt-0.5">Nossa equipe de consultores ópticos responde rapidamente no WhatsApp.</p>
          </div>
          <a
            href={STORE_INFO.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
