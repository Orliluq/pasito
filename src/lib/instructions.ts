/**
 * Instrucciones predefinidas para Amazon Polly
 * 
 * Whitelist de identificadores de instrucciones permitidas.
 * El cliente solo envía el ID, el servidor recupera el texto correspondiente.
 * 
 * SEGURIDAD: Nunca aceptar texto arbitrario del cliente para sintetizar.
 */

export interface Instruction {
  id: string;
  text: string;
  description: string; // Para referencia en desarrollo
}

export const instructions: Record<string, Instruction> = {
  welcome: {
    id: 'welcome',
    text: 'Bienvenido a Pasito. Te ayudaremos paso a paso a practicar una inscripción a un curso gratuito. Es muy sencillo.',
    description: 'Mensaje de bienvenida en página principal',
  },
  
  requirements: {
    id: 'requirements',
    text: 'Vamos a practicar cómo inscribirte en un curso gratuito. Es muy sencillo y te guiaremos en cada paso. Solo necesitarás tu nombre completo, tu correo electrónico y unos minutos de tu tiempo. Recuerda que esta es una práctica y no enviaremos información real.',
    description: 'Instrucciones para el paso 1: Requisitos',
  },
  
  form: {
    id: 'form',
    text: 'Ahora escribe tu nombre y correo electrónico en los campos de abajo. Tómate el tiempo que necesites. Recuerda que esta información es solo para practicar y no se enviará a ningún servidor.',
    description: 'Instrucciones para el paso 2: Formulario',
  },
  
  review: {
    id: 'review',
    text: 'Muy bien, ya casi terminamos. Verifica que tu nombre y correo electrónico estén correctos. Si necesitas cambiar algo, puedes regresar al paso anterior. Cuando estés listo, confirma tu inscripción.',
    description: 'Instrucciones para el paso 3: Revisión',
  },
  
  complete: {
    id: 'complete',
    text: 'Felicidades, has completado el recorrido guiado. Recuerda que esta fue una demostración y ningún dato fue enviado o registrado. Puedes repetir este recorrido las veces que quieras para practicar.',
    description: 'Mensaje de finalización en /complete',
  },
};

/**
 * Obtener instrucción por ID desde la whitelist
 * 
 * @param id - Identificador de la instrucción
 * @returns La instrucción si existe, null si no está en la whitelist
 */
export function getInstructionById(id: string): Instruction | null {
  return instructions[id] || null;
}

/**
 * Verificar si un ID está en la whitelist
 * 
 * @param id - Identificador a verificar
 * @returns true si el ID es válido
 */
export function isValidInstructionId(id: string): boolean {
  return id in instructions;
}

/**
 * Obtener todos los IDs válidos (útil para testing)
 */
export function getValidInstructionIds(): string[] {
  return Object.keys(instructions);
}
