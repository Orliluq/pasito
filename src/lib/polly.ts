/**
 * Amazon Polly Client - Servidor únicamente
 *
 * Este módulo se ejecuta SOLO en el servidor (Route Handlers).
 * NO importar en componentes del cliente.
 *
 * SEGURIDAD:
 * - Usa AWS SDK default credential provider chain
 * - En desarrollo: aws configure o AWS_PROFILE
 * - En producción: IAM Role para SSR Compute de Amplify
 * - NO usar credenciales long-lived en variables de entorno
 */

import {
  PollyClient,
  SynthesizeSpeechCommand,
  type SynthesizeSpeechCommandInput,
} from '@aws-sdk/client-polly';

/**
 * Configuración de voz para Polly
 */
export const POLLY_CONFIG = {
  voiceId: 'Mia',           // Voz femenina en español latinoamericano
  languageCode: 'es-MX',    // Español de México
  engine: 'neural',         // Motor neural (mejor calidad)
  outputFormat: 'mp3',      // Formato de salida
  textType: 'text',         // Tipo de entrada (text o ssml)
} as const;

/**
 * Cliente Polly configurado con default credential provider chain
 *
 * El SDK busca credenciales en este orden:
 * 1. Variables de entorno (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)
 * 2. Shared credentials file (~/.aws/credentials) con AWS_PROFILE
 * 3. IAM role (en EC2, Lambda, Amplify SSR Compute)
 * 4. ECS task role
 * 5. Web identity token (OIDC)
 */
const pollyClient = new PollyClient({
  region: process.env.POLLY_REGION || 'us-west-2',
  // AWS_PROFILE se respeta automáticamente por el SDK
  // NO configurar credentials aquí - usar default provider chain
});

/**
 * Sintetizar texto a audio usando Amazon Polly
 *
 * @param text - Texto a convertir en audio (max 3000 caracteres para texto plain)
 * @returns Buffer con audio MP3
 * @throws Error si Polly falla o no hay AudioStream
 */
export async function synthesizeSpeech(text: string): Promise<Buffer> {
  if (!text || text.trim().length === 0) {
    throw new Error('Text cannot be empty');
  }

  if (text.length > 3000) {
    throw new Error('Text exceeds maximum length of 3000 characters');
  }

  const params: SynthesizeSpeechCommandInput = {
    Engine: POLLY_CONFIG.engine,
    VoiceId: POLLY_CONFIG.voiceId,
    LanguageCode: POLLY_CONFIG.languageCode,
    OutputFormat: POLLY_CONFIG.outputFormat,
    Text: text,
    TextType: POLLY_CONFIG.textType,
  };

  try {
    const command = new SynthesizeSpeechCommand(params);
    const response = await pollyClient.send(command);

    if (!response.AudioStream) {
      throw new Error('No audio stream received from Polly');
    }

    // Convertir ReadableStream a Buffer
    const chunks: Uint8Array[] = [];

    // response.AudioStream es un ReadableStream en Node.js
    const stream = response.AudioStream as AsyncIterable<Uint8Array>;

    for await (const chunk of stream) {
      chunks.push(chunk);
    }

    return Buffer.concat(chunks);
  } catch (error) {
    // Log del error para debugging (sin exponer al cliente)
    console.error('[Polly] Synthesis error:', error);

    // Re-lanzar con mensaje genérico
    if (error instanceof Error) {
      throw new Error(`Failed to synthesize speech: ${error.message}`);
    }
    throw new Error('Failed to synthesize speech');
  }
}

/**
 * Verificar que el cliente Polly está configurado correctamente
 *
 * Útil para health checks o diagnóstico durante desarrollo.
 * NO llamar en cada request (usar solo para diagnóstico).
 *
 * @returns true si la configuración es válida
 */
export async function checkPollyConfiguration(): Promise<boolean> {
  try {
    // Intentar sintetizar un texto muy corto para verificar credenciales
    const testText = 'Hola';
    await synthesizeSpeech(testText);
    return true;
  } catch (error) {
    console.error('[Polly] Configuration check failed:', error);
    return false;
  }
}
