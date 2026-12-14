import { Button } from '@/components/ui/Button';
import { ArrowIcon } from '@/components/icons';

/**
 * ActivityNavigation - Botones de navegación entre etapas
 * 
 * Gestiona los botones de Anterior y Siguiente con estados apropiados.
 */

interface ActivityNavigationProps {
  onNext: () => void;
  onPrevious?: () => void;
  canProceed?: boolean;
  nextLabel?: string;
  previousLabel?: string;
  showPrevious?: boolean;
  isLastStep?: boolean;
}

export function ActivityNavigation({
  onNext,
  onPrevious,
  canProceed = true,
  nextLabel = 'Siguiente',
  previousLabel = 'Anterior',
  showPrevious = true,
  isLastStep = false,
}: ActivityNavigationProps) {
  return (
    <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 justify-between items-stretch sm:items-center pt-5 mt-5 border-t-2 border-[var(--color-lavender-dark)]">
      {/* Botón Anterior */}
      {showPrevious && onPrevious ? (
        <Button
          variant="outline"
          size="lg"
          onClick={onPrevious}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 text-lg sm:text-xl min-h-[52px] sm:min-h-[60px]"
          aria-label="Volver al paso anterior"
        >
          <ArrowIcon direction="left" size={20} />
          {previousLabel}
        </Button>
      ) : (
        <div className="hidden sm:block" /> // Spacer para mantener el botón siguiente a la derecha
      )}

      {/* Botón Siguiente/Finalizar */}
      <Button
        variant={isLastStep ? 'secondary' : 'primary'}
        size="lg"
        onClick={onNext}
        disabled={!canProceed}
        className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 text-lg sm:text-xl min-h-[52px] sm:min-h-[60px]"
        aria-label={isLastStep ? 'Finalizar recorrido' : 'Continuar al siguiente paso'}
      >
        {nextLabel}
        {!isLastStep && <ArrowIcon direction="right" size={20} />}
      </Button>
    </div>
  );
}
