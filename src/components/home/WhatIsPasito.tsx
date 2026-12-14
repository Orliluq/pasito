import Image from 'next/image';

const PILLARS = [
  {
    title: 'Claridad',
    description: 'Explicaciones fáciles de entender, sin palabras técnicas ni pasos ocultos.',
    accent: 'border-t-4 border-t-[var(--color-turquoise)]',
  },
  {
    title: 'Acompañamiento',
    description: 'Instrucciones paso a paso junto a Alpi para que nunca sientas que estás solo.',
    accent: 'border-t-4 border-t-[var(--color-yellow)]',
  },
  {
    title: 'Autonomía',
    description: 'Cada persona avanza a su propio ritmo, repitiendo y practicando sin presión.',
    accent: 'border-t-4 border-t-[var(--color-purple)]',
  },
];

export function WhatIsPasito() {
  return (
    <section
      id="que-es-pasito"
      aria-labelledby="what-is-pasito-heading"
      className="bg-white py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-lavender-dark)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Ilustración */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="bg-[var(--color-lavender)] rounded-3xl p-3 sm:p-4 border-2 border-[var(--color-lavender-dark)] shadow-lg">
              <div className="rounded-2xl overflow-hidden bg-white">
                <Image
                  src="/images/home/img-6.jpeg"
                  alt="Alpi acompañando a una persona mayor que utiliza un teclado adaptado de alto contraste frente a la pantalla de Pasito"
                  width={1024}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Contenido editorial */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-blue)] mb-2">
                ¿Qué es Pasito?
              </p>
              <h2
                id="what-is-pasito-heading"
                className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight mb-4"
              >
                La tecnología debería acercarnos, no dejarnos atrás
              </h2>
              <p className="text-lg sm:text-xl text-[var(--color-purple-light)] leading-relaxed m-0">
                Pasito es una plataforma de acompañamiento digital que ayuda a las personas a
                comprender y realizar actividades tecnológicas mediante instrucciones sencillas,
                visuales y accesibles.
              </p>
            </div>

            {/* Tres pilares */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className={`bg-[var(--color-gray-light)] border-2 border-[var(--color-lavender-dark)] rounded-2xl p-5 shadow-sm ${pillar.accent}`}
                >
                  <h3 className="text-xl font-bold text-[var(--color-purple)] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--color-purple-light)] leading-relaxed m-0">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
