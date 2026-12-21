'use client';

import React from 'react';
import { Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';
import { WHATSAPP_DISPLAY, DISTRIBUTOR_NAME, PRODUCT_LINE_NAME, getWhatsAppLink } from '@/lib/constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#07080c] border-t border-white/10 pt-16 pb-12 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#d4af37] to-[#99731e] p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-[#0c0d14] rounded-[7px] flex items-center justify-center font-bold text-[#f3cf7a]">
                  MF
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-white tracking-wide">{DISTRIBUTOR_NAME}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#d4af37]">
                  {PRODUCT_LINE_NAME}
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-md">
              Distribuímos alta tecnologia cosmética desenvolvida com exclusividade para o mercado
              profissional de salões de beleza. Nossa proposta é apoiar a apresentação de serviços e o relacionamento com clientes, contribuindo para o planejamento comercial dos cabeleireiros parceiros.
            </p>

            <div className="flex items-center gap-2 text-[#f3cf7a] text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span>Venda sob cadastro profissional de salão</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#problema" className="hover:text-[#f3cf7a] transition-colors">
                  A Dor do Salão
                </a>
              </li>
              <li>
                <a href="#kit-produtos" className="hover:text-[#f3cf7a] transition-colors">
                  Os 5 Itens do Kit Lucrativo
                </a>
              </li>
              <li>
                <a href="#matematica-agenda" className="hover:text-[#f3cf7a] transition-colors">
                  Simulação de faturamento
                </a>
              </li>
              <li>
                <a href="#condicao-b2b" className="hover:text-[#f3cf7a] transition-colors">
                  Condições de Distribuição
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#f3cf7a] transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Canal Direto B2B</h4>
            <p className="text-xs text-gray-400">
              Fale diretamente com nossa equipe comercial e receba a tabela de valores de distribuidor:
            </p>
            <a
              href={getWhatsAppLink("Olá! Gostaria de falar com o distribuidor MF Cosméticos.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#25D366] font-bold hover:underline"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
            <p className="text-[11px] text-gray-500">
              Segunda a Sexta das 08h às 19h | Sábado das 08h às 14h
            </p>
          </div>
        </div>

        {/* Bottom Legal / Disclaimer */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-gray-500">
          <p>
            © {new Date().getFullYear()} {DISTRIBUTOR_NAME}. Todos os direitos reservados.
          </p>
          <p className="text-gray-500">
            Kit Cronograma Capilar Lucrativo • Uso Estritamente Profissional em Salões
          </p>
        </div>
      </div>
    </footer>
  );
};
