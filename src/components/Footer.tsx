import Link from "next/link";
import Image from "next/image";

/**
 * Footer - Pasito editorial identity by Orli Dum
 *
 * Refleja la identidad creativa personal del desarrollador,
 * no un template genérico de SaaS.
 */

export function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 mt-auto border-t-2 border-[var(--color-purple)] bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Main content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">

          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center shadow-md overflow-hidden shrink-0"
              aria-hidden="true"
            >
              <Image
                src="/images/alpi.png"
                alt=""
                width={48}
                height={48}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="text-left">
              <p className="font-bold text-[var(--color-purple)] text-lg m-0">
                Pasito
              </p>
              <p className="text-xs text-[var(--color-purple-light)] m-0">
                Tecnología que acompaña, no que excluye.
              </p>
            </div>
          </div>

          {/* Center: Internal Navigation */}
          <nav aria-label="Navegación del pie de página" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/"
              className="text-sm font-semibold text-[var(--color-purple)] hover:text-[var(--color-blue)]  py-1.5 px-2 rounded-lg min-h-[44px] inline-flex items-center"
            >
              Inicio
            </Link>
            <Link
              href="/guides"
              className="text-sm font-semibold text-[var(--color-purple)] hover:text-[var(--color-blue)]  py-1.5 px-2 rounded-lg min-h-[44px] inline-flex items-center"
            >
              Guías
            </Link>
            <Link
              href="/activity"
              className="text-sm font-semibold text-[var(--color-purple)] hover:text-[var(--color-blue)]  py-1.5 px-2 rounded-lg min-h-[44px] inline-flex items-center"
            >
              Comenzar recorrido
            </Link>
            <Link
              href="/contacto"
              className="text-sm font-bold text-[var(--color-blue)] hover:text-[var(--color-purple)]  py-1.5 px-3 rounded-lg bg-[var(--color-lavender)] min-h-[44px] inline-flex items-center"
            >
              Contacto
            </Link>
          </nav>

          {/* Right: Developer credit */}
          <div className="text-center md:text-right">
            <p className="text-sm text-[var(--color-purple-light)] mb-1">
              Desarrollado por{" "}
              <Link
                href="https://www.linkedin.com/in/orlibetdungonzalez/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--color-blue)] hover:text-[var(--color-purple)] transition-colors"
              >
                Orli Dum
              </Link>
            </p>

            <p className="text-xs text-[var(--color-purple-light)] italic m-0">
              Code with heart — Create with soul.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--color-lavender-dark)] my-4" />

        {/* Bottom: Legal & Context */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--color-purple-light)]">
          <p className="m-0">
            © 2026 Pasito. Todos los derechos reservados.
          </p>

          <p className="m-0">
            Hackathon AWS · Código Facilito
          </p>
        </div>

      </div>
    </footer>
  );
}
