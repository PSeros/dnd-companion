'use client';

import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function ConditionMenu(props: {
  readonly conditions: readonly string[];
  readonly disabled: boolean;
  readonly onPick: (condition: string) => void;
}) {
  const t = useTranslations('combat');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={props.disabled}
        className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-dashed border-input px-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      >
        <Plus aria-hidden className="size-3.5" />
        {t('condition')}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="max-h-72 overflow-y-auto">
        {props.conditions.map((condition) => (
          <DropdownMenuItem key={condition} className="cursor-pointer" onSelect={() => props.onPick(condition)}>
            {condition}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
