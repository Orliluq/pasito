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
  // Texto de fallback para audio (combinar título + descripción)
  const getTextFallback = (): string => {
    if (typeof description === 'string') {
      return `${title}. ${description}`;
    }
    return title;
  };

  return (
    <Card className={`space-y-6 ${className}`}>

      {/* Alpi companion */}
      {alpiMessage && (
        <div
          className="flex flex-col items-center gap-4"
          data-mood={alpiMood}
        >
          {/* Alpi image */}
          <Image
            src="/images/icon.png"
            alt="Alpi, tu guía amigable durante esta actividad."
            width={150}
            height={150}
            sizes="(max-width: 768px) 120px, 150px"
            className="object-contain"
          />

          {/* Alpi speech bubble */}
          <div className="max-w-md rounded-2xl bg-[var(--color-lavender)] px-5 py-4 text-center">
            <p className="text-base md:text-lg font-medium text-[var(--color-purple)] m-0">
              {alpiMessage}
            </p>
          </div>
        </div>
      )}

      {/* Título de la etapa */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--color-purple)] mb-3 leading-tight">
          {title}
        </h2>
      </div>

      {/* Reproductor de audio (si hay instructionId) */}
      {instructionId && (
        <div className="max-w-2xl mx-auto">
          <InstructionAudio
            instructionId={instructionId}
            textFallback={getTextFallback()}
          />
        </div>
      )}

      {/* Descripción */}
      <div className="accent-border pl-4">
        {typeof description === 'string' ? (
          <p className="text-lg md:text-xl text-[var(--color-purple-light)] leading-relaxed">
            {description}
          </p>
        ) : (
          description
        )}
      </div>

      {/* Contenido adicional */}
      {children && (
        <div className="pt-4">
          {children}
        </div>
      )}

    </Card>
  );
}