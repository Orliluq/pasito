import { FormData } from '@/types/activity';
import { Button } from '@/components/ui/Button';
import { EditIcon, LockIcon } from '@/components/icons';

/**
 * ReviewSummary - Resumen de información para revisión
 * 
 * Muestra los datos ingresados y permite editarlos.
 */

interface ReviewSummaryProps {
  formData: FormData;
  onEdit: () => void;
}

export function ReviewSummary({ formData, onEdit }: ReviewSummaryProps) {
  return (
    <div className="space-y-6">
      {/* Recordatorio de datos ficticios */}
      <div 
        className="bg-[var(--color-lavender-dark)] border-2 border-[var(--color-purple-light)] rounded-xl p-4 flex items-start gap-3"
        role="note"
      >
        <LockIcon size={24} className="text-[var(--color-purple)] flex-shrink-0 mt-0.5" />
        <p className="text-sm md:text-base text-[var(--color-purple)] font-medium">
          <strong>Recordatorio:</strong> Estos datos son ficticios y no se guardarán.
        </p>
      </div>

      {/* Datos ingresados */}
      <div className="space-y-4">
        {/* Nombre */}
        <div className="bg-white border-2 border-[var(--color-lavender-dark)] rounded-xl p-4">
          <dt className="text-sm font-semibold text-[var(--color-purple-light)] uppercase tracking-wide mb-1">
            Nombre completo
          </dt>
          <dd className="text-xl md:text-2xl font-bold text-[var(--color-purple)]">
            {formData.name}
          </dd>
        </div>

        {/* Email */}
        <div className="bg-white border-2 border-[var(--color-lavender-dark)] rounded-xl p-4">
          <dt className="text-sm font-semibold text-[var(--color-purple-light)] uppercase tracking-wide mb-1">
            Correo electrónico
          </dt>
          <dd className="text-xl md:text-2xl font-bold text-[var(--color-purple)] break-all">
            {formData.email}
          </dd>
        </div>
      </div>

      {/* Botón para editar */}
      <div className="flex justify-center pt-4">
        <Button
          variant="outline"
          size="md"
          onClick={onEdit}
          aria-label="Editar información ingresada"
          className="flex items-center gap-2"
        >
          <EditIcon size={20} />
          Editar información
        </Button>
      </div>
    </div>
  );
}
