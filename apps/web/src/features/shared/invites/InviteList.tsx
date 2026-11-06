import type { InviteView } from '@dnd/application';
import type { InviteStatus } from '@dnd/domain';
import { Ban, CheckCircle2, CircleSlash, Clock, Hourglass, Users, type LucideIcon } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import type { FormState } from '../formState';
import { CopyLinkButton } from './CopyLinkButton';
import { RevokeInviteButton } from './RevokeInviteButton';

const STATUS_ICONS: Readonly<Record<InviteStatus, LucideIcon>> = {
  usable: CheckCircle2,
  expired: Clock,
  exhausted: CircleSlash,
  revoked: Ban,
};

type RevokeAction = (previous: FormState) => Promise<FormState>;

export function InviteList(props: {
  readonly invites: readonly InviteView[];
  readonly urlFor: (invite: InviteView) => string;
  readonly revokeActionFor: (invite: InviteView) => RevokeAction;
}) {
  const t = useTranslations('campaigns.invites');
  if (props.invites.length === 0) {
    return <p className="text-sm text-muted-foreground">{t('empty')}</p>;
  }
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {props.invites.map((invite) => (
        <InviteRow
          key={invite.token}
          invite={invite}
          url={props.urlFor(invite)}
          revokeAction={props.revokeActionFor(invite)}
        />
      ))}
    </ul>
  );
}

function InviteRow(props: { readonly invite: InviteView; readonly url: string; readonly revokeAction: RevokeAction }) {
  const t = useTranslations('campaigns.invites');
  const format = useFormatter();
  const { invite } = props;
  const StatusIcon = STATUS_ICONS[invite.status];
  return (
    <li className="space-y-3 px-4 py-4 sm:px-5" data-testid="invite-row">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <Badge variant={invite.status === 'usable' ? 'default' : 'secondary'} className="gap-1.5">
          <StatusIcon aria-hidden />
          {t(`status.${invite.status}`)}
        </Badge>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Users aria-hidden className="size-4" />
          {invite.maxUses === null
            ? t('usageUnlimited', { uses: invite.uses })
            : t('usage', { uses: invite.uses, max: invite.maxUses })}
        </span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Hourglass aria-hidden className="size-4" />
          {invite.expiresAt === null
            ? t('neverExpires')
            : t('expires', { date: format.dateTime(invite.expiresAt, { dateStyle: 'medium', timeStyle: 'short' }) })}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Input
          readOnly
          value={props.url}
          aria-label="Einladungslink"
          className="min-w-0 flex-1 basis-full font-mono text-xs sm:basis-auto"
        />
        <CopyLinkButton url={props.url} />
        <RevokeInviteButton action={props.revokeAction} />
      </div>
    </li>
  );
}
