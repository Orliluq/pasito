/**
 * API Route Handler - /api/speech
 *
 * Endpoint POST para sintetizar texto a audio usando Amazon Polly.
 *
 * SEGURIDAD:
 * - Solo acepta instructionId desde whitelist predefinida
 * - No acepta texto arbitrario del cliente
 * - Se ejecuta SOLO en el servidor
 * - Usa default credential provider chain de AWS SDK
 * - Nunca expone credenciales AWS al navegador
 *
 * Request body:
 * {
 *   "instructionId": "welcome" | "requirements" | "form" | "review" | "complete"
 * }
 *
 * Response (success):
 * {
 *   "audio": "data:audio/mpeg;base64,..." // Base64 data URL
 * }
 *
 * Response (error):
 * {
 *   "error": "mensaje de error",
 *   "text": "texto de fallback" // opcional, solo si instructionId es válido
 * }
 */

import { NextRequest, NextResponse } from 'next/server';
import { synthesizeSpeech } from '@/lib/polly';
import { getInstructionById, isValidInstructionId } from '@/lib/instructions';

// Timeout de 10 segundos para generación de audio
const REQUEST_TIMEOUT_MS = 10000;

/**
 * POST /api/speech
 *
 * Genera audio MP3 desde texto predefinido usando Amazon Polly
 */
export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    // 1. Validar Content-Type
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json(
        { error: 'Content-Type must be application/json' },
        { status: 400 }
      );
    }

    // 2. Parsear y validar request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    const { instructionId } = body;

    // 3. Validar instructionId
    if (!instructionId || typeof instructionId !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid instructionId' },
        { status: 400 }
      );
    }

    if (!isValidInstructionId(instructionId)) {
      return NextResponse.json(
        {
          error: 'Invalid instructionId',
          message: 'The provided instruction ID is not in the allowed list',
        },
        { status: 400 }
      );
    }

    // 4. Obtener texto de la instrucción desde whitelist
    const instruction = getInstructionById(instructionId);

    if (!instruction) {
      // Este caso no debería ocurrir si isValidInstructionId es correcto
      return NextResponse.json(
        { error: 'Instruction not found' },
        { status: 500 }
      );
    }

    // 5. Verificar timeout
    if (Date.now() - startTime > REQUEST_TIMEOUT_MS) {
      return NextResponse.json(
        {
          error: 'Request timeout',
          text: instruction.text, // Fallback a texto
        },
        { status: 504 }
      );
    }

    // 6. Sintetizar audio con Polly
    let audioBuffer: Buffer;

    try {
      audioBuffer = await synthesizeSpeech(instruction.text);
    } catch (error) {
      console.error('[API /speech] Polly synthesis failed:', error);

      // Determinar tipo de error de credenciales
      const errorMessage = error instanceof Error ? error.message : '';

      let userMessage = 'Audio synthesis failed. Text fallback provided.';

      if (errorMessage.includes('credentials') ||
          errorMessage.includes('Missing credentials') ||
          errorMessage.includes('Could not load credentials')) {
        userMessage = '⚠️ AWS credentials not configured. Run "aws configure" to set up credentials.';
      } else if (errorMessage.includes('security token') ||
                 errorMessage.includes('invalid') ||
                 errorMessage.includes('UnrecognizedClientException')) {
        userMessage = '⚠️ AWS credentials are invalid or expired. Run "aws configure" to update them.';
      } else if (errorMessage.includes('AccessDenied') ||
                 errorMessage.includes('not authorized')) {
        userMessage = '⚠️ AWS credentials lack permission for Polly. Add "polly:SynthesizeSpeech" permission.';
      }

      // Retornar texto como fallback si Polly falla
      return NextResponse.json(
        {
          error: 'Failed to generate audio',
          text: instruction.text,
          message: userMessage,
          details: errorMessage,
        },
        { status: 500 }
      );
    }

    // 7. Convertir Buffer a base64 data URL
    const base64Audio = audioBuffer.toString('base64');
    const audioDataUrl = `data:audio/mpeg;base64,${base64Audio}`;

    // 8. Verificar timeout nuevamente antes de responder
    if (Date.now() - startTime > REQUEST_TIMEOUT_MS) {
      return NextResponse.json(
        {
          error: 'Request timeout during encoding',
          text: instruction.text,
        },
        { status: 504 }
      );
    }

    // 9. Responder con audio exitosamente
    return NextResponse.json(
      {
        audio: audioDataUrl,
        instructionId,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, max-age=0', // No cachear en producción
        },
      }
    );

  } catch (error) {
    // Error no manejado
    console.error('[API /speech] Unhandled error:', error);

    return NextResponse.json(
      {
        error: 'Internal server error',
        message: 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

/**
 * Manejar otros métodos HTTP (GET, PUT, DELETE, etc.)
 */
export async function GET() {
  return NextResponse.json(
    {
      error: 'Method not allowed',
      message: 'This endpoint only accepts POST requests',
    },
    {
      status: 405,
      headers: {
        'Allow': 'POST',
      },
    }
  );
}
