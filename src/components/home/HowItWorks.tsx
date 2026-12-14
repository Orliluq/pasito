import { CheckIcon, DocumentIcon, InfoIcon, VolumeIcon } from '@/components/icons';

const STEPS = [
  {
    number: '01',
    title: 'Elige lo que necesitas hacer.',
    description: 'Explora el catálogo y selecciona la guía práctica que quieras aprender hoy.',
    icon: DocumentIcon,
    accent: 'bg-[var(--color-turquoise)] text-[var(--color-purple)]',
  },
  {
    number: '02',
    title: 'Alpi te explica qué necesitas.',
    description: 'Antes de empezar, conoces los requisitos de forma sencilla y sin sorpresas.',
    icon: InfoIcon,
    accent: 'bg-[var(--color-yellow)] text-[var(--color-purple)]',
  },
  {
    number: '03',
    title: 'Sigue las instrucciones a tu ritmo.',
    description: 'Lee o escucha cada paso, practica en formularios seguros y revisa tus datos.',
    icon: VolumeIcon,
    accent: 'bg-[var(--color-blue)] text-white',
  },
  {
    number: '04',
    title: 'Completa tu recorrido y celebra tu logro.',
    description: 'Termina con confianza y repite la guía las veces que quieras.',
    icon: CheckIcon,
    accent: 'bg-[var(--color-purple)] text-white',
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-[var(--color-lavender)] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-lavender-dark)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-blue)] mb-2">
            ¿Cómo funciona?
          </p>
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight mb-3"
          >
            Cuatro pasos claros de principio a fin
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-purple-light)] m-0">
            Un recorrido guiado pensado para que siempre sepas en qué parte estás y qué sigue después.
          </p>
        </div>

        <div className="relative">
          {/* Línea conectora en escritorio */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-1 bg-[var(--color-turquoise)]/40 rounded-full"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative list-none p-0 m-0">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.number}
                  className="bg-white rounded-2xl border-2 border-[var(--color-lavender-dark)] p-6 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${step.accent}`}
                      aria-hidden="true"
                    >
                      <Icon size={24} />
                    </span>
                    <span className="text-2xl font-extrabold text-[var(--color-purple-light)] opacity-75">
                      {step.number}
                    </span>
                  </div>

                  {/* Barra visual de progreso del paso */}
                  <div
                    className="w-full h-1.5 bg-[var(--color-lavender)] rounded-full overflow-hidden mb-4"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full gradient-turquoise rounded-full"
                      style={{
                        width:
                          step.number === '01'
                            ? '25%'
                            : step.number === '02'
                              ? '50%'
                              : step.number === '03'
                                ? '75%'
                                : '100%',
                      }}
                    />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[var(--color-purple)] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--color-purple-light)] leading-relaxed m-0">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
