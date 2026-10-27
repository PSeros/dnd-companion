import type { Edition } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';

export function EditionBadge({ edition }: { readonly edition: Edition }) {
  const t = useTranslations('editions');
  return <Badge variant="outline">{t(edition)}</Badge>;
}
