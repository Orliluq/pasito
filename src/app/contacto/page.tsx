import type { Metadata } from 'next';
import Image from 'next/image';
import { SkipLink } from '@/components/ui/SkipLink';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto | Pasito',
  description:
    'Contacta con el equipo de Pasito para solicitar ayuda, reportar problemas o compartir sugerencias de mejora.',
  openGraph: {
    title: 'Contacto | Pasito',
    description:
      'Contacta con el equipo de Pasito para solicitar ayuda, reportar problemas o compartir sugerencias de mejora.',
    type: 'website',
    locale: 'es_MX',
  },
};

export default function ContactoPage() {
  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        <Header />

        <main
          id="main-content"
          className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-10 md:py-12"
          aria-label="Página de contacto"
        >
          <div className="max-w-6xl mx-auto">
            <Breadcrumbs
              items={[
                { label: 'Inicio', href: '/' },
                { label: 'Contacto', href: '/contacto' },
              ]}
              className="mb-6"
            />

            <Card noPadding className="p-5 sm:p-8 lg:p-10 fade-in">
              {/* Bloque superior horizontal: Alpi al lado del encabezado y "¿En qué podemos ayudarte?" */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch pb-8 mb-8 border-b-2 border-[var(--color-lavender-dark)]">
                {/* Tarjeta de Alpi */}
                <aside
                  aria-label="Información de acompañamiento"
                  className="md:col-span-5 lg:col-span-4 bg-[var(--color-lavender)] border-2 border-[var(--color-lavender-dark)] rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-4"
                >
                  <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl bg-white border-2 border-[var(--color-lavender-dark)] p-3 flex items-center justify-center shadow-sm">
                    <Image
                      src="/images/alpi.png"
                      alt="Alpi con expresión amable lista para escuchar tu mensaje"
                      width={200}
                      height={200}
                      loading="eager"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xl font-extrabold text-[var(--color-purple)] m-0">
                      ¡Te escuchamos!
                    </p>
                    <p className="text-sm sm:text-base text-[var(--color-purple-light)] m-0 leading-relaxed">
                      Tu experiencia nos ayuda a hacer de Pasito un espacio más claro y accesible.
                    </p>
                  </div>
                </aside>

                {/* Encabezado + "¿En qué podemos ayudarte?" al lado de Alpi */}
                <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-between gap-5">
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] mb-3 leading-tight text-center md:text-left">
                      ¡Estamos aquí para <span className="highlight-text">ayudarte</span>!
                    </h1>
                    <div className="accent-border pl-4">
                      <p className="text-base sm:text-lg text-[var(--color-purple-light)] leading-relaxed m-0">
                        Pasito mejora escuchando a las personas que lo utilizan. ¿Encontraste un
                        problema, tienes una idea o necesitas ayuda? Cuéntanos. Cada mensaje nos
                        ayuda a construir una experiencia mejor.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[var(--color-gray-light)] border-2 border-[var(--color-lavender-dark)] rounded-2xl p-5 sm:p-6">
                    <h2 className="text-lg sm:text-xl font-bold text-[var(--color-purple)] mb-3">
                      ¿En qué podemos ayudarte?
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:text-base text-[var(--color-purple-light)] list-disc pl-5 m-0">
                      <li>Orientación para usar las guías paso a paso.</li>
                      <li>Reportar errores técnicos en pantalla o audio.</li>
                      <li>Proponer nuevas actividades o temas útiles.</li>
                      <li>Informar barreras de accesibilidad detectadas.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Formulario real a ancho completo */}
              <ContactForm />
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
