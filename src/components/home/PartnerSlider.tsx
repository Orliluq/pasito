'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon, InfoIcon, PauseIcon, PlayIcon } from '@/components/icons';

interface PartnerItem {
  name: string;
  classification: string;
  description: string;
  href: string;
  badgeStyle: string;
  wordmarkAccent: string;
  logoTagline: string;
  icon: string;
}

const PARTNERS: PartnerItem[] = [
  {
    name: 'AWS',
    classification: 'Plataforma tecnológica',
    description: 'Infraestructura cloud que respalda los servicios utilizados en la plataforma.',
    href: 'https://aws.amazon.com/es/free/',
    badgeStyle: 'bg-[var(--color-lavender)] text-[var(--color-purple)]',
    wordmarkAccent: 'border-t-4 border-t-[var(--color-yellow)]',
    logoTagline: 'Amazon Web Services',
    icon: '/images/icons/aws.svg',
  },
  {
    name: 'Código Facilito',
    classification: 'Aliado formativo',
    description: 'Comunidad e impulso educativo detrás del Hackathon AWS desde Cero.',
    href: 'https://codigofacilito.com/',
    badgeStyle: 'bg-[var(--color-yellow-light)] text-[var(--color-purple)]',
    wordmarkAccent: 'border-t-4 border-t-[var(--color-turquoise)]',
    logoTagline: 'Educación tecnológica',
    icon: '/images/icons/facilito.png',
  },
  {
    name: 'ROXS.dev',
    classification: 'Aliado',
    description: 'Iniciativa y comunidad tecnológica que acompaña la difusión y aprendizaje.',
    href: 'https://www.roxs.dev/',
    badgeStyle: 'bg-[var(--color-lavender)] text-[var(--color-purple)]',
    wordmarkAccent: 'border-t-4 border-t-[var(--color-purple)]',
    logoTagline: 'Comunidad DevOps & Cloud',
    icon: '/images/icons/roxs.png',
  },
  {
    name: 'Amazon Polly',
    classification: 'Tecnología de voz utilizada · Servicio de AWS',
    description: 'Síntesis de voz standard en español (Mia, es-MX) para narrar instrucciones opcionales.',
    href: 'https://aws.amazon.com/es/pm/polly/',
    badgeStyle:
      'bg-[var(--color-gray-light)] text-[var(--color-blue)] border border-[var(--color-lavender-dark)]',
    wordmarkAccent: 'border-t-4 border-t-[var(--color-blue)]',
    logoTagline: 'Texto a voz standard · AWS',
    icon: '/images/icons/polly.png',
  },
  {
    name: 'AWS Amplify',
    classification: 'Tecnología de hosting y despliegue · Servicio de AWS',
    description: 'Hosting y despliegue SSR preparado para aplicaciones Next.js con roles IAM.',
    href: 'https://aws.amazon.com/es/amplify/',
    badgeStyle:
      'bg-[var(--color-gray-light)] text-[var(--color-blue)] border border-[var(--color-lavender-dark)]',
    wordmarkAccent: 'border-t-4 border-t-[var(--color-turquoise-dark)]',
    logoTagline: 'Hosting & SSR · AWS',
    icon: '/images/icons/amplify.svg',
  },
  {
    name: 'Kiro',
    classification: 'Herramienta de desarrollo con IA',
    description: 'IDE impulsado por inteligencia artificial que acompaña el desarrollo de software, desde la planificación hasta la implementación.',
    href: 'https://kiro.dev/',
    badgeStyle: 'bg-[var(--color-lavender)] text-[var(--color-purple-light)]',
    wordmarkAccent: 'border-t-4 border-t-[var(--color-yellow-dark)]',
    logoTagline: 'AI-powered development',
    icon: '/images/icons/kiro.svg',
  },
  {
    name: 'Amazon SES',
    classification: 'Servicio de correo electrónico',
    description: 'Servicio de AWS para enviar y recibir correos electrónicos. En Pasito, permite gestionar los mensajes de contacto, soporte y sugerencias.',
    href: 'https://console.aws.amazon.com/ses/home',
    badgeStyle: 'bg-[var(--color-lavender)] text-[var(--color-purple-light)]',
    wordmarkAccent: 'border-t-4 border-t-[var(--color-yellow-dark)]',
    logoTagline: 'Email & notifications',
    icon: '/images/icons/ses.png'
  },
];

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function PartnerSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const subpixelAccRef = useRef(0);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);

  const isAutoScrolling =
    !prefersReducedMotion && !isUserPaused && !isHovered && !isFocusWithin;

  // Movimiento automático suave y continuo, pausado al pasar el cursor, enfocar o pausar manualmente
  useEffect(() => {
    if (!isAutoScrolling) return;

    let animationFrameId = 0;
    let lastTimestamp = performance.now();
    const pixelsPerSecond = 38; // Velocidad suave y cómoda para leer y hacer clic

    const step = (now: number) => {
      const track = trackRef.current;
      const elapsedSeconds = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          subpixelAccRef.current += pixelsPerSecond * elapsedSeconds;
          if (subpixelAccRef.current >= 1) {
            const wholePixels = Math.floor(subpixelAccRef.current);
            subpixelAccRef.current -= wholePixels;
            track.scrollLeft += wholePixels;
            if (track.scrollLeft >= halfWidth) {
              track.scrollLeft -= halfWidth;
            }
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(step);
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isAutoScrolling]);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;

    const step = Math.max(300, Math.round(track.clientWidth * 0.65));
    const halfWidth = track.scrollWidth / 2;
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    if (direction === 'prev' && track.scrollLeft <= 4 && halfWidth > 0) {
      track.scrollLeft = halfWidth;
    }

    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior,
    });
  };

  const handleTrackKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByCard('next');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByCard('prev');
    }
  };

  const renderCard = (partner: PartnerItem, isClone: boolean) => {
    const cardContent = (
      <>
        <div>
          <div className="mb-3">
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-bold leading-snug ${partner.badgeStyle}`}
            >
              {partner.classification}
            </span>
          </div>

          {/* Bloque de logotipo + marca clicable */}
          <div className="bg-white rounded-xl border-2 border-[var(--color-lavender-dark)] group-hover:border-[var(--color-blue)] group-focus-visible:border-[var(--color-blue)] px-4 py-3.5 mb-4 transition-colors shadow-xs flex items-center gap-3.5">
            <div className="w-14 h-14 shrink-0 rounded-xl bg-white border border-[var(--color-lavender-dark)] flex items-center justify-center p-1.5 overflow-hidden">
              <Image
                src={partner.icon}
                alt=""
                width={56}
                height={56}
                quality={85}
                sizes="56px"
                unoptimized={partner.icon.endsWith('.svg')}
                loading="lazy"
                className="max-w-full max-h-full w-auto h-auto object-contain"
              />
            </div>

            <div className="min-w-0">
              <div className="text-xl font-extrabold tracking-tight text-[var(--color-purple)] group-hover:text-[var(--color-blue)] transition-colors leading-tight">
                {partner.name}
              </div>
              <p className="text-xs font-semibold text-[var(--color-purple-light)] mt-1 m-0 leading-snug">
                {partner.logoTagline}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[var(--color-purple-light)] leading-relaxed mb-4">
            {partner.description}
          </p>
        </div>

        {/* Aviso claro de redirección externa */}
        <div className="pt-3 border-t border-[var(--color-lavender-dark)] flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[var(--color-blue)]">
          <span className="text-[var(--color-blue)]">
            Ir a su plataforma oficial (nueva pestaña)
          </span>
          <ArrowIcon
            direction="right"
            size={16}
            className="text-[var(--color-blue)] shrink-0 transition-transform group-hover:translate-x-1"
          />
        </div>
      </>
    );

    if (isClone) {
      return (
        <div
          key={`clone-${partner.name}`}
          aria-hidden="true"
          className={`shrink-0 w-[82%] sm:w-[310px] md:w-[330px] bg-[var(--color-gray-light)] rounded-2xl border-2 border-[var(--color-lavender-dark)] p-5 sm:p-6 shadow-sm flex flex-col justify-between ${partner.wordmarkAccent}`}
        >
          {cardContent}
        </div>
      );
    }

    return (
      <Link
        key={partner.name}
        href={partner.href}
        target="_blank"
        rel="noopener noreferrer"
        title={`Conocer más sobre ${partner.name}: serás dirigido a su plataforma en una pestaña nueva`}
        aria-label={`Conocer más sobre ${partner.name} (${partner.classification}). Serás dirigido a su plataforma en una nueva pestaña.`}
        className={`group no-underline shrink-0 w-[82%] sm:w-[310px] md:w-[330px] bg-[var(--color-gray-light)] rounded-2xl border-2 border-[var(--color-lavender-dark)] hover:border-[var(--color-blue)] hover:bg-white p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between ${partner.wordmarkAccent}`}
      >
        {cardContent}
      </Link>
    );
  };

  return (
    <section
      aria-labelledby="partners-heading"
      className="bg-white py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[var(--color-lavender-dark)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 sm:mb-8">
          <div className="max-w-3xl">
            <p className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-blue)] mb-2">
              Aliados y tecnología detrás de Pasito
            </p>
            <h2
              id="partners-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[var(--color-purple)] leading-tight mb-3"
            >
              Aliados y tecnología que impulsan Pasito
            </h2>
            <p className="text-base sm:text-lg text-[var(--color-purple-light)] m-0">
              Detrás de cada pasito hay personas, plataformas y herramientas que nos ayudan a
              construir una experiencia digital más accesible.
            </p>
          </div>

          {/* Controles accesibles: Pausar/Reanudar + Anterior/Siguiente */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsUserPaused((prev) => !prev)}
              disabled={prefersReducedMotion}
              aria-pressed={isUserPaused || prefersReducedMotion}
              aria-label={
                prefersReducedMotion
                  ? 'Movimiento automático desactivado por preferencia del sistema'
                  : isUserPaused
                    ? 'Reanudar carrusel automático'
                    : 'Pausar carrusel automático'
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border-2 border-[var(--color-lavender-dark)] bg-[var(--color-lavender)] text-[var(--color-purple)] font-bold hover:border-[var(--color-purple)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              {isUserPaused || prefersReducedMotion ? (
                <>
                  <PlayIcon size={16} />
                  <span className="text-sm">Reanudar</span>
                </>
              ) : (
                <>
                  <PauseIcon size={16} />
                  <span className="text-sm">Pausar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Desplazar aliados y tecnologías hacia la izquierda"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] min-w-[44px] rounded-xl border-2 border-[var(--color-purple)] bg-white text-[var(--color-purple)] font-bold hover:bg-[var(--color-lavender)] active:scale-95 transition-colors cursor-pointer"
            >
              <ArrowIcon direction="left" size={18} />
              <span className="text-sm sm:text-base">Anterior</span>
            </button>

            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Desplazar aliados y tecnologías hacia la derecha"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] min-w-[44px] rounded-xl border-2 border-[var(--color-purple)] bg-[var(--color-purple)] text-white font-bold hover:bg-[var(--color-purple-light)] active:scale-95 transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base">Siguiente</span>
              <ArrowIcon direction="right" size={18} />
            </button>
          </div>
        </div>

        {/* Instrucción clara para el usuario + aviso de estado de pausa */}
        <div className="mb-6 bg-[var(--color-lavender)] border-2 border-[var(--color-lavender-dark)] rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm sm:text-base text-[var(--color-purple)] font-medium flex items-center gap-2 m-0">
            <InfoIcon size={20} className="text-[var(--color-blue)] shrink-0" />
            <span>
              <strong>¿Quieres conocer más?</strong> Pasa el cursor sobre cualquier tarjeta o
              logotipo para detener el carrusel y haz clic para ser dirigido a la plataforma aliada
              en una nueva pestaña.
            </span>
          </p>

          <span
            aria-live="polite"
            className="text-xs font-bold px-3 py-1 rounded-full bg-white text-[var(--color-purple)] border border-[var(--color-lavender-dark)] shrink-0 self-start sm:self-center"
          >
            {isAutoScrolling ? 'En movimiento' : 'Pausado'}
          </span>
        </div>

        {/* Carrusel horizontal con pausa automática en hover, foco o toque */}
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Aliados y tecnología que impulsan Pasito"
          tabIndex={0}
          onKeyDown={handleTrackKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          onFocus={() => setIsFocusWithin(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsFocusWithin(false);
            }
          }}
          className="flex gap-5 overflow-x-auto pb-4 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-turquoise)] rounded-2xl"
        >
          {PARTNERS.map((partner) => renderCard(partner, false))}
          {PARTNERS.map((partner) => renderCard(partner, true))}
        </div>

        <p className="text-xs sm:text-sm text-[var(--color-purple-light)] mt-2 m-0">
          También puedes usar los botones Pausar, Anterior y Siguiente, o navegar con las flechas del teclado.
        </p>
      </div>
    </section>
  );
}
