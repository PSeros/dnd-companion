'use client';

import type { Edition } from '@dnd/domain';
import { Brain, Clock, Crosshair, Flame, Hand, Hourglass, KeyRound, type LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Popover, PopoverAnchor, PopoverContent } from '@/components/ui/popover';
import { Skeleton } from '@/components/ui/skeleton';
import { useHoverPreview } from '@/components/ui/useHoverPreview';
import type { RuleFactKey, RuleTooltipModel } from '../presenters/ruleTooltipModel';

import type { CompendiumKind } from '../compendiumLinks';
import { SCOPE_PARAM } from '../urlParams';

const FACT_ICONS: Readonly<Record<RuleFactKey, LucideIcon>> = {
  castingTime: Clock,
  range: Crosshair,
  components: Hand,
  duration: Hourglass,
  prerequisite: KeyRound,
};

const cache = new Map<string, Promise<RuleTooltipModel>>();

/** Lädt den Tooltip-Inhalt einmal pro Eintrag, Regelversion und Sitzung. */
function loadRule(kind: CompendiumKind, slug: string, edition: Edition): Promise<RuleTooltipModel> {
  const key = `${kind}/${slug}?${SCOPE_PARAM.edition}=${edition}`;
  let request = cache.get(key);
  if (request === undefined) {
    request = fetch(`/api/compendium/${key}`).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json() as Promise<RuleTooltipModel>;
    });
    request.catch(() => cache.delete(key));
    cache.set(key, request);
  }
  return request;
}

/**
 * Regelreferenz mit Vorschau beim Überfahren (Maus). Auf Touch-Geräten öffnet ein Tippen den Link –
 * die Detailseite zeigt dort den ganzen Text.
 */
export function RuleTooltip(props: {
  readonly kind: CompendiumKind;
  readonly slug: string;
  readonly edition: Edition;
  readonly href: string;
  readonly className?: string;
  /** Für Seiten mit ungespeicherter Auswahl (Stufenaufstieg): der Link öffnet einen neuen Tab. */
  readonly newTab?: boolean;
  readonly children: ReactNode;
}) {
  const anchor = useRef<HTMLAnchorElement>(null);
  const preview = useHoverPreview();
  return (
    <>
      <Link
        ref={anchor}
        href={props.href as Route}
        className={props.className}
        {...(props.newTab === true ? { target: '_blank', rel: 'noopener' } : {})}
        {...preview.trigger}
      >
        {props.children}
      </Link>
      {preview.used && (
        <Popover open={preview.open} onOpenChange={preview.close}>
          <PopoverAnchor virtualRef={anchor} />
          <PopoverContent
            role="tooltip"
            align="start"
            className="w-[22rem] border-buff-border bg-popover p-4 shadow-2xl shadow-black/60"
            onOpenAutoFocus={keepFocus}
            onCloseAutoFocus={keepFocus}
            onFocusOutside={keepFocus}
            {...preview.card}
          >
            <LoadedRule kind={props.kind} slug={props.slug} edition={props.edition} />
          </PopoverContent>
        </Popover>
      )}
    </>
  );
}

/** Die Vorschau nimmt der Seite nie den Fokus. */
function keepFocus(event: Event) {
  event.preventDefault();
}

function LoadedRule(props: { readonly kind: CompendiumKind; readonly slug: string; readonly edition: Edition }) {
  const { kind, slug, edition } = props;
  const [model, setModel] = useState<RuleTooltipModel | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    loadRule(kind, slug, edition).then(setModel, () => setFailed(true));
  }, [kind, slug, edition]);
  return <RuleTooltipBody model={model} failed={failed} />;
}

function RuleTooltipBody({ model, failed }: { readonly model: RuleTooltipModel | null; readonly failed: boolean }) {
  const t = useTranslations();
  if (failed) {
    return <p className="text-sm text-muted-foreground">{t('tooltip.error')}</p>;
  }
  if (model === null) {
    return (
      <div className="space-y-2" aria-label={t('tooltip.loading')}>
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    );
  }
  return (
    <div className="space-y-3" data-testid="rule-tooltip">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-display font-bold text-buff-foreground">{model.title}</p>
        {model.subtitle !== null && <span className="text-xs text-muted-foreground">{model.subtitle}</span>}
      </div>
      {model.facts.length > 0 && (
        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
          {model.facts.map(({ key, value }) => {
            const Icon = FACT_ICONS[key];
            return (
              <div key={key} className="flex items-start gap-1.5">
                <Icon aria-hidden className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <div>
                  <dt className="sr-only">{t(`tooltip.facts.${key}`)}</dt>
                  <dd>{value}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      )}
      <RuleTags tags={model.tags} />
      <p className="text-sm leading-relaxed text-foreground/85">{model.excerpt}</p>
    </div>
  );
}

function RuleTags({ tags }: { readonly tags: RuleTooltipModel['tags'] }) {
  const t = useTranslations('spells');
  if (tags.length === 0) {
    return null;
  }
  return (
    <div className="flex gap-2 text-xs">
      {tags.map((tag) => {
        const Icon = tag === 'ritual' ? Flame : Brain;
        return (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full border border-buff-border px-2 py-0.5 text-buff-foreground"
          >
            <Icon aria-hidden className="size-3" />
            {t(tag)}
          </span>
        );
      })}
    </div>
  );
}
