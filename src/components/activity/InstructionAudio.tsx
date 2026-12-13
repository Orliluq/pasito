'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';

/**
 * InstructionAudio - Reproductor de audio accesible con Amazon Polly
 * 
 * Permite escuchar las instrucciones narradas con controles accesibles:
 * - Play/Pause/Stop
 * - Estados de carga y error
 * - Fallback a texto si falla audio
 * - Cache de audio ya generado en la sesión
 * - Navegación por teclado completa
 * - Anuncios para lectores de pantalla
 * 
 * IMPORTANTE:
 * - El audio NUNCA se reproduce automáticamente
 * - El texto siempre permanece visible
 * - El audio es complementario, no requerido para avanzar
 */

interface InstructionAudioProps {
  instructionId: string;
  textFallback: string;
  className?: string;
}

type AudioState = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export function InstructionAudio({
  instructionId,
  textFallback,
  className = '',
}: InstructionAudioProps) {
  const [audioState, setAudioState] = useState<AudioState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Limpiar al desmontar
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  /**
   * Solicitar audio al servidor
   */
  const fetchAudio = async () => {
    // Si ya tenemos el audio cacheado, usarlo
    if (audioUrl) {
      playAudio();
      return;
    }

    setAudioState('loading');
    setErrorMessage('');

    // Cancelar request anterior si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch('/api/speech', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ instructionId }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'No se pudo generar el audio');
      }

      const data = await response.json();

      if (!data.audio) {
        throw new Error('No se recibió audio del servidor');
      }

      // Cachear el audio
      setAudioUrl(data.audio);
      setAudioState('idle');

      // Reproducir inmediatamente
      setTimeout(() => playAudio(), 100);

    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        // Request cancelado, ignorar
        return;
      }

      console.error('[InstructionAudio] Fetch error:', error);
      
      setAudioState('error');
      setErrorMessage(
        error instanceof Error 
          ? error.message 
          : 'No se pudo cargar el audio'
      );
    }
  };

  /**
   * Reproducir audio (desde cache o nueva URL)
   */
  const playAudio = () => {
    if (!audioUrl) return;

    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      
      // Event listeners
      audioRef.current.addEventListener('play', () => {
        setAudioState('playing');
      });

      audioRef.current.addEventListener('pause', () => {
        setAudioState('paused');
      });

      audioRef.current.addEventListener('ended', () => {
        setAudioState('idle');
      });

      audioRef.current.addEventListener('error', () => {
        setAudioState('error');
        setErrorMessage('Error al reproducir el audio');
      });
    } else {
      audioRef.current.src = audioUrl;
    }

    audioRef.current.play().catch((error) => {
      console.error('[InstructionAudio] Play error:', error);
      setAudioState('error');
      setErrorMessage('No se pudo reproducir el audio');
    });
  };

  /**
   * Pausar audio
   */
  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  /**
   * Detener audio (pause + reset)
   */
  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setAudioState('idle');
    }
  };

  /**
   * Reintentar después de error
   */
  const retry = () => {
    setAudioState('idle');
    setErrorMessage('');
    setAudioUrl(null); // Limpiar cache
    fetchAudio();
  };

  /**
   * Manejar click en botón principal
   */
  const handleMainButtonClick = () => {
    if (audioState === 'idle' || audioState === 'paused') {
      if (audioUrl) {
        playAudio();
      } else {
        fetchAudio();
      }
    } else if (audioState === 'playing') {
      pauseAudio();
    }
  };

  // Etiquetas y textos accesibles
  const getMainButtonLabel = (): string => {
    switch (audioState) {
      case 'loading':
        return 'Cargando audio...';
      case 'playing':
        return 'Pausar audio';
      case 'paused':
        return 'Continuar audio';
      case 'error':
        return 'Error al cargar audio';
      default:
        return 'Escuchar instrucciones';
    }
  };

  const getMainButtonIcon = (): string => {
    switch (audioState) {
      case 'loading':
        return '⏳';
      case 'playing':
        return '⏸️';
      case 'paused':
        return '▶️';
      case 'error':
        return '⚠️';
      default:
        return '🔊';
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Controles de audio */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        {/* Botón principal: Play/Pause */}
        <Button
          onClick={handleMainButtonClick}
          disabled={audioState === 'loading'}
          variant="primary"
          size="md"
          className="flex items-center justify-center gap-2"
          aria-label={getMainButtonLabel()}
          aria-busy={audioState === 'loading'}
        >
          <span aria-hidden="true" className="text-xl">
            {getMainButtonIcon()}
          </span>
          <span>{getMainButtonLabel()}</span>
        </Button>

        {/* Botón Stop (solo visible cuando está playing o paused) */}
        {(audioState === 'playing' || audioState === 'paused') && (
          <Button
            onClick={stopAudio}
            variant="outline"
            size="md"
            aria-label="Detener audio"
            className="flex items-center justify-center gap-2"
          >
            <span aria-hidden="true">⏹️</span>
            <span>Detener</span>
          </Button>
        )}

        {/* Botón Reintentar (solo visible en error) */}
        {audioState === 'error' && (
          <Button
            onClick={retry}
            variant="outline"
            size="md"
            aria-label="Reintentar cargar audio"
            className="flex items-center justify-center gap-2"
          >
            <span aria-hidden="true">🔄</span>
            <span>Reintentar</span>
          </Button>
        )}
      </div>

      {/* Mensaje de estado para lectores de pantalla */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {audioState === 'loading' && 'Cargando audio, por favor espera.'}
        {audioState === 'playing' && 'Reproduciendo audio.'}
        {audioState === 'paused' && 'Audio pausado.'}
        {audioState === 'error' && `Error: ${errorMessage}`}
      </div>

      {/* Mensaje de error visible */}
      {audioState === 'error' && (
        <div
          role="alert"
          className="bg-red-50 border-2 border-red-300 rounded-lg p-3 text-sm text-red-800"
        >
          <p className="font-medium">No se pudo cargar el audio</p>
          <p className="mt-1">{errorMessage}</p>
          <p className="mt-2 text-xs">
            Puedes continuar leyendo las instrucciones escritas más abajo.
          </p>
        </div>
      )}

      {/* Recordatorio de texto fallback */}
      <div className="text-xs text-[var(--color-purple-light)] italic">
        💡 El audio es opcional. Todas las instrucciones están disponibles en texto.
      </div>
    </div>
  );
}
