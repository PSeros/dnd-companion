import type { ConditionRule } from '@dnd/domain';
import { Markdown } from '@/components/markdown/Markdown';

export function ConditionList({ conditions }: { readonly conditions: readonly ConditionRule[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {conditions.map((condition) => (
        <article
          key={condition.id}
          id={condition.slug}
          className="scroll-mt-24 rounded-xl border bg-card p-5 target:border-primary"
        >
          <h2 className="text-lg font-semibold">{condition.name}</h2>
          <Markdown className="prose-sm mt-2">{condition.description}</Markdown>
        </article>
      ))}
    </div>
  );
}
