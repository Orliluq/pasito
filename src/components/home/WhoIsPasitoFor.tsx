import Image from 'next/image';

interface AudienceItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  colSpan: string;
}

const AUDIENCES: AudienceItem[] = [
  {
    title: 'Personas mayores',
    description:
      'Personas que quieren aprender a utilizar herramientas digitales, completar formularios y realizar gestiones online con tranquilidad.',
    image: '/images/home/img-7.jpeg',
    imageAlt: 'Alpi junto a una persona mayor explorando Pasito en su computadora portátil',
    colSpan: 'lg:col-span-2',
  },
  {
    title: 'Personas con discapacidad',
    description:
      'Personas que utilizan tecnologías de asistencia o necesitan experiencias digitales adaptadas a sus necesidades.',
    image: '/images/home/img-2.jpeg',
    imageAlt: 'Persona usuaria de silla de ruedas usando un ratón adaptado y teclado con el acompañamiento de Alpi',
    colSpan: 'lg:col-span-2',
  },
  {
    title: 'Personas con dificultades de aprendizaje',
    description:
      'Usuarios que se benefician de explicaciones claras, instrucciones visuales y actividades divididas en pasos pequeños.',
    image: '/images/home/img-3.jpeg',
    imageAlt: 'Persona con audífonos, bastón blanco y línea braille usando la guía de audio de Pasito junto a Alpi',
    colSpan: 'lg:col-span-2',
  },
  {
    title: 'Personas con poca experiencia digital',
    description:
      'Usuarios que quieren aprender sin presión, sin tecnicismos y sin miedo a equivocarse.',
    image: '/images/home/img-4.jpeg',
    imageAlt: 'Persona practicando pasos sencillos en computadora con teclado de alto contraste junto a Alpi',
    colSpan: 'lg:col-span-3',
  },
  {
    title: 'Cualquier persona que necesite orientación',
    description:
      'Porque aprender tecnología no debería depender de la edad, experiencia o habilidades de cada persona.',
    image: '/images/alpi.png',
    imageAlt: 'Alpi sonriente con un banderín amarillo señalando un camino de pasos',
    colSpan: 'lg:col-span-3',
  },
];

export function WhoIsPasitoFor() {
  return (
    <section
      aria-labelledby="who-is-for-heading"
      className="bg-[var(--color-gray-light)] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-lavender-dark)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-blue)] mb-2">
            ¿Para quién es Pasito?
          </p>
          <h2
            id="who-is-for-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight mb-3"
          >
            Un espacio respetuoso para cada forma de aprender
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-purple-light)] m-0">
            Alpi acompaña cada proceso respetando la autonomía, el ritmo y las herramientas de cada persona.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {AUDIENCES.map((item) => (
            <article
              key={item.title}
              className={`${item.colSpan} bg-white rounded-2xl border-2 border-[var(--color-lavender-dark)] shadow-md hover:shadow-xl transition-all duration-200 overflow-hidden flex flex-col sm:flex-row lg:flex-col`}
            >
              <div className="sm:w-44 lg:w-full h-52 sm:h-auto lg:h-56 shrink-0 bg-[var(--color-lavender)] overflow-hidden flex items-center justify-center">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={640}
                  height={480}
                  quality={80}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                  loading="lazy"
                  className={`w-full h-full ${
                    item.image === '/images/alpi.png' ? 'object-contain p-4 bg-white' : 'object-cover'
                  }`}
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-[var(--color-purple)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--color-purple-light)] leading-relaxed m-0">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
