/**
 * DynamicReview - Resumen de revisión genérico
 * 
 * Muestra un resumen de los datos ingresados en el formulario,
 * con opción de edición.
 */

'use client';

import { FormField, GuideFormData, ReviewConfig } from '@/types/guide';
import { Button } from '@/components/ui/Button';
import { EditIcon, LockIcon } from '@/components/icons';

interface DynamicReviewProps {
  fields: FormField[];
  data: GuideFormData;
  onEdit: () => void;
  config?: ReviewConfig;
  showPracticeReminder?: boolean;
}

export function DynamicReview({
  fields,
  data,
  onEdit,
  config,
  showPracticeReminder = true,
}: DynamicReviewProps) {
  const showEditButton = config?.showEditButton !== false;

  /**
   * Formatear valor de campo para mostrar
   */
  const formatValue = (field: FormField, value: string): string => {
    if (!value) return '(No especificado)';

    // Para select, mostrar el label en lugar del value
    if (field.type === 'select' && field.options) {
      const option = field.options.find(opt => opt.value === value);
      return option?.label || value;
    }

    return value;
  };

  return (
    <div className="space-y-6">
      {/* Recordatorio de datos ficticios */}
      {showPracticeReminder && (
        <div
          className="bg-[var(--color-lavender-dark)] border-2 border-[var(--color-purple-light)] rounded-xl p-4 flex items-start gap-3"
          role="note"
        >
          <LockIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
          <p className="text-sm md:text-base text-[var(--color-purple)] font-medium">
            <strong>Recordatorio:</strong> Estos datos son ficticios y no se guardarán.
          </p>
        </div>
      )}

      {/* Datos ingresados */}
      <div className="space-y-4">
        {fields.map(field => {
          const value = data[field.id] || '';
          const displayValue = formatValue(field, value);

          return (
            <div
              key={field.id}
              className="bg-white border-2 border-[var(--color-lavender-dark)] rounded-xl p-4"
            >
              <dt className="text-sm font-semibold text-[var(--color-purple-light)] uppercase tracking-wide mb-1">
                {field.label}
              </dt>
              <dd
                className={`
                  text-xl md:text-2xl font-bold text-[var(--color-purple)]
                  ${field.type === 'email' ? 'break-all' : ''}
                  ${field.type === 'textarea' ? 'whitespace-pre-wrap' : ''}
                `}
              >
                {displayValue}
              </dd>
            </div>
          );
        })}
      </div>

      {/* Mensaje de confirmación personalizado */}
      {config?.confirmationMessage && (
        <div className="bg-[var(--color-turquoise-light)] border-2 border-[var(--color-turquoise)] rounded-xl p-4">
          <p className="text-base text-[var(--color-purple)] font-medium text-center">
            {config.confirmationMessage}
          </p>
        </div>
      )}

      {/* Botón para editar */}
      {showEditButton && (
        <div className="flex justify-center pt-4">
          <Button
            variant="outline"
            size="md"
            onClick={onEdit}
            aria-label="Editar información ingresada"
            className="flex items-center gap-2"
          >
            <EditIcon size={20} />
            Editar información
          </Button>
        </div>
      )}
    </div>
  );
}
