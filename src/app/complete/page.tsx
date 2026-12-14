'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SkipLink } from '@/components/ui/SkipLink';
import { Footer } from '@/components/Footer';
import { Alpi } from '@/components/Alpi';
import { CheckIcon, RefreshIcon, HomeIcon, HeartIcon } from '@/components/icons';
import { InstructionAudio } from '@/components/activity/InstructionAudio';

/**
 * Complete Page - Pantalla de finalización
 *
 * Muestra un mensaje de éxito y confirma que la actividad
 * fue completada sin enviar datos reales.
 *
 * Sprint 3A: Incluye audio de felicitación con Polly
 */

export default function CompletePage() {
  const router = useRouter();

  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-4 sm:py-5 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-purple)] bg-white">
          <div className="max-w-5xl mx-auto">
            <Link href="/" className="flex items-center gap-3 no-underline">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-md overflow-hidden"
                aria-hidden="true"
              >
                <Image
                  src="/images/alpi.png"
                  alt=""
                  width={48}
                  height={48}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-bold text-[var(--color-purple)]">
                  Pasito
                </span>
              </div>
            </Link>
          </div>
        </header>

        {/* Main content */}
        <main
          id="main-content"
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10"
          aria-label="Página de finalización"
        >
          <div className="max-w-5xl w-full">
            <Card noPadding className="p-5 sm:p-7 md:p-8 lg:p-10 fade-in">
              {/* Layout responsive: vertical en móvil, 2 columnas desde tablet (md) */}
              <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 lg:gap-10">
                {/* Columna izquierda: Alpi celebrando + insignia */}
                <div className="w-full md:w-64 lg:w-80 md:shrink-0 flex flex-col items-center justify-center">
                  <div className="bg-white border-2 border-[var(--color-lavender-dark)] rounded-2xl p-5 sm:p-6 shadow-sm w-full max-w-[280px] md:max-w-none md:h-full flex flex-col items-center justify-center gap-4">
                    <div
                      className="w-14 h-14 gradient-turquoise rounded-full flex items-center justify-center shadow-md"
                      aria-hidden="true"
                    >
                      <CheckIcon size={32} className="text-white" />
                    </div>

                    <Alpi
                      size="lg"
                      mood="proud"
                      animate={true}
                      message="¡Felicidades! Completaste el recorrido."
                    />
                  </div>
                </div>

                {/* Columna derecha: Contenido y acciones */}
                <div className="flex-1 min-w-0 w-full flex flex-col justify-center">
                  {/* Título */}
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[var(--color-purple)] mb-3 leading-tight text-center md:text-left">
                    ¡Has completado el recorrido!
                  </h1>

                  {/* Mensaje principal */}
                  <div
                    role="status"
                    aria-live="assertive"
                    className="accent-border pl-4 mb-5 text-left"
                  >
                    <p className="text-base sm:text-lg text-[var(--color-purple-light)] leading-relaxed m-0">
                      Has terminado la demostración de inscripción a un curso.
                      Recuerda que <strong className="text-[var(--color-purple)]">ningún dato fue enviado o registrado</strong>,
                      esta fue una actividad de práctica.
                    </p>
                  </div>

                  {/* Audio de felicitación */}
                  <div className="mb-5 w-full flex justify-center">
                    <InstructionAudio
                      instructionId="complete"
                    />
                  </div>

                  {/* Resumen de logro en grid responsive */}
                  <div className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-4 sm:p-5 mb-5">
                    <h2 className="text-lg sm:text-xl font-bold text-[var(--color-purple)] mb-3 text-center md:text-left">
                      Lo que aprendiste:
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left text-sm sm:text-base text-[var(--color-purple-light)]">
                      <li className="flex items-start gap-2">
                        <CheckIcon size={20} className="text-[var(--color-turquoise)] shrink-0 mt-0.5" />
                        <span>Conocer los requisitos de una actividad</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon size={20} className="text-[var(--color-turquoise)] shrink-0 mt-0.5" />
                        <span>Completar un formulario paso a paso</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon size={20} className="text-[var(--color-turquoise)] shrink-0 mt-0.5" />
                        <span>Revisar información antes de confirmar</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon size={20} className="text-[var(--color-turquoise)] shrink-0 mt-0.5" />
                        <span>Navegar entre pasos de forma segura</span>
                      </li>
                    </ul>
                  </div>

                  {/* Botones de acción */}
                  <div className="pt-5 border-t border-[var(--color-lavender-dark)] flex flex-col sm:flex-row flex-wrap gap-3">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full sm:flex-1 sm:min-w-[160px] flex items-center gap-2 justify-center px-5 text-base sm:text-lg min-h-[52px] sm:min-h-[56px]"
                      onClick={() => router.push('/guides')}
                      aria-label="Ver todas las guías disponibles"
                    >
                      <CheckIcon size={20} />
                      Ver más guías
                    </Button>

                    <Button
                      variant="secondary"
                      size="lg"
                      className="w-full sm:flex-1 sm:min-w-[160px] flex items-center gap-2 justify-center px-5 text-base sm:text-lg min-h-[52px] sm:min-h-[56px]"
                      onClick={() => router.push('/activity')}
                      aria-label="Practicar el recorrido de nuevo"
                    >
                      <RefreshIcon size={20} />
                      Practicar de nuevo
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto flex items-center gap-2 justify-center px-5 text-base sm:text-lg min-h-[52px] sm:min-h-[56px]"
                      onClick={() => router.push('/')}
                      aria-label="Volver a la página de inicio"
                    >
                      <HomeIcon size={20} />
                      Volver al inicio
                    </Button>
                  </div>
                </div>
              </div>

              {/* Mensaje de apoyo */}
              <div className="mt-6 pt-5 border-t-2 border-[var(--color-lavender-dark)] text-center">
                <p className="text-sm sm:text-base text-[var(--color-purple-light)] flex items-center justify-center gap-2 m-0">
                  <HeartIcon size={20} className="text-[var(--color-purple)] shrink-0" />
                  <span>
                    Puedes repetir este recorrido las veces que quieras para practicar.
                  </span>
                </p>
              </div>
            </Card>
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
