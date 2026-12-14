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
  
  // Guía: Solicitar cita médica
  appointment_intro: {
    id: 'appointment_intro',
    text: 'Vamos a practicar cómo solicitar una cita médica. Es un proceso sencillo que haremos juntos. Necesitarás tu nombre completo, un número de teléfono de contacto, y el motivo de tu consulta. Recuerda que esta es solo una práctica.',
    description: 'Introducción guía de solicitud de cita',
  },
  
  appointment_form: {
    id: 'appointment_form',
    text: 'Escribe tu nombre completo, tu número de teléfono y selecciona el motivo de tu consulta. Tómate el tiempo que necesites. Toda esta información es ficticia y no se guardará.',
    description: 'Formulario de datos personales para cita',
  },
  
  appointment_date: {
    id: 'appointment_date',
    text: 'Ahora indica la fecha que prefieres para tu cita. Puedes escribirla de la forma que te resulte más cómoda, por ejemplo, lunes veinte de enero. También puedes agregar comentarios adicionales si tienes alguna preferencia especial.',
    description: 'Selección de fecha preferida',
  },
  
  appointment_review: {
    id: 'appointment_review',
    text: 'Perfecto. Revisa que todos tus datos sean correctos: tu nombre, teléfono, motivo de la consulta y fecha preferida. Si necesitas cambiar algo, puedes regresar. Recuerda que esta es solo una práctica.',
    description: 'Revisión de solicitud de cita',
  },
  
  appointment_complete: {
    id: 'appointment_complete',
    text: 'Excelente trabajo. Has completado la práctica de solicitud de cita médica. Ahora sabes cómo hacerlo en un sitio real. Ningún dato fue enviado durante esta demostración.',
    description: 'Confirmación de cita completada',
  },
  
  // Guía: Descargar documento
  document_intro: {
    id: 'document_intro',
    text: 'Te mostraré cómo descargar un documento oficial de forma segura. Es más fácil de lo que parece. Necesitarás tu número de identificación, tu correo electrónico, y saber qué documento necesitas. Esta es una práctica y no descargarás un documento real.',
    description: 'Introducción guía de descarga de documento',
  },
  
  document_id: {
    id: 'document_id',
    text: 'Para proteger tu información, primero necesitamos verificar tu identidad. Escribe tu número de identificación y tu correo electrónico. Todo está seguro. Recuerda que estos datos son ficticios.',
    description: 'Formulario de identificación',
  },
  
  document_select: {
    id: 'document_select',
    text: 'Ahora selecciona el tipo de documento que necesitas. Puede ser un certificado de nacimiento, comprobante de domicilio, constancia de estudios u otro. También puedes agregar el motivo de tu solicitud si lo deseas.',
    description: 'Selección de tipo de documento',
  },
  
  document_review: {
    id: 'document_review',
    text: 'Casi terminamos. Revisa que tu número de identificación, correo electrónico y el tipo de documento sean correctos. Si todo está bien, confirma tu solicitud. En un caso real, tu documento estaría listo para descargarse.',
    description: 'Revisión de solicitud de documento',
  },
  
  document_complete: {
    id: 'document_complete',
    text: 'Perfecto. Has completado la práctica de descarga de documentos oficiales. Ahora sabes cómo hacerlo de forma segura. Recuerda que esta fue solo una demostración.',
    description: 'Confirmación de documento completado',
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
