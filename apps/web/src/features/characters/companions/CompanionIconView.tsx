import { Bird, Bot, Flame, type LucideIcon, PawPrint, Skull, Sparkles } from 'lucide-react';
import type { CompanionIcon } from './companionPresenter';

const ICONS: Readonly<Record<CompanionIcon, LucideIcon>> = {
  bird: Bird,
  paw: PawPrint,
  skull: Skull,
  sparkles: Sparkles,
  flame: Flame,
  bot: Bot,
};

export function CompanionIconView(props: { readonly icon: CompanionIcon; readonly className?: string }) {
  const Icon = ICONS[props.icon];
  return <Icon aria-hidden className={props.className} strokeWidth={1.75} />;
}
