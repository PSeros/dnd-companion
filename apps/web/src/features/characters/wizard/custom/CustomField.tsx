import type { ReactNode } from 'react';
import { Label } from '@/components/ui/label';

export function CustomField(props: { readonly id: string; readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={props.id}>{props.label}</Label>
      {props.children}
    </div>
  );
}

export function CustomFormFrame(props: {
  readonly title: string;
  readonly hint: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-dashed border-buff-border bg-card p-5">
      <div>
        <h2 className="text-lg font-semibold">{props.title}</h2>
        <p className="text-sm text-muted-foreground">{props.hint}</p>
      </div>
      {props.children}
    </section>
  );
}
