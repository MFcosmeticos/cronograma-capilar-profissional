'use client';

import React from 'react';
import { getWhatsAppLink } from '@/lib/constants';

interface WhatsApp3DButtonProps {
  id?: string;
  variant?: 'consultar' | 'agendar' | 'custom';
  labelLine1?: string;
  labelLine2?: string;
  message?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const WhatsApp3DButton: React.FC<WhatsApp3DButtonProps> = ({
  id = 'whatsapp-3d-button',
  variant = 'consultar',
  labelLine1,
  labelLine2,
  message,
  className = '',
  size = 'md',
  fullWidth = false,
}) => {
  const line1 = labelLine1 || (variant === 'agendar' ? 'Agendar' : 'Consultar no');
  const line2 = labelLine2 || (variant === 'agendar' ? 'Horário' : 'whatsapp');

  const defaultMessage =
    variant === 'agendar'
      ? 'Olá! Gostaria de agendar um horário com o distribuidor para conhecer o Kit Cronograma Capilar Lucrativo.'
      : 'Olá! Gostaria de consultar as condições do Kit Cronograma Capilar Lucrativo para o meu salão.';

  const href = getWhatsAppLink(message || defaultMessage);

  // Sizing styles
  const sizeConfig = {
    sm: {
      pillPadding: 'pl-12 pr-5 py-2',
      discSize: 'w-10 h-10 -left-1.5',
      iconSize: 'w-6 h-6',
      fontSize1: 'text-[11px]',
      fontSize2: 'text-[13px]',
    },
    md: {
      pillPadding: 'pl-14 sm:pl-16 pr-6 sm:pr-8 py-2.5 sm:py-3',
      discSize: 'w-12 sm:w-14 h-12 sm:h-14 -left-2',
      iconSize: 'w-7 sm:w-8 h-7 sm:h-8',
      fontSize1: 'text-xs sm:text-sm',
      fontSize2: 'text-sm sm:text-base',
    },
    lg: {
      pillPadding: 'pl-16 sm:pl-20 pr-8 sm:pr-10 py-3 sm:py-4',
      discSize: 'w-14 sm:w-16 h-14 sm:h-16 -left-2.5',
      iconSize: 'w-8 sm:w-9 h-8 sm:h-9',
      fontSize1: 'text-sm sm:text-base',
      fontSize2: 'text-base sm:text-lg',
    },
  };

  const currentSize = sizeConfig[size];

  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${line1} ${line2}`}
      className={`group relative inline-flex items-center justify-center transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {/* Outer ambient glow */}
      <div className="absolute -inset-1 rounded-full bg-[#25d366]/30 blur-md opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Pill Capsule Body */}
      <div
        className={`relative flex items-center justify-center rounded-full bg-gradient-to-r from-[#28c760] via-[#20ad52] to-[#189445] shadow-[0_8px_20px_rgba(24,148,69,0.5),0_4px_8px_rgba(0,0,0,0.6),inset_0_2px_1px_rgba(255,255,255,0.5),inset_0_-2px_2px_rgba(0,0,0,0.4)] border-t border-emerald-200/50 border-b border-emerald-950/70 select-none ${currentSize.pillPadding} ${
          fullWidth ? 'w-full' : ''
        }`}
      >
        {/* Top gloss reflection across the pill */}
        <div className="absolute top-1 left-12 right-5 h-[38%] rounded-full bg-gradient-to-b from-white/35 to-transparent pointer-events-none" />

        {/* 3D Round Disc Icon on the left */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#2ce06b] via-[#24c75e] to-[#14873e] shadow-[0_6px_14px_rgba(0,0,0,0.55),inset_0_3px_2px_rgba(255,255,255,0.75),inset_0_-3px_3px_rgba(0,0,0,0.4)] border border-emerald-200/60 flex items-center justify-center shrink-0 z-10 ${currentSize.discSize}`}
        >
          {/* Top highlight curved gloss */}
          <div className="absolute top-1 left-2 right-2 h-3.5 rounded-full bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />

          {/* WhatsApp SVG Icon */}
          <svg
            viewBox="0 0 24 24"
            className={`${currentSize.iconSize} text-white fill-current filter drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]`}
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </div>

        {/* Text Area */}
        <div className="flex flex-col text-left text-white leading-tight filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
          <span className={`${currentSize.fontSize1} font-medium tracking-wide text-emerald-50`}>
            {line1}
          </span>
          <span className={`${currentSize.fontSize2} font-extrabold tracking-tight text-white`}>
            {line2}
          </span>
        </div>
      </div>
    </a>
  );
};
