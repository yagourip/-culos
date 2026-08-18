import React, { useState } from 'react';
import { 
  X, 
  Wrench, 
  Sparkles, 
  MessageCircle, 
  Check, 
  Camera, 
  ArrowRight,
  ShieldCheck,
  FileText,
  ExternalLink
} from 'lucide-react';
import { REPAIR_SERVICES, getWhatsAppUrl, STORE_INFO } from '../data/catalog';

interface RepairQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RepairQuoteModal: React.FC<RepairQuoteModalProps> = ({ isOpen, onClose }) => {
  const [selectedFrameType, setSelectedFrameType] = useState<string>('Acetato');
  const [selectedIssues, setSelectedIssues] = useState<string[]>(['Alinhamento de Hastes']);
  const [urgency, setUrgency] = useState<string>('Normal (24-48h)');
  const [clientNotes, setClientNotes] = useState<string>('');

  if (!isOpen) return null;

  const frameTypes = [
    { id: 'Acetato', label: 'Acetato / Plástico' },
    { id: 'Metal', label: 'Metal Tradicional' },
    { id: 'Titanio', label: 'Titânio / Memória' },
    { id: 'TresPecas', label: 'Sem Aro (Três Peças / Fio de Nylon)' },
  ];

  const availableIssues = [
    { id: 'Alinhamento de Hastes', label: 'Haste torta / Óculos caindo do rosto', price: 35 },
    { id: 'Plaquetas e Parafusos', label: 'Plaquetas amareladas / Parafuso solto', price: 25 },
    { id: 'Solda a Laser', label: 'Haste ou ponte quebrada (necessita solda)', price: 75 },
    { id: 'Polimento de Acetato', label: 'Acetato fosco / esbranquiçado / riscado', price: 45 },
    { id: 'Troca/Ajuste de Lentes', label: 'Lente pulando / corte de novas lentes', price: 80 },
    { id: 'Limpeza Ultrassônica', label: 'Higienização profunda completa', price: 20 },
  ];

  const toggleIssue = (issueLabel: string) => {
    if (selectedIssues.includes(issueLabel)) {
      setSelectedIssues(selectedIssues.filter(i => i !== issueLabel));
    } else {
      setSelectedIssues([...selectedIssues, issueLabel]);
    }
  };

  const estimatedTotal = selectedIssues.reduce((acc, issueLabel) => {
    const found = availableIssues.find(i => i.id === issueLabel);
    return acc + (found ? found.price : 0);
  }, 0);

  const handleSendToWhatsApp = () => {
    const text = `🔧 *SOLICITAÇÃO DE ORÇAMENTO DE REPARO*\n\n` +
      `• *Material da Armação:* ${selectedFrameType}\n` +
      `• *Problemas Selecionados:* ${selectedIssues.join(', ') || 'Nenhum'}\n` +
      `• *Prazo Desejado:* ${urgency}\n` +
      `• *Estimativa Preliminar:* R$ ${estimatedTotal.toFixed(2).replace('.', ',')}\n` +
      (clientNotes ? `• *Observações do Cliente:* ${clientNotes}\n` : '') +
      `\nOlá equipe da Ótica Vision! Gostaria de confirmar a viabilidade e instruções de envio/visita.`;

    window.open(getWhatsAppUrl(text), '_blank');
    onClose();
  };

  return (
    <div id="repair-quote-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        id="repair-quote-modal-content"
        className="relative w-full max-w-2xl bg-[#F9F7F2] border border-[#1A1A1A] shadow-2xl overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-[#1A1A1A] text-white p-6 flex items-center justify-between border-b border-[#1A1A1A]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-[#F9F7F2]/30 bg-[#222222] flex items-center justify-center">
              <Wrench className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-orange-400 block">
                Assistência Especializada
              </span>
              <h3 className="text-xl font-serif font-bold text-[#F9F7F2]">
                Simulador de Orçamento de Reparo
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 border border-[#F9F7F2]/20 hover:border-orange-500 hover:bg-orange-600 text-white flex items-center justify-center transition-colors"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto bg-white">
          
          {/* Step 1: Material */}
          <div>
            <label className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] block mb-2">
              1. Qual o material da sua armação?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {frameTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedFrameType(type.id)}
                  className={`p-2.5 text-center text-xs border transition-colors ${
                    selectedFrameType === type.id
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white font-bold'
                      : 'border-[#1A1A1A]/20 bg-[#F9F7F2] text-[#1A1A1A]/80 hover:border-[#1A1A1A]'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Issues */}
          <div>
            <label className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] block mb-2">
              2. O que aconteceu com o óculos? (Pode marcar mais de um)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {availableIssues.map((issue) => {
                const isChecked = selectedIssues.includes(issue.id);
                return (
                  <button
                    key={issue.id}
                    type="button"
                    onClick={() => toggleIssue(issue.id)}
                    className={`p-3 text-left border flex items-start justify-between gap-3 transition-colors ${
                      isChecked 
                        ? 'border-orange-700 bg-orange-50/70 text-orange-950 font-semibold' 
                        : 'border-[#1A1A1A]/15 bg-[#F9F7F2] text-[#1A1A1A]/80 hover:border-[#1A1A1A]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div className={`w-4 h-4 border mt-0.5 flex items-center justify-center ${
                        isChecked ? 'border-orange-700 bg-orange-700 text-white' : 'border-[#1A1A1A]/30 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span className="text-xs leading-snug">{issue.label}</span>
                    </div>
                    <span className="text-xs font-serif font-bold text-[#1A1A1A] shrink-0">
                      R$ {issue.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Urgency */}
          <div>
            <label className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] block mb-2">
              3. Prazo desejado:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Normal (24-48h)', 'Expresso (Mesmo Dia)', 'Urgente (Em 2 Horas)'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setUrgency(p)}
                  className={`p-2 text-center text-xs border transition-colors ${
                    urgency === p 
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white font-bold' 
                      : 'border-[#1A1A1A]/20 bg-[#F9F7F2] text-[#1A1A1A]/80 hover:border-[#1A1A1A]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Notes */}
          <div>
            <label className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] block mb-2">
              4. Descreva detalhes (Marca, como quebrou, etc.):
            </label>
            <textarea
              value={clientNotes}
              onChange={(e) => setClientNotes(e.target.value)}
              rows={2}
              placeholder="Ex: Ray-Ban que quebrou na dobradiça esquerda, preciso que fique firme para usar no trabalho..."
              className="w-full p-3 bg-[#F9F7F2] border border-[#1A1A1A]/30 text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          {/* Estimate summary box */}
          <div className="p-4 bg-[#EFECE6] border border-[#1A1A1A]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 block font-bold">
                Estimativa Preliminar:
              </span>
              <div className="text-2xl font-serif font-bold text-[#1A1A1A]">
                R$ {estimatedTotal.toFixed(2).replace('.', ',')}
              </div>
              <p className="text-[10px] text-[#1A1A1A]/50 italic font-serif">
                *Valor sujeito à checagem física da estrutura no laboratório.
              </p>
            </div>

            <div className="text-right text-xs text-[#1A1A1A]/70">
              <span className="text-emerald-700 font-bold block">✓ Garantia de 90 dias</span>
              <span>Oficina em São Paulo • Envio Nacional</span>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-[#F9F7F2] border-t border-[#1A1A1A]/10 space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 border border-[#1A1A1A]/30 hover:border-[#1A1A1A] text-xs uppercase tracking-widest font-bold text-[#1A1A1A]"
            >
              Voltar
            </button>

            <button
              type="button"
              onClick={handleSendToWhatsApp}
              className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1A1A1A] hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enviar Orçamento no WhatsApp</span>
            </button>
          </div>

          {/* Alternative Google Forms link */}
          <div className="pt-2 border-t border-[#1A1A1A]/10 text-center">
            <a
              id="modal-repair-form-link"
              href={STORE_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-orange-800 hover:text-orange-950 font-bold underline underline-offset-2"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Ou prefere preencher o Formulário Completo com upload de fotos? Clique aqui</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
