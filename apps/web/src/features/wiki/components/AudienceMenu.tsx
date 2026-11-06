'use client';

import type { Visibility } from '@dnd/domain';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { changeWikiPageAudienceAction } from '../actions';
import type { AudienceValue } from '../audienceOption';
import { type AudienceMember, AudiencePicker } from './AudiencePicker';
import { VISIBILITY_ICONS } from './VisibilityIcon';

/** Sichtbarkeit einer Seite: gilt sofort. Wer sie nicht ändern darf, sieht nur die aktuelle Einstellung. */
export function AudienceMenu(props: {
  readonly target: { readonly campaignId: string; readonly pageId: string };
  readonly visibility: Visibility;
  readonly sharedWith: readonly string[];
  readonly members: readonly AudienceMember[];
  readonly gmUserId: string | null;
  readonly editable: boolean;
}) {
  const t = useTranslations('wiki.visibility');
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const change = (value: AudienceValue) =>
    startTransition(async () => {
      const state = await changeWikiPageAudienceAction(props.target, value);
      setError(state.status === 'error' ? state.message : null);
      router.refresh();
    });
  if (!props.editable) {
    const Icon = VISIBILITY_ICONS[props.visibility];
    return (
      <span className="inline-flex min-h-9 items-center gap-1.5 rounded-md border px-3 text-sm text-muted-foreground">
        <Icon aria-hidden className="size-4" />
        {t(props.visibility)}
      </span>
    );
  }
  return (
    <AudiencePicker
      value={{ visibility: props.visibility, sharedWith: props.sharedWith }}
      members={props.members}
      gmUserId={props.gmUserId}
      disabled={pending}
      onChange={change}
      footer={
        error !== null && (
          <p role="alert" className="px-2 py-1 text-sm text-destructive">
            {error}
          </p>
        )
      }
    />
  );
}
