import { type CampaignId, type CharacterAccess, type CharacterId, type UserId, withProfile } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory } from '../ports/userDirectory';
import { type CharacterSummary, summaryOf } from './listMyCharacters';
import { loadOwnCharacter } from './loadOwnCharacter';
import { loadVisibleCharacter } from './loadVisibleCharacter';

/** Was die Gruppe von einem Charakter sieht */
export interface CharacterProfileView {
  readonly summary: CharacterSummary;
  /** null, wenn das Konto nicht mehr existiert */
  readonly playerName: string | null;
  /** Markdown */
  readonly profile: string;
  readonly campaign: { readonly id: CampaignId; readonly name: string } | null;
  readonly access: CharacterAccess;
}

export class GetCharacterProfile {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly users: UserDirectory }) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<CharacterProfileView> {
    const { character, campaign, access } = await this.deps.unitOfWork.read((repositories) =>
      loadVisibleCharacter(repositories, input),
    );
    const [owner] = await this.deps.users.findByIds([character.ownerId]);
    return {
      summary: summaryOf(character),
      playerName: owner?.displayName ?? null,
      profile: character.profile,
      campaign: campaign === null ? null : { id: campaign.id, name: campaign.name },
      access,
    };
  }
}

export class UpdateCharacterProfile {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly profile: string;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      await characters.save(withProfile(character, input.profile, this.deps.clock.now()));
    });
  }
}
