/**
 * Types for Pasito Activity Flow
 */

export interface FormData {
  name: string;
  email: string;
}

export interface ActivityStep {
  id: number;
  title: string;
  description: string;
  instructionId?: string; // Para futura integración con Polly
}

export type ActivityStage = 'requirements' | 'form' | 'review' | 'complete';
