import Image from 'next/image';
import { HeartIcon } from '@/components/icons';

export function AlpiMessage() {
  return (
    <section
      aria-labelledby="alpi-message-heading"
      className="bg-[var(--color-lavender)] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-lavender-dark)]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl border-2 border-[var(--color-lavender-dark)] shadow-xl p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Ilustración grande de Alpi */}
            <div className="md:col-span-5 flex justify-center">
              <div className="bg-[var(--color-lavender)] rounded-3xl p-5 border-2 border-[var(--color-lavender-dark)] max-w-[280px] sm:max-w-[320px] w-full flex justify-center">
                <Image
                  src="/images/alpi.png"
                  alt="Alpi sonriente guiando el camino paso a paso"
                  width={320}
                  height={320}
                  className="w-52 h-52 sm:w-64 sm:h-64 object-contain"
                />
              </div>
            </div>

            {/* Mensaje emocional */}
            <div className="md:col-span-7 space-y-5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--color-yellow-light)] border border-[var(--color-yellow)]">
                <HeartIcon size={18} className="text-[var(--color-purple)] shrink-0" />
                <span className="text-sm font-bold text-[var(--color-purple)]">
                  Un mensaje de Alpi para ti
                </span>
              </div>

              <h2
                id="alpi-message-heading"
                className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight"
              >
                No tienes que hacerlo todo de una vez
              </h2>

              <p className="text-lg text-[var(--color-purple-light)] leading-relaxed m-0">
                Cada pequeño paso cuenta. Aprende, practica, equivócate y vuelve a intentarlo.
                Aquí nadie tiene prisa. Lo importante es que puedas avanzar.
              </p>

              <blockquote className="m-0 bg-[var(--color-lavender)] border-l-4 border-[var(--color-turquoise)] rounded-r-2xl p-5 text-left">
                <p className="text-lg sm:text-xl font-extrabold text-[var(--color-purple)] m-0 leading-snug">
                  "No tienes que saberlo todo. Solo necesitas dar el primer pasito".
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
