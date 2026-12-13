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
      {/* Texto descriptivo */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-[var(--color-purple)]">
          Paso {currentStep} de {totalSteps}
        </span>
        <span className="text-sm text-[var(--color-purple-light)]">
          {percentage.toFixed(0)}% completado
        </span>
      </div>

      {/* Barra de progreso */}
      <div
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-label={`Progreso: paso ${currentStep} de ${totalSteps}`}
        className="w-full h-3 bg-[var(--color-lavender-dark)] rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--color-turquoise)] to-[var(--color-turquoise-light)] transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
