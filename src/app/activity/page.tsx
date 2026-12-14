'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { SkipLink } from '@/components/ui/SkipLink';
import { Footer } from '@/components/Footer';
import { ProgressIndicator } from '@/components/activity/ProgressIndicator';
import { GuideEngine } from '@/components/guides';
import { courseRegistrationGuide } from '@/data/guides/course-registration';
import { useGuide } from '@/hooks/useGuide';

/**
 * Activity Page - Recorrido guiado de Pasito
 *
 * Ahora usa el motor de guías genérico (GuideEngine) con la
 * configuración de course-registration.
 * 
 * Mantiene la misma UI y funcionalidad pero ahora es reutilizable.
 */

export default function ActivityPage() {
  const router = useRouter();
  const mainRef = useRef<HTMLElement>(null);

  // Hook de guía para gestionar el estado
  const guideState = useGuide(courseRegistrationGuide);
  const { currentStepIndex, totalSteps } = guideState;

  // Manejar completado de la guía
  const handleComplete = () => {
    router.push('/complete');
  };

  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-4 sm:py-5 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-purple)] bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 no-underline">
                <Image
                  src="/images/alpi.png"
                  alt="Alpi te acompaña durante el recorrido"
                  width={48}
                  height={48}
                  loading="eager"
                  className="w-12 h-12 shrink-0 object-contain"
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
                  currentStep={currentStepIndex + 1}
                  totalSteps={totalSteps}
                />
              </div>
            </div>

            {/* Progress Indicator móvil */}
            <div className="sm:hidden mt-4">
              <ProgressIndicator
                currentStep={currentStepIndex + 1}
                totalSteps={totalSteps}
              />
            </div>
          </div>
        </header>

        {/* Main content */}
        <main
          ref={mainRef}
          id="main-content"
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10"
          tabIndex={-1}
          aria-label="Contenido del recorrido guiado"
        >
          <div className="max-w-5xl w-full mx-auto">
            {/* Motor de guías - Renderiza toda la experiencia */}
            <GuideEngine
              guide={courseRegistrationGuide}
              guideState={guideState}
              onComplete={handleComplete}
            />
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
