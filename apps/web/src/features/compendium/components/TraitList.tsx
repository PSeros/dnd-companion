import type { Feature } from '@dnd/domain';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { Markdown } from '@/components/markdown/Markdown';
import { compendiumHref } from '../compendiumLinks';

/** Merkmale mit vollem Text – für Völker und Hintergründe, deren Merkmale meist kurz sind */
export function TraitList({ traits }: { readonly traits: readonly Feature[] }) {
  return (
    <div className="space-y-3">
      {traits.map((trait) => (
        <article key={trait.id} className="rounded-xl border bg-card p-4 sm:p-5">
          <h3 className="text-base font-semibold">
            <Link
              href={compendiumHref({ kind: 'feature', slug: trait.slug, edition: trait.edition }) as Route}
              className="text-heading hover:text-buff-foreground"
            >
              {trait.name}
            </Link>
          </h3>
          <Markdown className="prose-sm mt-2">{trait.description}</Markdown>
        </article>
      ))}
    </div>
  );
}
