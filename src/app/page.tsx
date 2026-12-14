'use client';

import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SkipLink } from "@/components/ui/SkipLink";
import { Footer } from "@/components/Footer";
import { HeartIcon } from "@/components/icons";
import { InstructionAudio } from "@/components/activity/InstructionAudio";

export default function Home() {
  const router = useRouter();

  return (
    <>
      <SkipLink />

      <div className="min-h-screen flex flex-col">
        {/* Header - Editorial style with purple structure */}
        <header className="py-4 sm:py-5 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-purple)]">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3">
              {/* Alpi mini logo with turquoise gradient */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-md overflow-hidden"
                aria-hidden="true"
              >
                <Image
                  src="/images/alpi.png"
                  alt="Alpi, tu guía amigable"
                  width={48}
                  height={48}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-2xl font-bold text-[var(--color-purple)] m-0">
                  Pasito
                </div>
                <p className="text-xs text-[var(--color-purple-light)] m-0 hidden sm:block">
                  Aprende paso a paso
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main content - Editorial lavender background */}
        <main
          id="main-content"
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10"
          aria-label="Página de bienvenida"
        >
          <div className="max-w-5xl w-full">
            <Card noPadding className="p-5 sm:p-7 md:p-8 lg:p-10 fade-in">
              {/* Responsive horizontal layout: vertical on mobile, 2 columns on tablet/desktop */}
              <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 lg:gap-10">
                {/* Columna izquierda: Alpi */}
                <div className="w-full md:w-64 lg:w-80 md:shrink-0 flex flex-col items-center justify-center">
                  <div className="w-full max-w-[240px] sm:max-w-[260px] md:max-w-none bg-white border-2 border-[var(--color-lavender-dark)] rounded-2xl p-4 sm:p-5 shadow-sm flex items-center justify-center">
                    <Image
                      src="/images/alpi.png"
                      alt="Alpi te da la bienvenida a Pasito"
                      width={280}
                      height={280}
                      loading="eager"
                      fetchPriority="high"
                      sizes="(max-width: 640px) 180px, (max-width: 1024px) 220px, 260px"
                      className="w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 lg:w-60 lg:h-60 object-contain"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-xl lg:text-2xl font-bold text-[var(--color-purple)] m-0">
                      ¡Hola! Soy Alpi
                    </p>
                    <p className="text-sm lg:text-base text-[var(--color-purple-light)] mt-1 m-0 leading-snug">
                      Tu compañera de aventuras en Pasito.
                    </p>
                  </div>
                </div>

                {/* Columna derecha: Contenido y acciones */}
                <div className="flex-1 min-w-0 w-full flex flex-col justify-center">
                  {/* Title & tagline */}
                  <div className="text-center md:text-left">
                    <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-extrabold text-[var(--color-purple)] mb-2 leading-tight">
                      Bienvenido a <span className="highlight-text">Pasito</span>
                    </h1>

                    <p className="text-lg sm:text-xl lg:text-2xl text-[var(--color-turquoise)] mb-4 leading-snug font-semibold">
                      ¡Vamos pasito a pasito!
                    </p>
                  </div>

                  {/* Description with purple text */}
                  <div className="mb-5 accent-border pl-4 text-left">
                    <p className="text-base sm:text-lg text-[var(--color-purple-light)] leading-relaxed m-0">
                      Te guiaremos en cada paso del camino con instrucciones claras,
                      visuales y fáciles de seguir. Puedes leer o escuchar cada instrucción.
                    </p>
                  </div>

                  {/* Audio de bienvenida */}
                  <div className="mb-5 w-full flex justify-center">
                    <InstructionAudio instructionId="welcome" />
                  </div>

                  {/* CTA Buttons stacked full-width */}
                  <div className="pt-5 border-t border-[var(--color-lavender-dark)] flex flex-col gap-3">
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      className="px-6 sm:px-8 text-lg sm:text-xl min-h-[54px] sm:min-h-[60px]"
                      aria-label="Comenzar el recorrido guiado de inscripción"
                      onClick={() => router.push('/activity')}
                    >
                      Comenzar recorrido
                    </Button>

                    <Button
                      variant="secondary"
                      size="lg"
                      fullWidth
                      className="px-6 sm:px-8 text-lg sm:text-xl min-h-[54px] sm:min-h-[60px]"
                      aria-label="Ver todas las guías disponibles"
                      onClick={() => router.push('/guides')}
                    >
                      Ver todas las guías
                    </Button>
                  </div>
                </div>
              </div>

              {/* Accessibility note with purple */}
              <div className="mt-6 pt-5 border-t-2 border-[var(--color-lavender-dark)] text-center">
                <p className="text-sm sm:text-base text-[var(--color-purple-light)] flex items-center justify-center gap-2 m-0">
                  <HeartIcon size={20} className="text-[var(--color-purple)] shrink-0" />
                  <span>
                    Esta aplicación está diseñada para ser accesible.
                    Puedes navegar con el teclado y usar lectores de pantalla.
                  </span>
                </p>
              </div>
            </Card>
          </div>
        </main>

        {/* Footer with editorial identity */}
        <Footer />
      </div>
    </>
  );
}
