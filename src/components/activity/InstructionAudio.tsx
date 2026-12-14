'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import {
  VolumeIcon,
  LoadingIcon,
  PauseIcon,
  PlayIcon,
  StopIcon,
  RefreshIcon,
  LightbulbIcon,
  AlertIcon
} from '@/components/icons';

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
  className?: string;
}

type AudioState = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export function InstructionAudio({
  instructionId,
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
        let errorData;
        try {
          errorData = await response.json();
        } catch {
          errorData = { error: 'Error desconocido del servidor' };
        }

        // Log detallado para debugging
        console.error('[InstructionAudio] Server error:', {
          status: response.status,
          statusText: response.statusText,
          error: errorData,
        });

        // Crear mensaje de error descriptivo
        const errorMsg = errorData.message || errorData.error || 'No se pudo generar el audio';
        const isCredentialsError =
          errorMsg.includes('credentials') ||
          errorMsg.includes('AWS') ||
          errorMsg.includes('security token') ||
          errorMsg.includes('invalid') ||
          errorMsg.includes('expired');

        // Usar mensaje simplificado para usuarios finales, técnico para desarrolladores
        const userMessage = isCredentialsError
          ? 'No se pudo cargar el audio en este momento. El audio no es necesario para continuar.'
          : errorMsg;

        throw new Error(userMessage);
      }

      const data = await response.json();

      if (!data.audio) {
        throw new Error('No se recibió audio del servidor');
      }

      // Cachear el audio
      setAudioUrl(data.audio);

      // Crear y reproducir el audio inmediatamente
      if (!audioRef.current) {
        audioRef.current = new Audio(data.audio);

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
        audioRef.current.src = data.audio;
      }

      // Reproducir inmediatamente y el evento 'play' actualizará el estado
      audioRef.current.play().catch((error) => {
        console.error('[InstructionAudio] Play error:', error);
        setAudioState('error');
        setErrorMessage('No se pudo reproducir el audio');
      });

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

  // Componente del ícono según el estado
  const getMainButtonIcon = () => {
    switch (audioState) {
      case 'loading':
        return <LoadingIcon size={20} />;
      case 'playing':
        return <PauseIcon size={20} />;
      case 'paused':
        return <PlayIcon size={20} />;
      case 'error':
        return <AlertIcon size={20} />;
      default:
        return <VolumeIcon size={20} />;
    }
  };

  return (
  <div className={`w-full max-w-xl mx-auto flex flex-col items-center gap-3 ${className}`}>

    {/* Controles de audio */}
    <div className="w-full flex flex-col sm:flex-row flex-wrap gap-3 items-center justify-center">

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
        {getMainButtonIcon()}
        <span className="pointer-events-none">
          {getMainButtonLabel()}
        </span>
      </Button>

      {/* Botón Stop */}
      {(audioState === 'playing' || audioState === 'paused') && (
        <Button
          onClick={stopAudio}
          variant="outline"
          size="md"
          aria-label="Detener audio"
          className="flex items-center justify-center gap-2"
        >
          <StopIcon size={20} />
          <span className="pointer-events-none">Detener</span>
        </Button>
      )}

      {/* Botón Reintentar */}
      {audioState === 'error' && (
        <Button
          onClick={retry}
          variant="outline"
          size="md"
          aria-label="Reintentar cargar audio"
          className="flex items-center justify-center gap-2"
        >
          <RefreshIcon size={20} />
          <span className="pointer-events-none">Reintentar</span>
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
      {audioState === 'error' && `Error al cargar audio: ${errorMessage}`}
    </div>

    {/* Mensaje de error visible */}
    {audioState === 'error' && (
      <div
        role="alert"
        className="w-full bg-red-50 border-2 border-red-300 rounded-lg p-3 text-sm text-red-800"
      >
        <p className="font-medium flex items-center gap-2">
          <AlertIcon size={16} />
          No se pudo cargar el audio
        </p>

        <p className="mt-1">{errorMessage}</p>

        <p className="mt-2 text-xs">
          El audio es opcional. Puedes continuar leyendo las instrucciones en texto.
        </p>
      </div>
    )}

    {/* Recordatorio de texto fallback */}
    <div className="w-full text-xs text-[var(--color-purple-light)] italic flex items-center justify-center gap-2 text-center">
      <LightbulbIcon size={16} />
      <span>
        El audio es opcional. Todas las instrucciones están disponibles en texto.
      </span>
    </div>

  </div>
)}
