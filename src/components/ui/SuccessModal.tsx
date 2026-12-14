/**
 * SuccessModal - Modal de éxito al completar una guía
 * 
 * Se muestra cuando el usuario completa todos los pasos de una guía.
 * Incluye animación de confeti y botón para finalizar.
 */

'use client';

import { useEffect } from 'react';
import { Button } from './Button';
import { CheckIcon } from '@/components/icons';

interface SuccessModalProps {
  isOpen: boolean;
  guideTitle: string;
  onFinish: () => void;
}

export function SuccessModal({ isOpen, guideTitle, onFinish }: SuccessModalProps) {
  // Prevenir scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Manejar tecla Escape para cerrar
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onFinish();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onFinish]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border-2 border-[var(--color-lavender-dark)] max-w-2xl w-full p-6 sm:p-8 slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Columna izquierda: Icono y título */}
          <div className="sm:w-48 sm:shrink-0 flex flex-col items-center text-center">
            <div
              className="w-20 h-20 gradient-turquoise rounded-full flex items-center justify-center shadow-lg animate-bounce-once mb-4"
              aria-hidden="true"
            >
              <CheckIcon size={48} className="text-white" />
            </div>

            <h2
              id="success-modal-title"
              className="text-2xl sm:text-3xl font-extrabold text-[var(--color-purple)] m-0"
            >
              ¡Felicidades!
            </h2>
          </div>

          {/* Columna derecha: Mensaje y acción */}
          <div className="flex-1 min-w-0 w-full text-center sm:text-left">
            <p className="text-base sm:text-lg text-[var(--color-purple-light)] mb-4 leading-relaxed">
              Has completado exitosamente la guía:{' '}
              <strong className="text-[var(--color-purple)]">&ldquo;{guideTitle}&rdquo;</strong>
            </p>

            {/* Recordatorio */}
            <div className="bg-[var(--color-lavender)] border-2 border-[var(--color-purple-light)] rounded-xl p-4 mb-5">
              <p className="text-sm text-[var(--color-purple)] font-medium m-0">
                Recuerda que esta fue una práctica. Los datos no se guardaron.
              </p>
            </div>

            {/* Botón de finalizar */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={onFinish}
              aria-label="Finalizar y volver al catálogo"
            >
              Finalizar
            </Button>

            {/* Texto de ayuda */}
            <p className="text-xs text-[var(--color-purple-light)] mt-3 text-center sm:text-left m-0">
              Presiona Escape o haz clic en &ldquo;Finalizar&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
