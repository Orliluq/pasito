/**
 * GuideEngine - Motor genérico de guías reutilizable
 * 
 * Componente central que renderiza cualquier guía basándose en su configuración.
 * Reemplaza la lógica hardcodeada de activity/page.tsx con un sistema
 * completamente dinámico.
 * 
 * Características:
 * - Renderiza pasos de tipo info, form, review y confirmation
 * - Gestiona navegación y validación automáticamente
 * - Integra audio con Amazon Polly
 * - Mantiene accesibilidad WCAG 2.1 AA
 */

'use client';

import { useEffect, useRef, useState } from 'react';
import { Guide, GuideStep } from '@/types/guide';
import { useGuide } from '@/hooks/useGuide';
import { InstructionCard } from '@/components/activity/InstructionCard';
import { ActivityNavigation } from '@/components/activity/ActivityNavigation';
import { SuccessModal } from '@/components/ui/SuccessModal';
import { DynamicForm } from '@/components/guides/DynamicForm';
import { DynamicReview } from '@/components/guides/DynamicReview';

interface GuideEngineProps {
  guide: Guide;
  guideState: ReturnType<typeof useGuide>; // Estado del hook externo
  onComplete?: () => void;
  className?: string;
}

/**
 * Renderiza contenido específico del paso según su tipo
 */
function StepContent({
  step,
  formData,
  onFormChange,
  onEdit,
}: {
  step: GuideStep;
  formData: Record<string, string>;
  onFormChange: (data: Record<string, string>) => void;
  onEdit: () => void;
}) {
  switch (step.type) {
    case 'info':
      // Paso informativo: solo muestra contenido personalizado o instrucciones
      return step.customContent ? <>{step.customContent}</> : null;

    case 'form':
      // Paso de formulario: renderiza campos dinámicos
      if (!step.formFields) return null;
      return (
        <DynamicForm
          fields={step.formFields}
          data={formData}
          onChange={onFormChange}
        />
      );

    case 'review':
      // Paso de revisión: muestra resumen editable
      if (!step.formFields) return null;
      return (
        <DynamicReview
          fields={step.formFields}
          data={formData}
          onEdit={onEdit}
          config={step.reviewConfig}
        />
      );

    case 'confirmation':
      // Confirmación final: solo muestra mensaje (el usuario verá complete page)
      return null;

    default:
      return null;
  }
}

/**
 * Componente principal del motor de guías
 */
export function GuideEngine({ guide, guideState, onComplete, className = '' }: GuideEngineProps) {
  const mainRef = useRef<HTMLDivElement>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Usar el estado pasado como prop en lugar de crear uno nuevo
  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    isFirstStep,
    isLastStep,
    formData,
    nextStep,
    previousStep,
    updateFormData,
    canProceed,
    goToStep,
  } = guideState;

  // Enfocar el contenido al cambiar de paso (accesibilidad)
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.focus();
    }
  }, [currentStepIndex]);

  // Manejar avance al siguiente paso
  const handleNext = () => {
    if (isLastStep) {
      // Último paso: mostrar modal de éxito
      setShowSuccessModal(true);
    } else {
      nextStep();
    }
  };

  // Manejar finalización desde el modal
  const handleFinish = () => {
    setShowSuccessModal(false);
    onComplete?.();
  };

  // Manejar regreso al formulario desde revisión
  const handleEditFromReview = () => {
    // Buscar el primer paso de tipo 'form'
    const formStepIndex = guide.steps.findIndex(s => s.type === 'form');
    if (formStepIndex !== -1) {
      goToStep(formStepIndex);
    }
  };

  // Determinar si mostrar botón anterior
  const showPrevious = !isFirstStep && currentStep.type !== 'confirmation';

  // Determinar label del botón siguiente
  const getNextLabel = (): string => {
    if (isLastStep) {
      return currentStep.reviewConfig?.confirmationMessage || 'Finalizar';
    }
    
    switch (currentStep.type) {
      case 'info':
        return 'Entendido, continuar';
      case 'form':
        return 'Revisar información';
      case 'review':
        return 'Confirmar';
      default:
        return 'Siguiente';
    }
  };

  return (
    <div ref={mainRef} tabIndex={-1} className={className}>
      {/* Anuncio de cambio de paso para lectores de pantalla */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        Paso {currentStepIndex + 1} de {totalSteps}: {currentStep.title}
      </div>

      {/* Tarjeta de instrucción con contenido dinámico */}
      <div className="slide-in" key={currentStepIndex}>
        <InstructionCard
          title={currentStep.title}
          description={currentStep.instruction}
          alpiMessage={currentStep.alpiMessage}
          alpiMood={currentStep.alpiMood}
          instructionId={currentStep.audioInstructionId}
        >
          {/* Contenido específico del tipo de paso */}
          <StepContent
            step={currentStep}
            formData={formData}
            onFormChange={updateFormData}
            onEdit={handleEditFromReview}
          />

          {/* Navegación */}
          <ActivityNavigation
            onNext={handleNext}
            onPrevious={showPrevious ? previousStep : undefined}
            canProceed={canProceed()}
            nextLabel={getNextLabel()}
            showPrevious={showPrevious}
            isLastStep={isLastStep}
          />
        </InstructionCard>
      </div>

      {/* Modal de éxito */}
      <SuccessModal
        isOpen={showSuccessModal}
        guideTitle={guide.title}
        onFinish={handleFinish}
      />
    </div>
  );
}
