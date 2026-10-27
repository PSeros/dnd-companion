import type { CampaignMemberView, CampaignOverview } from '@dnd/application';
import { useFormatter, useTranslations } from 'next-intl';
import { RemoveMemberButton } from './RemoveMemberButton';
import { RoleBadge } from './RoleBadge';
import { RoleSelectForm } from './RoleSelectForm';

export function MemberList({ overview }: { readonly overview: CampaignOverview }) {
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {overview.members.map((member) => (
        <MemberRow key={member.userId} overview={overview} member={member} />
      ))}
    </ul>
  );
}

function MemberRow({ overview, member }: { readonly overview: CampaignOverview; readonly member: CampaignMemberView }) {
  const t = useTranslations('campaigns.members');
  const format = useFormatter();
  const name = member.displayName ?? t('unknownUser');
  return (
    <li className="flex flex-wrap items-center gap-3 p-4" data-testid="member-row">
      <div className="min-w-0 flex-1">
        <p className="font-medium">
          {name}
          {member.isViewer && <span className="ml-1 text-muted-foreground">({t('you')})</span>}
        </p>
        <p className="text-xs text-muted-foreground">
          {t('joined', { date: format.dateTime(member.joinedAt, { dateStyle: 'medium' }) })}
        </p>
      </div>
      {member.canChangeRole && member.role !== 'gm' ? (
        <RoleSelectForm
          campaignId={overview.id}
          memberId={member.userId}
          memberName={name}
          currentRole={member.role}
          assignableRoles={overview.assignableRoles}
        />
      ) : (
        <RoleBadge role={member.role} />
      )}
      {member.canRemove && (
        <RemoveMemberButton campaignId={overview.id} memberId={member.userId} isViewer={member.isViewer} />
      )}
    </li>
  );
}
