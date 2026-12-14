import Image from 'next/image';
import { CheckIcon } from '@/components/icons';

const ACCESSIBILITY_FEATURES = [
  'Navegación completa mediante teclado (Tab, Enter, Espacio y Escape).',
  'Compatibilidad con lectores de pantalla mediante HTML semántico, landmarks y atributos ARIA.',
  'Instrucciones escritas siempre visibles y disponibles en cada paso.',
  'Audio opcional en español con Amazon Polly, sin reproducción automática.',
  'Textos claros, tipografía Inter legible y alto contraste visual.',
  'Indicadores de foco visibles en botones, enlaces y campos de formulario.',
  'Áreas táctiles amplias (mínimo 44 × 44 px) pensadas para comodidad y precisión.',
  'Diseño responsive adaptable a móviles, tablets y pantallas de escritorio.',
  'Respeto por la preferencia de movimiento reducido (prefers-reduced-motion).',
];

export function AccessibilitySection() {
  return (
    <section
      aria-labelledby="accessibility-heading"
      className="bg-white py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-lavender-dark)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columna izquierda: Características reales verificadas */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-blue)] mb-2">
                Accesibilidad real
              </p>
              <h2
                id="accessibility-heading"
                className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight mb-4"
              >
                Diseñado pensando en diferentes formas de aprender y utilizar la tecnología
              </h2>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 list-none p-0 m-0">
              {ACCESSIBILITY_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="bg-[var(--color-gray-light)] border-2 border-[var(--color-lavender-dark)] rounded-xl p-4 flex items-start gap-3"
                >
                  <CheckIcon
                    size={22}
                    className="text-[var(--color-turquoise-dark)] shrink-0 mt-0.5"
                  />
                  <span className="text-sm sm:text-base text-[var(--color-purple)] font-medium leading-snug">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna derecha: Ilustración de accesibilidad con Alpi */}
          <div className="lg:col-span-5">
            <div className="bg-[var(--color-lavender)] rounded-3xl p-4 border-2 border-[var(--color-lavender-dark)] shadow-lg space-y-4">
              <div className="rounded-2xl overflow-hidden bg-white">
                <Image
                  src="/images/home/img-5.jpeg"
                  alt="Persona utilizando lector de voz con audífonos, línea braille y bastón blanco mientras Alpi la acompaña junto a la pantalla de Pasito"
                  width={1024}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[var(--color-lavender-dark)] flex items-center gap-3">
                <Image
                  src="/images/icon.png"
                  alt=""
                  width={48}
                  height={48}
                  className="w-12 h-12 shrink-0 object-contain"
                />
                <p className="text-sm sm:text-base text-[var(--color-purple)] font-semibold m-0 leading-snug">
                  El audio es siempre un apoyo opcional: todo el contenido permanece disponible en texto claro.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
