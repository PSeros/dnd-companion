'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { CompanionAmountControls } from './CompanionAmountControls';
import { type CompanionMedallion, type CompanionMember, hitPointColor, hitPointRingOf } from './companionPresenter';

/** TP und TP-Knöpfe eines gerufenen Wesens; sind mehrere da, wählt man erst eines. */
export function CompanionMemberPanel(props: {
  readonly characterId: string;
  readonly medallion: CompanionMedallion;
  readonly place: 'card' | 'tab';
}) {
  const t = useTranslations('characters.companions');
  const { members } = props.medallion;
  const [selectedId, setSelectedId] = useState(members[0]?.id ?? '');
  const member = members.find(({ id }) => id === selectedId) ?? members[0];
  if (member === undefined) {
    return null;
  }
  const { hitPoints } = member;
  const ring = hitPointRingOf(hitPoints);
  return (
    <section aria-label={member.name} className="space-y-3">
      {members.length > 1 && <MemberPicker members={members} selectedId={member.id} onSelect={setSelectedId} />}
      <div>
        <p className="flex items-baseline justify-between text-sm text-muted-foreground">
          {t('hitPoints')}
          <span className="text-xl font-semibold text-heading tabular-nums">
            {hitPoints.current} <span className="text-sm font-normal text-muted-foreground">/ {hitPoints.maximum}</span>
            {hitPoints.temporary > 0 && (
              <span className="ml-1 text-base text-buff-foreground">+{hitPoints.temporary}</span>
            )}
          </span>
        </p>
        <div aria-hidden className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-border">
          <div style={{ width: `${ring.current}%`, background: hitPointColor(ring.status) }} />
          <div className="bg-buff-foreground" style={{ width: `${ring.temporary}%` }} />
        </div>
      </div>
      <CompanionAmountControls characterId={props.characterId} companionId={member.id} place={props.place} />
    </section>
  );
}

function MemberPicker(props: {
  readonly members: readonly CompanionMember[];
  readonly selectedId: string;
  readonly onSelect: (id: string) => void;
}) {
  const t = useTranslations('characters.companions');
  return (
    <div role="group" aria-label={t('members')} className="flex flex-wrap gap-1.5">
      {props.members.map((member) => (
        <button
          key={member.id}
          type="button"
          aria-pressed={member.id === props.selectedId}
          onClick={() => props.onSelect(member.id)}
          className={cn(
            'rounded-lg border px-2 py-1 text-xs tabular-nums transition-colors hover:border-buff-border',
            member.id === props.selectedId && 'border-primary bg-secondary text-secondary-foreground',
            member.status === 'fallen' && 'text-muted-foreground line-through',
          )}
        >
          {member.name} · {member.hitPoints.current}/{member.hitPoints.maximum}
        </button>
      ))}
    </div>
  );
}
