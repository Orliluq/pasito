'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { SkipLink } from '@/components/ui/SkipLink';
import { Footer } from '@/components/Footer';
import { ProgressIndicator } from '@/components/activity/ProgressIndicator';
import { InstructionCard } from '@/components/activity/InstructionCard';
import { ActivityNavigation } from '@/components/activity/ActivityNavigation';
import { DemoRegistrationForm } from '@/components/activity/DemoRegistrationForm';
import { ReviewSummary } from '@/components/activity/ReviewSummary';
import { useActivity } from '@/hooks/useActivity';
import { CheckIcon, InfoIcon } from '@/components/icons';

/**
 * Activity Page - Recorrido guiado de Pasito
 *
 * Implementa las 4 etapas del recorrido:
 * 1. Conocer los requisitos
 * 2. Completar el formulario
 * 3. Revisar la información
 * 4. Finalizar (redirige a /complete)
 */

export default function ActivityPage() {
  const router = useRouter();
  const mainRef = useRef<HTMLElement>(null);

  const {
    stage,
    formData,
    currentStep,
    totalSteps,
    nextStage,
    previousStage,
    goToForm,
    updateFormData,
    canProceed,
  } = useActivity();

  // Enfocar el contenido principal al cambiar de etapa (accesibilidad)
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.focus();
    }
  }, [stage]);

  // Redirigir a /complete al finalizar
  useEffect(() => {
    if (stage === 'complete') {
      router.push('/complete');
    }
  }, [stage, router]);

  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-5 px-4 md:px-8 border-b-2 border-[var(--color-purple)] bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 no-underline">
                <Image
                  src="/images/alpi.png"
                  alt="Alpi te acompaña durante el recorrido"
                  width={48}
                  height={48}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
                <div>
                  <span className="text-xl font-bold text-[var(--color-purple)]">
                    Pasito
                  </span>
                </div>
              </Link>

              {/* Progress Indicator */}
              <div className="hidden sm:block w-48">
                <ProgressIndicator
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                />
              </div>
            </div>

            {/* Progress Indicator móvil */}
            <div className="sm:hidden mt-4">
              <ProgressIndicator
                currentStep={currentStep}
                totalSteps={totalSteps}
              />
            </div>
          </div>
        </header>

        {/* Main content */}
        <main
          ref={mainRef}
          id="main-content"
          className="flex-1 px-4 py-8 md:py-12"
          tabIndex={-1}
          aria-label="Contenido del recorrido guiado"
        >
          <div className="max-w-3xl mx-auto">
            {/* Anuncio de cambio de etapa para lectores de pantalla */}
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="sr-only"
            >
              Paso {currentStep} de {totalSteps}
            </div>

            {/* Contenido según la etapa actual */}
            <div className="fade-in">
              {/* Etapa 1: Requisitos */}
              {stage === 'requirements' && (
                <InstructionCard
                  title="¡Comencemos!"
                  description="Vamos a practicar cómo inscribirte en un curso gratuito. Es muy sencillo y te guiaremos en cada paso."
                  alpiMessage="¡Hola! Te voy a acompañar en todo el proceso."
                  alpiMood="happy"
                  instructionId="requirements"
                >
                  <div className="space-y-4 pt-4">
                    <h3 className="text-xl font-bold text-[var(--color-purple)] mb-3">
                      ¿Qué necesitas?
                    </h3>
                    <ul className="space-y-3 text-lg text-[var(--color-purple-light)]">
                      <li className="flex items-start gap-3">
                        <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
                        <span>Tu nombre completo</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
                        <span>Tu correo electrónico</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckIcon size={24} className="text-[var(--color-turquoise)] flex-shrink-0 mt-0.5" />
                        <span>Unos minutos de tu tiempo</span>
                      </li>
                    </ul>

                    <div className="bg-[var(--color-yellow-light)] border-2 border-[var(--color-yellow)] rounded-xl p-4 mt-6 flex items-start gap-3">
                      <InfoIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
                      <p className="text-base text-[var(--color-purple)] font-medium">
                        <strong>Recuerda:</strong> Esta es una práctica. No enviaremos información real.
                      </p>
                    </div>
                  </div>

                  <ActivityNavigation
                    onNext={nextStage}
                    showPrevious={false}
                    nextLabel="Entendido, continuar"
                  />
                </InstructionCard>
              )}

              {/* Etapa 2: Formulario */}
              {stage === 'form' && (
                <InstructionCard
                  title="Completa el formulario"
                  description="Escribe tu nombre y correo electrónico en los campos de abajo. Recuerda que esta información es solo para practicar."
                  alpiMessage="Tómate el tiempo que necesites. Estoy aquí para ayudarte."
                  alpiMood="curious"
                  instructionId="form"
                >
                  <DemoRegistrationForm
                    initialData={formData}
                    onChange={updateFormData}
                  />

                  <ActivityNavigation
                    onNext={nextStage}
                    onPrevious={previousStage}
                    canProceed={canProceed()}
                    nextLabel="Revisar información"
                    showPrevious={true}
                  />
                </InstructionCard>
              )}

              {/* Etapa 3: Revisión */}
              {stage === 'review' && (
                <InstructionCard
                  title="Revisa tu información"
                  description="Verifica que todo esté correcto. Si necesitas cambiar algo, puedes regresar al paso anterior."
                  alpiMessage="¡Muy bien! Ya casi terminamos."
                  alpiMood="excited"
                  instructionId="review"
                >
                  <ReviewSummary
                    formData={formData}
                    onEdit={goToForm}
                  />

                  <ActivityNavigation
                    onNext={nextStage}
                    onPrevious={previousStage}
                    nextLabel="Confirmar inscripción"
                    showPrevious={true}
                    isLastStep={true}
                  />
                </InstructionCard>
              )}
            </div>
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
