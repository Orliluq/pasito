/**
 * GuideCard - Tarjeta de guía para el catálogo
 * 
 * Muestra información resumida de una guía con link para comenzarla.
 */

'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Guide } from '@/types/guide';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowIcon } from '@/components/icons';

interface GuideCardProps {
  guide: Guide;
}

export function GuideCard({ guide }: GuideCardProps) {
  const router = useRouter();

  const handleStart = () => {
    router.push(`/guide/${guide.id}`);
  };

  // Calcular número de pasos visibles (excluir confirmación)
  const visibleSteps = guide.steps.filter(step => step.type !== 'confirmation').length;

  return (
    <div
      className="cursor-pointer group"
      onClick={handleStart}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleStart();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Comenzar guía: ${guide.title}`}
    >
      <Card className="flex flex-col h-full group-hover:shadow-xl group-hover:scale-[1.02] transition-all duration-300">
      {/* Imagen de la guía */}
      {guide.image && (
        <div className="flex justify-center mb-4">
          <Image
            src={guide.image}
            alt={guide.imageAlt || guide.title}
            width={120}
            height={120}
            quality={85}
            sizes="120px"
            className="object-contain"
          />
        </div>
      )}

      {/* Título */}
      <h3 className="text-2xl font-bold text-[var(--color-purple)] mb-3 leading-tight">
        {guide.title}
      </h3>

      {/* Descripción */}
      <p className="text-base text-[var(--color-purple-light)] mb-4 flex-grow">
        {guide.description}
      </p>

      {/* Metadatos */}
      <div className="flex items-center gap-4 mb-4 text-sm text-[var(--color-purple-light)] font-medium">
        <span className="flex items-center gap-1">
          <span className="text-[var(--color-turquoise)] font-bold">{visibleSteps}</span>
          {visibleSteps === 1 ? 'paso' : 'pasos'}
        </span>
        <span className="text-[var(--color-lavender-dark)]">•</span>
        <span className="flex items-center gap-1">
          ~<span className="text-[var(--color-turquoise)] font-bold">{guide.estimatedMinutes}</span>
          {guide.estimatedMinutes === 1 ? 'minuto' : 'minutos'}
        </span>
      </div>

      {/* Categoría badge */}
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-[var(--color-lavender)] text-[var(--color-purple)] text-xs font-semibold rounded-full uppercase tracking-wide">
          {guide.category}
        </span>
      </div>

      {/* Botón de acción */}
      <Button
        variant="primary"
        size="lg"
        onClick={(e) => {
          e.stopPropagation(); // Evitar doble click del wrapper
          handleStart();
        }}
        className="w-full flex items-center justify-center gap-2"
        aria-label="Comenzar"
      >
        Comenzar
        <ArrowIcon direction="right" size={20} />
      </Button>
    </Card>
    </div>
  );
}
