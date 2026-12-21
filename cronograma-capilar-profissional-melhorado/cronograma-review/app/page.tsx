import React from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { BonusSiteSection } from '@/components/BonusSiteSection';
import { PainAwarenessSection } from '@/components/PainAwarenessSection';
import { KitShowcaseSection } from '@/components/KitShowcaseSection';
import { WeeklyProtocolSection } from '@/components/WeeklyProtocolSection';
import { RevenueMathSection } from '@/components/RevenueMathSection';
import { B2BOfferSection } from '@/components/B2BOfferSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#090a0f] text-white flex flex-col selection:bg-[#d4af37]/30 selection:text-[#fef08a]">
      {/* Top Navbar */}
      <Header />

      {/* 1. Hero Section (Alto Impacto & Topo Chique) */}
      <HeroSection />

      {/* 2. Seção Bônus Especial (Benefício digital e Diagnóstico Capilar) */}
      <BonusSiteSection />

      {/* 3. Seção de Conscientização (A Dor Real do Salão vs Recorrência) */}
      <PainAwarenessSection />

      {/* 4. Apresentação do Kit OmegaGold (Tecnologia OmegaGold a Serviço do Seu Salão) */}
      <KitShowcaseSection />

      {/* Protocolo de 4 Semanas (Como Executar e Vender no Lavatório) */}
      <WeeklyProtocolSection />

      {/* 5. A Matemática da Lucratividade (Comparativo + Simulador Interativo) */}
      <RevenueMathSection />

      {/* Condição de Distribuição B2B MF Cosméticos */}
      <B2BOfferSection />

      {/* Prova Social de Donas de Salão & Resultados */}
      <TestimonialsSection />

      {/* FAQ B2B */}
      <FaqSection />

      {/* 6. Chamada para Ação Final (CTA de Vendas) */}
      <FinalCtaSection />

      {/* Botão Flutuante de WhatsApp 3D */}
      <FloatingWhatsApp />

      {/* Rodapé Chique */}
      <Footer />
    </main>
  );
}
