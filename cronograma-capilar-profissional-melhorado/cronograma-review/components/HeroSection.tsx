'use client';

import React from 'react';
import Image from 'next/image';
import {
  MessageCircle,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  CalendarCheck,
  CheckCircle2,
  Users,
  Award,
} from 'lucide-react';
import { WHATSAPP_DISPLAY, getWhatsAppLink } from '@/lib/constants';
import { WhatsApp3DButton } from './WhatsApp3DButton';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-white/10">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#d4af37]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -top-12 -left-12 w-96 h-96 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Eyebrow Badge */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500/20 via-[#d4af37]/30 to-amber-500/20 text-[#fce49d] border border-[#d4af37]/60 shadow-[0_2px_15px_rgba(212,175,55,0.3)]">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>KIT CRONOGRAMA CAPILAR LUCRATIVO</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold">Consulte a disponibilidade do benefício digital para o seu salão.</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Elite Copy */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-[3.25rem] font-bold text-white tracking-tight leading-[1.15]">
              Mais oportunidades de cuidado contínuo para suas clientes —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-[#f59e0b]">
                e a possibilidade de um site profissional
              </span>{' '}
              para o seu Salão.
            </h1>

            <p className="text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Conheça o kit profissional e consulte as condições do site com Diagnóstico Capilar para o seu salão.
            </p>

            {/* Quick Pain/Solution Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs sm:text-sm text-gray-300">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>Site próprio com sua marca e WhatsApp</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>Diagnóstico Capilar online para atrair clientes</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>Cronograma recorrente: plano de retornos combinado</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>Cinco itens em embalagens profissionais</span>
              </div>
            </div>

            {/* Primary CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4">
              <WhatsApp3DButton
                id="hero-cta-whatsapp-3d"
                variant="consultar"
                labelLine1="Garantir Kit +"
                labelLine2="Consultar benefício"
                size="lg"
                message="Olá! Gostaria de consultar o Kit Cronograma Capilar e as condições do benefício do site com Diagnóstico Capilar."
              />

              <a
                id="hero-cta-conhecer-bonus"
                href="#bonus-site"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#fce49d] bg-[#1a1c29] hover:bg-[#232638] border border-[#d4af37]/40 hover:border-[#d4af37] transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span>Conhecer o Bônus do Site</span>
              </a>
            </div>

            {/* Prova Social Rápida (Exata do Briefing) */}
            <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-6 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                <span className="text-gray-300 font-medium">
                  Distribuído por MF Cosméticos Profissionais
                </span>
              </div>
              <span className="hidden sm:inline text-gray-600">•</span>
              <div className="flex items-center gap-1.5 text-amber-300/90 font-medium">
                <Award className="w-4 h-4 text-[#d4af37]" />
                <span>Linha profissional em embalagens de 1L e 1Kg</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Product Showcase */}
          <div className="lg:col-span-5 relative">
            {/* Background luxury frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl p-1 bg-gradient-to-b from-[#d4af37]/40 via-white/10 to-transparent shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              <div className="relative rounded-[14px] bg-[#10121a] overflow-hidden border border-white/10">
                {/* Visual Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
                  <Image
                    src="/images/kit_completo_foto.jpg"
                    alt="Kit Cronograma Capilar Profissional Completo (5 Itens) - MF Cosméticos Profissionais"
                    fill
                    className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    priority
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10121a] via-transparent to-black/20" />

                  {/* Top Badge on image */}
                  <div className="absolute top-3 left-3 bg-[#0c0d14]/85 backdrop-blur-md px-3 py-1 rounded-md border border-[#d4af37]/40 text-[11px] font-bold text-[#f3cf7a] flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-[#d4af37]" />
                    Kit Completo 5 Itens (1L & 1Kg)
                  </div>
                </div>

                {/* Bottom Card Summary */}
                <div className="p-5 space-y-4 bg-gradient-to-b from-[#10121a] to-[#0a0b10]">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#d4af37] font-bold">
                        MF Cosméticos • Linha Profissional
                      </p>
                      <h3 className="text-base font-bold text-white">
                        Kit Cronograma Capilar Profissional
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-bold rounded bg-[#d4af37]/20 text-[#f3cf7a] border border-[#d4af37]/30">
                      5 itens profissionais
                    </span>
                  </div>

                  {/* 5 Steps Quick Tag */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 p-2 rounded bg-white/[0.03] border border-white/5">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="text-gray-300">1L Shampoo Hidratante</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded bg-white/[0.03] border border-white/5">
                      <span className="w-2 h-2 rounded-full bg-rose-400" />
                      <span className="text-gray-300">1Kg Máscara Queratina</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded bg-white/[0.03] border border-white/5">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="text-gray-300">1Kg Máscara Colágeno</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded bg-white/[0.03] border border-white/5">
                      <span className="w-2 h-2 rounded-full bg-yellow-400" />
                      <span className="text-gray-300">1Kg Máscara Argan</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#181926] border border-[#d4af37]/25 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CalendarCheck className="w-4 h-4 text-[#d4af37]" />
                      <span className="text-xs text-gray-200">
                        Fluído de Escova Finalizador (1L Spray) incluso
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide">
                      Pronto para Vender
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Metric Badge 1 */}
            <div className="absolute -bottom-5 -left-3 sm:-left-6 p-3 sm:p-4 rounded-xl bg-[#0e1017]/95 backdrop-blur-md border border-[#d4af37]/40 shadow-[0_10px_30px_rgba(0,0,0,0.7)] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/30 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-[#f3cf7a]" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Recorrência Mensal</p>
                <p className="text-base sm:text-lg font-bold text-white">
                  Plano de cuidados <span className="text-emerald-400 text-xs">(conforme avaliação)</span>
                </p>
              </div>
            </div>

            {/* Floating Metric Badge 2 */}
            <div className="hidden sm:flex absolute -top-4 -right-4 p-3 rounded-xl bg-[#0e1017]/95 backdrop-blur-md border border-white/15 shadow-xl items-center gap-2 text-xs">
              <Users className="w-4 h-4 text-[#d4af37]" />
              <span className="text-gray-300">Fidelização Imediata no Lavatório</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
