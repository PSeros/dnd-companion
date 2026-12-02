import type { WikiPageView } from '@dnd/application';
import { splitWikilinks, wikilinkLabel } from '@dnd/domain';
import { Pencil } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { deleteWikiPageAction } from '../actions';
import type { WikiLinkTargets } from '../wikiLinkTargets';
import { editWikiPageHref } from '../wikiParams';
import type { AudienceMember } from './AudiencePicker';
import { AudienceMenu } from './AudienceMenu';
import { Backlinks } from './Backlinks';
import { DeleteWikiButton } from './DeleteWikiButton';
import { WikiImage } from './WikiImage';
import { WikiLink } from './WikiLink';
import { WikiMarkdown } from './WikiMarkdown';

/** Eine Seite zum Lesen. Bearbeiten beginnt erst mit dem Knopf. */
export async function WikiPageReader(props: {
  readonly campaignId: string;
  readonly page: WikiPageView;
  readonly targets: WikiLinkTargets;
  readonly members: readonly AudienceMember[];
  readonly gmUserId: string | null;
}) {
  const t = await getTranslations('wiki');
  const { page, campaignId, targets } = props;
  const target = { campaignId, pageId: page.id };
  const filled = page.properties.filter((property) => property.value !== '');
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="min-w-56 flex-1 text-2xl font-semibold">{page.title}</h1>
        <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">{page.type}</span>
        <AudienceMenu
          target={target}
          visibility={page.visibility}
          sharedWith={page.sharedWith}
          members={props.members}
          gmUserId={props.gmUserId}
          editable={page.canManage}
        />
        <Button asChild>
          <Link href={editWikiPageHref(campaignId, page.id) as Route}>
            <Pencil aria-hidden />
            {t('edit')}
          </Link>
        </Button>
      </div>
      <div className="flex flex-col items-start gap-4 xl:flex-row">
        <article aria-label={page.title} className="w-full min-w-0 flex-1 rounded-xl border bg-card p-4 sm:px-6">
          <WikiMarkdown campaignId={campaignId} targets={targets}>
            {page.body}
          </WikiMarkdown>
        </article>
        <aside className="flex w-full flex-col gap-4 rounded-xl border bg-card p-4 empty:hidden xl:w-64 xl:shrink-0">
          <WikiImage campaignId={campaignId} pageId={page.id} version={page.imageVersion} alt={page.title} />
          {filled.length > 0 && (
            <section aria-label={t('properties.title')} className="flex flex-col gap-2">
              <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {t('properties.title')}
              </h2>
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                {filled.map((property) => (
                  <div key={property.key} className="contents">
                    <dt className="text-muted-foreground">{property.key}</dt>
                    <dd className="min-w-0 break-words">
                      {splitWikilinks(property.value).map((part, index) =>
                        typeof part === 'string' ? (
                          <span key={index}>{part}</span>
                        ) : (
                          <WikiLink key={index} campaignId={campaignId} targets={targets} title={part.target}>
                            {wikilinkLabel(part)}
                          </WikiLink>
                        ),
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <Backlinks campaignId={campaignId} pages={page.backlinks} sessions={page.sessionBacklinks} />
          {page.canManage && (
            <DeleteWikiButton label={t('delete.action')} action={deleteWikiPageAction.bind(null, target)} />
          )}
        </aside>
      </div>
    </div>
  );
}
