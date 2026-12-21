'use client';

import React from 'react';
import { WhatsApp3DButton } from './WhatsApp3DButton';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center">
      <WhatsApp3DButton
        id="floating-whatsapp-3d"
        variant="consultar"
        labelLine1="Consultar no"
        labelLine2="whatsapp"
        size="md"
        message="Olá! Estou na landing page do Kit Cronograma Capilar Lucrativo e gostaria de consultar as condições com o distribuidor da MF Cosméticos."
      />
    </div>
  );
};
