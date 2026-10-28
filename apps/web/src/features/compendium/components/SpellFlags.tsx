import { Brain, Flame } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

/** Kompakte Symbole für Ritual und Konzentration – mit Tooltip für die Bedeutung. */
export function SpellFlags({ ritual, concentration }: { readonly ritual: boolean; readonly concentration: boolean }) {
  const t = useTranslations('spells');
  return (
    <span className="flex items-center gap-1.5">
      {concentration && <Flag label={t('concentration')} icon={<Brain aria-hidden className="size-4" />} />}
      {ritual && <Flag label={t('ritual')} icon={<Flame aria-hidden className="size-4" />} />}
    </span>
  );
}

function Flag({ label, icon }: { readonly label: string; readonly icon: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span role="img" aria-label={label} className="text-buff-foreground">
          {icon}
        </span>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
