'use client';

import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { audienceFromOption, audienceOptionOf, audienceOptions, type AudienceValue } from '../audienceOption';
import { VISIBILITY_ICONS } from './VisibilityIcon';

export interface AudienceMember {
  readonly userId: string;
  readonly name: string;
}

/** Wer etwas sehen darf: für Seiten, Beiträge und Notizen derselbe Auswähler. */
export function AudiencePicker(props: {
  readonly value: AudienceValue;
  readonly members: readonly AudienceMember[];
  /** Die Spielleitung, wenn der Benutzer sie auswählen kann; sonst null */
  readonly gmUserId: string | null;
  readonly disabled?: boolean;
  readonly onChange: (value: AudienceValue) => void;
  readonly footer?: ReactNode;
}) {
  const t = useTranslations('wiki.visibility');
  const current = audienceOptionOf(props.value, props.gmUserId);
  const Icon = VISIBILITY_ICONS[current];
  const { sharedWith } = props.value;
  const toggle = (userId: string, checked: boolean) =>
    props.onChange({
      visibility: 'selected_users',
      sharedWith: checked ? [...sharedWith, userId] : sharedWith.filter((id) => id !== userId),
    });
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          aria-label={`${t('label')}: ${t(current)}`}
          disabled={props.disabled === true}
        >
          <Icon aria-hidden />
          {t(current)}
          <ChevronDown aria-hidden />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-1.5">
        <div role="radiogroup" aria-label={t('label')}>
          {audienceOptions(props.gmUserId).map((option) => {
            const OptionIcon = VISIBILITY_ICONS[option];
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={current === option}
                onClick={() => props.onChange(audienceFromOption(option, { sharedWith, gmUserId: props.gmUserId }))}
                className={cn(
                  'flex min-h-9 w-full items-center gap-2 rounded-md px-2 text-sm hover:bg-accent',
                  current === option && 'bg-secondary text-secondary-foreground',
                )}
              >
                <OptionIcon aria-hidden className="size-4" />
                {t(option)}
              </button>
            );
          })}
        </div>
        {props.members.length > 0 && (
          <div className="mt-1 border-t pt-1">
            {props.members.map((member) => (
              <label
                key={member.userId}
                className="flex min-h-9 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent"
              >
                <input
                  type="checkbox"
                  className="accent-primary"
                  checked={sharedWith.includes(member.userId)}
                  disabled={props.disabled === true}
                  onChange={(event) => toggle(member.userId, event.target.checked)}
                />
                {member.name}
              </label>
            ))}
          </div>
        )}
        {props.footer}
      </PopoverContent>
    </Popover>
  );
}

/** Für alle, die die Sichtbarkeit nur sehen, nicht ändern. */
export function AudienceTag(props: { readonly value: AudienceValue; readonly gmUserId: string | null }) {
  const t = useTranslations('wiki.visibility');
  const option = audienceOptionOf(props.value, props.gmUserId);
  const Icon = VISIBILITY_ICONS[option];
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
      <Icon aria-hidden className="size-3" />
      {t(option)}
    </span>
  );
}
