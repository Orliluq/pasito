/**
 * Guía: Inscripción en un curso gratuito
 * 
 * Recorrido actual de Pasito convertido en configuración de datos.
 * Mantiene la misma funcionalidad pero ahora es reutilizable.
 */

import React from 'react';
import { Guide } from '@/types/guide';
import { CheckIcon, InfoIcon } from '@/components/icons';

export const courseRegistrationGuide: Guide = {
  id: 'course-registration',
  title: 'Inscribirse en un curso gratuito',
  description: 'Te guiaremos paso a paso para practicar cómo inscribirte en un curso. Es muy sencillo y no enviaremos datos reales.',
  category: 'educacion',
  estimatedMinutes: 5,
  image: '/images/guides/estudiar.png',
  imageAlt: 'Alpi te ayuda a inscribirte en un curso',
  
  steps: [
    // Paso 1: Requisitos
    {
      id: 'requirements',
      type: 'info',
      title: '¡Comencemos!',
      instruction: 'Vamos a practicar cómo inscribirte en un curso gratuito. Es muy sencillo y te guiaremos en cada paso.',
      audioInstructionId: 'requirements',
      alpiMessage: '¡Hola! Te voy a acompañar en todo el proceso.',
      alpiMood: 'happy',
      customContent: (
        <div className="space-y-4 pt-4">
          <h3 className="text-xl font-bold text-[var(--color-purple)] mb-3">
            ¿Qué necesitas?
          </h3>
          <ul className="space-y-3 text-lg text-[var(--color-purple-light)]">
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Tu nombre completo</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Tu correo electrónico</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Unos minutos de tu tiempo</span>
            </li>
          </ul>

          <div className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-4 mt-6 flex items-start gap-3">
            <InfoIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
            <p className="text-base text-[var(--color-purple)] font-medium">
              <strong>Recuerda:</strong> Esta es una práctica. No enviaremos información real.
            </p>
          </div>
        </div>
      ),
    },
    
    // Paso 2: Formulario
    {
      id: 'form',
      type: 'form',
      title: 'Completa el formulario',
      instruction: 'Escribe tu nombre y correo electrónico en los campos de abajo. Tómate el tiempo que necesites.',
      audioInstructionId: 'form',
      alpiMessage: 'Tómate el tiempo que necesites. Estoy aquí para ayudarte.',
      alpiMood: 'curious',
      formFields: [
        {
          id: 'name',
          type: 'text',
          label: 'Nombre completo',
          placeholder: 'Ejemplo: María García',
          required: true,
          validation: '^.{2,}$',
          errorMessage: 'Por favor, escribe tu nombre (mínimo 2 caracteres)',
        },
        {
          id: 'email',
          type: 'email',
          label: 'Correo electrónico',
          placeholder: 'ejemplo@correo.com',
          required: true,
          validation: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
          errorMessage: 'Por favor, escribe un correo electrónico válido',
        },
      ],
    },
    
    // Paso 3: Revisión
    {
      id: 'review',
      type: 'review',
      title: 'Revisa tu información',
      instruction: 'Verifica que todo esté correcto. Si necesitas cambiar algo, puedes regresar al paso anterior.',
      audioInstructionId: 'review',
      alpiMessage: '¡Muy bien! Ya casi terminamos.',
      alpiMood: 'excited',
      reviewConfig: {
        showEditButton: true,
        confirmationMessage: 'Recuerda que esta es una práctica y no se enviará información real.',
      },
    },
    
    // Paso 4: Confirmación (manejado por página de éxito)
    {
      id: 'complete',
      type: 'confirmation',
      title: '¡Has completado el recorrido!',
      instruction: 'Felicidades, has terminado la demostración de inscripción a un curso.',
      audioInstructionId: 'complete',
      alpiMessage: '¡Felicidades! Completaste el recorrido.',
      alpiMood: 'proud',
    },
  ],
};
