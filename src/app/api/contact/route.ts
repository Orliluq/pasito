/**
 * API Route Handler - /api/contact
 *
 * Recibe mensajes del formulario de /contacto, valida y sanitiza los datos
 * en el servidor, aplica protección anti-spam y envía el correo real
 * mediante Amazon SES.
 *
 * SEGURIDAD:
 * - Límite de tamaño de solicitud (16 KB)
 * - Honeypot anti-spam
 * - Validación y sanitización estricta en servidor
 * - Sin registro de datos personales ni mensajes en logs
 * - Sin exposición de credenciales ni detalles internos al cliente
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  validateContactPayload,
  type ContactFormPayload,
} from '@/lib/contact-validation';
import {
  ContactConfigurationError,
  getSesConfiguration,
  sendContactEmail,
} from '@/lib/ses';

const MAX_BODY_BYTES = 16 * 1024; // 16 KB

export async function POST(request: NextRequest) {
  try {
    // 1. Validar Content-Type
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.toLowerCase().includes('application/json')) {
      return NextResponse.json(
        {
          errorType: 'validation',
          message: 'El formato de la solicitud no es válido.',
        },
        { status: 400 }
      );
    }

    // 2. Limitar tamaño por Content-Length y cuerpo real
    const contentLengthHeader = request.headers.get('content-length');
    if (contentLengthHeader) {
      const declaredSize = Number(contentLengthHeader);
      if (!Number.isNaN(declaredSize) && declaredSize > MAX_BODY_BYTES) {
        return NextResponse.json(
          {
            errorType: 'validation',
            message: 'El mensaje es demasiado extenso. Por favor, redúcelo e inténtalo de nuevo.',
          },
          { status: 413 }
        );
      }
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          errorType: 'validation',
          message: 'El mensaje es demasiado extenso. Por favor, redúcelo e inténtalo de nuevo.',
        },
        { status: 413 }
      );
    }

    // 3. Parsear JSON
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        {
          errorType: 'validation',
          message: 'No pudimos leer los datos enviados. Revisa el formulario e inténtalo de nuevo.',
        },
        { status: 400 }
      );
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        {
          errorType: 'validation',
          message: 'Los datos enviados no tienen el formato esperado.',
        },
        { status: 400 }
      );
    }

    const payload = parsed as ContactFormPayload;

    // 4. Verificación honeypot anti-spam (no invoca SES ni simula éxito)
    if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
      return NextResponse.json(
        {
          errorType: 'validation',
          message: 'No pudimos validar tu envío. Verifica el formulario e inténtalo nuevamente.',
        },
        { status: 400 }
      );
    }

    // 5. Validación y sanitización estricta
    const validation = validateContactPayload(payload);
    if (!validation.valid) {
      return NextResponse.json(
        {
          errorType: 'validation',
          message: 'Por favor, revisa los campos marcados antes de enviar tu mensaje.',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // 6. Verificar configuración de Amazon SES antes de intentar envío
    const sesConfig = getSesConfiguration();
    if (!sesConfig.configured) {
      console.error('[API /contact] SES configuration missing');
      return NextResponse.json(
        {
          errorType: 'service',
          message:
            'El servicio de correo aún no está configurado en este entorno. Tus datos siguen aquí; inténtalo más tarde.',
        },
        { status: 503 }
      );
    }

    // 7. Envío real mediante Amazon SES (sin loguear datos personales)
    await sendContactEmail(validation.sanitized);

    return NextResponse.json(
      {
        ok: true,
        message:
          '¡Mensaje recibido! Gracias por ayudarnos a mejorar Pasito. Nos pondremos en contacto contigo.',
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    if (error instanceof ContactConfigurationError) {
      console.error('[API /contact] Configuration error');
      return NextResponse.json(
        {
          errorType: 'service',
          message:
            'El servicio de correo no está disponible por configuración pendiente. Tus datos siguen aquí.',
        },
        { status: 503 }
      );
    }

    // Log mínimo sin datos personales ni mensajes
    const errorCode = error instanceof Error ? error.name : 'UnknownError';
    console.error(`[API /contact] Delivery error: ${errorCode}`);

    return NextResponse.json(
      {
        errorType: 'service',
        message:
          'No pudimos enviar tu mensaje en este momento. Tus datos siguen aquí. Inténtalo nuevamente.',
      },
      { status: 502 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      error: 'Method not allowed',
      message: 'This endpoint only accepts POST requests',
    },
    {
      status: 405,
      headers: {
        Allow: 'POST',
      },
    }
  );
}
