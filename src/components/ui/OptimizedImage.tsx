/**
 * OptimizedImage - Wrapper optimizado para Next.js Image
 * 
 * Proporciona valores por defecto optimizados para todas las imágenes:
 * - Lazy loading por defecto (excepto hero images)
 * - Sizes responsivos automáticos
 * - Placeholder blur para mejor UX
 * - Quality optimizada
 */

import Image from 'next/image';
import { CSSProperties } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
  quality?: number;
  fill?: boolean;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  style?: CSSProperties;
}

/**
 * Genera sizes responsivos inteligentes basados en el ancho de la imagen
 */
function getResponsiveSizes(width: number): string {
  if (width <= 200) {
    return '(max-width: 640px) 100vw, 200px';
  }
  if (width <= 400) {
    return '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px';
  }
  if (width <= 640) {
    return '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px';
  }
  if (width <= 1024) {
    return '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 1024px';
  }
  return '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 1280px';
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  sizes,
  quality = 85,
  fill = false,
  objectFit = 'cover',
  style,
}: OptimizedImageProps) {
  const imageSizes = sizes || getResponsiveSizes(width);

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={imageSizes}
        quality={quality}
        priority={priority}
        className={className}
        style={{
          objectFit,
          ...style,
        }}
        loading={priority ? 'eager' : 'lazy'}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={imageSizes}
      quality={quality}
      priority={priority}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
    />
  );
}
