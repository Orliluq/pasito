'use client';

import Image from 'next/image';

/**
 * Alpi - El compañero alpaca de Pasito
 *
 * No es solo una mascota decorativa. Alpi aparece en momentos importantes:
 * - Al comenzar el recorrido
 * - Cuando alguien completa un paso
 * - Cuando necesita ayuda o ánimo
 */

interface AlpiProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  mood?: 'happy' | 'excited' | 'curious' | 'proud';
  animate?: boolean;
  message?: string;
  className?: string;
}

export function Alpi({
  size = 'md',
  mood = 'happy',
  animate = true,
  message,
  className = ''
}: AlpiProps) {

  // Size mappings (para el contenedor y la imagen)
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
    xl: 'w-40 h-40',
  };

  const imageSizes = {
    sm: 64,
    md: 96,
    lg: 128,
    xl: 160,
  };

  // Background gradients by mood
  const moodGradients = {
    happy: 'gradient-turquoise',
    excited: 'gradient-yellow',
    curious: 'gradient-turquoise',
    proud: 'gradient-purple',
  };

  const animationClass = animate ? 'alpi-float' : '';

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      {/* Alpi */}
      <div
        className={`
          ${sizeClasses[size]}
          ${moodGradients[mood]}
          ${animationClass}
          rounded-full
          flex items-center justify-center
          shadow-md
          border-4 border-white
          overflow-hidden
          p-2
        `}
        role="img"
        aria-label={
          message
            ? `Alpi, tu compañero alpaca, está ${mood === 'happy' ? 'feliz' : mood === 'excited' ? 'emocionado' : mood === 'curious' ? 'curioso' : 'orgulloso'} y te dice: ${message}`
            : `Alpi, tu compañero alpaca, está ${mood === 'happy' ? 'feliz' : mood === 'excited' ? 'emocionado' : mood === 'curious' ? 'curioso' : 'orgulloso'}`
        }
      >
        <Image
          src="/images/icon.png"
          alt=""
          width={imageSizes[size]}
          height={imageSizes[size]}
          quality={90}
          sizes={`${imageSizes[size]}px`}
          className="w-full h-full object-contain"
          priority={size === 'xl'}
        />
      </div>

      {/* Optional message bubble - Editorial style with yellow accent */}
      {message && (
        <div
          className="
            bg-white
            rounded-2xl
            shadow-lg
            px-5 py-3
            max-w-xs
            relative
            border-2 border-[var(--color-yellow)]
          "
          aria-hidden="true"
        >
          {/* Speech bubble pointer */}
          <div
            className="
              absolute
              -top-2
              left-1/2
              transform
              -translate-x-1/2
              w-0 h-0
              border-l-8 border-l-transparent
              border-r-8 border-r-transparent
              border-b-8 border-b-white
            "
            aria-hidden="true"
          />

          <p className="text-base md:text-lg text-[var(--color-purple)] font-medium text-center leading-relaxed m-0">
            {message}
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * AlpiWelcome - Alpi dando la bienvenida
 */
export function AlpiWelcome() {
  return (
    <Alpi
      size="xl"
      mood="happy"
      animate={true}
      message="¡Hola! Soy Alpi y te acompañaré en cada paso."
    />
  );
}

/**
 * AlpiSuccess - Alpi celebrando un logro
 */
export function AlpiSuccess() {
  return (
    <Alpi
      size="lg"
      mood="proud"
      animate={true}
      message="¡Muy bien! Has completado este paso."
    />
  );
}

/**
 * AlpiEncouragement - Alpi dando ánimos
 */
export function AlpiEncouragement() {
  return (
    <Alpi
      size="md"
      mood="curious"
      animate={true}
      message="No te preocupes, vamos juntos."
    />
  );
}
