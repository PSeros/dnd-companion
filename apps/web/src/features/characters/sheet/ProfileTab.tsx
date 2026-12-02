import type { CharacterView } from '@dnd/application';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { AssignCharacterForm } from '../components/AssignCharacterForm';
import { LeaveCampaignButton, ProfileForm } from './ProfileForms';

export interface ProfileTabInput {
  /** Abenteuer, in denen der Besitzer mitspielt und deren Regelversion passt */
  readonly campaigns: readonly { readonly id: string; readonly name: string }[];
}

/** Wo der Charakter spielt und was die Gruppe von ihm sieht; die Spielleitung liest nur. */
export function ProfileTab(props: { readonly view: CharacterView; readonly input: ProfileTabInput | null }) {
  const t = useTranslations('characters.sheet.profile');
  const { view } = props;
  const { character } = view;
  return (
    <div className="max-w-3xl space-y-6">
      <section
        aria-label={t('campaign')}
        className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border bg-card p-4"
      >
        <CampaignState view={view} input={props.input} />
      </section>
      <section aria-labelledby="public-profile" className="space-y-2">
        <h2 id="public-profile" className="text-lg font-semibold">
          {t('title')}
        </h2>
        {view.access === 'owner' && <p className="text-sm text-muted-foreground">{t('hint')}</p>}
        {view.access === 'owner' && <ProfileForm characterId={character.id} profile={character.profile} />}
        {view.access !== 'owner' &&
          (character.profile === '' ? (
            <p className="text-muted-foreground">{t('empty')}</p>
          ) : (
            <Markdown>{character.profile}</Markdown>
          ))}
      </section>
    </div>
  );
}

function CampaignState(props: { readonly view: CharacterView; readonly input: ProfileTabInput | null }) {
  const t = useTranslations('characters.sheet.profile');
  const { view } = props;
  if (view.campaign !== null) {
    return (
      <>
        <span className="text-sm text-muted-foreground">{t('playsIn')}</span>
        <Link
          href={`/campaigns/${view.campaign.id}/heroes` as Route}
          className="font-semibold text-buff-foreground underline-offset-4 hover:underline"
        >
          {view.campaign.name}
        </Link>
        {view.access === 'owner' && <LeaveCampaignButton characterId={view.character.id} />}
      </>
    );
  }
  const campaigns = props.input?.campaigns ?? [];
  if (view.access !== 'owner' || campaigns.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        {view.access === 'owner' ? t('noCampaigns', { edition: view.character.edition }) : t('noCampaign')}
      </p>
    );
  }
  return (
    <div className="w-full">
      <AssignCharacterForm
        fixed={{ name: 'characterId', value: view.character.id }}
        choice={{
          name: 'campaignId',
          label: t('choose'),
          options: campaigns.map((campaign) => ({ value: campaign.id, label: campaign.name })),
        }}
        submit={t('join')}
      />
    </div>
  );
}
