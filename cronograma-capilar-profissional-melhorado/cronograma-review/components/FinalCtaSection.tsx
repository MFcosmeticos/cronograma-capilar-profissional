'use client';

import React from 'react';
import {
  Sparkles,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { WHATSAPP_DISPLAY, DISTRIBUTOR_NAME } from '@/lib/constants';
import { WhatsApp3DButton } from './WhatsApp3DButton';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative bg-gradient-to-b from-[#0a0b12] via-[#14120a] to-[#08090d] overflow-hidden">
      {/* Golden glow spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#d4af37]/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#d4af37]/20 text-[#f3cf7a] border border-[#d4af37]/40 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Cuidado contínuo e relacionamento</span>
        </div>

        {/* Main Headline from User Prompt */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Pronto para transformar o faturamento e a imagem do seu salão?
        </h2>

        {/* Persuasive Subtext */}
        <p className="mt-6 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Conheça o Kit Cronograma Capilar Lucrativo e consulte as condições para receber um site próprio com Diagnóstico Capilar online.
        </p>

        {/* 3 Value Pillars */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs sm:text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Distribuição oficial MF Cosméticos</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Consulte benefício do site</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>5 Produtos de Alta Performance (1L e 1Kg)</span>
          </div>
        </div>

        {/* Main 3D WhatsApp Button */}
        <div className="mt-10 flex items-center justify-center">
          <WhatsApp3DButton
            id="final-cta-whatsapp"
            size="lg"
            variant="consultar"
            labelLine1="Falar com Distribuidor"
            labelLine2="MF Cosméticos no WhatsApp"
            message="Olá! Gostaria de conhecer o Kit Cronograma Capilar Lucrativo e consultar as condições do site com Diagnóstico Capilar."
          />
        </div>

        {/* Direct Phone Info */}
        <div className="mt-8 p-4 rounded-2xl bg-black/40 border border-[#d4af37]/30 max-w-md mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-300">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#d4af37]" />
            <span>WhatsApp Direto:</span>
            <strong className="text-white text-sm">{WHATSAPP_DISPLAY}</strong>
          </div>
          <span className="text-[11px] text-[#f3cf7a] font-semibold">
            {DISTRIBUTOR_NAME}
          </span>
        </div>

        <p className="mt-4 text-[11px] text-gray-500">
          Uso exclusivo profissional • Venda proibida para consumidor final comum
        </p>
      </div>
    </section>
  );
};
