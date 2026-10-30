import type { Metadata } from 'next';
import { forWizard } from '@/features/characters/wizardOptions';
import { CharacterWizard } from '@/features/characters/wizard/CharacterWizard';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

export const metadata: Metadata = { title: 'Neuer Charakter' };

export default async function NewCharacterPage() {
  const user = await requireUser();
  const { listBuildOptions } = serverContainer().useCases;
  const [options2014, options2024] = await Promise.all([
    listBuildOptions.execute({ viewerId: user.id, edition: '2014' }),
    listBuildOptions.execute({ viewerId: user.id, edition: '2024' }),
  ]);
  return <CharacterWizard options={{ 2014: forWizard(options2014), 2024: forWizard(options2024) }} editing={null} />;
}
