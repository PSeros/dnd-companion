import type { SpellcastingProgression } from '@dnd/domain';
import { Dot, Handshake, type LucideIcon, Sparkle, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

/** Volle Magie funkelt, halbe hat einen Funken; Paktmagie beruht auf einem Handel mit dem Schutzherrn. */
const PROGRESSION_ICONS: Readonly<Record<SpellcastingProgression, LucideIcon>> = {
  full: Sparkles,
  half: Sparkle,
  third: Dot,
  pact: Handshake,
};

export function ProgressionBadge({ progression }: { readonly progression: SpellcastingProgression }) {
  const t = useTranslations('characterClasses');
  const Icon = PROGRESSION_ICONS[progression];
  return (
    <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-buff-border px-2 py-0.5 text-xs text-buff-foreground">
      <Icon aria-hidden className="size-3" />
      {t(`progressions.${progression}`)}
    </span>
  );
}
