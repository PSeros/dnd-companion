import type { InviteView } from '@dnd/application';
import { useFormatter, useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CopyLinkButton } from './CopyLinkButton';
import { RevokeInviteButton } from './RevokeInviteButton';

export function InviteList(props: {
  readonly campaignId: string;
  readonly invites: readonly InviteView[];
  readonly baseUrl: string;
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
          campaignId={props.campaignId}
          invite={invite}
          url={`${props.baseUrl}/invite/${invite.token}`}
        />
      ))}
    </ul>
  );
}

function InviteRow(props: { readonly campaignId: string; readonly invite: InviteView; readonly url: string }) {
  const t = useTranslations();
  const format = useFormatter();
  const { invite } = props;
  return (
    <li className="space-y-3 p-4" data-testid="invite-row">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Badge variant={invite.status === 'usable' ? 'default' : 'secondary'}>
          {t(`campaigns.invites.status.${invite.status}`)}
        </Badge>
        <span>{t(`roles.${invite.role}`)}</span>
        <span className="text-muted-foreground">
          ·{' '}
          {invite.maxUses === null
            ? t('campaigns.invites.usageUnlimited', { uses: invite.uses })
            : t('campaigns.invites.usage', { uses: invite.uses, max: invite.maxUses })}
        </span>
        <span className="text-muted-foreground">
          ·{' '}
          {invite.expiresAt === null
            ? t('campaigns.invites.neverExpires')
            : t('campaigns.invites.expires', {
                date: format.dateTime(invite.expiresAt, { dateStyle: 'medium', timeStyle: 'short' }),
              })}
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
        <RevokeInviteButton campaignId={props.campaignId} token={invite.token} />
      </div>
    </li>
  );
}
