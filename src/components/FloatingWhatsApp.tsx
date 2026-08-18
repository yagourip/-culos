import React, { useState } from 'react';
import { MessageCircle, X, Send, FileText, ExternalLink } from 'lucide-react';
import { STORE_INFO, getWhatsAppUrl } from '../data/catalog';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickPrompts = [
    {
      id: 'p1',
      title: 'Quero comprar um óculos',
      message: 'Olá! Gostaria de ver opções de óculos e armações disponíveis para pronta entrega.',
    },
    {
      id: 'p2',
      title: 'Quero lentes coloridas ou de grau',
      message: 'Olá! Gostaria de cotar lentes de grau / lentes coloridas para a minha armação.',
    },
    {
      id: 'p3',
      title: 'Preciso de conserto ou ajuste',
      message: 'Olá! Meu óculos danificou e gostaria de um orçamento de conserto.',
    },
    {
      id: 'p4',
      title: 'Dúvida sobre Shopee / Mercado Livre',
      message: 'Olá! Tenho uma dúvida sobre uma compra na loja de vocês na Shopee / Mercado Livre.',
    },
  ];

  const handleSendPrompt = (msgText: string) => {
    window.open(getWhatsAppUrl(msgText), '_blank');
    setIsOpen(false);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) {
      window.open(STORE_INFO.whatsappDirectUrl, '_blank');
    } else {
      window.open(getWhatsAppUrl(customMsg), '_blank');
    }
    setCustomMsg('');
    setIsOpen(false);
  };

  return (
    <div id="floating-whatsapp-container" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Quick Chat Popup Dialog - Editorial Boxed */}
      {isOpen && (
        <div 
          id="whatsapp-chat-popup"
          className="mb-3 w-80 sm:w-96 bg-[#F9F7F2] border border-[#1A1A1A] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="bg-[#1A1A1A] text-white p-4 flex items-center justify-between border-b border-[#1A1A1A]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-[#F9F7F2]/30 bg-[#222222] flex items-center justify-center text-white">
                <MessageCircle className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm leading-tight text-[#F9F7F2]">
                  Ótica Vision & Lab
                </h4>
                <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">
                  ● Atendimento em Tempo Real
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 border border-[#F9F7F2]/20 hover:border-orange-500 text-white flex items-center justify-center transition-colors"
              aria-label="Fechar chat"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-white space-y-3 max-h-96 overflow-y-auto">
            <div className="p-3 bg-[#EFECE6] border border-[#1A1A1A]/10 text-xs text-[#1A1A1A] space-y-1">
              <p className="font-serif font-bold text-sm text-[#1A1A1A]">Olá! Bem-vindo à Ótica Vision</p>
              <p className="text-[#1A1A1A]/70 text-xs font-sans">Como nosso time de especialistas pode te ajudar hoje?</p>
            </div>

            {/* Quick action buttons */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50 block px-1">
                Selecione uma opção rápida:
              </span>
              
              {/* Form direct link option */}
              <a
                id="whatsapp-popup-form-link"
                href={STORE_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left p-2.5 bg-orange-50 hover:bg-orange-700 hover:text-white text-orange-950 text-xs font-bold border border-orange-700/40 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-1.5 font-sans">
                  <FileText className="w-3.5 h-3.5 text-orange-700 group-hover:text-white" />
                  <span>📋 Preencher Formulário com Receita</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {quickPrompts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSendPrompt(p.message)}
                  className="w-full text-left p-2.5 bg-[#F9F7F2] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] text-xs font-semibold border border-[#1A1A1A]/15 transition-all flex items-center justify-between group"
                >
                  <span className="font-sans">{p.title}</span>
                  <span className="text-xs group-hover:translate-x-0.5 transition-transform">→</span>
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <form onSubmit={handleSendCustom} className="pt-2">
              <div className="relative">
                <input
                  type="text"
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  placeholder="Ou digite sua dúvida aqui..."
                  className="w-full pl-3 pr-10 py-2.5 bg-[#F9F7F2] border border-[#1A1A1A]/30 text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#1A1A1A] hover:bg-emerald-600 text-white text-[10px] uppercase font-bold tracking-wider transition-colors"
                  aria-label="Enviar mensagem"
                >
                  Enviar
                </button>
              </div>
            </form>
          </div>

          {/* Footer note */}
          <div className="px-4 py-2 bg-[#F9F7F2] border-t border-[#1A1A1A]/10 text-[9px] uppercase tracking-wider text-center text-[#1A1A1A]/50 font-bold">
            Atendimento oficial via WhatsApp com consultores ópticos
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <div className="flex items-center gap-2">
        {/* Tooltip badge if closed */}
        {!isOpen && (
          <div className="hidden sm:flex items-center gap-2 py-1.5 px-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-wider font-bold shadow-xl border border-[#F9F7F2]/30 animate-in fade-in duration-300">
            <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full animate-ping" />
            <span>Pedidos WhatsApp</span>
          </div>
        )}

        <button
          id="floating-whatsapp-btn"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-95 z-50 ${
            !isOpen ? 'whatsapp-pulse' : ''
          }`}
          aria-label="Abrir WhatsApp para Pedidos"
          title="Peça pelo WhatsApp"
        >
          {isOpen ? (
            <X className="w-7 h-7" />
          ) : (
            <MessageCircle className="w-8 h-8 fill-white text-white" />
          )}
        </button>
      </div>

    </div>
  );
};
