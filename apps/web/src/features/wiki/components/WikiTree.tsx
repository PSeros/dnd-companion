'use client';

import type { WikiPageSummary } from '@dnd/application';
import { ChevronDown, ChevronRight, FileStack, ListTree, Plus, Search } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { newWikiPageHref, wikiPageHref, wikiTemplatesHref } from '../wikiParams';
import {
  filterWikiTree,
  groupKey,
  isExpanded,
  pathToPage,
  type TreeExpansion,
  wikiTree,
  type WikiTreeGroup,
  type WikiTreeNode,
} from '../wikiTree';
import { VISIBILITY_ICONS } from './VisibilityIcon';

/** Auf- und Zuklappen für den ganzen Baum */
interface TreeToggle {
  readonly isOpen: (key: string) => boolean;
  readonly toggle: (key: string) => void;
}

/**
 * Baum links wie in Obsidian, eingeklappt bis auf den Weg zur geöffneten Seite; auf dem Handy aufklappbar, damit die
 * Seite selbst vorn bleibt.
 */
export function WikiTree(props: { readonly campaignId: string; readonly pages: readonly WikiPageSummary[] }) {
  const t = useTranslations('wiki');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const groups = useMemo(() => filterWikiTree(wikiTree(props.pages), query), [props.pages, query]);
  const tree = useTreeToggle(groups, query);
  const search = (value: string) => {
    setQuery(value);
    tree.reset();
  };
  return (
    <aside className="lg:w-60 lg:shrink-0">
      <Button
        type="button"
        variant="outline"
        className="mb-3 w-full lg:hidden"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <ListTree aria-hidden />
        {t('toggleTree')}
      </Button>
      <nav aria-label={t('pages')} className={cn('rounded-xl border bg-card p-3 lg:block', open ? 'block' : 'hidden')}>
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search aria-hidden className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => search(event.target.value)}
              aria-label={t('search')}
              placeholder={t('search')}
              className="pl-8"
            />
          </div>
          <Button asChild size="icon" aria-label={t('newPage')} title={t('newPage')}>
            <Link href={newWikiPageHref(props.campaignId) as Route}>
              <Plus aria-hidden />
            </Link>
          </Button>
        </div>
        <div className="mt-3 flex flex-col gap-1">
          {groups.map((group) => (
            <TreeGroup
              key={group.type}
              type={group.type}
              nodes={group.nodes}
              campaignId={props.campaignId}
              tree={tree}
            />
          ))}
          {groups.length === 0 && (
            <p className="px-2 py-1 text-sm text-muted-foreground">
              {props.pages.length === 0 ? t('emptyTree') : t('noMatches')}
            </p>
          )}
        </div>
        <div className="mt-3 border-t pt-2">
          <Link
            href={wikiTemplatesHref(props.campaignId) as Route}
            className="flex min-h-9 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <FileStack aria-hidden className="size-4" />
            {t('templates')}
          </Link>
        </div>
      </nav>
    </aside>
  );
}

/** Beim Suchen beginnt alles aufgeklappt, von Hand Geklapptes gilt bis zur nächsten Eingabe. */
function useTreeToggle(groups: readonly WikiTreeGroup[], query: string): TreeToggle & { readonly reset: () => void } {
  const params = useParams<{ pageId?: string }>();
  const [toggled, setToggled] = useState<ReadonlyMap<string, boolean>>(new Map());
  const path = useMemo(() => pathToPage(groups, params.pageId), [groups, params.pageId]);
  const expansion: TreeExpansion = { toggled, path, searching: query.trim() !== '' };
  const isOpen = (key: string) => isExpanded(key, expansion);
  return {
    isOpen,
    toggle: (key) => setToggled(new Map(toggled).set(key, !isOpen(key))),
    reset: () => setToggled(new Map()),
  };
}

function TreeGroup(props: {
  readonly type: string;
  readonly nodes: readonly WikiTreeNode[];
  readonly campaignId: string;
  readonly tree: TreeToggle;
}) {
  const key = groupKey(props.type);
  const open = props.tree.isOpen(key);
  const Chevron = open ? ChevronDown : ChevronRight;
  return (
    <section>
      <button
        type="button"
        onClick={() => props.tree.toggle(key)}
        aria-expanded={open}
        className="flex min-h-8 w-full items-center gap-1 rounded-md px-1 text-left text-sm font-semibold text-heading hover:bg-accent"
      >
        <Chevron aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        {props.type}
      </button>
      {open && <TreeLevel nodes={props.nodes} campaignId={props.campaignId} depth={1} tree={props.tree} />}
    </section>
  );
}

function TreeLevel(props: {
  readonly nodes: readonly WikiTreeNode[];
  readonly campaignId: string;
  readonly depth: number;
  readonly tree: TreeToggle;
}) {
  return (
    <ul className="flex flex-col">
      {props.nodes.map((node) => (
        <TreeNode key={node.id} {...props} node={node} />
      ))}
    </ul>
  );
}

function TreeNode(props: {
  readonly node: WikiTreeNode;
  readonly campaignId: string;
  readonly depth: number;
  readonly tree: TreeToggle;
}) {
  const t = useTranslations('wiki.visibility');
  const params = useParams<{ pageId?: string }>();
  const { node, tree } = props;
  const open = tree.isOpen(node.id);
  const current = params.pageId === node.id;
  const Chevron = open ? ChevronDown : ChevronRight;
  const VisibilityIcon = VISIBILITY_ICONS[node.visibility];
  return (
    <li>
      <div
        className={cn(
          'flex min-h-8 items-center gap-1 rounded-md pr-1.5 text-sm hover:bg-accent',
          current ? 'bg-secondary text-secondary-foreground' : 'text-foreground/85',
        )}
        style={{ paddingLeft: `${props.depth * 0.75}rem` }}
      >
        {node.children.length > 0 ? (
          <button
            type="button"
            aria-label={node.title}
            aria-expanded={open}
            onClick={() => tree.toggle(node.id)}
            className="rounded-sm text-muted-foreground hover:text-foreground"
          >
            <Chevron aria-hidden className="size-4" />
          </button>
        ) : (
          <span className="size-4 shrink-0" />
        )}
        <Link
          href={wikiPageHref(props.campaignId, node.id) as Route}
          aria-current={current ? 'page' : undefined}
          className="min-w-0 flex-1 truncate py-1"
        >
          {node.title}
        </Link>
        {node.visibility !== 'party' && (
          <VisibilityIcon
            role="img"
            aria-label={t(node.visibility)}
            className="size-3.5 shrink-0 text-secondary-foreground"
          />
        )}
      </div>
      {open && node.children.length > 0 && (
        <TreeLevel nodes={node.children} campaignId={props.campaignId} depth={props.depth + 1} tree={tree} />
      )}
    </li>
  );
}
