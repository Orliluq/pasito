'use client';

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SkipLink } from "@/components/ui/SkipLink";
import { Footer } from "@/components/Footer";
import { HeartIcon } from "@/components/icons";
import { InstructionAudio } from "@/components/activity/InstructionAudio";

export default function Home() {
  return (
    <>
      <SkipLink />
      
      <div className="min-h-screen flex flex-col">
        {/* Header - Editorial style with purple structure */}
        <header className="py-5 px-4 md:px-8 border-b-2 border-[var(--color-purple)]">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              {/* Alpi mini logo with turquoise gradient */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-md overflow-hidden"
                aria-hidden="true"
              >
                <Image
                  src="/images/alpi.png"
                  alt="Alpi, tu guía amigable que te acompaña paso a paso."
                  width={48}
                  height={48}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[var(--color-purple)] m-0">
                  Pasito
                </h1>
                <p className="text-xs text-[var(--color-purple-light)] m-0 hidden sm:block">
                  Aprende paso a paso
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main content - Editorial lavender background */}
        <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-2xl w-full">
            <Card className="text-center fade-in">
              {/* Alpi Welcome */}
              <div className="mb-8 flex justify-center">
                <Image
                  src="/images/alpi.png"
                  alt="Alpi, tu guía amigable que te acompaña paso a paso."
                  width={320}
                  height={320}
                  loading="eager"
                  priority
                  className="w-56 h-56 md:w-64 md:h-64 object-contain"
                  />
              </div>
              
              {/* Title with editorial hierarchy */}
              <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-purple)] mb-4 leading-tight">
                Bienvenido a <span className="highlight-text">Pasito</span>
              </h2>
              
              {/* Tagline with turquoise accent */}
              <p className="text-xl md:text-2xl text-[var(--color-turquoise)] mb-6 leading-relaxed font-semibold">
                ¡Vamos pasito a pasito!
              </p>

              {/* Description with purple text */}
              <div className="mb-6 max-w-xl mx-auto accent-border pl-4">
                <p className="text-lg md:text-xl text-[var(--color-purple-light)] leading-relaxed">
                  Te guiaremos en cada paso del camino con instrucciones claras, 
                  visuales y fáciles de seguir. Puedes leer o escuchar cada instrucción.
                </p>
              </div>

              {/* Audio de bienvenida */}
              <div className="mb-8 max-w-xl mx-auto">
                <InstructionAudio
                  instructionId="welcome"
                  textFallback="Bienvenido a Pasito. Te ayudaremos paso a paso a practicar una inscripción a un curso gratuito. Es muy sencillo."
                />
              </div>

              {/* CTA Button - Turquoise for interaction */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/activity">
                  <Button
                    variant="primary"
                    size="lg"
                    className="min-w-[220px]"
                    aria-label="Comenzar el recorrido guiado"
                  >
                    Comenzar recorrido
                  </Button>
                </Link>
              </div>

              {/* Accessibility note with purple */}
              <div className="mt-8 pt-6 border-t-2 border-[var(--color-lavender-dark)]">
                <p className="text-base text-[var(--color-purple-light)] flex items-center justify-center gap-2">
                  <HeartIcon size={20} className="text-[var(--color-purple)]" />
                  Esta aplicación está diseñada para ser accesible. 
                  Puedes navegar con el teclado y usar lectores de pantalla.
                </p>
              </div>
            </Card>
          </div>
        </main>

        {/* Footer with editorial identity */}
        <Footer />
      </div>
    </>
  );
}
