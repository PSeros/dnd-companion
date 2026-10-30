import type { CharacterSummary } from '@dnd/application';
import { UserRound } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { portraitUrl } from '../sheet/portraitUrl';

/** Das Charakterbild, das sein Elternteil ausfüllt; ohne Bild eine Silhouette */
export function PortraitImage(props: {
  readonly character: Pick<CharacterSummary, 'id' | 'portraitVersion'>;
  readonly alt: string;
  readonly iconClassName?: string;
}) {
  const url = portraitUrl(props.character);
  if (url === null) {
    return (
      <UserRound
        aria-hidden
        strokeWidth={1}
        className={cn('absolute inset-0 m-auto size-24 text-buff-border', props.iconClassName)}
      />
    );
  }
  return <Image src={url} alt={props.alt} fill unoptimized className="object-cover" />;
}
