/**
 * Amazon SES Client - Servidor únicamente
 *
 * Este módulo se ejecuta SOLO en el servidor (Route Handlers).
 * Utiliza la cadena de credenciales por defecto de AWS SDK v3
 * (AWS CLI / perfil local en desarrollo, IAM Role SSR en Amplify).
 */

import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import {
  getInquiryTypeLabel,
  isValidEmail,
  sanitizeSingleLine,
  type InquiryTypeValue,
} from './contact-validation';

export interface ContactEmailInput {
  name: string;
  email: string;
  inquiryType: InquiryTypeValue;
  subject: string;
  message: string;
  pageUrl?: string;
  deviceInfo?: string;
}

export class ContactConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ContactConfigurationError';
  }
}

export function getSesConfiguration() {
  const region = sanitizeSingleLine(
    process.env.AWS_REGION || process.env.POLLY_REGION || 'us-west-2',
    40
  );
  const fromEmail = sanitizeSingleLine(process.env.CONTACT_FROM_EMAIL, 254);
  const toEmail = sanitizeSingleLine(process.env.CONTACT_TO_EMAIL, 254);

  const configured = isValidEmail(fromEmail) && isValidEmail(toEmail);

  return {
    region,
    fromEmail,
    toEmail,
    configured,
  };
}

let cachedClient: SESClient | null = null;
let cachedRegion: string | null = null;

function getSesClient(region: string): SESClient {
  if (!cachedClient || cachedRegion !== region) {
    cachedClient = new SESClient({ region });
    cachedRegion = region;
  }
  return cachedClient;
}

/**
 * Envía el correo de contacto usando Amazon SES.
 * Solo resuelve cuando SES acepta el envío y devuelve un MessageId.
 */
export async function sendContactEmail(input: ContactEmailInput): Promise<{ messageId: string }> {
  const config = getSesConfiguration();

  if (!config.configured) {
    throw new ContactConfigurationError(
      'Missing or invalid CONTACT_FROM_EMAIL / CONTACT_TO_EMAIL configuration'
    );
  }

  const inquiryLabel = getInquiryTypeLabel(input.inquiryType);
  // Prevenir inyección de cabeceras en el asunto
  const safeSubject = sanitizeSingleLine(`[Pasito · ${inquiryLabel}] ${input.subject}`, 200);

  const lines = [
    'Nuevo mensaje desde el formulario de contacto de Pasito',
    '--------------------------------------------------------',
    `Tipo de consulta: ${inquiryLabel}`,
    `Nombre: ${input.name}`,
    `Correo de contacto: ${input.email}`,
    `Asunto: ${input.subject}`,
  ];

  if (input.pageUrl) {
    lines.push(`Página o sección: ${input.pageUrl}`);
  }

  if (input.deviceInfo) {
    lines.push(`Dispositivo o navegador: ${input.deviceInfo}`);
  }

  lines.push('', 'Mensaje:', input.message);

  const command = new SendEmailCommand({
    Source: config.fromEmail,
    Destination: {
      ToAddresses: [config.toEmail],
    },
    ReplyToAddresses: [input.email],
    Message: {
      Subject: {
        Data: safeSubject,
        Charset: 'UTF-8',
      },
      Body: {
        Text: {
          Data: lines.join('\n'),
          Charset: 'UTF-8',
        },
      },
    },
  });

  const client = getSesClient(config.region);
  const response = await client.send(command);

  if (!response.MessageId) {
    throw new Error('SES did not return a MessageId');
  }

  return { messageId: response.MessageId };
}
