'use client';

import React from 'react';
import {
  Calendar,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { getWhatsAppLink } from '@/lib/constants';

export const WeeklyProtocolSection: React.FC = () => {
  const weeks = [
    {
      weekNumber: "Semana 1",
      title: "Hidratação Hídrica & Alinhamento",
      product: "Máscara Queratina (1Kg) + Fluído de Escova",
      focus: "Cuidado voltado à hidratação e maleabilidade, conforme avaliação",
      benefit: "Observe a resposta dos fios e registre a evolução do tratamento.",
      badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    },
    {
      weekNumber: "Semana 2",
      title: "Nutrição Lipídica & Anti-Frizz",
      product: "Máscara Óleo de Argan (1Kg) + Fluído de Escova",
      focus: "Etapa de nutrição, conforme indicação e rótulo do fabricante",
      benefit: "Oriente a cliente sobre manutenção e cuidados entre as visitas.",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    },
    {
      weekNumber: "Semana 3",
      title: "Reconstrução & Reposição de Massa",
      product: "Máscara Colágeno (1Kg) + Fluído de Escova",
      focus: "Cuidado voltado à reposição de proteínas, conforme avaliação",
      benefit: "Reavalie a resistência e a condição dos fios antes de cada etapa.",
      badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    },
    {
      weekNumber: "Semana 4",
      title: "Blindagem, Selamento & Brilho Espelhado",
      product: "Máscara Argan + Fluído de Escova com Brushing Polido",
      focus: "Finalização e avaliação da resposta dos fios",
      benefit: "Converse sobre os resultados percebidos e planeje a continuidade, se indicada.",
      badgeColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    },
  ];

  return (
    <section className="py-20 lg:py-28 relative bg-[#0b0c12] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#181a26] text-[#f3cf7a] border border-[#d4af37]/35">
            <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Passo a Passo de Aplicação no Salão</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            Um exemplo de protocolo de 4 semanas que{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-amber-300">
              pode apoiar a fidelização de clientes
            </span>
          </h2>

          <p className="text-base text-gray-300 leading-relaxed">
            Exemplo de como apresentar um plano de cuidado no seu salão: você não vende &quot;uma hidratação&quot;, você
            apresenta um <strong className="text-white">plano de cuidado capilar</strong> e combina os retornos de acordo com a avaliação dos fios.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-amber-200/80">Exemplo ilustrativo de organização comercial. Não substitui o protocolo oficial do fabricante: ajuste etapas, frequência e aplicação conforme o rótulo e a avaliação profissional.</p>

        {/* 4 Weeks Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {weeks.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-[#121420] border border-white/10 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between space-y-4 relative group"
            >
              {/* Top Step Number */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${item.badgeColor}`}
                  >
                    {item.weekNumber}
                  </span>
                  <span className="text-xs text-gray-500 font-mono">0{index + 1}/04</span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>

                <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#d4af37]">
                    Produto Utilizado:
                  </span>
                  <p className="text-xs font-semibold text-gray-200">{item.product}</p>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed">{item.focus}</p>
              </div>

              {/* Bottom Result */}
              <div className="pt-3 border-t border-white/10 text-xs text-emerald-400 flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{item.benefit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Script de Vendas de Balcão / Lavatório */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#171510] via-[#201a12] to-[#171510] border border-[#d4af37]/40 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs uppercase font-bold text-[#d4af37] tracking-wider flex items-center gap-1.5 justify-center lg:justify-start">
              <Sparkles className="w-3.5 h-3.5" /> Como Vender na Prática
            </span>
            <h4 className="text-lg sm:text-xl font-bold text-white">
              O Salão não vende produto, o Salão vende o resultado visível e o cuidado semanal.
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
              Ao final da primeira lavagem, a cabeleireira mostra o espelho e diz:
              <em className="text-[#fce49d]">
                &nbsp;&quot;Seu cabelo absorveu a primeira etapa hídrica. Para mantermos esse brilho e
                evitar que ele quebre na escovação diária, vamos reservar suas terças-feiras para o
                ciclo de 4 semanas.&quot;
              </em>
            </p>
          </div>

          <a
            href={getWhatsAppLink("Olá! Gostaria de receber o protocolo técnico de aplicação do Kit Cronograma Capilar Lucrativo.")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-[#0c0d14] bg-gradient-to-r from-[#fce49d] to-[#d4af37] shadow-md hover:shadow-lg transition-all"
          >
            <span>Receber Protocolo no WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
