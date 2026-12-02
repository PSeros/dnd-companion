import type { PlaySessionView, WikiPageSummary } from '@dnd/application';
import { Pencil } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { DeleteWikiButton } from '../../wiki/components/DeleteWikiButton';
import type { AudienceMember } from '../../wiki/components/AudiencePicker';
import { WikiMarkdown } from '../../wiki/components/WikiMarkdown';
import type { WikiLinkTargets } from '../../wiki/wikiLinkTargets';
import { deletePlaySessionAction } from '../actions';
import { formatPlayedOn } from '../sessionFormat';
import { editPlaySessionHref } from '../sessionParams';
import { Contributions } from './Contributions';

export async function SessionReader(props: {
  readonly campaignId: string;
  readonly session: PlaySessionView;
  readonly targets: WikiLinkTargets;
  readonly pages: readonly WikiPageSummary[];
  readonly members: readonly AudienceMember[];
  readonly gmUserId: string | null;
  readonly canWriteSecrets: boolean;
}) {
  const t = await getTranslations('sessions');
  const { session, campaignId, targets } = props;
  const present = session.heroes.filter((hero) => session.heroIds.includes(hero.id));
  const target = { campaignId, sessionId: session.id };
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="min-w-56 flex-1 text-2xl font-semibold">
          {session.title === ''
            ? t('name', { number: session.number })
            : t('nameWithTitle', { number: session.number, title: session.title })}
        </h1>
        {session.canDelete && (
          <DeleteWikiButton label={t('delete')} action={deletePlaySessionAction.bind(null, target)} />
        )}
        <Button asChild>
          <Link href={editPlaySessionHref(campaignId, session.id) as Route}>
            <Pencil aria-hidden />
            {t('contribution.edit')}
          </Link>
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <span>{formatPlayedOn(session.playedOn)}</span>
        {session.inGameDay !== '' && <span>· {t('inGameDay', { day: session.inGameDay })}</span>}
        {present.map((hero) => (
          <span key={hero.id} className="rounded-full border px-2.5 py-0.5 text-xs">
            {hero.name}
          </span>
        ))}
      </div>
      {session.recap !== '' && (
        <section aria-label={t('recap')} className="rounded-xl border border-buff-border bg-card p-4 sm:px-6">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-secondary-foreground uppercase">
            {t('recap')}
          </h2>
          <WikiMarkdown campaignId={campaignId} targets={targets}>
            {session.recap}
          </WikiMarkdown>
        </section>
      )}
      {session.report !== '' && (
        <section aria-label={t('report')} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{t('report')}</h2>
          <WikiMarkdown campaignId={campaignId} targets={targets}>
            {session.report}
          </WikiMarkdown>
        </section>
      )}
      <Contributions
        campaignId={campaignId}
        sessionId={session.id}
        contributions={session.contributions}
        targets={targets}
        pages={props.pages}
        members={props.members}
        gmUserId={props.gmUserId}
        canWriteSecrets={props.canWriteSecrets}
      />
    </div>
  );
}
