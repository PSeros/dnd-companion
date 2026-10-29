import { type Edition, EDITIONS } from '@dnd/domain';
import type { ReactNode } from 'react';
import { EditionSwitch } from './EditionSwitch';

/** Kopf einer Katalogseite, die je Regelversion eine Fassung zeigt (Zustände, Klassen, Völker …) */
export function EditionCatalogPage(props: {
  readonly title: string;
  readonly subtitle: string;
  readonly edition: Edition;
  readonly hrefFor: (edition: Edition) => string;
  readonly children: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{props.title}</h1>
        <p className="mt-2 text-muted-foreground">{props.subtitle}</p>
      </div>
      <EditionSwitch current={props.edition} editions={EDITIONS} hrefFor={props.hrefFor} />
      {props.children}
    </div>
  );
}
