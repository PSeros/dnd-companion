import { NewWikiPageForm } from '@/features/wiki/components/NewWikiPageForm';
import { loadWikiTemplates } from '@/features/wiki/loadWiki';

export default async function NewWikiPage(props: {
  readonly params: Promise<{ campaignId: string }>;
  readonly searchParams: Promise<{ title?: string | string[] }>;
}) {
  const [{ campaignId }, { title }] = await Promise.all([props.params, props.searchParams]);
  const templates = await loadWikiTemplates(campaignId);
  return (
    <NewWikiPageForm
      campaignId={campaignId}
      templates={templates}
      initialTitle={typeof title === 'string' ? title : ''}
    />
  );
}
