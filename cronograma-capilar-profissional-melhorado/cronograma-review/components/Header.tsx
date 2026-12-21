'use client';

import React from 'react';
import { MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { WHATSAPP_DISPLAY, getWhatsAppLink } from '@/lib/constants';
import { WhatsApp3DButton } from './WhatsApp3DButton';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Urgent Bar */}
      <div className="bg-gradient-to-r from-[#1c160c] via-[#2d2212] to-[#1c160c] border-b border-[#d4af37]/30 text-xs py-2 px-4 text-[#f5eccb]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#d4af37]/20 text-[#f3cf7a] border border-[#d4af37]/40">
              Canal B2B Oficial
            </span>
            <span className="font-medium text-xs sm:text-sm">
              Distribuição Direta para Salões de Beleza & Cabeleireiros
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#f3cf7a]/80 text-xs hidden md:inline">
              Atendimento Regional de Distribuição:
            </span>
            <a
              href={getWhatsAppLink("Olá! Gostaria de falar com o distribuidor MF Cosméticos sobre o Kit Cronograma Capilar Lucrativo.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#fef08a] hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-[#0c0d14]/90 backdrop-blur-md border-b border-white/10 px-4 lg:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#d4af37] via-[#f7d984] to-[#99731e] p-[1px] shadow-[0_0_15px_rgba(212,175,55,0.25)] flex items-center justify-center">
              <div className="w-full h-full bg-[#0c0d14] rounded-[7px] flex items-center justify-center font-bold text-[#f3cf7a] text-lg tracking-wider">
                MF
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-[#f3cf7a] transition-colors leading-tight">
                MF COSMÉTICOS
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> Profissionais
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-medium text-gray-300">
            <a href="#bonus-site" className="text-[#fce49d] hover:text-white transition-colors flex items-center gap-1 font-bold">
              <Sparkles className="w-3 h-3 text-[#d4af37]" />
              <span>BÔNUS: Site e diagnóstico</span>
            </a>
            <a href="#problema" className="hover:text-[#f3cf7a] transition-colors">
              O Problema do Salão
            </a>
            <a href="#kit-produtos" className="hover:text-[#f3cf7a] transition-colors">
              O Kit OmegaGold
            </a>
            <a href="#matematica-agenda" className="hover:text-[#f3cf7a] transition-colors">
              Simulação de faturamento
            </a>
            <a href="#condicao-b2b" className="hover:text-[#f3cf7a] transition-colors">
              Condições B2B
            </a>
            <a href="#faq" className="hover:text-[#f3cf7a] transition-colors">
              Dúvidas
            </a>
          </div>

          {/* CTA Button */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-gray-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Exclusivo para Salões</span>
            </div>

            <WhatsApp3DButton
              id="header-cta-whatsapp"
              size="sm"
              variant="consultar"
              labelLine1="Consultar no"
              labelLine2="whatsapp"
            />
          </div>
        </div>
      </nav>
    </header>
  );
};
