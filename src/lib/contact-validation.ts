export const INQUIRY_TYPES = [
  { value: 'ayuda', label: 'Necesito ayuda' },
  { value: 'problema', label: 'Quiero reportar un problema' },
  { value: 'sugerencia', label: 'Tengo una sugerencia de mejora' },
  { value: 'accesibilidad', label: 'Problema de accesibilidad' },
  { value: 'otro', label: 'Otro' },
] as const;

export type InquiryTypeValue = (typeof INQUIRY_TYPES)[number]['value'];

export interface ContactFormPayload {
  name: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
  pageUrl?: string;
  deviceInfo?: string;
  website?: string; // Honeypot
}

export type ContactFieldName =
  | 'name'
  | 'email'
  | 'inquiryType'
  | 'subject'
  | 'message'
  | 'pageUrl'
  | 'deviceInfo';

export type ContactValidationErrors = Partial<Record<ContactFieldName, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;

export const FIELD_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
  optionalMax: 200,
} as const;

export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHARS_REGEX, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return email.length > 0 && email.length <= FIELD_LIMITS.emailMax && EMAIL_REGEX.test(email);
}

export function getInquiryTypeLabel(value: string): string {
  const match = INQUIRY_TYPES.find((item) => item.value === value);
  return match ? match.label : value;
}

export function validateContactPayload(raw: ContactFormPayload): {
  valid: boolean;
  errors: ContactValidationErrors;
  sanitized: {
    name: string;
    email: string;
    inquiryType: InquiryTypeValue;
    subject: string;
    message: string;
    pageUrl: string;
    deviceInfo: string;
  };
} {
  const errors: ContactValidationErrors = {};

  const name = sanitizeSingleLine(raw.name, FIELD_LIMITS.nameMax);
  const email = sanitizeSingleLine(raw.email, FIELD_LIMITS.emailMax);
  const inquiryTypeRaw = sanitizeSingleLine(raw.inquiryType, 40);
  const subject = sanitizeSingleLine(raw.subject, FIELD_LIMITS.subjectMax);
  const message = sanitizeMultiline(raw.message, FIELD_LIMITS.messageMax);
  const pageUrl = sanitizeSingleLine(raw.pageUrl, FIELD_LIMITS.optionalMax);
  const deviceInfo = sanitizeSingleLine(raw.deviceInfo, FIELD_LIMITS.optionalMax);

  if (name.length < FIELD_LIMITS.nameMin) {
    errors.name = 'Por favor, escribe tu nombre (mínimo 2 caracteres).';
  }

  if (!isValidEmail(email)) {
    errors.email = 'Por favor, escribe un correo electrónico válido (ejemplo@correo.com).';
  }

  const validInquiry = INQUIRY_TYPES.some((item) => item.value === inquiryTypeRaw);
  if (!validInquiry) {
    errors.inquiryType = 'Por favor, selecciona un tipo de consulta.';
  }

  if (subject.length < FIELD_LIMITS.subjectMin) {
    errors.subject = 'Por favor, escribe un asunto breve (mínimo 3 caracteres).';
  }

  if (message.length < FIELD_LIMITS.messageMin) {
    errors.message = 'Por favor, cuéntanos un poco más en tu mensaje (mínimo 10 caracteres).';
  }

  if (typeof raw.pageUrl === 'string' && raw.pageUrl.trim().length > FIELD_LIMITS.optionalMax) {
    errors.pageUrl = 'Este campo no puede superar los 200 caracteres.';
  }

  if (typeof raw.deviceInfo === 'string' && raw.deviceInfo.trim().length > FIELD_LIMITS.optionalMax) {
    errors.deviceInfo = 'Este campo no puede superar los 200 caracteres.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      email,
      inquiryType: (validInquiry ? inquiryTypeRaw : 'otro') as InquiryTypeValue,
      subject,
      message,
      pageUrl,
      deviceInfo,
    },
  };
}
