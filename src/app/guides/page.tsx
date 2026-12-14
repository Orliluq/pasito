/**
 * Guides Catalog Page - Página de catálogo de guías
 * 
 * Muestra todas las guías disponibles en Pasito para que el usuario
 * elija qué actividad quiere practicar.
 */

import Link from 'next/link';
import Image from 'next/image';
import { SkipLink } from '@/components/ui/SkipLink';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Footer } from '@/components/Footer';
import { GuideCard } from '@/components/guides';
import { getAllGuides } from '@/data/guides';

export const metadata = {
  title: 'Guías disponibles - Pasito',
  description: 'Elige qué actividad quieres practicar con Pasito. Aprende paso a paso de forma sencilla.',
};

export default function GuidesPage() {
  const guides = getAllGuides();

  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-5 px-4 md:px-8 border-b-2 border-[var(--color-purple)] bg-white">
          <div className="max-w-6xl mx-auto">
            <Link href="/" className="flex items-center gap-3 no-underline">
              <Image
                src="/images/alpi.png"
                alt="Alpi, tu guía amigable"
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
          </div>
        </header>

        {/* Main content */}
        <main
          id="main-content"
          className="flex-1 px-4 py-8 md:py-12"
        >
          <div className="max-w-6xl mx-auto">
            {/* Breadcrumbs */}
            <Breadcrumbs
              items={[
                { label: 'Inicio', href: '/' },
                { label: 'Guías', href: '/guides' },
              ]}
              className="mb-6"
            />

            {/* Hero section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-purple)] mb-4 leading-tight">
                ¿Qué necesitas hacer hoy?
              </h1>
              <p className="text-xl md:text-2xl text-[var(--color-purple-light)] max-w-3xl mx-auto">
                Elige una actividad y te guiaremos paso a paso. Todo es fácil con Pasito.
              </p>
            </div>

            {/* Guías disponibles */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {guides.map(guide => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </div>

            {/* Mensaje de apoyo */}
            <div className="mt-12 text-center">
              <div className="bg-[var(--color-lavender)] border-2 border-[var(--color-purple-light)] rounded-2xl p-6 max-w-2xl mx-auto">
                <div className="flex flex-col items-center gap-4">
                  <Image
                    src="/images/icon.png"
                    alt="Alpi sonriente"
                    width={80}
                    height={80}
                    className="object-contain"
                  />
                  <p className="text-lg text-[var(--color-purple)] font-medium">
                    <strong>Recuerda:</strong> Todas estas actividades son para practicar. 
                    No se enviarán datos reales ni se realizarán trámites verdaderos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
