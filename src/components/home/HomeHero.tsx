import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon } from '@/components/icons';
import { InstructionAudio } from '@/components/activity/InstructionAudio';

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[var(--color-lavender)] border-b-2 border-[var(--color-lavender-dark)] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columna izquierda: Titular, descripción, botones y saludo de Alpi */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-[var(--color-turquoise)] shadow-sm">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[var(--color-turquoise)]"
                aria-hidden="true"
              />
              <span className="text-sm font-bold text-[var(--color-purple)] tracking-wide">
                Tecnología que acompaña, no que excluye
              </span>
            </div>

            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--color-purple)] leading-tight"
              >
                La tecnología también puede ir{' '}
                <span className="highlight-text">a tu ritmo</span>
              </h1>

              <p className="text-xl sm:text-2xl font-semibold text-[var(--color-purple-light)] leading-snug">
                Aprende, descubre y realiza tus actividades digitales sin complicaciones
              </p>
            </div>

            <div className="accent-border pl-4 text-left bg-white/70 rounded-r-xl py-3 pr-4">
              <p className="text-base sm:text-lg text-[var(--color-purple-light)] leading-relaxed m-0">
                En Pasito transformamos tareas digitales complejas en pequeños pasos claros,
                visuales y fáciles de seguir. No importa si es tu primera vez: aquí siempre
                tendrás alguien que te acompañe.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link
                href="/guides"
                className=" inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-200 bg-[var(--color-blue)] text-white hover:bg-[var(--color-blue-dark)] active:scale-95 shadow-lg hover:shadow-xl px-7 py-4 text-lg sm:text-xl min-h-[56px]"
              >
                <span className="text-white">Explorar las guías</span>
                <ArrowIcon direction="right" size={20} className="text-white shrink-0" />
              </Link>

              <Link
                href="#que-es-pasito"
                className=" inline-flex items-center justify-center gap-2 font-extrabold rounded-xl transition-all duration-200 bg-[var(--color-yellow)] text-[var(--color-purple)] hover:bg-[var(--color-yellow-dark)] active:scale-95 shadow-lg hover:shadow-xl px-7 py-4 text-lg sm:text-xl min-h-[56px]"
              >
                <span className="text-[var(--color-purple)]">Conocer Pasito</span>
              </Link>
            </div>

            {/* Mensaje de Alpi */}
            <div className="bg-white border-2 border-[var(--color-lavender-dark)] rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center gap-4 text-left">
              <div className="w-16 h-16 rounded-full bg-[var(--color-lavender)] border-2 border-[var(--color-turquoise)] flex items-center justify-center shrink-0 overflow-hidden p-1">
                <Image
                  src="/images/icon.png"
                  alt="Alpi sonriendo para darte la bienvenida"
                  width={64}
                  height={64}
                  priority
                  quality={90}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-base font-medium text-[var(--color-purple)] m-0 leading-relaxed text-center sm:text-left">
                "¡Hola! Soy Alpi. No tienes que saberlo todo, vamos a descubrirlo juntos".
              </p>
            </div>

            {/* Audio opcional de bienvenida */}
            <div className="bg-white/90 border border-[var(--color-lavender-dark)] rounded-2xl p-4 shadow-sm">
              <InstructionAudio instructionId="welcome" />
            </div>
          </div>

          {/* Columna derecha: Ilustración 3D grande */}
          <div className="lg:col-span-6">
            <div className="relative bg-white rounded-3xl p-3 sm:p-4 shadow-xl border-2 border-[var(--color-lavender-dark)]">
              <div className="rounded-2xl overflow-hidden bg-[var(--color-gray-light)]">
                <Image
                  src="/images/home/img-1.jpeg"
                  alt="Alpi acompañando con entusiasmo a una persona mayor mientras aprende a usar Pasito en su computadora portátil"
                  width={1024}
                  height={1024}
                  priority
                  quality={90}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-purple)]">
                  <span
                    className="w-3 h-3 rounded-full bg-[var(--color-yellow)] border border-[var(--color-purple)]"
                    aria-hidden="true"
                  />
                  ¡Vamos pasito a pasito!
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--color-purple-light)]">
                  Guías visuales · Audio opcional
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
