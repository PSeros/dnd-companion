import type { ReactNode } from 'react';

export interface Fact {
  readonly label: string;
  readonly value: ReactNode;
}

/** Kurze Angaben eines Eintrags („Trefferwürfel: W12“) als Kasten; leere Angaben entfallen. */
export function FactList({ facts }: { readonly facts: readonly (Fact | null)[] }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 rounded-xl border bg-card p-4 sm:grid-cols-2 sm:p-5">
      {facts.flatMap((fact) =>
        fact === null
          ? []
          : [
              <div key={fact.label} className="min-w-0">
                <dt className="text-xs tracking-wider text-muted-foreground uppercase">{fact.label}</dt>
                <dd className="text-heading">{fact.value}</dd>
              </div>,
            ],
      )}
    </dl>
  );
}
