import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon } from '@/components/icons';

export function HomeCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[var(--color-lavender)] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl border-2 border-[var(--color-lavender-dark)] shadow-xl p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-10">
            {/* Alpi celebrando e invitando a comenzar */}
            <div className="w-full md:w-64 shrink-0 flex flex-col items-center">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[var(--color-lavender)] border-4 border-[var(--color-turquoise)] shadow-md flex items-center justify-center p-4 overflow-hidden">
                <Image
                  src="/images/icon.png"
                  alt="Alpi celebrando e invitándote a comenzar tu primer recorrido"
                  width={200}
                  height={200}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Contenido CTA */}
            <div className="flex-1 text-center md:text-left space-y-5">
              <h2
                id="final-cta-heading"
                className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight"
              >
                ¿Comenzamos juntos?
              </h2>

              <p className="text-lg sm:text-xl text-[var(--color-purple-light)] leading-relaxed m-0">
                Tu próximo logro digital puede estar a solo unos pasos.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start pt-1">
                <Link
                  href="/guides"
                  className=" inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-200 bg-[var(--color-blue)] text-white hover:bg-[var(--color-blue-dark)] active:scale-95 shadow-lg hover:shadow-xl px-6 py-4 text-lg min-h-[56px]"
                >
                  <span className="text-white">Explorar todas las guías</span>
                  <ArrowIcon direction="right" size={18} className="text-white shrink-0" />
                </Link>

                <Link
                  href="/activity"
                  className=" inline-flex items-center justify-center gap-2 font-extrabold rounded-xl transition-all duration-200 bg-[var(--color-yellow)] text-[var(--color-purple)] hover:bg-[var(--color-yellow-dark)] active:scale-95 shadow-lg hover:shadow-xl px-6 py-4 text-lg min-h-[56px]"
                >
                  <span className="text-[var(--color-purple)]">Comenzar mi primer recorrido</span>
                </Link>
              </div>

              <div className="pt-2">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 text-base font-bold text-[var(--color-blue)] hover:text-[var(--color-purple)] py-2"
                >
                  ¿Tienes dudas, ideas o necesitas ayuda? Contáctanos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
