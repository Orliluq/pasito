'use client';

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
  return (
    <>
      <SkipLink />
      
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-5 px-4 md:px-8 border-b-2 border-[var(--color-purple)] bg-white">
          <div className="max-w-4xl mx-auto">
            <Link href="/" className="flex items-center gap-3 no-underline">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-md overflow-hidden"
                aria-hidden="true"
              >
                <Image
                  src="/images/alpi.png"
                  alt="Alpi, tu guía amigable que te acompaña paso a paso."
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
          className="flex-1 flex items-center justify-center px-4 py-12"
        >
          <div className="max-w-2xl w-full">
            <Card className="text-center fade-in">
              

              {/* Alpi celebrando */}
              <div className="mb-8">
                <Alpi
                  size="lg"
                  mood="proud"
                  animate={true}
                  message="¡Felicidades! Completaste el recorrido."
                />
              </div>

              {/* Título */}
              <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-purple)] mb-4 leading-tight">
                ¡Has completado el recorrido!
              </h1>
              {/* Icono de éxito */}
              <div className="mb-6">
                <div
                  className="w-20 h-20 mx-auto gradient-turquoise rounded-full flex items-center justify-center shadow-lg mb-6"
                  aria-hidden="true"
                >
                  <CheckIcon size={48} className="text-white" />
                </div>
              </div>
              {/* Mensaje principal */}
              <div
                role="status"
                aria-live="assertive"
                className="accent-border pl-4 mb-6"
              >
                <p className="text-lg md:text-xl text-[var(--color-purple-light)] leading-relaxed">
                  Has terminado la demostración de inscripción a un curso. 
                  Recuerda que <strong className="text-[var(--color-purple)]">ningún dato fue enviado o registrado</strong>, 
                  esta fue una actividad de práctica.
                </p>
              </div>

              {/* Audio de felicitación */}
              <div className="mb-8 max-w-xl mx-auto">
                <InstructionAudio
                  instructionId="complete"
                  textFallback="Felicidades, has completado el recorrido guiado. Recuerda que esta fue una demostración y ningún dato fue enviado o registrado. Puedes repetir este recorrido las veces que quieras para practicar."
                />
              </div>

              {/* Resumen de logro */}
              <div className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-6 mb-8">
                <h2 className="text-xl font-bold text-[var(--color-purple)] mb-3">
                  Lo que aprendiste:
                </h2>
                <ul className="text-left space-y-2 text-base text-[var(--color-purple-light)]">
                  <li className="flex items-start gap-2">
                    <CheckIcon size={20} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
                    <span>Conocer los requisitos de una actividad</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon size={20} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
                    <span>Completar un formulario paso a paso</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon size={20} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
                    <span>Revisar información antes de confirmar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon size={20} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
                    <span>Navegar entre pasos de forma segura</span>
                  </li>
                </ul>
              </div>

              {/* Botones de acción */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
                <Link href="/activity">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto flex items-center gap-2"
                  >
                    <RefreshIcon size={20} />
                    Practicar de nuevo
                  </Button>
                </Link>

                <Link href="/">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto flex items-center gap-2"
                  >
                    <HomeIcon size={20} />
                    Volver al inicio
                  </Button>
                </Link>
              </div>

              {/* Mensaje de apoyo */}
              <div className="mt-8 pt-6 border-t-2 border-[var(--color-lavender-dark)]">
                <p className="text-base text-[var(--color-purple-light)] flex items-center justify-center gap-2">
                  <HeartIcon size={20} className="text-[var(--color-purple)]" />
                  Puedes repetir este recorrido las veces que quieras para practicar.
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
