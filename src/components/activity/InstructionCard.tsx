import { Card } from '@/components/ui/Card';
import Image from 'next/image';
import { InstructionAudio } from './InstructionAudio';

/**
 * InstructionCard - Tarjeta de instrucciones para cada etapa
 *
 * Muestra a Alpi con un mensaje de ánimo y las instrucciones
 * correspondientes al paso actual.
 *
 * Sprint 3A: Integración de Amazon Polly para audio narrado
 */

interface InstructionCardProps {
  title: string;
  description: string | React.ReactNode;
  alpiMessage?: string;
  alpiMood?: 'happy' | 'excited' | 'curious' | 'proud';
  children?: React.ReactNode;
  className?: string;
  instructionId?: string; // ID para audio con Polly
}

export function InstructionCard({
  title,
  description,
  alpiMessage,
  alpiMood = 'curious',
  children,
  className = '',
  instructionId,
}: InstructionCardProps) {
  return (
    <Card noPadding className={`p-5 sm:p-7 md:p-8 lg:p-10 ${className}`}>
      {/* Layout responsive: vertical en móvil, horizontal desde tablet (md) y desktop */}
      <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 lg:gap-10">

        {/* Columna izquierda: Alpi con su tarjeta (solo si hay mensaje) */}
        {alpiMessage && (
          <div
            className="w-full md:w-64 lg:w-80 md:shrink-0 flex flex-col items-center justify-center"
            data-mood={alpiMood}
          >
            {/* Card de Alpi - Se ajusta a la altura de la columna y centra su contenido */}
            <div className="bg-white border-2 border-[var(--color-lavender-dark)] rounded-2xl p-5 sm:p-6 shadow-sm w-full max-w-[280px] md:max-w-none md:h-full flex flex-col items-center justify-center gap-4">
              {/* Alpi image */}
              <div className="flex justify-center">
                <Image
                  src="/images/icon.png"
                  alt="Alpi, tu guía amigable durante esta actividad."
                  width={180}
                  height={180}
                  sizes="(max-width: 768px) 144px, 180px"
                  className="w-32 h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 object-contain"
                />
              </div>

              {/* Título de Alpi */}
              <h3 className="text-xl lg:text-2xl font-bold text-[var(--color-purple)] text-center m-0">
                ¡Hola! Soy Alpi
              </h3>

              {/* Alpi speech bubble */}
              <div className="rounded-xl bg-[var(--color-lavender)] px-4 py-3 text-center w-full">
                <p className="text-sm sm:text-base font-medium text-[var(--color-purple)] m-0 leading-relaxed">
                  {alpiMessage}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Columna derecha: Contenido principal */}
        <div className="flex-1 min-w-0 w-full flex flex-col justify-center space-y-5">
          {/* Título de la etapa */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--color-purple)] leading-tight m-0">
              {title}
            </h2>
          </div>

          {/* Descripción */}
          <div className="accent-border pl-4 text-left">
            {typeof description === 'string' ? (
              <p className="text-base sm:text-lg text-[var(--color-purple-light)] leading-relaxed m-0">
                {description}
              </p>
            ) : (
              description
            )}
          </div>

          {/* Reproductor de audio (si hay instructionId) */}
          {instructionId && (
            <div className="w-full flex justify-center">
              <InstructionAudio
                instructionId={instructionId}
              />
            </div>
          )}

          {/* Contenido adicional (formularios, navegación) */}
          {children && (
            <div className="pt-2">
              {children}
            </div>
          )}
        </div>

      </div>
    </Card>
  );
}