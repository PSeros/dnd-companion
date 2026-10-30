import {
  Backpack,
  FlaskConical,
  Gem,
  Hammer,
  type LucideIcon,
  Package,
  ScrollText,
  Shield,
  ShieldHalf,
  Sparkles,
  Sword,
  WandSparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ItemIcon } from './inventoryPresenter';

const ICONS: Readonly<Record<ItemIcon, LucideIcon>> = {
  weapon: Sword,
  armor: Shield,
  shield: ShieldHalf,
  potion: FlaskConical,
  ring: Gem,
  wand: WandSparkles,
  scroll: ScrollText,
  tool: Hammer,
  container: Backpack,
  gear: Package,
  magic: Sparkles,
};

export function ItemIconView(props: { readonly icon: ItemIcon; readonly magic: boolean; readonly className?: string }) {
  const Icon = ICONS[props.icon];
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-lg border bg-background',
        props.magic ? 'border-buff-border text-buff-foreground' : 'text-muted-foreground',
        props.className,
      )}
    >
      <Icon className="size-4.5" strokeWidth={1.7} />
    </span>
  );
}
