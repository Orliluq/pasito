'use client';

import { useState } from 'react';
import { FormData } from '@/types/activity';
import { AlertIcon, DocumentIcon } from '@/components/icons';

/**
 * DemoRegistrationForm - Formulario de inscripción ficticia
 * 
 * Formulario educativo que NO envía datos reales.
 * Incluye validación accesible y mensajes claros.
 */

interface DemoRegistrationFormProps {
  initialData: FormData;
  onChange: (data: Partial<FormData>) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export function DemoRegistrationForm({
  initialData,
  onChange,
  onValidationChange,
}: DemoRegistrationFormProps) {
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});

  // Validar nombre
  const validateName = (name: string): string | null => {
    if (!name.trim()) {
      return 'Por favor, escribe tu nombre';
    }
    if (name.trim().length < 2) {
      return 'El nombre debe tener al menos 2 caracteres';
    }
    return null;
  };

  // Validar email
  const validateEmail = (email: string): string | null => {
    if (!email.trim()) {
      return 'Por favor, escribe tu correo electrónico';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Por favor, escribe un correo electrónico válido';
    }
    return null;
  };

  // Manejar cambio de nombre
  const handleNameChange = (value: string) => {
    onChange({ name: value });
    
    if (touched.name) {
      const error = validateName(value);
      setErrors(prev => ({ ...prev, name: error || undefined }));
    }

    // Notificar validación general
    const emailError = touched.email ? validateEmail(initialData.email) : null;
    const isValid = !validateName(value) && !emailError;
    onValidationChange?.(isValid);
  };

  // Manejar cambio de email
  const handleEmailChange = (value: string) => {
    onChange({ email: value });
    
    if (touched.email) {
      const error = validateEmail(value);
      setErrors(prev => ({ ...prev, email: error || undefined }));
    }

    // Notificar validación general
    const nameError = touched.name ? validateName(initialData.name) : null;
    const isValid = !nameError && !validateEmail(value);
    onValidationChange?.(isValid);
  };

  // Marcar campo como tocado y validar
  const handleBlur = (field: keyof FormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    if (field === 'name') {
      const error = validateName(initialData.name);
      setErrors(prev => ({ ...prev, name: error || undefined }));
    } else if (field === 'email') {
      const error = validateEmail(initialData.email);
      setErrors(prev => ({ ...prev, email: error || undefined }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Aviso de formulario ficticio */}
      <div 
        className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-4 flex items-start gap-3"
        role="note"
      >
        <DocumentIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
        <p className="text-sm md:text-base text-[var(--color-purple)] font-medium">
          <strong>Este es un formulario de práctica.</strong> No envía datos reales ni se guarda información.
        </p>
      </div>

      {/* Campo: Nombre */}
      <div>
        <label
          htmlFor="demo-name"
          className="block text-base md:text-lg font-semibold text-[var(--color-purple)] mb-2"
        >
          Nombre completo <span className="text-[var(--color-turquoise)]">*</span>
        </label>
        <input
          id="demo-name"
          type="text"
          value={initialData.name}
          onChange={(e) => handleNameChange(e.target.value)}
          onBlur={() => handleBlur('name')}
          placeholder="Ejemplo: María García"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={`
            w-full px-4 py-3 text-lg
            border-2 rounded-xl
            transition-all duration-200
            focus:outline-none focus:ring-3 focus:ring-[var(--color-turquoise)] focus:ring-offset-2
            ${errors.name 
              ? 'border-red-500 bg-red-50' 
              : 'border-[var(--color-lavender-dark)] bg-white hover:border-[var(--color-turquoise-light)]'
            }
          `}
        />
        {errors.name && (
          <p
            id="name-error"
            role="alert"
            className="mt-2 text-sm text-red-600 font-medium flex items-center gap-2"
          >
            <AlertIcon size={16} className="flex-shrink-0" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* Campo: Email */}
      <div>
        <label
          htmlFor="demo-email"
          className="block text-base md:text-lg font-semibold text-[var(--color-purple)] mb-2"
        >
          Correo electrónico <span className="text-[var(--color-turquoise)]">*</span>
        </label>
        <input
          id="demo-email"
          type="email"
          value={initialData.email}
          onChange={(e) => handleEmailChange(e.target.value)}
          onBlur={() => handleBlur('email')}
          placeholder="ejemplo@correo.com"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={`
            w-full px-4 py-3 text-lg
            border-2 rounded-xl
            transition-all duration-200
            focus:outline-none focus:ring-3 focus:ring-[var(--color-turquoise)] focus:ring-offset-2
            ${errors.email 
              ? 'border-red-500 bg-red-50' 
              : 'border-[var(--color-lavender-dark)] bg-white hover:border-[var(--color-turquoise-light)]'
            }
          `}
        />
        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="mt-2 text-sm text-red-600 font-medium flex items-center gap-2"
          >
            <AlertIcon size={16} className="flex-shrink-0" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* Nota de campos requeridos */}
      <p className="text-sm text-[var(--color-purple-light)] italic">
        * Campos requeridos
      </p>
    </div>
  );
}
