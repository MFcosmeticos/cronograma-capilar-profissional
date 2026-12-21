'use client';

import React from 'react';
import {
  ShieldCheck,
  Percent,
  MessageSquare,
  Package,
  Sparkles,
  Truck,
  CheckCircle2,
  Clock,
  Award,
} from 'lucide-react';
import { WHATSAPP_DISPLAY } from '@/lib/constants';
import { WhatsApp3DButton } from './WhatsApp3DButton';

export const B2BOfferSection: React.FC = () => {
  return (
    <section id="condicao-b2b" className="py-20 lg:py-28 relative bg-[#090a10] border-b border-white/10">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#d4af37]/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1a1710] text-[#f3cf7a] border border-[#d4af37]/40">
            <Award className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Parceria Comercial Direta com a Distribuidora</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            Condição Especial de Distribuição para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-amber-300">
              Salões Parceiros
            </span>
          </h2>

          <p className="text-base text-gray-300 leading-relaxed">
            A MF Cosméticos Profissionais trabalha com política comercial rigorosa: você adquire
            consulte diretamente a equipe comercial sobre disponibilidade, preços, condições de pedido e entrega.
          </p>
        </div>

        {/* 3 Main B2B Pillars (from user prompt) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {/* Pilar 1 */}
          <div className="p-8 rounded-2xl bg-[#11131e] border border-white/10 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-[#f3cf7a]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">
                Suporte e Atendimento Direcionado via WhatsApp
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Você conversa diretamente com um consultor comercial da MF Cosméticos pelo WhatsApp{' '}
                <strong className="text-white">{WHATSAPP_DISPLAY}</strong>. Tiramos dúvidas técnicas
                sobre a química dos fios, dosagem ideal e protocolos de escovação.
              </p>
            </div>
            <div className="pt-4 border-t border-white/5 text-xs text-[#f3cf7a] flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Atendimento humanizado e ágil</span>
            </div>
          </div>

          {/* Pilar 2 */}
          <div className="p-8 rounded-2xl bg-[#11131e] border border-white/10 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Percent className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">
                Planejamento de preço por serviço
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Calcule o consumo real de produto por atendimento e considere mão de obra, despesas fixas, impostos e taxas antes de definir o preço do pacote.
              </p>
            </div>
            <div className="pt-4 border-t border-white/5 text-xs text-emerald-400 flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Faça sua própria conta de custos e preço</span>
            </div>
          </div>

          {/* Pilar 3 */}
          <div className="p-8 rounded-2xl bg-[#11131e] border border-white/10 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">
                Embalagens para uso profissional
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                O kit informado reúne embalagens de 1 litro e 1 kg. O rendimento depende da quantidade utilizada em cada atendimento e das características do cabelo.
              </p>
            </div>
            <div className="pt-4 border-t border-white/5 text-xs text-amber-300 flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Confira composição e modo de uso no rótulo</span>
            </div>
          </div>
        </div>

        {/* Big Offer / Distributor Contact Card */}
        <div className="mt-14 p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#181926] to-[#0f1018] border-2 border-[#d4af37]/50 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/10 text-amber-300 border border-amber-400/25">
                <Sparkles className="w-3 h-3 text-amber-400" />
                Venda Direta Autorizada MF Cosméticos
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Receba a Tabela Especial de Distribuidor + Bônus do Site no WhatsApp
              </h3>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Consulte as condições comerciais do kit e a disponibilidade do benefício digital para o seu salão. Confirme recursos, prazo de implantação, hospedagem e manutenção antes de fechar o pedido.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-gray-300">
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <Truck className="w-4 h-4 text-[#d4af37]" />
                  <span>Consulte opções de envio</span>
                </div>
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <Sparkles className="w-4 h-4 text-[#d4af37]" />
                  <span>Consulte benefício digital</span>
                </div>
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <Clock className="w-4 h-4 text-[#d4af37]" />
                  <span>Atendimento rápido no WhatsApp</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0b0c12]/90 border border-white/10 text-center space-y-4">
              <div className="space-y-1">
                <p className="text-xs uppercase font-bold text-gray-400">Distribuidor Autorizado</p>
                <p className="text-lg font-bold text-white">MF Cosméticos Profissionais</p>
                <p className="text-sm font-bold text-emerald-400 flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  WhatsApp: {WHATSAPP_DISPLAY}
                </p>
              </div>

              <WhatsApp3DButton
                id="offer-cta-whatsapp"
                variant="consultar"
                labelLine1="Consultar no"
                labelLine2="whatsapp"
                size="md"
                message="Olá! Tenho um salão de beleza e gostaria de receber a condição especial de distribuição do Kit Cronograma Capilar Lucrativo."
              />
              <span className="text-[10px] text-gray-500">
                Sem burocracia • Atendimento direto
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
