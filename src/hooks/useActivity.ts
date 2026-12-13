'use client';

import { useState } from 'react';
import { FormData, ActivityStage } from '@/types/activity';

/**
 * Hook para gestionar el estado de la actividad guiada
 * 
 * Gestiona:
 * - Etapa actual (requirements, form, review, complete)
 * - Datos del formulario
 * - Navegación entre etapas
 * - Validación básica
 */

export function useActivity() {
  const [stage, setStage] = useState<ActivityStage>('requirements');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
  });

  // Número de etapa actual (para progreso visual)
  const getCurrentStepNumber = (): number => {
    const stageMap: Record<ActivityStage, number> = {
      requirements: 1,
      form: 2,
      review: 3,
      complete: 4,
    };
    return stageMap[stage];
  };

  // Avanzar a la siguiente etapa
  const nextStage = () => {
    if (stage === 'requirements') {
      setStage('form');
    } else if (stage === 'form') {
      // Solo avanzar si el formulario está completo
      if (formData.name && formData.email) {
        setStage('review');
      }
    } else if (stage === 'review') {
      setStage('complete');
    }
  };

  // Regresar a la etapa anterior
  const previousStage = () => {
    if (stage === 'form') {
      setStage('requirements');
    } else if (stage === 'review') {
      setStage('form');
    }
    // No se puede regresar desde requirements o complete
  };

  // Ir directamente al formulario (desde review)
  const goToForm = () => {
    setStage('form');
  };

  // Actualizar datos del formulario
  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  // Validar si se puede avanzar
  const canProceed = (): boolean => {
    if (stage === 'form') {
      return !!(formData.name && formData.email && isValidEmail(formData.email));
    }
    return true;
  };

  // Validación simple de email
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return {
    stage,
    formData,
    currentStep: getCurrentStepNumber(),
    totalSteps: 4,
    nextStage,
    previousStage,
    goToForm,
    updateFormData,
    canProceed,
    isValidEmail,
  };
}
