import {
  addFoes,
  asEncounterId,
  type Campaign,
  type CampaignId,
  type Edition,
  type Encounter,
  type EncounterId,
  type Monster,
  type MonsterData,
  newEncounter,
  slugify,
  splitGroupInitiative,
  type UserId,
} from '@dnd/domain';
import { type CompendiumDeps, visibleHomebrew, withHomebrewMonsters } from '../compendium/visibleCompendium';
import { EncounterImportError } from '../errors';
import type { IdGenerator } from '../ports/idGenerator';
import { loadCampaignForGameMaster } from './encounterAccess';

/** Ein Gegner aus dem Bestiarium, per Name oder Kennung, oder ein eigener Wertekasten, der nur im Kampf lebt */
export type ImportedFoeSource =
  { readonly kind: 'bestiary'; readonly name: string } | { readonly kind: 'custom'; readonly monster: MonsterData };

/** Eine Gruppe gleicher Gegner aus einer Kampf-Datei */
export interface ImportedFoe {
  readonly source: ImportedFoeSource;
  readonly count: number;
  readonly hidden: boolean;
  /** Würfelt jeder Gegner der Gruppe für sich? */
  readonly individualInitiative: boolean;
}

/** null, wenn das Bestiarium der Regelversion den Namen nicht kennt */
export interface ResolvedFoe {
  readonly foe: ImportedFoe;
  readonly monster: Monster | null;
}

type ImportDeps = CompendiumDeps & { readonly ids: IdGenerator };

interface ImportInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly foes: readonly ImportedFoe[];
}

/** Was aus einer Kampf-Datei würde, bevor die Spielleitung den Kampf anlegt */
export class PreviewEncounterImport {
  constructor(private readonly deps: ImportDeps) {}

  async execute(input: ImportInput): Promise<readonly ResolvedFoe[]> {
    const { campaign, homebrew } = await this.deps.unitOfWork.read(async (repositories) => ({
      campaign: await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId),
      homebrew: await visibleHomebrew(repositories, { viewerId: input.actorId, campaignId: input.campaignId }),
    }));
    const monsters = withHomebrewMonsters(await this.deps.catalog.monsters(), homebrew.entries);
    return resolveFoes(monsters, { campaign, foes: input.foes, ids: this.deps.ids });
  }
}

/** Legt aus einer Kampf-Datei einen gespeicherten Kampf an; jeder Eintrag wird eine eigene Gruppe. */
export class ImportEncounter {
  constructor(private readonly deps: ImportDeps) {}

  async execute(input: ImportInput & { readonly name: string }): Promise<EncounterId> {
    const bestiary = await this.deps.catalog.monsters();
    return this.deps.unitOfWork.run(async ({ campaigns, encounters, homebrew }) => {
      const campaign = await loadCampaignForGameMaster(campaigns, input.campaignId, input.actorId);
      const scope = { viewerId: input.actorId, campaignId: campaign.id };
      const { entries } = await visibleHomebrew({ campaigns, homebrew }, scope);
      const monsters = withHomebrewMonsters(bestiary, entries);
      const resolved = resolveFoes(monsters, { campaign, foes: input.foes, ids: this.deps.ids });
      const empty = newEncounter({
        id: asEncounterId(this.deps.ids.next()),
        campaignId: campaign.id,
        name: input.name,
      });
      const encounter = addImportedFoes(empty, resolved, this.deps.ids);
      await encounters.save(encounter);
      return encounter.id;
    });
  }
}

export function resolveFoes(
  monsters: readonly Monster[],
  input: { readonly campaign: Campaign; readonly foes: readonly ImportedFoe[]; readonly ids: IdGenerator },
): readonly ResolvedFoe[] {
  const { edition } = input.campaign;
  const bestiary = monsters.filter((monster) => monster.edition === edition);
  return input.foes.map((foe) => ({
    foe,
    monster:
      foe.source.kind === 'bestiary'
        ? bestiaryMonster(bestiary, foe.source.name)
        : customMonster(foe.source.monster, { id: input.ids.next(), edition }),
  }));
}

/** Kennung („eulenbaer“) oder Name („Eulenbär“), ohne auf Groß- und Kleinschreibung zu achten */
function bestiaryMonster(bestiary: readonly Monster[], name: string): Monster | null {
  const slug = slugify(name);
  const wanted = name.trim().toLowerCase();
  return bestiary.find((monster) => monster.slug === slug || monster.name.toLowerCase() === wanted) ?? null;
}

/** Eine eigene Kennung je Eintrag, damit „Hinzufügen“ aus dem Bestiarium nie in diese Gruppe fällt */
function customMonster(data: MonsterData, input: { readonly id: string; readonly edition: Edition }): Monster {
  return { ...data, id: `custom:${input.id}`, slug: slugify(data.name), source: 'homebrew', edition: input.edition };
}

/** Jeder Eintrag wird eine eigene Gruppe; ein unbekannter Name bricht den ganzen Import ab. */
export function addImportedFoes(encounter: Encounter, entries: readonly ResolvedFoe[], ids: IdGenerator): Encounter {
  return entries.reduce((current, entry) => withFoes(current, entry, ids), encounter);
}

function withFoes(encounter: Encounter, entry: ResolvedFoe, ids: IdGenerator): Encounter {
  const { foe, monster } = entry;
  if (monster === null) {
    throw new EncounterImportError(foe.source.kind === 'bestiary' ? foe.source.name : '');
  }
  const groupId = ids.next();
  const added = addFoes(encounter, {
    ids: Array.from({ length: foe.count }, () => ids.next()),
    groupId,
    monster,
    initiative: null,
    hidden: foe.hidden,
  });
  return foe.individualInitiative ? splitGroupInitiative(added, groupId) : added;
}
