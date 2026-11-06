import { z } from 'zod';

const inviteLimitsSchema = z.object({
  validity: z.enum(['1', '7', '30', 'never']),
  maxUses: z.enum(['1', '5', 'unlimited']),
});

export interface InviteLimits {
  readonly validForDays: number | null;
  readonly maxUses: number | null;
}

/** Die Felder von `CreateInviteForm`; null bei ungültigen Werten. */
export function parseInviteLimits(formData: FormData): InviteLimits | null {
  const parsed = inviteLimitsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return null;
  }
  return {
    validForDays: parsed.data.validity === 'never' ? null : Number(parsed.data.validity),
    maxUses: parsed.data.maxUses === 'unlimited' ? null : Number(parsed.data.maxUses),
  };
}
