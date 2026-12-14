/**
 * Registro central de guías disponibles en Pasito
 * 
 * Todas las guías deben estar registradas aquí para ser accesibles.
 * Esto garantiza que solo se puedan usar guías autorizadas.
 */

import { Guide } from '@/types/guide';
import { courseRegistrationGuide } from './course-registration';
import { appointmentRequestGuide } from './appointment-request';
import { documentDownloadGuide } from './document-download';

/**
 * Lista de todas las guías registradas
 */
const registeredGuides: Guide[] = [
  courseRegistrationGuide,
  appointmentRequestGuide,
  documentDownloadGuide,
];

/**
 * Obtener todas las guías disponibles
 */
export function getAllGuides(): Guide[] {
  return registeredGuides;
}

/**
 * Obtener una guía por su ID
 * 
 * @param id - ID de la guía
 * @returns La guía si existe, null si no está registrada
 */
export function getGuideById(id: string): Guide | null {
  return registeredGuides.find(guide => guide.id === id) || null;
}

/**
 * Obtener guías por categoría
 * 
 * @param category - Categoría a filtrar
 * @returns Array de guías de esa categoría
 */
export function getGuidesByCategory(category: string): Guide[] {
  return registeredGuides.filter(guide => guide.category === category);
}

/**
 * Verificar si existe una guía
 * 
 * @param id - ID de la guía
 * @returns true si la guía existe
 */
export function guideExists(id: string): boolean {
  return registeredGuides.some(guide => guide.id === id);
}
