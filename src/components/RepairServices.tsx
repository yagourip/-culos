import React from 'react';
import { 
  Wrench, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  MessageCircle, 
  ArrowRight, 
  ShieldCheck, 
  Check
} from 'lucide-react';
import { REPAIR_SERVICES, STORE_INFO, getWhatsAppUrl } from '../data/catalog';
import { RepairService } from '../types';

interface RepairServicesProps {
  onOpenQuoteModal: () => void;
}

export const RepairServices: React.FC<RepairServicesProps> = ({ onOpenQuoteModal }) => {
  const handleQuickRepairWhatsApp = (service: RepairService) => {
    const text = `Olá! Preciso do serviço de *${service.title}* para meu óculos. Podem me passar mais detalhes e como enviar minha armação?`;
    window.open(getWhatsAppUrl(text), '_blank');
  };

  const workflowSteps = [
    {
      num: '01',
      title: 'Envio ou Visita',
      desc: 'Traga seu óculos à oficina física ou envie via Correios / Sedex com código de rastreio.',
    },
    {
      num: '02',
      title: 'Diagnóstico Óptico',
      desc: 'Nossos técnicos analisam a estrutura da armação, o tipo de liga e a integridade das lentes.',
    },
    {
      num: '03',
      title: 'Ajuste ou Solda',
      desc: 'Executamos o reparo com equipamento a laser, troca de peças originais e alinhamento milimétrico.',
    },
    {
      num: '04',
      title: 'Controle & Devolução',
      desc: 'Higienização ultrassônica, teste de simetria anatômica e devolução com garantia de serviço.',
    },
  ];

  return (
    <section id="reparo" className="py-16 bg-[#F9F7F2] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-700 block mb-2">
              Laboratório & Assistência Técnica
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight">
              Reparo & Ajuste de Precisão
            </h2>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/70 max-w-xl mt-2">
              Não descarte seus óculos favoritos. Nosso laboratório é equipado com solda a laser para metal e titânio, polimento de acetato e alinhamento anatômico.
            </p>
          </div>

          <div>
            <button
              id="btn-open-quote-calculator"
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#1A1A1A] bg-[#1A1A1A] text-white hover:bg-orange-700 hover:border-orange-700 transition-colors uppercase text-xs tracking-widest font-bold"
            >
              <Wrench className="w-4 h-4 text-orange-400" />
              <span>Simular Orçamento Online</span>
            </button>
          </div>
        </div>

        {/* Workflow 4 Columns with Serif Numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {workflowSteps.map((step) => (
            <div 
              key={step.num}
              className="border border-[#1A1A1A]/15 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A]/20 block mb-3">
                  {step.num}
                </span>
                <h4 className="font-bold text-sm text-[#1A1A1A] mb-2 uppercase tracking-wide">
                  {step.title}
                </h4>
                <p className="text-xs text-[#1A1A1A]/60 leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Services List Grid */}
        <div className="mb-12">
          <h3 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] mb-6 border-b border-[#1A1A1A] pb-2">
            Tabela de Serviços Especializados
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REPAIR_SERVICES.map((service) => (
              <div 
                key={service.id}
                id={`service-card-${service.id}`}
                className="bg-white border border-[#1A1A1A]/20 p-6 flex flex-col justify-between hover:border-[#1A1A1A] transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 border border-[#1A1A1A]/20 bg-[#EFECE6] text-orange-800">
                      {service.highlight}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-[#1A1A1A]/60 font-semibold">
                      <Clock className="w-3 h-3 text-orange-700" />
                      {service.estimatedTime}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-lg text-[#1A1A1A] group-hover:text-orange-700 transition-colors mb-2">
                    {service.title}
                  </h4>

                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  <div className="border-t border-[#1A1A1A]/10 pt-3 space-y-1.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 block mb-1">Incluso:</span>
                    {service.included.map((item) => (
                      <div key={item} className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/80">
                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#1A1A1A]/10 mt-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 block">Investimento:</span>
                    <span className="text-base font-serif font-bold text-[#1A1A1A]">
                      {service.priceRange}
                    </span>
                  </div>

                  <button
                    onClick={() => handleQuickRepairWhatsApp(service)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#1A1A1A] bg-[#1A1A1A] text-white hover:bg-emerald-600 hover:border-emerald-600 transition-colors uppercase text-[10px] tracking-wider font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Cotar Reparo</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
