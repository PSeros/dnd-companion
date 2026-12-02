import { ArrowLeft } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { loadLevelUpOptions } from '@/features/characters/loadLevelUpOptions';
import { SHEET_PARAM, SHEET_TABS } from '@/features/characters/sheet/sheetPresenter';
import { spellOptionsOf } from '@/features/characters/spells/spellOptions';
import { CharacterWizard } from '@/features/characters/wizard/CharacterWizard';
import { forWizard } from '@/features/characters/wizardOptions';

type Props = { readonly params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ character }, t] = await Promise.all([
    loadLevelUpOptions((await params).id),
    getTranslations('characters.wizard'),
  ]);
  return { title: t('editTitle', { name: character.name }) };
}

export default async function EditCharacterPage({ params }: Props) {
  const { character, build, spells } = await loadLevelUpOptions((await params).id);
  const draft = { edition: character.edition, name: character.name, build: character.build };
  return (
    <div className="space-y-5">
      <Link
        href={`/characters/${character.id}?${SHEET_PARAM.tab}=${SHEET_TABS.settings}` as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {character.name}
      </Link>
      <CharacterWizard
        options={{ [character.edition]: forWizard(build) }}
        spells={{ [character.edition]: spellOptionsOf(spells, character.edition) }}
        editing={{ characterId: character.id, draft }}
      />
    </div>
  );
}
