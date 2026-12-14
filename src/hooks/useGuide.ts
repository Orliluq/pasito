/**
 * Hook genérico para gestionar el estado de cualquier guía
 * 
 * Reemplaza useActivity con una versión reutilizable que funciona
 * con cualquier configuración de guía.
 */

'use client';

import { useState, useCallback } from 'react';
import { Guide, GuideFormData } from '@/types/guide';

export function useGuide(guide: Guide) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState<GuideFormData>({});
  
  // Paso actual
  const currentStep = guide.steps[currentStepIndex];
  
  // Flags de navegación
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === guide.steps.length - 1;
  
  /**
   * Avanzar al siguiente paso
   */
  const nextStep = useCallback(() => {
    if (!isLastStep) {
      setCurrentStepIndex(prev => prev + 1);
    }
  }, [isLastStep]);
  
  /**
   * Regresar al paso anterior
   */
  const previousStep = useCallback(() => {
    if (!isFirstStep) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [isFirstStep]);
  
  /**
   * Ir a un paso específico por índice
   */
  const goToStep = useCallback((index: number) => {
    if (index >= 0 && index < guide.steps.length) {
      setCurrentStepIndex(index);
    }
  }, [guide.steps.length]);
  
  /**
   * Actualizar datos del formulario
   */
  const updateFormData = useCallback((data: Partial<GuideFormData>) => {
    setFormData(prev => {
      const updated = { ...prev };
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) {
          updated[key] = value;
        }
      });
      return updated;
    });
  }, []);
  
  /**
   * Resetear datos del formulario
   */
  const resetFormData = useCallback(() => {
    setFormData({});
  }, []);
  
  /**
   * Validar campos requeridos del paso actual
   */
  const validateCurrentStep = useCallback((): boolean => {
    if (currentStep.type !== 'form' || !currentStep.formFields) {
      return true;
    }
    
    // Verificar que todos los campos requeridos estén completos
    for (const field of currentStep.formFields) {
      if (field.required) {
        const value = formData[field.id];
        
        if (!value || value.trim() === '') {
          return false;
        }
        
        // Validar con regex si está definido
        if (field.validation) {
          const regex = new RegExp(field.validation);
          if (!regex.test(value)) {
            return false;
          }
        }
      }
    }
    
    return true;
  }, [currentStep, formData]);
  
  /**
   * Determinar si se puede avanzar al siguiente paso
   */
  const canProceed = useCallback((): boolean => {
    // En el último paso, siempre se puede proceder (para activar el botón Finalizar)
    if (isLastStep) {
      return true;
    }
    
    // Validar paso actual
    return validateCurrentStep();
  }, [isLastStep, validateCurrentStep]);
  
  /**
   * Resetear la guía al inicio
   */
  const resetGuide = useCallback(() => {
    setCurrentStepIndex(0);
    setFormData({});
  }, []);
  
  return {
    // Estado
    currentStep,
    currentStepIndex,
    totalSteps: guide.steps.length,
    isFirstStep,
    isLastStep,
    formData,
    
    // Acciones
    nextStep,
    previousStep,
    goToStep,
    updateFormData,
    resetFormData,
    resetGuide,
    
    // Validación
    validateCurrentStep,
    canProceed,
  };
}
