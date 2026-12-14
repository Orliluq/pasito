/**
 * Dynamic Guide Page - Página dinámica de guía
 * 
 * Renderiza cualquier guía basándose en su ID.
 * Ruta: /guide/[guideId]
 */

'use client';

import { Suspense, useRef, useEffect } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { SkipLink } from '@/components/ui/SkipLink';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Footer } from '@/components/Footer';
import { ProgressIndicator } from '@/components/activity/ProgressIndicator';
import { GuideEngine } from '@/components/guides';
import { getGuideById } from '@/data/guides';
import { useGuide } from '@/hooks/useGuide';
import type { Guide } from '@/types/guide';

const PLACEHOLDER_GUIDE: Guide = {
  id: 'placeholder',
  title: 'Placeholder',
  description: '',
  category: '',
  estimatedMinutes: 0,
  steps: [],
};

/**
 * Metadata dinámica
 * Nota: En Next.js 16, metadata solo funciona en Server Components.
 * Como esta página es Client Component (useParams), la metadata
 * se maneja con <title> dinámico en tiempo de ejecución.
 */

/**
 * Loading fallback
 */
function GuideLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-2xl font-bold text-[var(--color-purple)] mb-2">
          Cargando guía...
        </div>
        <div className="text-lg text-[var(--color-purple-light)]">
          Un momento por favor
        </div>
      </div>
    </div>
  );
}

/**
 * Componente interno con useParams (dentro de Suspense)
 */
function GuideContent() {
  const params = useParams();
  const router = useRouter();
  const mainRef = useRef<HTMLElement>(null);

  const rawGuideId = typeof params.guideId === 'string' ? params.guideId : '';
  let decodedGuideId = rawGuideId;
  try {
    decodedGuideId = decodeURIComponent(rawGuideId);
  } catch {
    decodedGuideId = rawGuideId;
  }

  const guide = getGuideById(decodedGuideId);

  // Hook para gestionar el estado de la guía
  // IMPORTANTE: Debe estar antes del early return para cumplir Rules of Hooks
  const guideState = useGuide(guide || PLACEHOLDER_GUIDE);
  const { currentStepIndex, totalSteps } = guideState;

  // Actualizar título de la página dinámicamente con useEffect
  useEffect(() => {
    if (guide) {
      document.title = `${guide.title} - Pasito`;
    }
  }, [guide]);

  // Si la guía no existe o contiene caracteres inválidos, mostrar página 404
  if (!guide) {
    notFound();
  }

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
            {/* Breadcrumbs */}
            <Breadcrumbs
              items={[
                { label: 'Inicio', href: '/' },
                { label: 'Guías', href: '/guides' },
                { label: guide.title, href: `/guide/${guide.id}` },
              ]}
              className="mb-6"
            />

            {/* Motor de guías - Renderiza toda la experiencia */}
            <GuideEngine
              guide={guide}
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

/**
 * Página principal de guía dinámica (con Suspense)
 */
export default function GuidePage() {
  return (
    <Suspense fallback={<GuideLoading />}>
      <GuideContent />
    </Suspense>
  );
}
