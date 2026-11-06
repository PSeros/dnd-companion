import { Lock, type LucideIcon, ShieldCheck, UserCheck, Users } from 'lucide-react';
import type { AudienceOption } from '../audienceOption';

export const VISIBILITY_ICONS: Readonly<Record<AudienceOption, LucideIcon>> = {
  party: Users,
  private: Lock,
  private_with_gm: ShieldCheck,
  selected_users: UserCheck,
};
