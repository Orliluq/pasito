/**
 * ProgressIndicator - Indicador visual de progreso
 * 
 * Muestra en qué etapa está la persona y cuánto falta.
 * Accesible mediante ARIA progressbar.
 */

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export function ProgressIndicator({ 
  currentStep, 
  totalSteps,
  className = '' 
}: ProgressIndicatorProps) {
  const percentage = (currentStep / totalSteps) * 100;

  return (
    <div className={`w-full ${className}`}>
      {/* Texto descriptivo - Responsive */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2 mb-2">
        <span className="text-xs sm:text-sm font-semibold text-[var(--color-purple)] whitespace-nowrap">
          Paso {currentStep} de {totalSteps}
        </span>
        <span className="text-xs sm:text-sm text-[var(--color-purple-light)] whitespace-nowrap">
          {percentage.toFixed(0)}% completado
        </span>
      </div>

      {/* Barra de progreso */}
      <div
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-label={`Progreso: paso ${currentStep} de ${totalSteps}, ${percentage.toFixed(0)} por ciento completado`}
        className="w-full h-2 sm:h-3 bg-[var(--color-lavender-dark)] rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--color-turquoise)] to-[var(--color-turquoise-light)] transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
