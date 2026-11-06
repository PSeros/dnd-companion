'use client';

import type { SessionContributionView, WikiPageSummary } from '@dnd/application';
import { Pencil, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MemberAvatar } from '@/features/campaigns/components/MemberAvatar';
import { type AudienceMember, AudienceTag } from '../../wiki/components/AudiencePicker';
import { DeleteWikiButton } from '../../wiki/components/DeleteWikiButton';
import { WikiMarkdown } from '../../wiki/components/WikiMarkdown';
import type { WikiLinkTargets } from '../../wiki/wikiLinkTargets';
import { deleteContributionAction } from '../actions';
import { ContributionForm } from './ContributionForm';

interface ContributionsContext {
  readonly campaignId: string;
  readonly sessionId: string;
  readonly pages: readonly WikiPageSummary[];
  readonly targets: WikiLinkTargets;
  readonly members: readonly AudienceMember[];
  readonly gmUserId: string | null;
  readonly canWriteSecrets: boolean;
}

export function Contributions(
  props: ContributionsContext & { readonly contributions: readonly SessionContributionView[] },
) {
  const t = useTranslations('sessions');
  const [writing, setWriting] = useState(false);
  return (
    <section aria-label={t('contributions')} className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold">{t('contributions')}</h2>
      {props.contributions.map((contribution) => (
        <ContributionCard key={contribution.id} context={props} contribution={contribution} />
      ))}
      {writing ? (
        <ContributionForm context={props} existing={null} onDone={() => setWriting(false)} />
      ) : (
        <div>
          <Button type="button" variant="outline" onClick={() => setWriting(true)}>
            <Plus aria-hidden />
            {t('contribution.write')}
          </Button>
        </div>
      )}
    </section>
  );
}

function ContributionCard(props: {
  readonly context: ContributionsContext;
  readonly contribution: SessionContributionView;
}) {
  const t = useTranslations('sessions.contribution');
  const { context, contribution } = props;
  const [editing, setEditing] = useState(false);
  if (editing) {
    return <ContributionForm context={context} existing={contribution} onDone={() => setEditing(false)} />;
  }
  const name = contribution.authorName ?? t('unknownAuthor');
  const target = { campaignId: context.campaignId, sessionId: context.sessionId, contributionId: contribution.id };
  return (
    <article aria-label={name} className="flex gap-3 rounded-xl border bg-card p-3">
      <MemberAvatar name={name} className="size-8" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <strong className="text-heading">{name}</strong>
          <AudienceTag
            value={{ visibility: contribution.visibility, sharedWith: contribution.sharedWith }}
            gmUserId={context.gmUserId}
          />
          <span className="ml-auto flex items-center gap-1">
            {contribution.canEdit && (
              <Button type="button" variant="ghost" size="icon" aria-label={t('edit')} onClick={() => setEditing(true)}>
                <Pencil aria-hidden />
              </Button>
            )}
            {contribution.canDelete && (
              <DeleteWikiButton iconOnly label={t('delete')} action={() => deleteContributionAction(target)} />
            )}
          </span>
        </div>
        <WikiMarkdown campaignId={context.campaignId} targets={context.targets}>
          {contribution.body}
        </WikiMarkdown>
      </div>
    </article>
  );
}
