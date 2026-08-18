import React from 'react';
import { FileText, ArrowRight, ExternalLink, CheckCircle2, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export const FormBanner: React.FC = () => {
  const formBenefits = [
    {
      title: 'Envio de Receita Oftálmica',
      desc: 'Anexe a foto da sua receita de grau para conferência de dioptria, eixo e DNP.'
    },
    {
      title: 'Personalização de Lentes',
      desc: 'Escolha tratamentos como Blue Light, Fotocromáticas, Polarizadas ou Alto Índice.'
    },
    {
      title: 'Orçamento Detalhado sem Compromisso',
      desc: 'Nossos técnicos ópticos analisam seu pedido e respondem com os melhores valores.'
    }
  ];

  return (
    <section id="formulario-encomenda" className="py-16 bg-[#EFECE6] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Main Boxed Editorial Container */}
        <div className="border border-[#1A1A1A] bg-white p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-xl">
          
          {/* Subtle dots background */}
          <div className="absolute inset-0 opacity-10 editorial-dots pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: Heading and Explanation */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-700 rounded-full" />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-700">
                  Canal de Atendimento Especializado
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A1A1A] tracking-tight leading-[1.05]">
                Formulário Oficial de Pedido & Receita Online
              </h2>

              <p className="text-sm text-[#1A1A1A]/70 leading-relaxed max-w-xl font-sans">
                Prefere registrar seus dados, escolher armação, lentes coloridas e anexar sua receita médica ou fotos do óculos danificado em uma página dedicada? Acesse nosso formulário oficial integrado.
              </p>

              {/* 3 Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#1A1A1A]/10">
                {formBenefits.map((b, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A1A1A]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-700 shrink-0" />
                      <span>{b.title}</span>
                    </div>
                    <p className="text-[11px] text-[#1A1A1A]/60 leading-normal">
                      {b.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Action Box Card */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-md bg-[#F9F7F2] border border-[#1A1A1A] p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-orange-700" />
                    <span className="font-serif font-bold text-base text-[#1A1A1A]">
                      Google Forms Oficial
                    </span>
                  </div>
                  <span className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 bg-[#1A1A1A] text-white">
                    24h Disponível
                  </span>
                </div>

                <div className="space-y-2 text-xs text-[#1A1A1A]/75">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                    <span>Preenchimento rápido em menos de 2 minutos</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                    <span>Suporte a upload de fotos da receita / óculos</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                    <span>Retorno com orçamento direto no seu WhatsApp/Email</span>
                  </p>
                </div>

                {/* Primary CTA Button */}
                <a
                  id="form-banner-btn-open"
                  href={STORE_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-4 bg-[#1A1A1A] hover:bg-orange-700 text-white font-bold text-xs uppercase tracking-widest transition-colors shadow-sm group"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-orange-300 group-hover:text-white" />
                    <span>Acessar Formulário Agora</span>
                  </div>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <p className="text-[10px] text-center text-[#1A1A1A]/50 italic font-serif">
                  Link seguro: forms.gle/bz7UHnye7tjo1weJ8
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
