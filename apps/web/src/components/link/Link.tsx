import NextLink, { type LinkProps } from 'next/link';
import { LinkPending } from './LinkPending';

/**
 * Link ohne Vorladen: Die Seiten sind dynamisch und haben kein `loading.tsx`, ein Prefetch holt also nur Routenbaum und
 * Metadaten. Er spart beim Klick nichts, kostet aber je sichtbarem Link zwei Serveranfragen und wiederholt sich nach
 * jedem Live-Neuladen. Den Klick quittiert stattdessen `LinkPending` sofort.
 */
export function Link<RouteType>(props: LinkProps<RouteType>) {
  return (
    <NextLink {...props} prefetch={false}>
      {props.children}
      <LinkPending />
    </NextLink>
  );
}
