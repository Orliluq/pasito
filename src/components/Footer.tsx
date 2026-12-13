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
    <footer className="py-8 px-4 mt-auto border-t-2 border-[var(--color-purple)] bg-white">
      <div className="max-w-4xl mx-auto">

        {/* Main content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">

          {/* Left: Brand */}
          <div className="flex items-center gap-3">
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

            <div className="text-left">
              <p className="font-bold text-[var(--color-purple)] text-lg m-0">
                Pasito
              </p>
              <p className="text-xs text-[var(--color-purple-light)] m-0">
                Aprende paso a paso
              </p>
            </div>
          </div>

          {/* Right: Developer credit */}
          <div className="text-center md:text-right">
            <p className="text-sm text-[var(--color-purple-light)] mb-1">
              Desarrollado por{" "}
              <Link
                href="https://www.linkedin.com/in/orlibetdungonzalez/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--color-turquoise)] hover:text-[var(--color-turquoise-dark)] transition-colors"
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