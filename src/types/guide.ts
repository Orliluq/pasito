/**
 * Types for Pasito Guide System
 * 
 * Sistema de guías reutilizable que permite crear múltiples
 * actividades sin duplicar componentes.
 */

import { ReactNode } from 'react';

/**
 * Tipos de paso en una guía
 */
export type StepType = 'info' | 'form' | 'review' | 'confirmation';

/**
 * Estado de ánimo de Alpi
 */
export type AlpiMood = 'happy' | 'excited' | 'curious' | 'proud';

/**
 * Campo de formulario genérico
 */
export interface FormField {
  id: string;
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea';
  label: string;
  placeholder?: string;
  required: boolean;
  validation?: string; // regex pattern
  errorMessage?: string;
  options?: { value: string; label: string }[]; // Para select
}

/**
 * Configuración de revisión
 */
export interface ReviewConfig {
  showEditButton: boolean;
  confirmationMessage?: string;
}

/**
 * Paso individual de una guía
 */
export interface GuideStep {
  id: string;
  type: StepType;
  title: string;
  instruction: string;
  audioInstructionId: string;
  alpiMessage?: string;
  alpiMood?: AlpiMood;
  image?: string;
  imageAlt?: string;
  
  // Específico para pasos de tipo 'form'
  formFields?: FormField[];
  
  // Específico para pasos de tipo 'review'
  reviewConfig?: ReviewConfig;
  
  // Contenido adicional personalizado (opcional)
  customContent?: ReactNode;
}

/**
 * Guía completa con metadatos y pasos
 */
export interface Guide {
  id: string;
  title: string;
  description: string;
  category: string;
  estimatedMinutes: number;
  icon?: string;
  image?: string;
  imageAlt?: string;
  steps: GuideStep[];
}

/**
 * Datos del formulario (key-value genérico)
 */
export type GuideFormData = Record<string, string>;

/**
 * Estado del progreso en una guía
 */
export interface GuideProgress {
  guideId: string;
  currentStepIndex: number;
  completedSteps: string[];
  formData: GuideFormData;
  startedAt: Date;
  lastUpdatedAt: Date;
}

/**
 * Categorías disponibles
 */
export type GuideCategory = 
  | 'educacion'
  | 'salud'
  | 'tramites'
  | 'gobierno'
  | 'finanzas'
  | 'otros';
