import {
  Activity,
  BookOpen,
  Compass,
  FlaskConical,
  Gem,
  Library,
  Skull,
  LayoutDashboard,
  Map,
  Scale,
  NotebookPen,
  PersonStanding,
  ScrollText,
  Shield,
  Sparkles,
  Sword,
  Swords,
  UserRound,
  Users,
  Wand,
  type LucideIcon,
} from 'lucide-react';

/** Ein Navigationseintrag; `available: false` zeigt geplante Bereiche ausgegraut mit „bald“. */
export interface NavigationItem {
  readonly key: string;
  readonly icon: LucideIcon;
  readonly available: boolean;
}

export interface CampaignNavigationItem extends NavigationItem {
  /** Pfad relativ zur Abenteuer-URL, '' = Übersicht */
  readonly segment: string;
}

export const GLOBAL_NAVIGATION: readonly (NavigationItem & { readonly href: string })[] = [
  { key: 'campaigns', href: '/campaigns', icon: Map, available: true },
  { key: 'characters', href: '/characters', icon: UserRound, available: true },
  { key: 'compendium', href: '/compendium', icon: Library, available: true },
  { key: 'homebrew', href: '/homebrew', icon: FlaskConical, available: true },
];

const CAMPAIGN_NAVIGATION: readonly CampaignNavigationItem[] = [
  { key: 'overview', segment: '', icon: LayoutDashboard, available: true },
  { key: 'heroes', segment: 'heroes', icon: Sword, available: true },
  { key: 'combat', segment: 'combat', icon: Swords, available: true },
  { key: 'spells', segment: 'spells', icon: Sparkles, available: true },
  { key: 'abilities', segment: 'abilities', icon: Wand, available: true },
  { key: 'items', segment: 'items', icon: Gem, available: true },
  { key: 'rules', segment: 'rules', icon: Scale, available: true },
  { key: 'sessions', segment: 'sessions', icon: ScrollText, available: false },
  { key: 'wiki', segment: 'wiki', icon: BookOpen, available: false },
  { key: 'notes', segment: 'notes', icon: NotebookPen, available: false },
  { key: 'members', segment: 'members', icon: Users, available: true },
];

export const COMPENDIUM_NAVIGATION: readonly CampaignNavigationItem[] = [
  { key: 'overview', segment: '', icon: Library, available: true },
  { key: 'spells', segment: 'spells', icon: Sparkles, available: true },
  { key: 'conditions', segment: 'conditions', icon: Activity, available: true },
  { key: 'abilities', segment: 'abilities', icon: Wand, available: true },
  { key: 'classes', segment: 'classes', icon: Shield, available: true },
  { key: 'species', segment: 'species', icon: PersonStanding, available: true },
  { key: 'backgrounds', segment: 'backgrounds', icon: Compass, available: true },
  { key: 'items', segment: 'items', icon: Gem, available: true },
  { key: 'monsters', segment: 'monsters', icon: Skull, available: true },
];

export interface CampaignNavigationEntry extends NavigationItem {
  readonly href: string;
  readonly exact: boolean;
  readonly live: boolean;
}

/**
 * Nur die Spielleitung hat einen Reiter „Kampf“. Mitspieler sehen den Kampf in der Leiste und kommen an derselben
 * Stelle direkt zu ihrem Charakter – bei mehreren oder keinem zur Heldenseite.
 */
export function campaignNavigation(input: {
  readonly campaignId: string;
  readonly gameMaster: boolean;
  readonly ownCharacterIds: readonly string[];
  readonly combatLive: boolean;
}): readonly CampaignNavigationEntry[] {
  const base = `/campaigns/${input.campaignId}`;
  return CAMPAIGN_NAVIGATION.map((item) => {
    const entry = {
      ...item,
      href: item.segment === '' ? base : `${base}/${item.segment}`,
      exact: item.segment === '',
      live: false,
    };
    if (item.key !== 'combat') {
      return entry;
    }
    return input.gameMaster ? { ...entry, live: input.combatLive } : characterEntry(entry, base, input.ownCharacterIds);
  });
}

function characterEntry(
  entry: CampaignNavigationEntry,
  base: string,
  ownCharacterIds: readonly string[],
): CampaignNavigationEntry {
  const [only] = ownCharacterIds;
  const href = ownCharacterIds.length === 1 && only !== undefined ? `/characters/${only}` : `${base}/heroes`;
  return { ...entry, key: 'character', icon: UserRound, href };
}
