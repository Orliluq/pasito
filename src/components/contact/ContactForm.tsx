'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import {
  AlertIcon,
  CheckIcon,
  LoadingIcon,
  LockIcon,
} from '@/components/icons';
import {
  FIELD_LIMITS,
  INQUIRY_TYPES,
  validateContactPayload,
  type ContactFieldName,
  type ContactValidationErrors,
} from '@/lib/contact-validation';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  name: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
  pageUrl: string;
  deviceInfo: string;
  website: string; // Honeypot
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  inquiryType: '',
  subject: '',
  message: '',
  pageUrl: '',
  deviceInfo: '',
  website: '',
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactFieldName, boolean>>>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorKind, setErrorKind] = useState<'validation' | 'service' | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (field !== 'website' && touched[field as ContactFieldName]) {
      const validation = validateContactPayload(nextValues);
      setErrors((prev) => ({
        ...prev,
        [field]: validation.errors[field as ContactFieldName],
      }));
    }
  };

  const handleFieldBlur = (field: ContactFieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validation = validateContactPayload(values);
    setErrors((prev) => ({
      ...prev,
      [field]: validation.errors[field],
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevenir envíos duplicados
    if (submitStatus === 'submitting') return;

    // Validación frontend completa antes de enviar
    const validation = validateContactPayload(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      setTouched({
        name: true,
        email: true,
        inquiryType: true,
        subject: true,
        message: true,
        pageUrl: true,
        deviceInfo: true,
      });
      setSubmitStatus('error');
      setErrorKind('validation');
      setStatusMessage(
        'Por favor, revisa los campos señalados antes de enviar. Tus datos siguen aquí.'
      );
      return;
    }

    setErrors({});
    setErrorKind(null);
    setSubmitStatus('submitting');
    setStatusMessage('Alpi está llevando tu mensaje…');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 400 && data?.errors) {
          setErrors(data.errors);
          setErrorKind('validation');
          setStatusMessage(
            data.message ||
              'Algunos campos necesitan revisión antes de enviarse. Tus datos siguen aquí.'
          );
        } else {
          setErrorKind('service');
          setStatusMessage(
            data?.message ||
              'No pudimos enviar tu mensaje en este momento. Tus datos siguen aquí. Inténtalo nuevamente.'
          );
        }
        setSubmitStatus('error');
        return;
      }

      setSubmitStatus('success');
      setErrorKind(null);
      setStatusMessage(
        '¡Mensaje recibido! Gracias por ayudarnos a mejorar Pasito. Nos pondremos en contacto contigo.'
      );
      setValues(INITIAL_VALUES);
      setTouched({});
    } catch {
      // Conservar todos los datos del formulario si falla la red
      setSubmitStatus('error');
      setErrorKind('service');
      setStatusMessage(
        'No pudimos enviar tu mensaje en este momento. Tus datos siguen aquí. Inténtalo nuevamente.'
      );
    }
  };

  const getInputClassName = (hasError: boolean) =>
    `w-full px-4 py-3 text-base sm:text-lg border-2 rounded-xl transition-colors bg-white text-[var(--color-purple)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-turquoise)] ${
      hasError
        ? 'border-red-600 bg-red-50'
        : 'border-[var(--color-lavender-dark)] hover:border-[var(--color-turquoise-dark)]'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Región viva para lectores de pantalla y estado de envío */}
      <div aria-live="polite" aria-atomic="true">
        {submitStatus === 'submitting' && (
          <div
            role="status"
            className="bg-[var(--color-lavender)] border-2 border-[var(--color-turquoise)] rounded-xl p-4 flex items-center gap-3 text-[var(--color-purple)] font-semibold"
          >
            <LoadingIcon size={22} className="text-[var(--color-blue)] shrink-0" />
            <span>Alpi está llevando tu mensaje…</span>
          </div>
        )}

        {submitStatus === 'success' && (
          <div
            role="status"
            className="bg-emerald-50 border-2 border-emerald-600 rounded-xl p-4 flex items-start gap-3 text-emerald-950 font-medium"
          >
            <CheckIcon size={22} className="text-emerald-700 shrink-0 mt-0.5" />
            <p className="m-0">
              ¡Mensaje recibido! Gracias por ayudarnos a mejorar Pasito. Nos pondremos en contacto contigo.
            </p>
          </div>
        )}

        {submitStatus === 'error' && (
          <div
            role="alert"
            className="bg-red-50 border-2 border-red-600 rounded-xl p-4 flex items-start gap-3 text-red-950"
          >
            <AlertIcon size={22} className="text-red-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold m-0">
                {errorKind === 'validation'
                  ? 'Revisa la información ingresada'
                  : 'No pudimos enviar tu mensaje en este momento. Tus datos siguen aquí. Inténtalo nuevamente.'}
              </p>
              {statusMessage && (
                <p className="text-sm m-0">{statusMessage}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Campo honeypot accesible: invisible visualmente y excluido de lectores de pantalla y teclado */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden pointer-events-none"
      >
        <label htmlFor="contact-website">Sitio web</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleFieldChange('website', e.target.value)}
        />
      </div>

      {/* Nombre y Correo en dos columnas en sm+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-base font-bold text-[var(--color-purple)] mb-2"
          >
            Nombre <span aria-hidden="true" className="text-[var(--color-blue)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={FIELD_LIMITS.nameMax}
            value={values.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Ejemplo: María García"
            className={getInputClassName(Boolean(errors.name))}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-sm text-red-700 font-semibold flex items-center gap-1.5"
            >
              <AlertIcon size={16} className="shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-base font-bold text-[var(--color-purple)] mb-2"
          >
            Correo electrónico <span aria-hidden="true" className="text-[var(--color-blue)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={FIELD_LIMITS.emailMax}
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="ejemplo@correo.com"
            className={getInputClassName(Boolean(errors.email))}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-sm text-red-700 font-semibold flex items-center gap-1.5"
            >
              <AlertIcon size={16} className="shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* Tipo de consulta y Asunto en dos columnas en sm+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-inquiry-type"
            className="block text-base font-bold text-[var(--color-purple)] mb-2"
          >
            Tipo de consulta <span aria-hidden="true" className="text-[var(--color-blue)]">*</span>
          </label>
          <select
            id="contact-inquiry-type"
            name="inquiryType"
            value={values.inquiryType}
            onChange={(e) => handleFieldChange('inquiryType', e.target.value)}
            onBlur={() => handleFieldBlur('inquiryType')}
            aria-required="true"
            aria-invalid={Boolean(errors.inquiryType)}
            aria-describedby={errors.inquiryType ? 'contact-inquiry-error' : undefined}
            className={getInputClassName(Boolean(errors.inquiryType))}
          >
            <option value="">Selecciona una opción</option>
            {INQUIRY_TYPES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.inquiryType && (
            <p
              id="contact-inquiry-error"
              role="alert"
              className="mt-1.5 text-sm text-red-700 font-semibold flex items-center gap-1.5"
            >
              <AlertIcon size={16} className="shrink-0" />
              <span>{errors.inquiryType}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-base font-bold text-[var(--color-purple)] mb-2"
          >
            Asunto <span aria-hidden="true" className="text-[var(--color-blue)]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            maxLength={FIELD_LIMITS.subjectMax}
            value={values.subject}
            onChange={(e) => handleFieldChange('subject', e.target.value)}
            onBlur={() => handleFieldBlur('subject')}
            aria-required="true"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            placeholder="Resumen breve de tu consulta o sugerencia"
            className={getInputClassName(Boolean(errors.subject))}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-1.5 text-sm text-red-700 font-semibold flex items-center gap-1.5"
            >
              <AlertIcon size={16} className="shrink-0" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>
      </div>

      {/* Mensaje */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-base font-bold text-[var(--color-purple)] mb-2"
        >
          Mensaje <span aria-hidden="true" className="text-[var(--color-blue)]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={FIELD_LIMITS.messageMax}
          value={values.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          onBlur={() => handleFieldBlur('message')}
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
          placeholder="Cuéntanos en qué podemos ayudarte o qué podemos mejorar."
          className={getInputClassName(Boolean(errors.message))}
        />
        <p id="contact-message-hint" className="mt-1 text-xs text-[var(--color-purple-light)] m-0">
          Mínimo 10 caracteres, máximo {FIELD_LIMITS.messageMax}.
        </p>
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 text-sm text-red-700 font-semibold flex items-center gap-1.5"
          >
            <AlertIcon size={16} className="shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {/* Campos opcionales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--color-lavender-dark)]">
        <div>
          <label
            htmlFor="contact-page-url"
            className="block text-sm sm:text-base font-semibold text-[var(--color-purple)] mb-2"
          >
            Página o sección (opcional)
          </label>
          <input
            id="contact-page-url"
            name="pageUrl"
            type="text"
            maxLength={FIELD_LIMITS.optionalMax}
            value={values.pageUrl}
            onChange={(e) => handleFieldChange('pageUrl', e.target.value)}
            onBlur={() => handleFieldBlur('pageUrl')}
            aria-invalid={Boolean(errors.pageUrl)}
            aria-describedby={errors.pageUrl ? 'contact-page-error' : undefined}
            placeholder="Ejemplo: Guía de cita médica"
            className={getInputClassName(Boolean(errors.pageUrl))}
          />
          {errors.pageUrl && (
            <p
              id="contact-page-error"
              role="alert"
              className="mt-1.5 text-sm text-red-700 font-semibold flex items-center gap-1.5"
            >
              <AlertIcon size={16} className="shrink-0" />
              <span>{errors.pageUrl}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-device"
            className="block text-sm sm:text-base font-semibold text-[var(--color-purple)] mb-2"
          >
            Dispositivo o navegador (opcional)
          </label>
          <input
            id="contact-device"
            name="deviceInfo"
            type="text"
            maxLength={FIELD_LIMITS.optionalMax}
            value={values.deviceInfo}
            onChange={(e) => handleFieldChange('deviceInfo', e.target.value)}
            onBlur={() => handleFieldBlur('deviceInfo')}
            aria-invalid={Boolean(errors.deviceInfo)}
            aria-describedby={errors.deviceInfo ? 'contact-device-error' : undefined}
            placeholder="Ejemplo: Teléfono Android / Chrome"
            className={getInputClassName(Boolean(errors.deviceInfo))}
          />
          {errors.deviceInfo && (
            <p
              id="contact-device-error"
              role="alert"
              className="mt-1.5 text-sm text-red-700 font-semibold flex items-center gap-1.5"
            >
              <AlertIcon size={16} className="shrink-0" />
              <span>{errors.deviceInfo}</span>
            </p>
          )}
        </div>
      </div>

      {/* Nota de privacidad honesta */}
      <div
        className="bg-[var(--color-lavender)] border-2 border-[var(--color-lavender-dark)] rounded-xl p-4 flex items-start gap-3"
        role="note"
      >
        <LockIcon size={22} className="text-[var(--color-purple)] shrink-0 mt-0.5" />
        <p className="text-sm text-[var(--color-purple)] leading-relaxed m-0">
          <strong>Uso de tus datos:</strong> La información que compartas en este formulario se
          utilizará exclusivamente para atender tu solicitud y responderte. Pasito no almacena tus
          mensajes en una base de datos pública ni los utiliza con fines comerciales.
        </p>
      </div>

      <p className="text-sm text-[var(--color-purple-light)] italic m-0">
        * Campos obligatorios
      </p>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        disabled={submitStatus === 'submitting'}
        aria-busy={submitStatus === 'submitting'}
      >
        {submitStatus === 'submitting' ? 'Alpi está llevando tu mensaje…' : 'Enviar mensaje'}
      </Button>
    </form>
  );
}
