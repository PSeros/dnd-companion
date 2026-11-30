import type { BuildProblem, LevelUpProblem } from '@dnd/domain';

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

/** Gilt auch für Kämpfe anderer Abenteuer – deren Existenz wird nicht verraten. */
export class EncounterNotFoundError extends Error {
  constructor(encounterId: string) {
    super(`Kampf ${encounterId} nicht gefunden`);
    this.name = 'EncounterNotFoundError';
  }
}

/** Ein Gegner der Kampf-Datei steht nicht im Bestiarium der Regelversion. */
export class EncounterImportError extends Error {
  constructor(name: string) {
    super(`Nicht im Bestiarium: ${name}`);
    this.name = 'EncounterImportError';
  }
}

export class NotInstanceAdminError extends Error {
  constructor() {
    super('Nur der Admin der Instanz darf das');
    this.name = 'NotInstanceAdminError';
  }
}

export class InviteNotFoundError extends Error {
  constructor() {
    super('Einladung nicht gefunden');
    this.name = 'InviteNotFoundError';
  }
}

export class AccountNotFoundError extends Error {
  constructor(userId: string) {
    super(`Konto ${userId} nicht gefunden`);
    this.name = 'AccountNotFoundError';
  }
}

/** Unbekannt, abgelaufen, ersetzt oder schon benutzt: Wer den Link hat, erfährt nicht, welcher Fall vorliegt. */
export class PasswordResetLinkUnusableError extends Error {
  constructor() {
    super('Passwort-Link ist nicht nutzbar');
    this.name = 'PasswordResetLinkUnusableError';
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

/** Gilt auch für geheime Gegenstände – Mitspieler erfahren nicht, dass es sie gibt. */
export class CampaignItemNotFoundError extends Error {
  constructor(id: string) {
    super(`Gegenstand ${id} nicht gefunden`);
    this.name = 'CampaignItemNotFoundError';
  }
}

export class PlaySessionNotFoundError extends Error {
  constructor(id: string) {
    super(`Session ${id} nicht gefunden`);
    this.name = 'PlaySessionNotFoundError';
  }
}

/** Gilt auch für verborgene Notizen – ihre Existenz wird nicht verraten. */
export class NoteNotFoundError extends Error {
  constructor(id: string) {
    super(`Notiz ${id} nicht gefunden`);
    this.name = 'NoteNotFoundError';
  }
}

/** Gilt auch für verborgene Beiträge – ihre Existenz wird nicht verraten. */
export class SessionContributionNotFoundError extends Error {
  constructor(id: string) {
    super(`Beitrag ${id} nicht gefunden`);
    this.name = 'SessionContributionNotFoundError';
  }
}

/** Gilt auch für verborgene Seiten – ihre Existenz wird nicht verraten. */
export class WikiPageNotFoundError extends Error {
  constructor(id: string) {
    super(`Wiki-Seite ${id} nicht gefunden`);
    this.name = 'WikiPageNotFoundError';
  }
}

export class WikiTemplateNotFoundError extends Error {
  constructor(id: string) {
    super(`Vorlage ${id} nicht gefunden`);
    this.name = 'WikiTemplateNotFoundError';
  }
}

/** Gilt auch für fremde Charaktere – deren Existenz wird nicht verraten. */
export class CharacterNotFoundError extends Error {
  constructor(id: string) {
    super(`Charakter ${id} nicht gefunden`);
    this.name = 'CharacterNotFoundError';
  }
}

/** Der Aufbau ist unvollständig oder passt nicht zu den Regeln; `problems` nennt, was. */
export class InvalidCharacterBuildError extends Error {
  constructor(readonly problems: readonly BuildProblem[]) {
    super(`Charakteraufbau unvollständig: ${problems.join(', ')}`);
    this.name = 'InvalidCharacterBuildError';
  }
}

/** Der Stufenaufstieg passt nicht zu den Regeln oder lässt eine Entscheidung offen; `problems` nennt, was. */
export class InvalidLevelUpError extends Error {
  constructor(readonly problems: readonly LevelUpProblem[]) {
    super(`Stufenaufstieg ungültig: ${problems.join(', ')}`);
    this.name = 'InvalidLevelUpError';
  }
}

/** Die Bildbearbeitung erkennt den Upload nicht als Bild (etwa eine umbenannte andere Datei). */
export class UnreadableImageError extends Error {
  constructor() {
    super('Das Bild lässt sich nicht lesen');
    this.name = 'UnreadableImageError';
  }
}
