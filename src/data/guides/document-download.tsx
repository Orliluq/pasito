/**
 * Guía: Descargar un documento oficial
 * 
 * Demuestra un flujo de descarga de documento con identificación
 * y confirmación. Práctica para adultos mayores.
 */

import React from 'react';
import { Guide } from '@/types/guide';
import { CheckIcon, InfoIcon, DocumentIcon } from '@/components/icons';

export const documentDownloadGuide: Guide = {
  id: 'document-download',
  title: 'Descargar un documento oficial',
  description: 'Aprende a descargar documentos oficiales de forma segura. Un proceso simple que dominarás en minutos.',
  category: 'tramites',
  estimatedMinutes: 5,
  image: '/images/guides/documentos.png',
  imageAlt: 'Alpi te ayuda a descargar documentos',
  
  steps: [
    // Paso 1: Introducción
    {
      id: 'intro',
      type: 'info',
      title: 'Descarga tu documento',
      instruction: 'Vamos a practicar cómo descargar un documento oficial. Es más fácil de lo que parece.',
      audioInstructionId: 'document_intro',
      alpiMessage: '¡Hola! Te mostraré cómo descargar documentos de forma segura.',
      alpiMood: 'happy',
      customContent: (
        <div className="space-y-4 pt-4">
          <h3 className="text-xl font-bold text-[var(--color-purple)] mb-3">
            ¿Qué necesitas?
          </h3>
          <ul className="space-y-3 text-lg text-[var(--color-purple-light)]">
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Tu número de identificación</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Tu correo electrónico</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
              <span>Saber qué documento necesitas</span>
            </li>
          </ul>

          <div className="bg-[var(--color-turquoise-light)] border-2 border-[var(--color-turquoise)] rounded-xl p-4 mt-6 flex items-start gap-3">
            <DocumentIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-base text-[var(--color-purple)] font-medium mb-2">
                <strong>Tipos de documentos comunes:</strong>
              </p>
              <ul className="text-sm text-[var(--color-purple)] space-y-1 ml-4">
                <li>• Certificado de nacimiento</li>
                <li>• Comprobante de domicilio</li>
                <li>• Constancia de estudios</li>
                <li>• Recibo de pago</li>
              </ul>
            </div>
          </div>

          <div className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-4 mt-4 flex items-start gap-3">
            <InfoIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
            <p className="text-base text-[var(--color-purple)] font-medium">
              <strong>Recuerda:</strong> Esta es solo una práctica. No descargarás un documento real.
            </p>
          </div>
        </div>
      ),
    },
    
    // Paso 2: Identificación
    {
      id: 'identification',
      type: 'form',
      title: 'Identifícate',
      instruction: 'Para proteger tu información, necesitamos verificar tu identidad. Completa los siguientes datos.',
      audioInstructionId: 'document_id',
      alpiMessage: 'Escribe tus datos para identificarte. Todo está seguro.',
      alpiMood: 'curious',
      formFields: [
        {
          id: 'idNumber',
          type: 'text',
          label: 'Número de identificación',
          placeholder: 'Ejemplo: 12345678-9',
          required: true,
          validation: '^[0-9\\-]+$',
          errorMessage: 'Por favor, escribe un número de identificación válido',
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
    
    // Paso 3: Selección de documento
    {
      id: 'document-selection',
      type: 'form',
      title: 'Elige el documento',
      instruction: 'Selecciona el tipo de documento que necesitas descargar.',
      audioInstructionId: 'document_select',
      alpiMessage: 'Elige el documento que necesitas. Puedes agregar detalles adicionales.',
      alpiMood: 'happy',
      formFields: [
        {
          id: 'documentType',
          type: 'select',
          label: 'Tipo de documento',
          required: true,
          errorMessage: 'Por favor, selecciona un tipo de documento',
          options: [
            { value: 'certificado-nacimiento', label: 'Certificado de nacimiento' },
            { value: 'comprobante-domicilio', label: 'Comprobante de domicilio' },
            { value: 'constancia-estudios', label: 'Constancia de estudios' },
            { value: 'recibo-pago', label: 'Recibo de pago' },
            { value: 'otro', label: 'Otro documento' },
          ],
        },
        {
          id: 'purpose',
          type: 'textarea',
          label: 'Motivo de la solicitud (opcional)',
          placeholder: 'Ejemplo: Lo necesito para un trámite bancario',
          required: false,
        },
      ],
    },
    
    // Paso 4: Revisión
    {
      id: 'review',
      type: 'review',
      title: 'Confirma tu solicitud',
      instruction: 'Revisa que toda la información sea correcta antes de solicitar el documento.',
      audioInstructionId: 'document_review',
      alpiMessage: '¡Casi terminamos! Verifica que todo esté en orden.',
      alpiMood: 'excited',
      reviewConfig: {
        showEditButton: true,
        confirmationMessage: 'Al confirmar, tu documento estaría listo para descargarse (en un caso real).',
      },
    },
    
    // Paso 5: Confirmación
    {
      id: 'confirmation',
      type: 'confirmation',
      title: '¡Documento listo!',
      instruction: 'Has completado la práctica de descarga de documentos exitosamente.',
      audioInstructionId: 'document_complete',
      alpiMessage: '¡Perfecto! Ahora sabes cómo descargar documentos oficiales.',
      alpiMood: 'proud',
    },
  ],
};
