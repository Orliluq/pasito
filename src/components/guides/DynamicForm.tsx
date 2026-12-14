/**
 * DynamicForm - Renderizador de formularios dinámicos
 * 
 * Genera formularios completos desde configuración, con validación
 * accesible y soporte para múltiples tipos de campos.
 */

'use client';

import { useState } from 'react';
import { FormField, GuideFormData } from '@/types/guide';
import { AlertIcon, DocumentIcon } from '@/components/icons';

interface DynamicFormProps {
  fields: FormField[];
  data: GuideFormData;
  onChange: (data: GuideFormData) => void;
  showPracticeNote?: boolean;
}

export function DynamicForm({
  fields,
  data,
  onChange,
  showPracticeNote = true,
}: DynamicFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  /**
   * Validar un campo individual
   */
  const validateField = (field: FormField, value: string): string | null => {
    // Campo requerido vacío
    if (field.required && !value.trim()) {
      return field.errorMessage || `Por favor, completa el campo ${field.label}`;
    }

    // Validación con regex personalizada
    if (field.validation && value.trim()) {
      const regex = new RegExp(field.validation);
      if (!regex.test(value)) {
        return field.errorMessage || `El formato de ${field.label} no es válido`;
      }
    }

    return null;
  };

  /**
   * Manejar cambio en un campo
   */
  const handleChange = (fieldId: string, value: string) => {
    // Actualizar datos
    const newData = { ...data, [fieldId]: value };
    onChange(newData);

    // Validar si el campo ya fue tocado
    const field = fields.find(f => f.id === fieldId);
    if (field && touched[fieldId]) {
      const error = validateField(field, value);
      setErrors(prev => ({
        ...prev,
        [fieldId]: error || '',
      }));
    }
  };

  /**
   * Marcar campo como tocado y validar
   */
  const handleBlur = (field: FormField) => {
    setTouched(prev => ({ ...prev, [field.id]: true }));

    const value = data[field.id] || '';
    const error = validateField(field, value);
    setErrors(prev => ({
      ...prev,
      [field.id]: error || '',
    }));
  };

  /**
   * Renderizar campo según su tipo
   */
  const renderField = (field: FormField) => {
    const value = data[field.id] || '';
    const error = errors[field.id];
    const hasError = !!error;

    const baseInputClasses = `
      w-full px-4 py-3 text-lg
      border-2 rounded-xl
      transition-all duration-200
      focus:outline-none focus:ring-3 focus:ring-[var(--color-turquoise)] focus:ring-offset-2
      ${hasError
        ? 'border-red-500 bg-red-50'
        : 'border-[var(--color-lavender-dark)] bg-white hover:border-[var(--color-turquoise-light)]'
      }
    `;

    const fieldId = `dynamic-field-${field.id}`;
    const errorId = `${fieldId}-error`;

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            id={fieldId}
            value={value}
            onChange={(e) => handleChange(field.id, e.target.value)}
            onBlur={() => handleBlur(field)}
            placeholder={field.placeholder}
            aria-required={field.required}
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            rows={4}
            className={baseInputClasses}
          />
        );

      case 'select':
        return (
          <select
            id={fieldId}
            value={value}
            onChange={(e) => handleChange(field.id, e.target.value)}
            onBlur={() => handleBlur(field)}
            aria-required={field.required}
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            className={baseInputClasses}
          >
            <option value="">Selecciona una opción</option>
            {field.options?.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      default:
        // text, email, tel
        return (
          <input
            id={fieldId}
            type={field.type}
            value={value}
            onChange={(e) => handleChange(field.id, e.target.value)}
            onBlur={() => handleBlur(field)}
            placeholder={field.placeholder}
            aria-required={field.required}
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            className={baseInputClasses}
          />
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Aviso de formulario de práctica */}
      {showPracticeNote && (
        <div
          className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-4 flex items-start gap-3"
          role="note"
        >
          <DocumentIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
          <p className="text-sm md:text-base text-[var(--color-purple)] font-medium">
            <strong>Este es un formulario de práctica.</strong> No envía datos reales ni se guarda información.
          </p>
        </div>
      )}

      {/* Renderizar todos los campos */}
      {fields.map(field => {
        const error = errors[field.id];
        const fieldId = `dynamic-field-${field.id}`;
        const errorId = `${fieldId}-error`;

        return (
          <div key={field.id}>
            <label
              htmlFor={fieldId}
              className="block text-base md:text-lg font-semibold text-[var(--color-purple)] mb-2"
            >
              {field.label}{' '}
              {field.required && (
                <span className="text-[var(--color-turquoise)]">*</span>
              )}
            </label>

            {renderField(field)}

            {error && (
              <p
                id={errorId}
                role="alert"
                className="mt-2 text-sm text-red-600 font-medium flex items-center gap-2"
              >
                <AlertIcon size={16} className="flex-shrink-0" />
                <span>{error}</span>
              </p>
            )}
          </div>
        );
      })}

      {/* Nota de campos requeridos */}
      {fields.some(f => f.required) && (
        <p className="text-sm text-[var(--color-purple-light)] italic">
          * Campos requeridos
        </p>
      )}
    </div>
  );
}
