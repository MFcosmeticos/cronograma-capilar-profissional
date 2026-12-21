'use client';

import React, { useState } from 'react';
import {
  Calculator,
  TrendingUp,
  Sparkles,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  CalendarCheck2,
  DollarSign,
  HeartHandshake,
} from 'lucide-react';
import { getWhatsAppLink } from '@/lib/constants';

export const RevenueMathSection: React.FC = () => {
  // Simulator State
  const [clientsCount, setClientsCount] = useState<number>(15);
  const [packagePrice, setPackagePrice] = useState<number>(420);
  const [singleServicePrice, setSingleServicePrice] = useState<number>(90);

  // Math Calculations
  const revenueWithout = clientsCount * singleServicePrice; // 1 visit per month
  const revenueWithCronograma = clientsCount * packagePrice; // 4 sessions package
  const extraRevenue = revenueWithCronograma - revenueWithout;


  return (
    <section id="matematica-agenda" className="py-20 lg:py-28 relative bg-[#0d0f18] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#d4af37]/15 text-[#f3cf7a] border border-[#d4af37]/35">
            <Calculator className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Simulação de faturamento bruto</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            Simule cenários de faturamento para o seu salão{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-[#d4af37] to-yellow-200">
              deixando na mesa:
            </span>
          </h2>

          <p className="text-base text-gray-300 leading-relaxed">
            Compare um atendimento avulso com a venda de um pacote de quatro sessões. Os valores são exemplos editáveis, não uma previsão de resultado.
          </p>
        </div>

        {/* Comparativo Visual do Prompt */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 lg:mt-16">
          {/* Card: Sem Cronograma */}
          <div className="p-8 rounded-3xl bg-[#12141f] border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs uppercase font-bold text-gray-400 tracking-wider">
                  Cenário Tradicional
                </span>
                <span className="text-xs px-2.5 py-1 rounded bg-rose-500/10 text-rose-300 font-semibold">
                  Sem Cronograma
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">1 Cliente = 1 Escova no mês</h3>
                <div className="text-2xl sm:text-3xl font-extrabold text-rose-400">
                  Faturamento baixo e incerto: R$ {singleServicePrice},00
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed">
                A cliente faz uma escova avulsa, paga pouco e não assume nenhum compromisso com a
                saúde contínua do cabelo.
              </p>

              <div className="space-y-2.5 pt-2 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>Agenda vazia e ociosa no meio da semana</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>Cabelo desidrata rápido e cliente só volta meses depois</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>Necessidade constante de gastar para achar clientes novas</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-gray-400">
              Faturamento médio por cliente no mês: <strong className="text-white">R$ {singleServicePrice},00</strong>
            </div>
          </div>

          {/* Card: Com Cronograma + Site do Salão */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#161724] via-[#1c1a24] to-[#16151c] border-2 border-[#d4af37]/60 flex flex-col justify-between space-y-6 shadow-[0_15px_40px_rgba(212,175,55,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#d4af37]/10 rounded-full blur-[70px] pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between pb-3 border-b border-[#d4af37]/30">
                <span className="text-xs uppercase font-bold text-[#f3cf7a] tracking-wider">
                  Cenário de Alta Performance
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                  Com Cronograma + Site do Salão
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Cliente Encantada = Pacote de 4 Sessões</h3>
                <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-amber-400">
                  Pacote de 4 sessões: R$ {packagePrice},00
                </div>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed">
                O diagnóstico online pode apoiar a conversa inicial. O plano de atendimento deve ser definido pelo profissional após avaliar a cliente.
              </p>

              <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-gray-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Possibilidade de oferecer um plano de retornos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Retornos combinados conforme a disponibilidade</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Acompanhamento e relacionamento com a cliente</span>
                </div>
              </div>
            </div>

            {/* Destaque Obrigatório do Prompt */}
            <div className="p-4 rounded-2xl bg-[#0b0c12]/80 border border-[#d4af37]/40 text-xs sm:text-sm text-amber-200 font-medium leading-relaxed flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
              <span>
                &quot;Cliente com cabelo impecável e saudável não troca de salão. Ela vira sua fã e
                volta toda semana.&quot;
              </span>
            </div>
          </div>
        </div>

        {/* Simulador Interativo de Faturamento */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-[#11131e] border border-[#d4af37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                <Sparkles className="w-3.5 h-3.5" /> Simulador de Retorno Financeiro
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Calcule o Impacto do Pacote no Caixa do Seu Salão
              </h3>
            </div>
            <span className="text-xs text-gray-400">
              Ajuste as réguas abaixo para a realidade do seu espaço
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center">
            {/* Controls */}
            <div className="lg:col-span-6 space-y-6">
              {/* Slider 1: Clientes */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300 font-medium">
                    Clientes fidelizadas no Cronograma (por mês):
                  </span>
                  <span className="text-lg font-bold text-[#f3cf7a] px-3 py-0.5 rounded bg-[#d4af37]/15 border border-[#d4af37]/30">
                    {clientsCount} clientes
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={50}
                  step={1}
                  value={clientsCount}
                  onChange={(e) => setClientsCount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#d4af37]"
                />
                <div className="flex justify-between text-[11px] text-gray-500">
                  <span>5 clientes (iniciante)</span>
                  <span>25 clientes (médio)</span>
                  <span>50 clientes (agenda lotada)</span>
                </div>
              </div>

              {/* Slider 2: Valor do Pacote */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300 font-medium">
                    Valor sugerido do Pacote de 4 Sessões:
                  </span>
                  <span className="text-lg font-bold text-emerald-400 px-3 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                    R$ {packagePrice},00
                  </span>
                </div>
                <input
                  type="range"
                  min={240}
                  max={680}
                  step={20}
                  value={packagePrice}
                  onChange={(e) => setPackagePrice(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[11px] text-gray-500">
                  <span>R$ 240 (R$ 60/sessão)</span>
                  <span>R$ 420 (R$ 105/sessão)</span>
                  <span>R$ 680 (R$ 170/sessão de luxo)</span>
                </div>
              </div>

              {/* Input for single service price */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs text-gray-400">
                <span>Valor que a cliente gasta hoje se fizer apenas 1 escova:</span>
                <div className="flex items-center gap-1">
                  <span className="text-gray-300 font-bold">R$</span>
                  <input
                    type="number"
                    value={singleServicePrice}
                    onChange={(e) => setSingleServicePrice(Number(e.target.value) || 0)}
                    className="w-16 bg-black/40 border border-white/10 rounded px-2 py-1 text-white text-right font-bold text-xs focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>
            </div>

            {/* Results Display */}
            <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#161826] border border-[#d4af37]/40 space-y-5">
              <p className="text-xs uppercase font-bold tracking-wider text-[#d4af37]">
                Simulação de faturamento bruto
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                  <span className="text-[11px] text-gray-400">1 atendimento por cliente</span>
                  <p className="text-lg font-bold text-gray-300">
                    R$ {revenueWithout.toLocaleString('pt-BR')},00
                  </p>
                  <span className="text-[10px] text-rose-400">1 atendimento no mês</span>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-transparent border border-[#d4af37]/40 space-y-1">
                  <span className="text-[11px] text-[#f3cf7a]">Pacote de 4 sessões</span>
                  <p className="text-xl font-black text-white">
                    R$ {revenueWithCronograma.toLocaleString('pt-BR')},00
                  </p>
                  <span className="text-[10px] text-emerald-400 font-semibold">
                    {clientsCount * 4} sessões agendadas
                  </span>
                </div>
              </div>

              {/* Extra Revenue Highlight */}
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between">
                <div>
                  <span className="text-xs text-emerald-300 font-medium">
                    Diferença bruta simulada:
                  </span>
                  <p className="text-2xl font-extrabold text-emerald-400">
                    + R$ {extraRevenue.toLocaleString('pt-BR')},00
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-gray-400">Antes dos custos</span>
                  <p className="text-sm font-bold text-[#f3cf7a]">Valor bruto</p>
                </div>
              </div>

              <div className="text-[11px] text-gray-400 flex items-center gap-2">
                <CalendarCheck2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>
                  A simulação considera <strong className="text-white">{clientsCount * 4} sessões</strong> vendidas no período. A realização depende da adesão das clientes e da disponibilidade da agenda.
                </span>
              </div>

              <p className="text-[11px] leading-relaxed text-gray-400">
                Simulação ilustrativa: compara o valor de um atendimento avulso com o preço de um pacote de quatro sessões para a mesma quantidade de clientes. Não representa lucro líquido nem promessa de resultado. Não desconta produtos, mão de obra, impostos, taxas, descontos ou outros custos. Ajuste os valores à realidade do seu salão.
              </p>

              <a
                href={getWhatsAppLink(
                  `Olá! Fiz a simulação de faturamento para ${clientsCount} clientes com pacote de R$ ${packagePrice} no salão. Gostaria de adquirir o Kit Cronograma Capilar Lucrativo!`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-[#0c0d14] bg-gradient-to-b from-[#fce49d] via-[#d4af37] to-[#a67c1e] shadow-lg hover:shadow-[0_8px_25px_rgba(212,175,55,0.4)] transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current text-[#0c0d14]" />
                <span>Quero conhecer o kit e as condições</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
