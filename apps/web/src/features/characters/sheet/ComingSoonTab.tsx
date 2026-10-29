import { useTranslations } from 'next-intl';

/** Reiter, deren Inhalt mit einem späteren Schritt kommt (Inventar, Zauber) */
export function ComingSoonTab({ topic }: { readonly topic: 'spells' | 'inventory' }) {
  const t = useTranslations('characters.sheet.comingSoon');
  return <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">{t(topic)}</p>;
}
