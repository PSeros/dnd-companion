import type { Edition } from '@dnd/domain';
import { BookMarked } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';

export function EditionBadge({ edition }: { readonly edition: Edition }) {
  const t = useTranslations('editions');
  return (
    <Badge variant="outline" className="gap-1.5 border-buff-border text-buff-foreground">
      <BookMarked aria-hidden />
      {t(edition)}
    </Badge>
  );
}
