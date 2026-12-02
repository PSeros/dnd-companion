import type { LevelUpOptions } from '@dnd/application';
import { characterLevelOf, MAX_CHARACTER_LEVEL } from '@dnd/domain';
import { ArrowLeft } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import type { LevelUpInput } from '@/features/characters/levelUp/levelUpInput';
import { LevelUpWizard } from '@/features/characters/levelUp/LevelUpWizard';
import { loadLevelUpOptions } from '@/features/characters/loadLevelUpOptions';

type Props = { readonly params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ character }, t] = await Promise.all([
    loadLevelUpOptions((await params).id),
    getTranslations('characters.levelUp'),
  ]);
  return { title: t('title', { name: character.name }) };
}

export default async function LevelUpPage({ params }: Props) {
  const options = await loadLevelUpOptions((await params).id);
  const { character } = options;
  if (characterLevelOf(character.build) >= MAX_CHARACTER_LEVEL) {
    redirect(`/characters/${character.id}`);
  }
  return (
    <div className="space-y-5">
      <Link
        href={`/characters/${character.id}` as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {character.name}
      </Link>
      <LevelUpWizard input={levelUpInput(options)} />
    </div>
  );
}

/** Nur was die Seite braucht: Klassentabellen ja, Langtexte von Völkern und Hintergründen nicht */
function levelUpInput(options: LevelUpOptions): LevelUpInput {
  const { character, build } = options;
  return {
    characterId: character.id,
    character: {
      name: character.name,
      edition: character.edition,
      build: character.build,
      state: character.state,
      spells: character.spells,
    },
    options: {
      ...build,
      catalog: {
        classes: build.catalog.classes.map((entry) => ({ ...entry, startingEquipment: '' })),
        species: build.catalog.species.map((entry) => ({ ...entry, description: '' })),
        backgrounds: build.catalog.backgrounds.map((entry) => ({ ...entry, description: '', equipment: '' })),
        features: build.catalog.features.map((feature) => ({ ...feature, description: '' })),
      },
    },
    feats: options.feats.map(
      ({ id, slug, name, edition, featCategory, prerequisite, abilityIncrease, description }) => ({
        id,
        slug,
        name,
        edition,
        featCategory,
        prerequisite,
        abilityIncrease,
        description,
      }),
    ),
    classFeatures: options.classFeatures,
    spells: options.spells.map(({ id, name, level, classes, ritual, concentration }) => ({
      id,
      name,
      level,
      classes,
      ritual,
      concentration,
    })),
  };
}
