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

export const CAMPAIGN_NAVIGATION: readonly CampaignNavigationItem[] = [
  { key: 'overview', segment: '', icon: LayoutDashboard, available: true },
  { key: 'heroes', segment: 'heroes', icon: Sword, available: true },
  { key: 'combat', segment: 'combat', icon: Swords, available: false },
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
