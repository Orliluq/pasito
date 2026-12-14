/**
 * Guía: Solicitar una cita médica
 * 
 * Demuestra un flujo de solicitud de cita con selección de fecha
 * y confirmación. Práctica para adultos mayores.
 */

import React from 'react';
import { Guide } from '@/types/guide';
import { CheckIcon, InfoIcon } from '@/components/icons';

export const appointmentRequestGuide: Guide = {
  id: 'appointment-request',
  title: 'Solicitar una cita médica',
  description: 'Aprende a solicitar una cita médica de forma sencilla. Te guiaremos en cada paso del proceso.',
  category: 'salud',
  estimatedMinutes: 6,
  image: '/images/guides/cita.png',
  imageAlt: 'Alpi te ayuda a solicitar una cita',
  
  steps: [
    // Paso 1: Introducción
    {
      id: 'intro',
      type: 'info',
      title: 'Solicita tu cita médica',
      instruction: 'Vamos a practicar cómo solicitar una cita con tu doctor. Es un proceso sencillo que haremos juntos.',
      audioInstructionId: 'appointment_intro',
      alpiMessage: '¡Hola! Voy a ayudarte a solicitar tu cita paso a paso.',
      alpiMood: 'happy',
      customContent: (
        <div className="space-y-4 pt-4">
          <h3 className="text-xl font-bold text-[var(--color-purple)] mb-3">
            ¿Qué necesitas preparar?
          </h3>
          <ul className="space-y-3 text-lg text-[var(--color-purple-light)]">
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Tu nombre completo</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Un número de teléfono de contacto</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>El motivo de tu consulta</span>
            </li>
          </ul>

          <div className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-4 mt-6 flex items-start gap-3">
            <InfoIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
            <p className="text-base text-[var(--color-purple)] font-medium">
              <strong>Recuerda:</strong> Esta es solo una práctica. No se agendará una cita real.
            </p>
          </div>
        </div>
      ),
    },
    
    // Paso 2: Datos personales
    {
      id: 'personal-info',
      type: 'form',
      title: 'Tus datos de contacto',
      instruction: 'Completa tus datos para que podamos contactarte. No te preocupes, puedes tomarte el tiempo que necesites.',
      audioInstructionId: 'appointment_form',
      alpiMessage: 'Escribe tu información con calma. Estoy aquí si necesitas ayuda.',
      alpiMood: 'curious',
      formFields: [
        {
          id: 'fullName',
          type: 'text',
          label: 'Nombre completo',
          placeholder: 'Ejemplo: Juan Pérez López',
          required: true,
          validation: '^.{3,}$',
          errorMessage: 'Por favor, escribe tu nombre completo',
        },
        {
          id: 'phone',
          type: 'tel',
          label: 'Teléfono de contacto',
          placeholder: 'Ejemplo: 123-456-7890',
          required: true,
          validation: '^[0-9\\-\\s()]+$',
          errorMessage: 'Por favor, escribe un número de teléfono válido',
        },
        {
          id: 'reason',
          type: 'select',
          label: 'Motivo de la consulta',
          required: true,
          errorMessage: 'Por favor, selecciona un motivo',
          options: [
            { value: 'consulta-general', label: 'Consulta general' },
            { value: 'revision', label: 'Revisión de rutina' },
            { value: 'resultado-examen', label: 'Revisión de resultados' },
            { value: 'seguimiento', label: 'Seguimiento de tratamiento' },
            { value: 'otro', label: 'Otro motivo' },
          ],
        },
      ],
    },
    
    // Paso 3: Selección de fecha preferida
    {
      id: 'date-selection',
      type: 'form',
      title: 'Elige tu fecha preferida',
      instruction: 'Selecciona la fecha que mejor te acomode para tu cita. También puedes agregar comentarios adicionales.',
      audioInstructionId: 'appointment_date',
      alpiMessage: 'Elige la fecha que prefieras. Si tienes alguna preferencia especial, puedes escribirla.',
      alpiMood: 'happy',
      formFields: [
        {
          id: 'preferredDate',
          type: 'text',
          label: 'Fecha preferida',
          placeholder: 'Ejemplo: Lunes 20 de enero',
          required: true,
          validation: '^.{5,}$',
          errorMessage: 'Por favor, indica una fecha preferida',
        },
        {
          id: 'comments',
          type: 'textarea',
          label: 'Comentarios adicionales (opcional)',
          placeholder: 'Ejemplo: Prefiero en la mañana',
          required: false,
        },
      ],
    },
    
    // Paso 4: Revisión
    {
      id: 'review',
      type: 'review',
      title: 'Revisa tu solicitud',
      instruction: 'Verifica que todos tus datos sean correctos antes de enviar la solicitud.',
      audioInstructionId: 'appointment_review',
      alpiMessage: '¡Perfecto! Revisa que todo esté correcto.',
      alpiMood: 'excited',
      reviewConfig: {
        showEditButton: true,
        confirmationMessage: '¿Todo se ve bien? Recuerda que esta es solo una práctica.',
      },
    },
    
    // Paso 5: Confirmación
    {
      id: 'confirmation',
      type: 'confirmation',
      title: '¡Solicitud enviada!',
      instruction: 'Has completado la práctica de solicitud de cita médica exitosamente.',
      audioInstructionId: 'appointment_complete',
      alpiMessage: '¡Excelente trabajo! Ahora sabes cómo solicitar una cita.',
      alpiMood: 'proud',
    },
  ],
};
