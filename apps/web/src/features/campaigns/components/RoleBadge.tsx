import type { CampaignRole } from '@dnd/domain';
import { Crown, Eye, ShieldCheck, UserRound, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const ROLE_ICONS: Readonly<Record<CampaignRole, LucideIcon>> = {
  gm: Crown,
  co_gm: ShieldCheck,
  player: UserRound,
  spectator: Eye,
};

export function RoleBadge({ role, className }: { readonly role: CampaignRole; readonly className?: string }) {
  const t = useTranslations('roles');
  const Icon = ROLE_ICONS[role];
  const leading = role === 'gm' || role === 'co_gm';
  return (
    <Badge
      variant={leading ? 'default' : 'secondary'}
      className={cn('gap-1.5', !leading && 'bg-muted text-foreground', className)}
    >
      <Icon aria-hidden />
      {t(role)}
    </Badge>
  );
}

export function RoleIcon({ role, className }: { readonly role: CampaignRole; readonly className?: string }) {
  const Icon = ROLE_ICONS[role];
  return <Icon aria-hidden className={className} />;
}
