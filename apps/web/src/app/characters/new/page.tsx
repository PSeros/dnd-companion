import type { SpellSummary } from '@dnd/application';
import type { Edition } from '@dnd/domain';
import type { Metadata } from 'next';
import type { SpellOption } from '@/features/characters/spells/PrepareSpellsDialog';
import { forWizard } from '@/features/characters/wizardOptions';
import { CharacterWizard } from '@/features/characters/wizard/CharacterWizard';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

export const metadata: Metadata = { title: 'Neuer Charakter' };

export default async function NewCharacterPage() {
  const user = await requireUser();
  const { listBuildOptions, searchSpells } = serverContainer().useCases;
  const [options2014, options2024, spells] = await Promise.all([
    listBuildOptions.execute({ viewerId: user.id, edition: '2014' }),
    listBuildOptions.execute({ viewerId: user.id, edition: '2024' }),
    searchSpells.execute({ scope: { viewerId: user.id }, filter: {} }),
  ]);
  return (
    <CharacterWizard
      options={{ 2014: forWizard(options2014), 2024: forWizard(options2024) }}
      spells={{ 2014: spellOptionsOf(spells, '2014'), 2024: spellOptionsOf(spells, '2024') }}
      editing={null}
    />
  );
}

/** Nur was die Zauberwahl anzeigt */
function spellOptionsOf(spells: readonly SpellSummary[], edition: Edition): SpellOption[] {
  return spells
    .filter((spell) => spell.edition === edition)
    .map(({ id, name, level, classes, ritual, concentration }) => ({
      id,
      name,
      level,
      classes,
      ritual,
      concentration,
    }));
}
