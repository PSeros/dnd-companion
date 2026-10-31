import type { MovementFilter, MovementMode } from '@dnd/domain';
import { Bird, Feather, Footprints, type LucideIcon, Mountain, Shovel, Waves } from 'lucide-react';

export const MOVEMENT_ICONS: Readonly<Record<MovementMode, LucideIcon>> = {
  walk: Footprints,
  burrow: Shovel,
  climb: Mountain,
  fly: Bird,
  swim: Waves,
};

export const MOVEMENT_FILTER_ICONS: Readonly<Record<MovementFilter, LucideIcon>> = {
  ...MOVEMENT_ICONS,
  walkOnly: Footprints,
  hover: Feather,
};
