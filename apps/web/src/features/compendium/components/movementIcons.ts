import type { MovementMode } from '@dnd/domain';
import { Bird, Footprints, type LucideIcon, Mountain, Shovel, Waves } from 'lucide-react';

export const MOVEMENT_ICONS: Readonly<Record<MovementMode, LucideIcon>> = {
  walk: Footprints,
  burrow: Shovel,
  climb: Mountain,
  fly: Bird,
  swim: Waves,
};
