'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Droplets,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  Flame,
  Award,
  Package,
} from 'lucide-react';
import { OMEGAGOLD_PRODUCTS, ProductItem, getWhatsAppLink } from '@/lib/constants';

export const KitShowcaseSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(OMEGAGOLD_PRODUCTS[1]);

  return (
    <section id="kit-produtos" className="py-20 lg:py-28 relative bg-[#0a0b10] border-b border-white/10">
      {/* Background radial effects */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-[#d4af37]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1c1810] text-[#f3cf7a] border border-[#d4af37]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Engenharia Cosmética Profissional • 5 Itens</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            Fórmula de Alta Performance a Serviço do{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-[#e6a827]">
              Seu Salão
            </span>
          </h2>

          <p className="text-base text-gray-300 leading-relaxed">
            Desenvolvido exclusivamente para o lavatório profissional. Ativos biomiméticos de alta
            afinidade que recuperam a fibra capilar da raiz às pontas, proporcionando resultados
            imediatos que encantam a cliente no primeiro toque.
          </p>
        </div>

        {/* Featured Complete Kit Master Visual Showcase */}
        <div className="mt-12 rounded-3xl p-1 bg-gradient-to-b from-[#d4af37]/60 via-[#d4af37]/20 to-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
          <div className="rounded-[22px] bg-gradient-to-br from-[#12141f] via-[#0e0f17] to-[#0a0b10] overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Photo Column */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden border border-[#d4af37]/40 shadow-2xl bg-black/60 group">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/kit_completo_foto.jpg"
                      alt="Kit Cronograma Capilar Lucrativo Completo - MF Cosméticos Profissionais"
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 1024px) 100vw, 600px"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10]/80 via-transparent to-black/30 pointer-events-none" />

                    {/* Watermark/Badge */}
                    <div className="absolute top-3 left-3 bg-[#0a0b10]/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-[#d4af37]/50 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#d4af37]" />
                      <span className="text-xs font-bold text-[#fce49d]">
                        FOTO OFICIAL • KIT COMPLETO
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 text-[11px] text-gray-300">
                      5 Itens de Litragem Profissional
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Column */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#d4af37]/15 text-[#f3cf7a] border border-[#d4af37]/35">
                  <Package className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Conheça os 5 itens do kit</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                  Kit Cronograma Capilar{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-[#e6a827]">
                    Lucrativo
                  </span>
                </h3>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  O conjunto reúne cinco itens para compor serviços de cuidado capilar no salão. A escolha da sequência e a quantidade utilizada devem considerar a avaliação dos fios e as instruções do fabricante.
                </p>

                {/* 5 Items in the Kit */}
                <div className="space-y-2 pt-1">
                  <p className="text-xs uppercase font-bold text-[#d4af37] tracking-wider">
                    Itens Inclusos no Kit Completo:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.04] border border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
                      <span className="text-gray-200"><strong>1L</strong> Shampoo Hidratante</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.04] border border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shrink-0" />
                      <span className="text-gray-200"><strong>1Kg</strong> Máscara Queratina</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.04] border border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-400 shrink-0" />
                      <span className="text-gray-200"><strong>1Kg</strong> Máscara Colágeno</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.04] border border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shrink-0" />
                      <span className="text-gray-200"><strong>1Kg</strong> Máscara Óleo Argan</span>
                    </div>
                    <div className="sm:col-span-2 flex items-center gap-2 p-2.5 rounded-lg bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/30">
                      <Sparkles className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                      <span className="text-gray-200">
                        <strong>1L</strong> Fluído de Escova Finalizador
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA for the Kit */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={getWhatsAppLink("Olá! Gostaria de consultar o valor e prazo de entrega do Kit Cronograma Capilar Lucrativo (5 Itens).")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-[#0c0d14] bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-[#b38524] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all"
                  >
                    <Package className="w-4 h-4" />
                    <span>Garantir Kit Completo com Condição B2B</span>
                  </a>
                  <span className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    + Consulte o benefício digital
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Individual Products Breakdown Subheader */}
        <div className="mt-20 text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#d4af37] font-bold">
            Conheça Cada Item em Detalhes
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Selecione cada item para consultar as informações
          </h3>
        </div>

        {/* 5 Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {OMEGAGOLD_PRODUCTS.map((product) => {
            const isSelected = selectedProduct.id === product.id;

            return (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className={`relative cursor-pointer rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#151724] border-2 border-[#d4af37] shadow-[0_10px_35px_rgba(212,175,55,0.2)] -translate-y-1'
                    : 'bg-[#0f111a] border border-white/10 hover:border-[#d4af37]/40 hover:bg-[#131522]'
                }`}
              >
                {/* Top Badge & Step */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${product.tagColor}`}
                    >
                      {product.step} • {product.category}
                    </span>
                    <span className="text-xs font-semibold text-gray-400 bg-white/5 px-2 py-0.5 rounded">
                      {product.volume}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-[#f3cf7a]">
                    {product.name}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed min-h-[48px]">
                    {product.description}
                  </p>
                </div>

                {/* Benefits List */}
                <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#d4af37]">
                    Benefícios para o Salão:
                  </p>
                  <ul className="space-y-1.5">
                    {product.benefits.slice(0, 3).map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Yield and Action */}
                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[#f3cf7a] font-medium text-[11px]">
                    {product.salonYield}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-gray-400 group-hover:text-white">
                    Ver detalhes <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Complete Kit Advantage */}
          <div className="rounded-2xl p-6 bg-gradient-to-br from-[#1b1710] via-[#241f13] to-[#14130d] border border-[#d4af37]/50 flex flex-col justify-between shadow-[0_8px_30px_rgba(212,175,55,0.15)]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#d4af37]/20 text-[#f3cf7a] border border-[#d4af37]/40">
                <Sparkles className="w-3 h-3 text-[#d4af37]" />
                Kit Completo de Alto Rendimento
              </div>

              <h3 className="text-lg font-bold text-white">
                Conheça a composição do kit
              </h3>

              <p className="text-xs text-gray-300 leading-relaxed">
                O rendimento depende da quantidade utilizada por atendimento. Faça uma estimativa com base no protocolo do salão e nas orientações do fabricante.
              </p>

              <div className="p-3 rounded-xl bg-black/40 border border-[#d4af37]/30 space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-300">
                  <span>Custo por Aplicação:</span>
                  <span className="text-emerald-400 font-bold">Custo a calcular</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Cobrança por Pacote (4 sessões):</span>
                  <span className="text-[#f3cf7a] font-bold">Preço definido pelo salão</span>
                </div>
              </div>
            </div>

            <a
              href={getWhatsAppLink("Olá! Gostaria de consultar o valor de distribuidor do Kit Cronograma Capilar Lucrativo.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#0c0d14] bg-gradient-to-r from-[#fce49d] via-[#d4af37] to-[#b38524] shadow-md hover:shadow-lg transition-all"
            >
              <span>Consultar Tabela de Distribuidor</span>
            </a>
          </div>
        </div>

        {/* Highlighted Detail Box for Selected Product */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#11131c] border border-[#d4af37]/30">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                  Foco em Ciência Capilar
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-xs text-gray-400">{selectedProduct.name}</span>
              </div>
              <h4 className="text-xl font-bold text-white">
                Como essa etapa atua na fibra capilar da sua cliente:
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedProduct.description}
              </p>
            </div>

            <div className="w-full lg:w-auto p-4 rounded-xl bg-white/[0.03] border border-white/10 shrink-0 space-y-2">
              <p className="text-xs uppercase font-bold text-gray-400 tracking-wider">
                Ativos Nobres em Destaque:
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.keyActives.map((act, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#d4af37]/15 text-[#f3cf7a] border border-[#d4af37]/30"
                  >
                    {act}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Science Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-1">
            <Droplets className="w-5 h-5 text-rose-400 mx-auto" />
            <h5 className="text-xs font-bold text-white">Hidratação Hídrica</h5>
            <p className="text-[11px] text-gray-400">Reposição de água e maleabilidade</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-1">
            <Zap className="w-5 h-5 text-blue-400 mx-auto" />
            <h5 className="text-xs font-bold text-white">Reconstrução Proteica</h5>
            <p className="text-[11px] text-gray-400">Massa e resistência antiqueda</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-1">
            <Layers className="w-5 h-5 text-amber-400 mx-auto" />
            <h5 className="text-xs font-bold text-white">Nutrição Lipídica</h5>
            <p className="text-[11px] text-gray-400">Óleo de Argan e barreira anti-frizz</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-1">
            <Flame className="w-5 h-5 text-yellow-300 mx-auto" />
            <h5 className="text-xs font-bold text-white">Blindagem Térmica</h5>
            <p className="text-[11px] text-gray-400">Fluído de escova finalizador</p>
          </div>
        </div>
      </div>
    </section>
  );
};
