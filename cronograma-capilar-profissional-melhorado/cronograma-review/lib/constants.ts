export const WHATSAPP_DISPLAY = "(19) 9.8359-6993";
export const WHATSAPP_RAW = "5519983596993";
export const DISTRIBUTOR_NAME = "MF Cosméticos Profissionais";
export const PRODUCT_LINE_NAME = "Kit Cronograma Capilar Lucrativo";

export const getWhatsAppLink = (customText?: string) => {
  const defaultText =
    "Olá! Sou dona/cabeleireiro(a) de salão de beleza e gostaria de garantir o Kit Cronograma Capilar Lucrativo com condições especiais de distribuidor.";
  return `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(
    customText || defaultText
  )}`;
};

export interface ProductItem {
  id: string;
  step: string;
  category: string;
  name: string;
  volume: string;
  colorTag: string;
  borderColor: string;
  accentBg: string;
  tagColor: string;
  description: string;
  benefits: string[];
  keyActives: string[];
  salonYield: string;
}

export const OMEGAGOLD_PRODUCTS: ProductItem[] = [
  {
    id: "shampoo",
    step: "Passo 1",
    category: "Limpeza Preparatória",
    name: "Shampoo Hidratante Profissional",
    volume: "1 Litro (Profissional)",
    colorTag: "Rótulo Dourado & Magenta",
    borderColor: "border-amber-500/40",
    accentBg: "from-amber-500/15 via-pink-500/10 to-transparent",
    tagColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    description:
      "Shampoo profissional para a etapa de higienização. Consulte o rótulo para conhecer a indicação, o modo de uso e as características da fórmula.",
    benefits: [
      "Consulte a indicação e o modo de uso no rótulo",
      "Avalie a condição dos fios antes da aplicação",
      "Respeite o tempo de pausa recomendado pelo fabricante",
    ],
    keyActives: ["Consulte a composição no rótulo do fabricante"],
    salonYield: "Rendimento variável conforme quantidade aplicada e tipo de cabelo",
  },
  {
    id: "queratina",
    step: "Etapa 1",
    category: "Hidratação Intensa",
    name: "Máscara Queratina - Hidratação",
    volume: "1 Kg (Profissional)",
    colorTag: "Rótulo Magenta Vibrante",
    borderColor: "border-rose-500/40",
    accentBg: "from-rose-500/15 via-pink-500/10 to-transparent",
    tagColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    description:
      "Máscara identificada como etapa de hidratação. A indicação deve considerar a avaliação dos fios e as orientações do fabricante.",
    benefits: [
      "Consulte a indicação e o modo de uso no rótulo",
      "Avalie a condição dos fios antes da aplicação",
      "Respeite o tempo de pausa recomendado pelo fabricante",
    ],
    keyActives: ["Consulte a composição no rótulo do fabricante"],
    salonYield: "Rendimento variável conforme quantidade aplicada e tipo de cabelo",
  },
  {
    id: "colageno",
    step: "Etapa 2",
    category: "Reconstrução Profunda",
    name: "Máscara Colágeno - Reconstrução",
    volume: "1 Kg (Profissional)",
    colorTag: "Rótulo Azul Royal Profundo",
    borderColor: "border-blue-500/40",
    accentBg: "from-blue-500/15 via-indigo-500/10 to-transparent",
    tagColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    description:
      "Máscara identificada como etapa de reconstrução. Utilize conforme as orientações do fabricante e a avaliação profissional.",
    benefits: [
      "Consulte a indicação e o modo de uso no rótulo",
      "Avalie a condição dos fios antes da aplicação",
      "Respeite o tempo de pausa recomendado pelo fabricante",
    ],
    keyActives: ["Consulte a composição no rótulo do fabricante"],
    salonYield: "Rendimento variável conforme quantidade aplicada e tipo de cabelo",
  },
  {
    id: "argan",
    step: "Etapa 3",
    category: "Nutrição e Selamento",
    name: "Máscara Óleo de Argan - Nutrição",
    volume: "1 Kg (Profissional)",
    colorTag: "Rótulo Dourado / Âmbar Solar",
    borderColor: "border-yellow-500/40",
    accentBg: "from-yellow-500/15 via-amber-500/10 to-transparent",
    tagColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    description:
      "Máscara identificada como etapa de nutrição com óleo de argan. Consulte o rótulo para confirmar composição e modo de uso.",
    benefits: [
      "Consulte a indicação e o modo de uso no rótulo",
      "Avalie a condição dos fios antes da aplicação",
      "Respeite o tempo de pausa recomendado pelo fabricante",
    ],
    keyActives: ["Consulte a composição no rótulo do fabricante"],
    salonYield: "Rendimento variável conforme quantidade aplicada e tipo de cabelo",
  },
  {
    id: "fluido",
    step: "Finalização",
    category: "Finalização de Alto Padrão",
    name: "Fluído de Escova Finalizador Profissional",
    volume: "1 Litro (Spray Gatilho Profissional)",
    colorTag: "Rótulo Ouro & Magenta",
    borderColor: "border-amber-400/40",
    accentBg: "from-amber-400/15 via-rose-500/10 to-transparent",
    tagColor: "bg-amber-400/20 text-amber-200 border-amber-400/30",
    description:
      "Fluído finalizador para a etapa de escovação. Confirme no rótulo se há proteção térmica declarada e quais são as condições de uso.",
    benefits: [
      "Consulte a indicação e o modo de uso no rótulo",
      "Avalie a condição dos fios antes da aplicação",
      "Respeite o tempo de pausa recomendado pelo fabricante",
    ],
    keyActives: ["Consulte a composição no rótulo do fabricante"],
    salonYield: "Rendimento variável conforme quantidade aplicada e tipo de cabelo",
  },
];
