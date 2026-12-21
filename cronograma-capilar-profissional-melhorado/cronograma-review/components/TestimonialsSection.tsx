'use client';

import React from 'react';
import { CalendarCheck, ClipboardList, HeartHandshake, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'Avalie antes de indicar',
    text: 'Converse com a cliente, observe as condições dos fios e escolha a etapa adequada. O diagnóstico orienta a conversa; não substitui a avaliação profissional.',
  },
  {
    icon: CalendarCheck,
    title: 'Monte um plano possível',
    text: 'Apresente uma sequência de cuidados e combine os retornos conforme a necessidade do cabelo e as orientações de uso dos produtos.',
  },
  {
    icon: HeartHandshake,
    title: 'Acompanhe a evolução',
    text: 'Registre o atendimento, explique os cuidados em casa e convide a cliente a retornar para reavaliar os fios.',
  },
];

export const TestimonialsSection: React.FC = () => (
  <section className="py-20 lg:py-28 relative bg-[#0d0f18] border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#181a26] text-[#f3cf7a] border border-[#d4af37]/35">
          <Sparkles className="w-3.5 h-3.5" /> Relacionamento e recorrência
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
          Transforme cada atendimento em uma oportunidade de cuidado contínuo
        </h2>
        <p className="text-base text-gray-300 leading-relaxed">
          Um bom protocolo começa com avaliação profissional e continua com orientação clara,
          acompanhamento e retorno combinado com a cliente.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <article key={step.title} className="p-7 rounded-2xl bg-[#121422] border border-white/10 hover:border-[#d4af37]/35 transition-colors">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-bold tracking-widest text-[#d4af37]">ETAPA 0{index + 1}</span>
                <Icon className="w-6 h-6 text-[#f3cf7a]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{step.text}</p>
            </article>
          );
        })}
      </div>
      <p className="mt-8 text-center text-xs text-gray-500">
        Os resultados variam conforme o histórico capilar, a avaliação, a técnica utilizada e a adesão ao plano. Não há garantia de agenda ou faturamento.
      </p>
    </div>
  </section>
);
