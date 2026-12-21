'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircle, ShieldCheck } from 'lucide-react';
import { WHATSAPP_DISPLAY, getWhatsAppLink } from '@/lib/constants';

interface FaqItem {
  question: string;
  answer: string;
}

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: "Como funciona o benefício do Site com Diagnóstico Capilar?",
      answer:
        "O benefício pode incluir uma página para o salão e uma ferramenta interativa de Diagnóstico Capilar Online. Consulte a MF Cosméticos para confirmar elegibilidade, recursos incluídos, prazo de implantação, hospedagem, manutenção e eventuais custos.",
    },
    {
      question: "O Kit Cronograma Capilar é de uso exclusivo para profissionais?",
      answer:
        "A oferta apresentada nesta página é direcionada a cabeleireiros, profissionais e salões. Consulte o rótulo e as orientações do fabricante para confirmar a indicação e o modo de uso de cada item.",
    },
    {
      question: "Quantas aplicações completas rende o kit?",
      answer:
        "A composição informada é: Shampoo Hidratante (1 Litro), Máscara Queratina (1 Kg), Máscara Colágeno (1 Kg), Máscara Óleo de Argan (1 Kg) e Fluído de Escova Finalizador (1 Litro). O rendimento varia conforme comprimento, densidade, quantidade aplicada e protocolo. Peça ao distribuidor uma estimativa técnica por serviço.",
    },
    {
      question: "Quanto posso cobrar no pacote de 4 sessões no meu salão?",
      answer:
        "O preço deve considerar sua região, posicionamento, tempo de atendimento, consumo real de produto, mão de obra, impostos e demais despesas. Use o simulador desta página apenas como estimativa de faturamento bruto; ele não calcula lucro.",
    },
    {
      question: "O kit é compatível com químicas, luzes e progressivas?",
      answer:
        "A compatibilidade depende da condição dos fios, dos procedimentos químicos realizados e das instruções do fabricante. Faça avaliação profissional, teste de mecha quando indicado e siga o rótulo. Confirme com a MF Cosméticos as indicações específicas de cada produto e a temperatura de proteção térmica declarada pelo fabricante.",
    },
    {
      question: "Como funciona a entrega e o pedido com a MF Cosméticos Profissionais?",
      answer:
        `Você pode consultar pedido, preço, disponibilidade, frete, emissão de nota fiscal e suporte diretamente pelo WhatsApp ${WHATSAPP_DISPLAY}. Confirme as condições comerciais e prazos antes de fechar a compra.`,
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 relative bg-[#0a0b12] border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#181926] text-[#f3cf7a] border border-[#d4af37]/35">
            <HelpCircle className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Perguntas Frequentes dos Salões Parceiros</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            Tire suas dúvidas sobre o{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-amber-300">
              Kit Cronograma Capilar
            </span>
          </h2>

          <p className="text-sm sm:text-base text-gray-300">
            Transparência total para você tomar a melhor decisão para a lucratividade do seu salão.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#141624] border-[#d4af37]/50 shadow-[0_4px_20px_rgba(212,175,55,0.1)]'
                    : 'bg-[#0f101a] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-white text-sm sm:text-base focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-white/5 text-[#f3cf7a] text-xs flex items-center justify-center shrink-0 border border-white/10">
                      {idx + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#d4af37] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 space-y-3">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-10 p-6 rounded-2xl bg-[#131522] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white">Ficou com alguma dúvida específica?</h4>
            <p className="text-xs text-gray-400">
              Fale com a equipe e confirme as informações do produto e da oferta.
            </p>
          </div>

          <a
            href={getWhatsAppLink("Olá! Tenho uma dúvida sobre o Kit Cronograma Capilar Lucrativo.")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Tirar Dúvida no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
