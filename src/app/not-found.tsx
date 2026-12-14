import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { SkipLink } from '@/components/ui/SkipLink';
import { Footer } from '@/components/Footer';
import { ArrowIcon, HeartIcon, HomeIcon } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Página no encontrada - Pasito',
  description: 'No encontramos la página o guía que estás buscando. Puedes volver al inicio o ver todas las guías disponibles.',
};

export default function NotFound() {
  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-4 sm:py-5 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-purple)] bg-white">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <Link href="/" className="inline-flex items-center gap-3 ">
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

            <nav aria-label="Navegación principal" className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/"
                className=" px-3 py-2 rounded-xl font-bold text-sm sm:text-base text-[var(--color-purple)] hover:bg-[var(--color-lavender)] min-h-[44px] inline-flex items-center"
              >
                Inicio
              </Link>
              <Link
                href="/guides"
                className=" px-3 py-2 rounded-xl font-bold text-sm sm:text-base text-[var(--color-purple)] hover:bg-[var(--color-lavender)] min-h-[44px] inline-flex items-center"
              >
                Guías
              </Link>
              <Link
                href="/contacto"
                className=" px-3 py-2 rounded-xl font-bold text-sm sm:text-base text-[var(--color-blue)] hover:bg-[var(--color-lavender)] min-h-[44px] inline-flex items-center"
              >
                Contacto
              </Link>
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main
          id="main-content"
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10"
          aria-label="Página no encontrada"
        >
          <div className="max-w-5xl w-full">
            <Card noPadding className="p-5 sm:p-7 md:p-8 lg:p-10 fade-in">
              {/* Layout responsive horizontal */}
              <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 lg:gap-10">
                {/* Columna izquierda: Alpi */}
                <div className="w-full md:w-64 lg:w-80 md:shrink-0 flex flex-col items-center justify-center">
                  <div className="w-full max-w-[260px] md:max-w-none bg-white border-2 border-[var(--color-lavender-dark)] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col items-center">
                    <div className="flex justify-center mb-3 sm:mb-4">
                      <Image
                        src="/images/icon.png"
                        alt="Alpi te acompaña cuando te pierdes"
                        width={160}
                        height={160}
                        loading="eager"
                        className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain"
                      />
                    </div>
                    <p className="text-lg sm:text-xl font-bold text-[var(--color-purple)] text-center mb-2 m-0">
                      ¡No te preocupes!
                    </p>
                    <div className="rounded-xl bg-[var(--color-lavender)] px-4 py-3 text-center w-full">
                      <p className="text-sm sm:text-base font-medium text-[var(--color-purple)] m-0 leading-relaxed">
                        A veces nos equivocamos de camino. Te ayudo a volver.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Columna derecha: Mensaje 404 y navegación */}
                <div className="flex-1 min-w-0 w-full flex flex-col justify-center">
                  <div className="text-center md:text-left">
                    <span className="inline-block px-3 py-1 mb-3 bg-[var(--color-lavender)] text-[var(--color-purple)] text-sm font-bold rounded-full tracking-wide">
                      Error 404
                    </span>

                    <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[var(--color-purple)] mb-3 leading-tight">
                      No encontramos esta <span className="highlight-text">página</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-[var(--color-turquoise)] mb-4 leading-snug font-semibold">
                      ¡Vamos a retomar el camino juntos!
                    </p>
                  </div>

                  <div className="mb-6 accent-border pl-4 text-left">
                    <p className="text-base sm:text-lg text-[var(--color-purple-light)] leading-relaxed m-0">
                      La guía o dirección que escribiste no existe o contiene caracteres que no reconocemos.
                      Elige una de las opciones de abajo para continuar sin problemas.
                    </p>
                  </div>

                  {/* Botones de navegación */}
                  <div className="pt-5 border-t border-[var(--color-lavender-dark)] flex flex-col gap-3">
                    <Link
                      href="/"
                      className=" w-full inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 bg-[var(--color-blue)] text-white hover:bg-[var(--color-blue-dark)] focus-visible:outline-[var(--color-blue)] active:scale-95 shadow-lg hover:shadow-xl hover:scale-[1.01] px-6 sm:px-8 py-4 text-lg sm:text-xl min-h-[54px] sm:min-h-[60px]"
                      aria-label="Volver a la página de inicio"
                    >
                      <HomeIcon size={22} className="text-white shrink-0" />
                      <span className="text-white">Volver al inicio</span>
                    </Link>

                    <Link
                      href="/guides"
                      className=" w-full inline-flex items-center justify-center gap-2 font-extrabold rounded-xl transition-all duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 bg-[var(--color-yellow)] text-[var(--color-purple)] hover:bg-[var(--color-yellow-dark)] focus-visible:outline-[var(--color-yellow)] active:scale-95 shadow-lg hover:shadow-xl hover:scale-[1.01] px-6 sm:px-8 py-4 text-lg sm:text-xl min-h-[54px] sm:min-h-[60px]"
                      aria-label="Ver todas las guías disponibles"
                    >
                      <span className="text-[var(--color-purple)]">Ver todas las guías</span>
                      <ArrowIcon direction="right" size={22} className="text-[var(--color-purple)] shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Nota de accesibilidad */}
              <div className="mt-6 pt-5 border-t-2 border-[var(--color-lavender-dark)] text-center">
                <p className="text-sm sm:text-base text-[var(--color-purple-light)] flex items-center justify-center gap-2 m-0">
                  <HeartIcon size={20} className="text-[var(--color-purple)] shrink-0" />
                  <span>
                    Si escribiste la dirección manualmente, revisa que no tenga símbolos o teclas extra.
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
