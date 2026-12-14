import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon, CheckIcon } from '@/components/icons';

interface ActionCategory {
  title: string;
  subtitle: string;
  points: string[];
  image: string;
  imageAlt: string;
  href: string;
  guideLabel: string;
}

const CATEGORIES: ActionCategory[] = [
  {
    title: 'Aprender',
    subtitle: 'Práctica guiada para dar tus primeros pasos en plataformas educativas.',
    points: [
      'Inscribirse en cursos.',
      'Aprender a utilizar servicios digitales.',
      'Comprender procesos online.',
    ],
    image: '/images/guides/estudiar.png',
    imageAlt: 'Alpi con birrete junto a una computadora portátil para practicar inscripción a cursos',
    href: '/guide/course-registration',
    guideLabel: 'Ver guía de inscripción a curso',
  },
  {
    title: 'Gestionar',
    subtitle: 'Práctica guiada para completar trámites cotidianos con seguridad.',
    points: [
      'Solicitar citas médicas.',
      'Completar formularios.',
      'Seguir procedimientos digitales.',
    ],
    image: '/images/guides/cita.png',
    imageAlt: 'Alpi con calendario y lista de verificación para practicar solicitud de citas médicas',
    href: '/guide/appointment-request',
    guideLabel: 'Ver guía de cita médica',
  },
  {
    title: 'Organizar',
    subtitle: 'Práctica guiada para identificar y obtener comprobantes importantes.',
    points: [
      'Encontrar documentos.',
      'Aprender a descargar documentos oficiales.',
      'Comprender qué requisitos se necesitan.',
    ],
    image: '/images/guides/documentos.png',
    imageAlt: 'Alpi organizando documentos oficiales de forma segura',
    href: '/guide/document-download',
    guideLabel: 'Ver guía de descarga de documentos',
  },
];

export function WhatCanYouDo() {
  return (
    <section
      aria-labelledby="what-can-you-do-heading"
      className="bg-white py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-lavender-dark)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-blue)] mb-2">
            ¿Qué puedes hacer con Pasito?
          </p>
          <h2
            id="what-can-you-do-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight mb-3"
          >
            Prácticas guiadas para situaciones reales
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-purple-light)] m-0">
            Todas las actividades son prácticas guiadas en un entorno seguro: no se envían ni guardan datos reales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((category) => (
            <article
              key={category.title}
              className="bg-[var(--color-gray-light)] rounded-2xl border-2 border-[var(--color-lavender-dark)] p-6 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col"
            >
              <div className="bg-white rounded-2xl p-4 border border-[var(--color-lavender-dark)] flex justify-center mb-5">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  width={160}
                  height={160}
                  className="w-36 h-36 object-contain"
                />
              </div>

              <div className="mb-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-lavender)] text-[var(--color-purple)] text-xs font-bold uppercase tracking-wide">
                  Práctica guiada
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-[var(--color-purple)] mb-2">
                {category.title}
              </h3>

              <p className="text-sm sm:text-base text-[var(--color-purple-light)] mb-4">
                {category.subtitle}
              </p>

              <ul className="space-y-2.5 mb-6 flex-1">
                {category.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--color-purple)]"
                  >
                    <CheckIcon size={20} className="text-[var(--color-turquoise-dark)] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={category.href}
                aria-label={category.guideLabel}
                className=" w-full inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-200 bg-[var(--color-blue)] text-white hover:bg-[var(--color-blue-dark)] active:scale-95 shadow-md hover:shadow-lg px-5 py-3.5 text-base min-h-[48px]"
              >
                <span className="text-white">Ver guía</span>
                <ArrowIcon direction="right" size={18} className="text-white shrink-0" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
