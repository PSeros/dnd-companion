import type { ClassTable } from '@dnd/domain';
import { useTranslations } from 'next-intl';

/** Die Klassentabelle; auf schmalen Bildschirmen scrollt sie seitlich, die Stufe bleibt stehen. */
export function ClassTableView({ table, caption }: { readonly table: ClassTable; readonly caption: string }) {
  const t = useTranslations('characterClasses');
  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b text-left text-heading">
            <th scope="col" className="sticky left-0 bg-card px-3 py-2 font-semibold">
              {t('level')}
            </th>
            {table.columns.map((column, index) => (
              <th key={`${column}-${index}`} scope="col" className="px-3 py-2 font-semibold whitespace-nowrap">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, index) => (
            <tr key={index} className="border-b border-border/60 last:border-0">
              <th scope="row" className="sticky left-0 bg-card px-3 py-1.5 text-left font-medium text-buff-foreground">
                {index + 1}
              </th>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-1.5 text-foreground/90">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
