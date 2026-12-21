'use client';

import React from 'react';
import {
  AlertTriangle,
  CalendarX,
  UserX,
  TrendingDown,
  Sparkles,
  Repeat,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { getWhatsAppLink } from '@/lib/constants';

export const PainAwarenessSection: React.FC = () => {
  return (
    <section id="problema" className="py-20 lg:py-28 relative bg-[#0d0e15] border-b border-white/10 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/30">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>Diagnóstico de Faturamento do Salão</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            O verdadeiro problema do seu salão{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-rose-400 to-amber-300">
              não é a falta de clientes, é a falta de recorrência.
            </span>
          </h2>

          <p className="text-base text-gray-300 leading-relaxed">
            Quando a agenda depende apenas de atendimentos avulsos, pode ser mais difícil planejar os retornos. Um plano de cuidado contínuo é uma alternativa comercial a avaliar:
          </p>
        </div>

        {/* 3 Real Pain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 lg:mt-16">
          {/* Dor 1 */}
          <div className="p-7 rounded-2xl bg-[#131520] border border-rose-500/20 hover:border-rose-500/40 transition-all duration-300 flex flex-col justify-between group shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-105 transition-transform">
                <CalendarX className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">
                Depender do acaso e ver a agenda vazia no meio da semana.
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                A sexta-feira e o sábado lotam, mas as terças e quartas-feiras são vazias. Os custos
                fixos de luz, água, aluguel e equipe continuam correndo enquanto as cadeiras ficam
                desocupadas.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-rose-400/90 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Oscilação e instabilidade de faturamento</span>
            </div>
          </div>

          {/* Dor 2 */}
          <div className="p-7 rounded-2xl bg-[#131520] border border-rose-500/20 hover:border-rose-500/40 transition-all duration-300 flex flex-col justify-between group shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-105 transition-transform">
                <UserX className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">
                Cliente faz um serviço avulso e só volta meses depois.
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Você entrega um resultado impecável, mas o serviço foi pontual. A cliente não tem um
                compromisso de retorno marcado e só volta quando o cabelo já está totalmente
                danificado ou para um evento isolado.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-rose-400/90 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Baixíssima retenção na carteira atual</span>
            </div>
          </div>

          {/* Dor 3 */}
          <div className="p-7 rounded-2xl bg-[#131520] border border-rose-500/20 hover:border-rose-500/40 transition-all duration-300 flex flex-col justify-between group shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-105 transition-transform">
                <TrendingDown className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">
                Dificuldade de aumentar o ticket médio sem cobrar caro demais por uma única lavagem.
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Aumentar o preço de uma escova simples gera atrito com a cliente. O segredo não é cobrar
                mais caro por uma única ida ao lavatório, e sim empacotar um tratamento de 4 semanas.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-rose-400/90 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Sensação de esforço máximo com lucro limitado</span>
            </div>
          </div>
        </div>

        {/* A Solução em Destaque de Luxo (Diretriz do Prompt) */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#171610] via-[#241f12] to-[#171610] border border-[#d4af37]/40 shadow-[0_15px_40px_rgba(0,0,0,0.6)] relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-[90px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#d4af37]/20 text-[#f3cf7a] border border-[#d4af37]/40">
                <Sparkles className="w-3.5 h-3.5" />
                A Solução da Recorrência
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug">
                A chave para a lucratividade é a{' '}
                <span className="text-[#fce49d] underline decoration-[#d4af37]/60 underline-offset-4">
                  RECORRÊNCIA
                </span>
                .
              </h3>

              <p className="text-base sm:text-lg text-gray-200 font-medium leading-relaxed">
                Oferecer um <strong className="text-[#f3cf7a]">plano de Cronograma Capilar</strong> pode organizar
                retornos e incentivar a continuidade do cuidado, conforme a avaliação profissional.
              </p>

              <p className="text-sm text-gray-300">
                E com o <strong className="text-white">site com Diagnóstico Capilar (consulte condições)</strong>, a
                cliente pode responder às perguntas iniciais e iniciar uma conversa pelo WhatsApp para tirar dúvidas e solicitar avaliação.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0f1017]/80 border border-[#d4af37]/30 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Repeat className="w-6 h-6 animate-spin-slow" />
              </div>
              <p className="text-xs uppercase font-bold tracking-wider text-gray-400">
                Resultado Direto no Caixa
              </p>
              <div className="text-2xl sm:text-3xl font-bold text-white">
                Plano de retornos
              </div>
              <p className="text-xs text-[#f3cf7a]">
                Possibilidade de organizar sessões de acompanhamento, conforme a necessidade da cliente.
              </p>
              <a
                href={getWhatsAppLink("Olá! Quero aplicar o modelo de Cronograma Capilar Recorrente no meu salão.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold text-[#0c0d14] bg-gradient-to-r from-[#fce49d] to-[#d4af37] hover:shadow-[0_4px_14px_rgba(212,175,55,0.4)] transition-all"
              >
                <span>Mudar Meu Modelo de Vendas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Visual Model Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* Modelo Antigo */}
          <div className="p-6 rounded-2xl bg-[#11121b] border border-white/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs uppercase tracking-wider font-bold text-rose-400">
                Modelo Antigo (Serviço Avulso)
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-rose-500/10 text-rose-300">
                Incerteza
              </span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Cliente vem 1 vez e só gasta R$ 80 a R$ 120</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Soma por 60 a 90 dias sem dar notícias</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Terças e quartas com cadeiras ociosas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Você precisa de 40 clientes novas todo mês para bater a meta</span>
              </li>
            </ul>
          </div>

          {/* Modelo Cronograma Capilar Lucrativo */}
          <div className="p-6 rounded-2xl bg-[#141724] border border-[#d4af37]/40 space-y-4 shadow-[0_4px_20px_rgba(212,175,55,0.1)]">
            <div className="flex items-center justify-between pb-3 border-b border-[#d4af37]/30">
              <span className="text-xs uppercase tracking-wider font-bold text-[#f3cf7a]">
                Modelo Cronograma Capilar Lucrativo (Recorrente)
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                Previsibilidade
              </span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-200">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Cliente pode contratar um pacote de 4 sessões (preço definido pelo salão)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Os retornos são combinados com a cliente e ajustados à avaliação profissional</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Terças e quartas reservadas como o &quot;Dia do Cronograma&quot;</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Uma base de clientes recorrentes pode ajudar no planejamento da agenda</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
