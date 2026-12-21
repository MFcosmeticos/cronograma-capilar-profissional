'use client';

import React, { useState } from 'react';
import {
  Globe,
  Sparkles,
  Smartphone,
  CheckCircle2,
  Gift,
  ArrowRight,
  Flame,
  ShieldCheck,
  Check,
  Zap,
} from 'lucide-react';
import { WhatsApp3DButton } from './WhatsApp3DButton';

export const BonusSiteSection: React.FC = () => {
  // Interactive Simulator of the Hair Diagnostic Tool for Salon Clients
  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedDamage, setSelectedDamage] = useState<string>('quimica');
  const [selectedGoal, setSelectedGoal] = useState<string>('forca');

  const damageOptions = [
    { id: 'quimica', label: 'Química / Descoloração / Mechas', desc: 'Fios elásticos, porosos ou afinados' },
    { id: 'frizz', label: 'Ressecamento & Frizz Intenso', desc: 'Fios opacos, ásperos e volumosos' },
    { id: 'calor', label: 'Danos Térmicos (Secador & Prancha)', desc: 'Pontas duplas e quebra diária' },
  ];

  const goalOptions = [
    { id: 'forca', label: 'Recuperar força e parar a quebra', stage: 'Reconstrução + Hidratação' },
    { id: 'brilho', label: 'Brilho espelhado e maciez máxima', stage: 'Nutrição + Selamento' },
    { id: 'completo', label: 'Restauração profunda e crescimento', stage: 'Ciclo 4 Semanas de Cronograma' },
  ];

  return (
    <section id="bonus-site" className="py-20 lg:py-28 relative bg-[#0a0b12] border-b border-white/10 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#d4af37]/15 via-emerald-500/10 to-transparent blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Scarcity Banner at the top */}
        <div className="max-w-3xl mx-auto mb-10 text-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-amber-500/20 text-[#fce49d] border border-[#d4af37]/50 shadow-[0_0_20px_rgba(212,175,55,0.25)] animate-pulse">
            <Flame className="w-4 h-4 text-amber-400 fill-current" />
            <span>BÔNUS PARA CLIENTES ELEGÍVEIS: CONSULTE AS CONDIÇÕES</span>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#181926] text-[#f3cf7a] border border-[#d4af37]/35">
            <Gift className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>O Grande Diferencial da MF Cosméticos</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Conheça o Kit e Consulte o Benefício da Ferramenta{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-amber-300">
              Digital para o seu Salão
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Além do kit profissional, consulte a disponibilidade do site para o seu salão, com ferramenta de Diagnóstico Capilar Online e direcionamento de contato pelo WhatsApp.
          </p>
        </div>

        {/* Big Value Showcase: 3 Bonus Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {/* Pilar 1 */}
          <div className="p-7 rounded-2xl bg-gradient-to-b from-[#131522] to-[#0e101a] border border-white/10 hover:border-[#d4af37]/40 transition-all space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-amber-500/10 border border-[#d4af37]/40 flex items-center justify-center text-[#fce49d]">
              <Globe className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-[#d4af37] uppercase tracking-wider">
                Exclusividade B2B
              </span>
              <h3 className="text-lg font-bold text-white leading-snug">
                Site Próprio e Exclusivo para o seu Salão
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                A proposta é apresentar seu salão em uma página própria. Confirme quais informações, personalizações e recursos estão incluídos no benefício.
              </p>
            </div>
            <div className="pt-3 border-t border-white/5 text-xs text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Personalizado com a sua marca</span>
            </div>
          </div>

          {/* Pilar 2 */}
          <div className="p-7 rounded-2xl bg-gradient-to-b from-[#131522] to-[#0e101a] border border-[#d4af37]/40 shadow-[0_4px_25px_rgba(212,175,55,0.15)] transition-all space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                Funil de Atração Ativa
              </span>
              <h3 className="text-lg font-bold text-white leading-snug">
                Ferramenta de Diagnóstico Capilar Online
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Sua cliente faz o teste em 1 minuto no celular, descobre o nível de dano do cabelo e o
                sistema recomenda o Cronograma Capilar Lucrativo agendando direto no seu WhatsApp!
              </p>
            </div>
            <div className="pt-3 border-t border-white/5 text-xs text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Converte seguidoras em clientes no lavatório</span>
            </div>
          </div>

          {/* Pilar 3 */}
          <div className="p-7 rounded-2xl bg-gradient-to-b from-[#131522] to-[#0e101a] border border-white/10 hover:border-[#d4af37]/40 transition-all space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
              <Zap className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                Economia Real
              </span>
              <h3 className="text-lg font-bold text-white leading-snug">
                Zero Custo de Desenvolvimento ou Mensalidade
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                A disponibilidade, os recursos incluídos, o prazo de implantação e eventuais custos de manutenção devem ser confirmados com a MF Cosméticos antes da contratação.
              </p>
            </div>
            <div className="pt-3 border-t border-white/5 text-xs text-amber-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Sem custos de servidor ou taxa mensal</span>
            </div>
          </div>
        </div>

        {/* Live Interactive Preview of the Salon Diagnostic Tool */}
        <div className="mt-14 p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-[#151726] to-[#0c0d15] border-2 border-[#d4af37]/50 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left explanation */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#d4af37]/15 text-[#fce49d] border border-[#d4af37]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                Simulador do Site do Seu Salão
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Veja um exemplo de experiência que o site do seu salão pode oferecer:
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed">
                Você pode compartilhar o link da página do salão. A cliente responde às perguntas iniciais e pode iniciar uma conversa pelo WhatsApp para receber orientação e agendar uma avaliação.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    ✓
                  </div>
                  <span>
                    <strong className="text-white">Autoridade Instantânea:</strong> Seu salão ganha
                    uma presença digital digna dos maiores salões de luxo.
                  </span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    ✓
                  </div>
                  <span>
                    <strong className="text-white">Informações iniciais:</strong> A cliente conhece conceitos de hidratação, reconstrução e nutrição. A indicação do protocolo cabe ao profissional após avaliar os fios.
                  </span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    ✓
                  </div>
                  <span>
                    <strong className="text-white">Contato pelo WhatsApp:</strong> O teste
                    pode facilitar o início da conversa com uma mensagem preenchida.
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <p className="text-xs text-amber-300 font-semibold mb-3">
                  Consulte a disponibilidade e os critérios para receber o benefício digital.
                </p>
                <WhatsApp3DButton
                  id="bonus-cta-whatsapp"
                  variant="consultar"
                  labelLine1="Garantir Kit +"
                  labelLine2="Consultar benefício"
                  size="md"
                  message="Olá! Quero consultar as condições do Kit Cronograma Capilar e do benefício de site com Diagnóstico Capilar para o meu salão."
                />
              </div>
            </div>

            {/* Right: Live Interactive Smartphone Mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[360px] rounded-[38px] p-4 bg-[#08090f] border-4 border-neutral-700/80 shadow-[0_25px_60px_rgba(0,0,0,0.9),inset_0_2px_4px_rgba(255,255,255,0.2)] relative">
                {/* Speaker & camera notch */}
                <div className="w-28 h-4 bg-neutral-800 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-700" />
                </div>

                {/* Simulated Screen */}
                <div className="rounded-[26px] bg-[#11131e] border border-white/10 p-4 text-left space-y-4 min-h-[460px] flex flex-col justify-between">
                  {/* Salon Header Simulation */}
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[11px] text-gray-400">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Seu Salão de Beleza
                      </span>
                      <span className="text-[10px] text-[#fce49d] bg-[#d4af37]/20 px-2 py-0.5 rounded-full">
                        Diagnóstico Online
                      </span>
                    </div>

                    <div className="mt-3 space-y-1">
                      <p className="text-[11px] uppercase font-bold text-[#d4af37]">
                        Passo {activeStep} de 2
                      </p>
                      <h4 className="text-sm font-bold text-white">
                        {activeStep === 1
                          ? 'Qual o estado atual do seu cabelo?'
                          : 'Qual o seu principal objetivo agora?'}
                      </h4>
                    </div>

                    {/* Step 1 Options */}
                    {activeStep === 1 && (
                      <div className="mt-3 space-y-2">
                        {damageOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedDamage(opt.id)}
                            className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${
                              selectedDamage === opt.id
                                ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                                : 'bg-black/30 border-white/5 text-gray-300 hover:border-white/20'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                                selectedDamage === opt.id
                                    ? 'border-[#d4af37] bg-[#d4af37] text-black font-bold text-[9px]'
                                  : 'border-gray-500'
                              }`}
                            >
                              {selectedDamage === opt.id && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <div>
                              <p className="font-semibold text-white text-[11px]">{opt.label}</p>
                              <p className="text-[10px] text-gray-400">{opt.desc}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Step 2 Options */}
                    {activeStep === 2 && (
                      <div className="mt-3 space-y-2">
                        {goalOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedGoal(opt.id)}
                            className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${
                              selectedGoal === opt.id
                                ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                                : 'bg-black/30 border-white/5 text-gray-300 hover:border-white/20'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                                selectedGoal === opt.id
                                  ? 'border-[#d4af37] bg-[#d4af37] text-black font-bold text-[9px]'
                                  : 'border-gray-500'
                              }`}
                            >
                              {selectedGoal === opt.id && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <div>
                              <p className="font-semibold text-white text-[11px]">{opt.label}</p>
                              <p className="text-[10px] text-emerald-400">{opt.stage}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Diagnostic Result Box */}
                    {activeStep === 2 && (
                      <div className="mt-3 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-[11px] space-y-1">
                        <span className="font-bold text-emerald-300 flex items-center gap-1 text-[10px]">
                          <Sparkles className="w-3 h-3" /> Exemplo de direcionamento:
                        </span>
                        <p className="text-gray-200 text-[10px]">
                          Condição selecionada: {damageOptions.find((item) => item.id === selectedDamage)?.label}. Objetivo: {goalOptions.find((item) => item.id === selectedGoal)?.label}. Uma avaliação profissional é necessária antes de indicar qualquer protocolo.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Controls at bottom of phone */}
                  <div className="pt-2 border-t border-white/10 space-y-2">
                    {activeStep === 1 ? (
                      <button
                        type="button"
                        onClick={() => setActiveStep(2)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#fce49d] to-[#d4af37] text-[#0c0d14] font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <span>Ver Diagnóstico Capilar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <div className="space-y-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className="w-full text-center text-[10px] text-gray-400 hover:text-white"
                        >
                          ← Refazer teste
                        </button>
                        <div className="p-2 rounded-xl bg-[#25d366]/20 border border-[#25d366]/40 text-center">
                          <p className="text-[10px] font-bold text-[#25d366]">
                            Demonstração do fluxo de contato
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Value Anchor Comparison */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0f111c] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base sm:text-lg font-bold text-white">
              Benefício digital para o seu salão:
            </h4>
            <p className="text-xs sm:text-sm text-gray-300">
              Desenvolvimento de Site + Funil de Diagnóstico Capilar avulso:{' '}
              
              <span className="text-emerald-400 font-bold">
                Consulte as condições do benefício para o seu salão.
              </span>
            </p>
          </div>

          <div className="shrink-0">
            <WhatsApp3DButton
              id="comparison-cta-whatsapp"
              variant="consultar"
              labelLine1="Quero Meu Kit +"
              labelLine2="Consultar benefício"
              size="sm"
              message="Olá! Gostaria de consultar a oferta do Kit Cronograma Capilar e as condições do site profissional para o meu salão."
            />
          </div>
        </div>
      </div>
    </section>
  );
};
