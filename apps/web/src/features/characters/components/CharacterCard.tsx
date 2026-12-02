import type { CharacterSummary } from '@dnd/application';
import { UserRound } from 'lucide-react';
import type { Route } from 'next';
import Image from 'next/image';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { characterLine } from '../characterLabels';
import { portraitUrl } from '../sheet/portraitUrl';

export function CharacterCard({ character }: { readonly character: CharacterSummary }) {
  const t = useTranslations();
  const url = portraitUrl(character);
  return (
    <Link
      href={`/characters/${character.id}` as Route}
      className="flex items-center gap-4 rounded-xl border bg-card p-4 transition-colors hover:border-primary/50"
    >
      <span className="relative flex h-20 w-15 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-buff-border bg-secondary">
        {url === null ? (
          <UserRound aria-hidden className="size-7 text-buff-foreground" />
        ) : (
          <Image src={url} alt="" fill unoptimized className="object-cover" />
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-lg font-semibold text-heading">{character.name}</span>
        <span className="block truncate text-sm text-muted-foreground">{characterLine(character)}</span>
        <span className="mt-1 inline-block rounded border border-input px-1 text-[10px] text-muted-foreground">
          {t(`editions.${character.edition}`)}
        </span>
      </span>
    </Link>
  );
}
