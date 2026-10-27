import type { CampaignRole } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';

export function RoleBadge({ role }: { readonly role: CampaignRole }) {
  const t = useTranslations('roles');
  return <Badge variant={role === 'gm' || role === 'co_gm' ? 'default' : 'secondary'}>{t(role)}</Badge>;
}
