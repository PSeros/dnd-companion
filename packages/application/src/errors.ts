/** Ein anderer Schreibvorgang war schneller (optimistisches Locking) – erneut laden und wiederholen. */
export class ConcurrentModificationError extends Error {
  constructor(entity: string, id: string) {
    super(`${entity} ${id} wurde zwischenzeitlich geändert`);
    this.name = 'ConcurrentModificationError';
  }
}

/** Gilt auch für Abenteuer, in denen der Benutzer kein Mitglied ist – deren Existenz wird nicht verraten. */
export class CampaignNotFoundError extends Error {
  constructor(campaignId: string) {
    super(`Abenteuer ${campaignId} nicht gefunden`);
    this.name = 'CampaignNotFoundError';
  }
}

export class InviteNotFoundError extends Error {
  constructor() {
    super('Einladung nicht gefunden');
    this.name = 'InviteNotFoundError';
  }
}

export class CompendiumEntryNotFoundError extends Error {
  constructor(kind: string, slug: string) {
    super(`Kompendium-Eintrag ${kind}/${slug} nicht gefunden`);
    this.name = 'CompendiumEntryNotFoundError';
  }
}

/** Gilt auch für fremde Einträge – deren Existenz wird nicht verraten. */
export class HomebrewNotFoundError extends Error {
  constructor(id: string) {
    super(`Homebrew ${id} nicht gefunden`);
    this.name = 'HomebrewNotFoundError';
  }
}
